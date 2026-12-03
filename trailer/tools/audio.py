#!/usr/bin/env python3
"""트레일러 사운드: 게임 배경음 편집 + 효과음 합성 → build/trailer_audio.wav (48kHz 스테레오, 30초)
배경음은 assets/music 의 실제 게임 음악을 구간별로 잘라 이어 붙이고, 효과음은 numpy로 직접 합성한다.
"""
import numpy as np, subprocess, wave, os
R=48000; DUR=30.0; N=int(R*DUR)
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MUS=os.path.join(ROOT,'..','assets','music')
rng=np.random.default_rng(7)

def load(name):
    raw=subprocess.run(['ffmpeg','-v','error','-i',os.path.join(MUS,name),'-f','s16le','-ac','2','-ar',str(R),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.int16).reshape(-1,2).astype(np.float32)/32768
def env(n,a,d):  # a,d: 샘플 수
    e=np.ones(n,np.float32)
    if a>0:e[:a]=np.linspace(0,1,a)
    if d>0:e[-d:]*=np.linspace(1,0,d)
    return e
def lp(x,fc):  # 1차 저역통과
    a=np.exp(-2*np.pi*fc/R);y=np.empty_like(x);s=0.0
    # 벡터화가 어려워 블록 단위 근사
    for i in range(len(x)):s=a*s+(1-a)*x[i];y[i]=s
    return y
def lp_fast(x,fc):
    k=max(1,int(R/fc/2));ker=np.ones(k)/k
    return np.convolve(x,ker,mode='same')
def hp_fast(x,fc):return x-lp_fast(x,fc)

out=np.zeros((N,2),np.float32)
def put(sig,t,gain=1.0,pan=0.0):
    i=int(t*R);sig=np.asarray(sig,np.float32)
    if sig.ndim==1:
        l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4);sig=np.stack([sig*l*1.41,sig*r*1.41],1)
    j=min(N,i+len(sig));
    if j>i:out[i:j]+=sig[:j-i]*gain

# ---------------- 배경음 편집
def seg(track,src0,t0,t1,fi=0.3,fo=0.3,gain=0.55):
    a=load(track);n=int((t1-t0)*R);s=a[int(src0*R):int(src0*R)+n]
    if len(s)<n:s=np.pad(s,((0,n-len(s)),(0,0)))
    e=env(n,int(fi*R),int(fo*R));put(s*e[:,None],t0,gain)
seg('worldmap.mp3',0.0,0.0,9.3,fi=1.2,fo=0.5,gain=0.5)
seg('game_yut.mp3',0.0,9.0,15.25,fi=0.25,fo=0.35,gain=0.5)
seg('game_tteokguk.mp3',0.0,15.0,19.75,fi=0.3,fo=0.3,gain=0.5)
seg('game_jeon.mp3',0.0,19.5,22.06,fi=0.25,fo=0.04,gain=0.52)   # 발각 순간 뚝 끊기
seg('worldmap.mp3',20.0,24.4,30.0,fi=0.6,fo=1.4,gain=0.48)
# 꼬르륵 때 음악 살짝 줄이기
def duck(t0,t1,amt):
    i0,i1=int(t0*R),int(t1*R);n=i1-i0;e=np.ones(n);r=int(.12*R);e[:r]=np.linspace(1,amt,r);e[r:-r]=amt;e[-r:]=np.linspace(amt,1,r);out[i0:i1]*=e[:,None]
duck(12.38,13.6,0.35)
# 슬로모션 구간: 음악을 먹먹하게(저역통과) + 볼륨 다운
i0,i1=int(25.75*R),int(28.6*R)
for c in range(2):
    seg_=out[i0:i1,c].copy();f=lp_fast(seg_,700);w=np.ones(i1-i0);r=int(.35*R);w[:r]=np.linspace(0,1,r);w[-r:]=np.linspace(1,0,r)
    out[i0:i1,c]=seg_*(1-w)+f*w*0.8

