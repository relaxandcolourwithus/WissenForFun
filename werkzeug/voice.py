# script.json -> voice.wav + timing.json.  python3 voice.py <folge> 2|4   (2 = männlich lebhaft, 4 = weiblich lebhaft; abwechselnd nehmen)
# Modell: Supertonic 3 (Supertone, OpenRAIL-M). In der Beschreibung nennen: "Stimme: Supertonic"
import json,glob,sys,numpy as np,sherpa_onnx as so
from scipy.io import wavfile
F=sys.argv[1]; SID={'2':5,'4':4}[sys.argv[2]]
D=glob.glob('stimme/sherpa-onnx-supertonic-3*')[0]
v=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(*[f'{D}/{x}' for x in('duration_predictor.int8.onnx','text_encoder.int8.onnx','vector_estimator.int8.onnx','vocoder.int8.onnx','tts.json','unicode_indexer.bin','voice.bin')]),num_threads=2)))
sr=v.sample_rate; out=[np.zeros(int(.25*sr))]; t=.25; T=[]
for sc,txt,pause in json.load(open(f"folgen/{F}/script.json")):
    g=so.GenerationConfig(); g.sid=SID; g.num_steps=16; g.speed=1.08; g.extra={'lang':'de'}
    a=np.array(v.generate(txt,g).samples); a/=abs(a).max()
    i=np.where(abs(a)>.02)[0]; a=a[max(0,i[0]-600):i[-1]+1800]
    # gleiche Lautheit je Satz, weiche Ränder
    a*=.12/np.sqrt((a[abs(a)>.02]**2).mean()); n=300; a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n)
    d=len(a)/sr; T.append(dict(scene=sc,text=txt,start=round(t,3),end=round(t+d,3)))
    out+=[a,np.zeros(int(pause*sr))]; t+=d+int(pause*sr)/sr
w=np.concatenate(out); w/=abs(w).max(); wavfile.write(f"folgen/{F}/voice.wav",sr,(w*32000).astype('int16'))
json.dump(T,open(f"folgen/{F}/timing.json",'w'),ensure_ascii=False,indent=0)
for x in T: print(x['start'],x['end'],x['scene'],x['text'])
print('total',t)
