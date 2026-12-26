# script.json -> voice.wav + timing.json
import json,glob,sys,numpy as np
from scipy.io import wavfile
from piper import PiperVoice,SynthesisConfig
v=PiperVoice.load(glob.glob('stimme/vits*thorsten-high/*.onnx')[0]); sr=v.config.sample_rate
out=[np.zeros(int(.25*sr))]; t=.25; T=[]
for sc,txt,pause in json.load(open("folgen/"+sys.argv[1]+"/script.json")):
    np.random.seed(1)
    a=np.concatenate([c.audio_float_array for c in v.synthesize(txt,SynthesisConfig(length_scale=.98,noise_scale=.6,noise_w_scale=.75))])
    i=np.where(abs(a)>.012)[0]; a=a[max(0,i[0]-300):i[-1]+900]
    d=len(a)/sr; T.append(dict(scene=sc,text=txt,start=round(t,3),end=round(t+d,3)))
    out+= [a,np.zeros(int(pause*sr))]; t+=d+int(pause*sr)/sr
w=np.concatenate(out); w/=abs(w).max(); wavfile.write("folgen/"+sys.argv[1]+"/voice.wav",sr,(w*32000).astype('int16'))
json.dump(T,open("folgen/"+sys.argv[1]+"/timing.json",'w'),ensure_ascii=False,indent=0)
for x in T: print(x['start'],x['end'],x['scene'],x['text'])
print('total',t)
print(v.phonemize("Tick Tock. U S A. Achillessehne. Gabelapfel. Kängurus auf ein Laufband."))