# ---------------- 효과음 합성
T=lambda d:np.arange(int(d*R))/R
def noise(d):return rng.standard_normal(int(d*R)).astype(np.float32)
def whoosh(d,f0,f1,gain=1.0):
    x=noise(d);t=T(d);n=len(x);out_=np.zeros(n,np.float32);blk=1024
    for b in range(0,n,blk):
        u=b/n;fc=f0*(f1/f0)**u;out_[b:b+blk]=lp_fast(x[b:b+blk*2],fc)[:len(x[b:b+blk])] if True else 0
    e=np.sin(np.pi*np.clip(t/d,0,1))**1.5;return out_*e*gain
def tone(d,f,dec=8,wave='sin'):
    t=T(d);ph=2*np.pi*np.cumsum(np.broadcast_to(f,t.shape))/R if np.ndim(f) else 2*np.pi*f*t
    s=np.sin(ph) if wave=='sin' else (2*((ph/(2*np.pi))%1)-1)
    return (s*np.exp(-dec*t)).astype(np.float32)
def bell(f,d=1.2):return tone(d,f,4)*0.6+tone(d,f*2.01,6)*0.25+tone(d,f*3.0,9)*0.12
def clack(f=1100):t=T(.12);return (np.sin(2*np.pi*f*t)*np.exp(-45*t)+noise(.12)*np.exp(-80*t)*.4).astype(np.float32)
def pluck(f,d=.35):  # 카플러스-스트롱
    n=int(d*R);p=int(R/f);buf=rng.uniform(-1,1,p);y=np.zeros(n,np.float32)
    for i in range(n):y[i]=buf[i%p];buf[i%p]=0.5*(buf[i%p]+buf[(i+1)%p])*0.996
    return y
def boing(t0,d=.45,f0=180,f1=520):
    t=T(d);f=f0+(f1-f0)*(1-np.exp(-t*9))+40*np.sin(2*np.pi*14*t)*np.exp(-5*t);return tone(d,f,5)

# 바람(0~9초)
w=lp_fast(noise(9.5),500);w2=lp_fast(noise(9.5),2200)*0.15;tt=T(9.5);w=(w*0.9+w2)*(0.5+0.5*np.sin(2*np.pi*tt/3.7))*env(len(tt),int(1.5*R),int(1*R));put(w,0,0.55,-0.2)
# 연 펄럭(2~4초): 짧은 노이즈 탁탁
for k in range(10):put(hp_fast(noise(.05),1500)*np.exp(-60*T(.05)),2.2+k*.19+rng.uniform(0,.05),0.18,0.3)
# 구름/하강 휙 (3.4~6)
put(whoosh(2.2,300,1400,1.0),3.5,0.45,-0.4)
# 소나무 통과 (7.6~9.1)
put(whoosh(1.4,400,3000,1.0),7.6,0.9,0.2);put(hp_fast(noise(1.0),2500)*np.sin(np.pi*T(1.0))**2,7.95,0.35)  # 잎 스치는 사각
# 윷 던지기/떨어짐
put(whoosh(.5,800,2500,1.0),9.5,0.5)
for i,dt in enumerate([0,.06,.12,.18]):put(clack(950+i*120),10.45+dt,0.55,(-0.3+i*0.2))
for i,dt in enumerate([.1,.16]):put(clack(1300),10.45+dt+.08,0.3)
# 환호 점프 + 반짝
for k in range(3):
    for i in range(4):put(boing(0,.25,300+i*60,700+i*80)*0.6,10.62+k*.5+i*.06,0.28,(-0.6+i*0.4))
for i,f in enumerate([1047,1319,1568,2093]):put(bell(f,.8),10.6+i*.07,0.18)
# 꼬르륵
def growl(d,base=85):
    t=T(d);f=base+30*np.sin(2*np.pi*3.1*t)+18*np.sin(2*np.pi*7.3*t+1)+rng.standard_normal(len(t)).cumsum()/R*40
    s=tone(d,f,0,'saw');am=0.55+0.45*np.sin(2*np.pi*11*t)**2;s=lp_fast(s*am,500)
    # 뽀글 거품
    for k in range(int(d*9)):i=int(rng.uniform(0,d-.06)*R);b=tone(.06,np.linspace(250,600,int(.06*R)),30);s[i:i+len(b)]+=b*0.6
    return s*env(len(s),int(.05*R),int(.15*R))
