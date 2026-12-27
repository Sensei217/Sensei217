# Mezcla: canción (alargada a 52 tiempos) + efectos de cues.py -> a.wav
import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import json,subprocess,wave,numpy as np
sr=48000;B=.48;N=25*sr;R='node_modules/@fastmotion/sfx/'
m=json.load(open(R+'sounds.json'));L=m if isinstance(m,list) else next(v for v in m.values() if isinstance(v,(list,dict)) and len(v)>50)
M={e['id']:e for e in L};C={}
def load(i):
    if i not in C:C[i]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',R+M[i]['file'],'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').reshape(-1,2)
    return C[i]
bus=np.zeros((N,2));log=[]
def sy(i):
    s=M[i].get('sync');return s.get('at',0) if isinstance(s,dict) else 0
UP={}
def cue(i,b,db=0,pan=0,mx=None,start=False,why=''):
    db+=UP.get(why,0)
    x=load(i).copy()
    if mx:
        n=int(mx*sr);x=x[:n];f=min(len(x),int(.05*sr));x[-f:]*=np.linspace(1,0,f)[:,None]
    x*=10**(db/20)*np.array([1-max(0,pan),1+min(0,pan)]);t=b*B-(0 if start else sy(i));k=int(round(t*sr))
    if k<0:x=x[-k:];k=0
    x=x[:max(0,N-k)];bus[k:k+len(x)]+=x;log.append((round(b*B,3),i,why))
exec(open('cues.py').read())
pl=[4,4,2,2,2,2, 2,2,2,2,2,2,1,3,1,2,1, 4,4,8]
for i,b in enumerate(np.cumsum(pl)[:-1]):
    if b not in(36,40):cue('whoosh-fast-soft' if b>=16 else 'whoosh-fast-medium',float(b),0 if b<16 else -1,(-1)**i*.35,why='corte')
# canción
import subprocess as sp;sp.run('ffmpeg -v error -y -i recursos/cancion.mp3 -ac 2 -ar 48000 cancion.wav'.split(),check=True)
w=wave.open('cancion.wav');S=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2)/32768
st=int(8.664625*sr)-int(16*B*sr);# tiempos 0-24 tal cual; en el 24 vuelve al 16 (repite 8 tiempos del primer drop) y sigue
cut=int(24*B*sr);bk=int(8*B*sr);mu=S[st:st+N].copy();mu[cut:]=S[st+cut-bk:st+N-bk];xf=480;q=np.linspace(0,1,xf)[:,None];mu[cut-xf:cut]=S[st+cut-xf:st+cut]*np.sqrt(1-q)+S[st+cut-bk-xf:st+cut-bk]*np.sqrt(q)
t=np.arange(N)/sr
g=np.interp(t,[0,14*B,16*B-.03,16*B,36*B,36*B+.02,40*B-.03,40*B],[1.35,1.35,1.2,.82,.82,1.3,1.3,.9]);mu*=g[:,None]
j=int(50*B*sr);seg=mu[j:];F=np.fft.rfft(seg,axis=0);fq=np.fft.rfftfreq(len(seg),1/sr);dk=np.fft.irfft(F/(1+(fq/420)**4)[:,None],len(seg),axis=0);x=np.clip(np.arange(len(seg))/(.12*sr),0,1)[:,None];mu[j:]=(seg*(1-x)+dk*x)*np.linspace(1,.5,len(seg))[:,None]
# la canción cede hasta 5 dB cuando suena un efecto
bl=240;e=np.sqrt((bus[:N//bl*bl].reshape(-1,bl,2)**2).mean((1,2)));o=np.zeros_like(e);v=0
for i,a in enumerate(e):v=max(a,v*.93);o[i]=v
duck=10**(-5*np.clip(o/.12,0,1)/20);duck=np.interp(np.arange(N)/bl,np.arange(len(duck)),duck);mu*=duck[:,None]
sf=bus*1.35;mix=(mu+sf)*.6
r=[]
for tt,i,wy in log:
    a=int(tt*sr);k=slice(max(0,a-480),a+3840);r.append(20*np.log10((abs(sf[k]).max()+1e-6)/(abs(mu[k]).max()+1e-6)))
by={}
for (tt,i,wy),d in zip(log,r):by.setdefault(wy,[]).append(d)
print(len(log),'efectos; pico efecto vs música (dB):',{k:round(float(np.mean(v)),1) for k,v in by.items()});print('fuera de -5..+8:',{k:round(float(np.mean(v)),1) for k,v in by.items() if not -5<=np.mean(v)<=8})
mix[:96]*=np.linspace(0,1,96)[:,None];mix[-480:]*=np.linspace(1,0,480)[:,None]
mix=np.where(abs(mix)>.6,np.sign(mix)*(.6+.3*np.tanh((abs(mix)-.6)/.3)),mix)
w=wave.open('a.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype('<i2').tobytes())

