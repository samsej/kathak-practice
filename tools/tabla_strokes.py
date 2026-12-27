# Makes tabla.wav, the seven strokes of the theka tabla, from the public domain (CC0) recordings of dio_333 on freesound.org,
# as packed in the Ubuntu package sonic-pi-samples (apt-get download sonic-pi-samples; dpkg-deb -x ... x).
#   python3 tools/tabla_strokes.py <folder with tabla_*.flac>      prints the line CUTS for sound.js. Needs ffmpeg, numpy, scipy
import numpy as np, wave, json, subprocess, sys, pathlib
from scipy.signal import resample_poly, butter, sosfiltfilt
R=44100; O=32000
def raw(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{sys.argv[1]}/tabla_{n}.flac','-ar',str(R),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float); m=abs(x).max()
    on=np.argmax(abs(x)>.06*m); x=x[max(0,on-int(.0008*R)):]           # every stroke begins at once
    return x/m
def shape(x,sec,fade,decay=None,hp=0):
    n=int(sec*R); x=np.pad(x,(0,max(0,n-len(x))))[:n].copy(); t=np.arange(n)/R
    if hp: x=sosfiltfilt(butter(2,hp,'high',fs=R,output='sos'),np.pad(x,(2000,2000)))[2000:-2000]
    if decay: x*=np.exp(-np.maximum(0,t-decay[0])/decay[1])
    k=np.clip((n/R-t)/fade,0,1); x*=.5-.5*np.cos(np.pi*k)               # and dies away to nothing
    r=int(.0006*R); x[:r]*=np.linspace(0,1,r)
    return x
k2,k3=raw('ke2'),raw('ke3'); n=max(len(k2),len(k3)); ke=np.zeros(n); f=lambda x,s:x*(.5+.5*np.cos(np.pi*np.clip(np.arange(len(x))/R/s,0,1)))
ke[:len(k2)]+=f(k2,.038); ke[:len(k3)]+=.7*k3
S={'na':shape(raw('na'),.7,.3,hp=60),'tin':shape(raw('na_o'),1.1,.5,(.1,.35),hp=60),'tu':shape(raw('tun2'),1.3,.6,(.1,.4),hp=60),
 'te':shape(raw('te_m'),.14,.07,hp=70),'re':shape(raw('te1'),.14,.07,hp=70),'ke':shape(ke,.078,.05,hp=40),'ge':shape(raw('ghe3'),1.3,.6,(.12,.3),hp=35)}
out=[];at={};p=0
for k,x in S.items():
    y=resample_poly(x,O//100,R//100); y=y/abs(y).max()*.98; at[k]=[p,len(y)]; p+=len(y); out.append(y)
d=(np.concatenate(out)*32767).round().astype('<i2')
w=wave.open(str(pathlib.Path(__file__).parent.parent/'tabla.wav'),'wb'); w.setnchannels(1);w.setsampwidth(2);w.setframerate(O);w.writeframes(d.tobytes());w.close()
print(json.dumps(at),len(d)*2)