put(growl(.85),12.45,0.9);put(growl(.7,95),13.6,0.75)
# 패닝 휙(부드럽게)
put(whoosh(1.0,250,900,1.0),14.3,0.3,0.6)
# 보글보글
for k in range(36):
    t0=15.0+rng.uniform(0,3.2);f0=rng.uniform(250,450);put(tone(.08,np.linspace(f0,f0*2.3,int(.08*R)),25),t0,0.22,rng.uniform(-.5,.5))
# 지글지글 + 타닥
def sizzle(d,gain):
    x=hp_fast(noise(d),3000);x*=0.6+0.4*np.abs(np.sin(2*np.pi*13*T(d)))
    for k in range(int(d*40)):i=int(rng.uniform(0,d-.01)*R);x[i:i+200]+=noise(200/R)*np.exp(-np.arange(200)/25)*2.5
    return x*env(len(x),int(.1*R),int(.2*R))*gain
put(sizzle(1.6,1.0),18.0,0.32);put(sizzle(2.6,1.0),19.5,0.12)
# 살금살금 피치카토
notes=[392,330,349,294,392,330,262,294]
for i,f in enumerate(notes):put(pluck(f,.3),19.55+i*0.17,0.45,0.3)
# 전 집기 '뽁', 먹기 '냠냠'
put(tone(.09,np.linspace(500,1200,int(.09*R)),20),20.75,0.4)
for k in range(4):put(lp_fast(noise(.07),2500)*np.exp(-30*T(.07)),21.38+k*.13,0.4)
# 발각! (짧은 스팅)
put(bell(1568,.5)+bell(2093,.5),22.12,0.35);put(tone(.25,np.linspace(300,1500,int(.25*R)),6,'saw')*0.3,22.1,0.25)
# 호통
def shout(d):
    t=T(d);f=200+15*np.sin(2*np.pi*6*t);s=(tone(d,f,0,'saw')+tone(d,f*1.5,0,'saw')*0.6+tone(d,f*0.5,0,'saw')*0.5)
    s=np.tanh(s*2.2)*env(len(t),int(.02*R),int(.15*R));return lp_fast(s,2600)
put(shout(.55),22.93,0.42);put(tone(.4,np.linspace(110,40,int(.4*R)),6)*1.2,22.93,0.6)   # 쿵
# 띠용 + 폴짝 + 휙
put(boing(0,.5,160,700),23.55,0.55);put(whoosh(.5,900,4000,1.0),23.62,0.55,0.3)
# 전 상승 휙 + 상승 톤
put(whoosh(1.5,300,3500,1.0),24.5,0.7);put(tone(1.4,np.linspace(300,900,int(1.4*R)),1.2)*0.25,24.55,0.4)
# 슬로모션 진입 '우웅' + 반짝 종소리
put(tone(1.4,np.linspace(220,55,int(1.4*R)),1.5)*0.9,25.85,0.6)
for i,f in enumerate([1319,1760,1568,2093,1760,2349]):put(bell(f,1.6),26.2+i*.32,0.12,(-0.5+i*0.2))
# 빠져나가는 휙 + 로고 징글
put(whoosh(.7,600,3200,1.0),28.25,0.55)
for i,f in enumerate([784,988,1175,1568]):put(bell(f,1.4),28.6+i*.09,0.3,(-0.3+i*0.2))
for f in [523,659,784,1047]:put(bell(f,2.2)*0.9,29.02,0.22)
put(hp_fast(noise(1.2),5000)*np.exp(-3*T(1.2)),28.6,0.12)

# ---------------- 마스터
out=np.tanh(out*1.1)/np.tanh(1.1)
pk=np.abs(out).max();out=out/pk*0.89
out[-int(.3*R):]*=np.linspace(1,0,int(.3*R))[:,None]
os.makedirs(os.path.join(ROOT,'build'),exist_ok=True)
with wave.open(os.path.join(ROOT,'build','trailer_audio.wav'),'wb') as f:
    f.setnchannels(2);f.setsampwidth(2);f.setframerate(R);f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',pk)
