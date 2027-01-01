# python3 asr.py <folge>: jeden Satz per Spracherkennung gegenlesen (Modell: stimme/sherpa-onnx-whisper-small)
import sys,json,sherpa_onnx as so,numpy as np
from scipy.io import wavfile
M='stimme/sherpa-onnx-whisper-small/small-'
r=so.OfflineRecognizer.from_whisper(encoder=M+'encoder.int8.onnx',decoder=M+'decoder.int8.onnx',tokens=M+'tokens.txt',language='de',num_threads=2)
for F in sys.argv[1:]:
    sr,w=wavfile.read(f'folgen/{F}/voice.wav')
    for x in json.load(open(f'folgen/{F}/timing.json')):
        s=r.create_stream(); s.accept_waveform(sr,w[int(x['start']*sr):int(x['end']*sr)].astype('float32')/32768); r.decode_stream(s); print(x['text'],'=>',s.result.text)
