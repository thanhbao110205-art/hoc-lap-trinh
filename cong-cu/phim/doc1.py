# Đọc lời phim bằng VieNeu-TTS (Apache-2.0). Mỗi câu đọc 3 lần, giữ lần máy nghe lại đúng chữ nhất.
import json,sys,re,glob,unicodedata,soundfile as sf,numpy as np,librosa,sherpa_onnx
from vieneu import Vieneu
GIONG='Ngọc Huyền'
import os
d=glob.glob('/home/user/ngoai/nghe/*/')[0]; g=lambda p:sorted(glob.glob(d+p))[0]
R=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=g('encoder*'),decoder=g('decoder*'),joiner=g('joiner*'),tokens=d+'tokens.txt',num_threads=2)
chu=lambda s:re.sub(r'[^\w ]',' ',unicodedata.normalize('NFC',s).lower()).split()
def sai(a,b):
    D=np.arange(len(b)+1)
    for i,x in enumerate(a,1):
        t=D.copy(); D[0]=i
        for j,y in enumerate(b,1): D[j]=min(t[j]+1,D[j-1]+1,t[j-1]+(x!=y))
    return int(D[-1])
v=Vieneu(); NHIP=.95
for MA in [sys.argv[1]]:
    RA=f'du-lieu/{MA}'; D=json.load(open(f'{RA}/dur.json')); CHI=sys.argv[2].split(',')
    for i,_,s in json.load(open(f'{RA}/phim.json'))['loi']:
        if i not in CHI: continue
        tot=None
        for lan in range(6):
            y=np.asarray(v.infer(s,voice=GIONG,temperature=.7),dtype='float32'); z=librosa.resample(y,orig_sr=48000,target_sr=16000)
            t=R.create_stream(); t.accept_waveform(16000,z); R.decode_stream(t); e=sai(chu(s),chu(t.result.text))
            if tot is None or e<tot[0]: tot=(e,y,t.result.text)
            if e==0: break
        y=librosa.effects.time_stretch(tot[1],rate=NHIP,n_fft=1024)          # chậm lại 5 % cho kiểu giảng bài
        k=np.where(abs(y)>.012)[0]; y=y[max(0,k[0]-900):k[-1]+3500]; sf.write(f'{RA}/{i}.wav',y,48000); D[i]=round(len(y)/48000,3)
        print(MA,i,tot[0],D[i],('NÓI: '+s+' | NGHE: '+tot[2]) if tot[0] else '',flush=True)
    json.dump(D,open(f'{RA}/dur.json','w'))
print('XONG')
