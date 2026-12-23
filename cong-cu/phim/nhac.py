# Nhạc nền tự tổng hợp (bass gảy, chuông gõ, chổi trống, 120 nhịp/phút) + tiếng động + lời đọc
# Dùng: python3 nhac.py <mã phim>   (đọc du-lieu/<mã>/moc.json và vN.wav, ghi du-lieu/<mã>/mix.wav)
import sys,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=44100; MA=sys.argv[1]; G=f'du-lieu/{MA}/'; DOI=[0,2,-2,3,-1][sum(map(ord,MA))%5]; E=json.load(open(G+'moc.json')); D=E['dur']; N=int(D*SR); r=np.random.default_rng(5); B=.5
T=lambda d:np.arange(int(d*SR))/SR
def f(x,a,b,k='band'): return sosfilt(butter(2,[a,b] if k=='band' else a,k,fs=SR,output='sos'),x)
nz=lambda d:r.standard_normal(int(d*SR)); nm=lambda x:x/max(1e-9,abs(x).max())
def add(b,x,t,g):
    i=int(t*SR)
    if i<N: n=min(len(x),N-i); b[i:i+n]+=x[:n]*g
hz=lambda m:440*2**((m-69)/12)
def bass(m,d=.46): t=T(d);F=hz(m); return nm(sum(np.sin(2*np.pi*F*k*t)*np.exp(-t*(3+2.5*k))/k for k in(1,2,3,4)))*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.05)
def vib(m,d=1.6): t=T(d);F=hz(m); return (np.sin(2*np.pi*F*t)*np.exp(-t*2.4)+.25*np.sin(2*np.pi*4*F*t)*np.exp(-t*9))*(1+.22*np.sin(2*np.pi*5.2*t))*np.minimum(1,t/.003)
def choi(d=.12): t=T(d); return nm(f(nz(d),3500,9500))*np.exp(-t*30)
mu=np.zeros(N); fx=np.zeros(N); vo=np.zeros(N)
# DOI: mỗi phim lên hoặc xuống vài nửa cung cho đỡ giống nhau
CH=[(48,[60,64,67,71]),(45,[60,64,67,69]),(50,[60,62,65,69]),(43,[59,62,65,71])]
ME=[76,None,79,76,74,None,72,None,74,None,77,74,71,None,74,None]
bars=int(D/(4*B))+1
for b in range(bars):
    ro,ch=CH[b%4]; nx=CH[(b+1)%4][0]; wk=[ro,ro+4 if b%4 in(0,3) else ro+3,ro+7,nx+(1 if nx<ro else -1)]
    for q in range(4):
        t=(b*4+q)*B; add(mu,bass(wk[q]+DOI),t,.34)
        add(mu,choi(),t,.05 if q%2==0 else .11); add(mu,choi(.07),t+B*.66,.05)
        if q in(1,3):
            for m in ch: add(mu,vib(m+DOI,.7),t+(B*.66 if q==3 else 0),.028)
    if b%8>=4 or b<2 or b>=bars-3:
        for k in range(8):
            m=ME[(b%2)*8+k]
            if m: add(mu,vib(m+DOI),(b*4+k//2)*B+(B*.66 if k%2 else 0),.075)
def whoosh(d=.42): t=T(d); return nm(f(nz(d),500,3800))*np.sin(np.pi*t/d)**2
def pop(p=0): d=.12;t=T(d);F=np.linspace(420,880,len(t))*2**(p*2/12); return np.sin(2*np.pi*np.cumsum(F)/SR)*np.exp(-t*32)
def dau(): d=.3;t=T(d); return nm(np.sin(2*np.pi*(130*t-90*t*t))*np.exp(-t*22)+f(nz(d),200,1800)*np.exp(-t*60)*.5)
def giay(d=.32): t=T(d); return nm(f(nz(d),1800,8000))*np.sin(np.pi*t/d)**2
def but(d=.7): t=T(d); return nm(f(nz(d),2200,7000))*(.4+.6*abs(np.sin(2*np.pi*8*t)))*np.sin(np.pi*t/d)
def chuong(): x=vib(84,1.4); y=vib(88,1.2)*.8; o=int(.09*SR); n=min(len(y),len(x)-o); x[o:o+n]+=y[:n]; return nm(x)
def khoa(): x=np.zeros(int(.2*SR)); c=nm(f(nz(.04),1500,6000))*np.exp(-T(.04)*120); x[:len(c)]+=c; o=int(.07*SR); x[o:o+len(c)]+=c*.8; return x
def tich(p): return vib(79+[0,2,4,5,7][p%5],.5)
env=np.zeros(N)
for e in E['ev']:
    k,t,p=e['type'],e['t'],e.get('p',0)
    if k=='vo':
        y,sr=sf.read(f"{G}{e['id']}.wav"); y=resample_poly(y,SR,sr); y=f(y,75,0,'high'); y=np.tanh(nm(y)*1.5)/np.tanh(1.5); add(vo,y,t,.8); i=int(t*SR); env[i:i+len(y)]=1
    else: add(fx,{'whoosh':whoosh,'iris':whoosh,'pop':lambda:pop(p),'dau':dau,'giay':giay,'but':but,'chuong':chuong,'khoa':khoa,'tich':lambda:tich(p)}[k](),t,{'whoosh':.16,'iris':.13,'pop':.26,'dau':.6,'giay':.16,'but':.1,'chuong':.2,'khoa':.4,'tich':.22}[k])
w=int(.18*SR); env=np.convolve(env,np.ones(w)/w,'same'); mu*=1-env*.62
fade=np.ones(N); n=int(1.2*SR); fade[-n:]=np.linspace(1,0,n); n=int(.05*SR); fade[:n]=np.linspace(0,1,n)
m=(mu*.75+fx)*fade+vo; m=np.tanh(m*1.05); sf.write(G+'mix.wav',m.astype('float32'),SR); print(abs(m).max(),D)
