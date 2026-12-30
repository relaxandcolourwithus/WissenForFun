# python3 mix.py <folge>: Stimme + eigene Musik + Geräusche -> fertig.mp4
import sys,json,numpy as np,subprocess,re
from scipy.io import wavfile
from scipy.signal import resample_poly,butter,sosfilt
D='folgen/'+sys.argv[1]; SR=44100; T=json.load(open(D+'/timing.json')); N=int((T[-1]['end']+1.2)*SR)
def tm(x):
    if not isinstance(x,str): return x
    m=re.match(r'(\d+)([+-][\d.]+)$',x); return T[int(m[1])]['start']+float(m[2])
def add(b,s,t,v=1):
    i=max(0,int(t*SR)); s=s[:max(0,N-i)]; b[i:i+len(s)]+=s*v
tt=lambda d:np.arange(int(d*SR))/SR
sr,v=wavfile.read(D+'/voice.wav'); v=resample_poly(v/32768,SR,sr); vo=np.zeros(N); add(vo,v,0)
vo=sosfilt(butter(2,80,'hp',fs=SR,output='sos'),vo)
mu=np.zeros(N); rng=np.random.default_rng(3); bpm=104; b=60/bpm
def pluck(f,d=.5): x=tt(d); return (np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x)*np.exp(-x*9)+.12*np.sin(8*np.pi*f*x)*np.exp(-x*25))*np.exp(-x*7)*np.minimum(1,x*300)
def bass(f): x=tt(.42); return np.sin(2*np.pi*f*x)*np.exp(-x*5)*np.minimum(1,x*150)
hz=lambda n:440*2**((n-69)/12); ch=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]
pat=[0,2,1,3,2,1,3,2]; k=0; t=0
while t<N/SR:
    c=ch[(k//8)%4]; add(mu,pluck(hz(c[pat[k%8]]+12)),t+rng.normal(0,.004),.16 if k%2 else .22)
    if k%4==0: add(mu,bass(hz(c[0]-24 if k%8==0 else c[2]-24)),t,.5)
    if k%4==2: x=tt(.05); add(mu,rng.normal(0,1,len(x))*np.exp(-x*90),t,.05)
    k+=1; t=k*b/2
fx=np.zeros(N); S=json.load(open(D+'/sfx.json'))
for t,g in S['boing']: x=tt(.55); f=150+260*np.exp(-x*3)*(1+.35*np.sin(2*np.pi*13*x)*np.exp(-x*4))*np.minimum(1,x*14); add(fx,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*6)*np.minimum(1,x*200),tm(t),.32*g)
for t,g in S['pop']: x=tt(.09); add(fx,np.sin(2*np.pi*np.cumsum(420+5200*x)/SR)*np.exp(-x*45),tm(t),.26*g)
for t in S['whoosh']:
    x=tt(.42); w=sosfilt(butter(2,[400,2600],'bp',fs=SR,output='sos'),rng.normal(0,1,len(x)))*np.sin(np.pi*x/.42)**2; add(fx,w,tm(t),.16)
for t in S['ding']:
    for i,n in enumerate([72,76,79,84]): add(fx,pluck(hz(n+12),1.2),tm(t)+i*.09,.2)
env=np.convolve(np.abs(vo),np.ones(6000)/6000,'same'); mu*=.42*(1-.5*np.clip(env/.06,0,1)); e=int(1.0*SR); mu[-e:]*=np.linspace(1,0,e)

for t,d in S.get('still',[]): i=int(tm(t)*SR); n=int(d*SR); r=int(.08*SR); h=np.ones(N); h[i:i+n]=.04; mu*=np.convolve(h,np.ones(r)/r,'same')+(np.arange(N)>N-r)*0
m=vo*.9+mu+fx*.8; m=np.tanh(m*1.1)/np.tanh(1.1); wavfile.write(D+'/mix.wav',SR,(m/abs(m).max()*.95*32767).astype('int16'))
if len(sys.argv)<3: subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i',D+'/stumm.mp4','-i',D+'/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','44100','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',D+'/fertig.mp4'])
