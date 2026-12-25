"""Get a padhant recording ready for the site. Needs ffmpeg, numpy, scipy and, for `look`, librosa.

look: tempo, first beat, cycle length and the loudness of every beat, to find where sam is
make: write the mp3 (sync pulse at 0.1 s, sam at 1.1 s, every beat exactly 60 / bpm seconds long)
"""
import argparse
import subprocess

import numpy as np
import scipy.signal as sig

SR = 48000


def read(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)


def attacks(y):
    """How sharply the sound rises, one value a millisecond."""
    total = 0
    for band in ((300, 3000), (5000, 14000)):
        e = np.abs(sig.sosfiltfilt(sig.butter(3, band, 'band', fs=SR, output='sos'), y))
        e = np.log(np.convolve(e, np.ones(96) / 96, 'same')[::48] + 2e-4)
        d = np.zeros_like(e)
        d[4:-4] = np.clip(e[8:] - e[:-8], 0, 1.5)
        total = total + d
    return np.convolve(total, np.hanning(9) / 4, 'same')


def tempo(rise, near=None):
    z = rise - rise.mean()
    size = 2 ** int(np.ceil(np.log2(2 * len(z))))
    ac = np.fft.irfft(np.abs(np.fft.rfft(z, size)) ** 2)[:len(z)]
    if near:
        return near
    scores = []
    for bpm in np.arange(60, 121, .25):
        beat = 60000 / bpm
        ks = range(1, int(min(40, .8 * len(z) / beat)))
        scores.append((np.mean([ac[int(k * beat) - 3:int(k * beat) + 4].max() for k in ks]) / ac[0], bpm))
    return max(scores)[1]


def fit(rise, bpm, start=None):
    """Exact beat length and the time of a beat. With start, stay within 60 ms of it."""
    t, length, best = np.arange(len(rise)) / 1000, len(rise) / 1000, (-1,)
    first = np.arange(0, 60 / bpm, .004) if start is None else start + np.arange(-.06, .061, .002)
    for beat in 60 / bpm * np.linspace(.9985, 1.0015, 61):
        for a in first:
            g = np.arange(a, length - .2, beat)
            score = np.interp(g[g > .1], t, rise).mean()
            if score > best[0]:
                best = (score, beat, a)
    return best[1:]


def look(a):
    import librosa
    y = read(a.file)
    rise = attacks(y)
    bpm = tempo(rise, a.bpm)
    beat, first = fit(rise, bpm)
    n = int((len(y) / SR - first) / beat)
    print(f'{60 / beat:.2f} beats a minute, a beat at {first:.3f} s, {n} beats, {n / a.beats:.2f} cycles of {a.beats}')
    harmonic, _ = librosa.effects.hpss(librosa.resample(y, orig_sr=SR, target_sr=16000), margin=2)
    chroma = librosa.feature.chroma_cqt(y=harmonic, sr=16000, hop_length=512)
    at = lambda i: int((first + i * beat / 2) * 31.25)
    b = np.array([chroma[:, at(i):max(at(i) + 1, at(i + 1))].mean(1) for i in range(2 * n)])
    b -= b.mean(0)
    print('repeat strength by cycle length:',
          {k: round(float((b[:-2 * k] * b[2 * k:]).sum() / (b ** 2).sum()), 2) for k in range(6, 19) if k < n})
    print('time of each row, then the loudness of its beats:')
    for row in range(0, n, a.beats):
        loud = [y[int((first + i * beat) * SR):int((first + (i + .5) * beat) * SR)] for i in range(row, min(n, row + a.beats))]
        print(f'{first + row * beat:8.3f}  ' + ' '.join(f'{100 * np.sqrt((x ** 2).mean()):4.1f}' for x in loud))
    print('If the voice seems to start half a beat late in every row, the beats above are the off-beats.')


def make(a):
    y = read(a.file)
    beat, sam = fit(attacks(y), a.bpm, a.sam)
    even, beats = 60 / a.bpm, a.cycles * a.beats
    size = int(round((beats * even + .65) * SR))
    pos = ((np.arange(size) / SR - .3) * beat / even + sam) * SR
    whole = np.floor(pos).astype(int)
    part, out = pos - whole, np.zeros(size)
    for j in range(-7, 9):                                    # windowed sinc: a hair of resampling evens out the beat
        k, x = whole + j, part - j
        ok = (k >= 0) & (k < len(y))
        out[ok] += (y[k[ok]] * np.sinc(x[ok]) * np.cos(np.pi * x[ok] / 17) ** 2)
    music = out[int(.3 * SR):]
    out *= .1 / np.sqrt(np.mean(music[np.abs(music) > 1e-3] ** 2))
    if np.abs(out).max() > .9:
        out = np.tanh(out / .95) * .95
    have = (len(y) / SR - sam) / beat
    end = min(size, int((min(have * even, beats * even + .35) + .3) * SR) - 10)
    fade = int(.15 * SR)
    out[:4800] *= np.linspace(0, 1, 4800)
    out[end - fade:end] *= np.linspace(1, 0, fade)
    out[end:] = 0
    lead, x = np.zeros(int(.8 * SR)), np.arange(-40, 41)
    lead[4760:4841] = .8 * np.exp(-(x / 6) ** 2)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame',
                    '-b:a', '96k', '-map_metadata', '-1', a.out],
                   input=np.concatenate([lead, out]).astype(np.float32).tobytes(), check=True)
    print(f'{a.out}: sam at {sam:.3f} s, {60 / beat:.3f} beats a minute made {a.bpm}, music for {have:.1f} of {beats} beats')
    if have < beats - 1:
        print(f'Add music:{int(have)} to its line in padhants.js, so the tabla fills in the rest.')


p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
s = p.add_subparsers(required=True)
q = s.add_parser('look')
q.add_argument('file')
q.add_argument('--beats', type=int, required=True)
q.add_argument('--bpm', type=float)
q.set_defaults(run=look)
q = s.add_parser('make')
q.add_argument('file')
q.add_argument('--beats', type=int, required=True)
q.add_argument('--bpm', type=int, required=True)
q.add_argument('--sam', type=float, required=True)
q.add_argument('--cycles', type=int, required=True)
q.add_argument('--out', required=True)
q.set_defaults(run=make)
a = p.parse_args()
a.run(a)
