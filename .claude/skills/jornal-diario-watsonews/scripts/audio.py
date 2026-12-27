# uso, na pasta de trabalho: audio.py <area>
import sys,json,re,subprocess,wave,numpy as np
A=sys.argv[1]; T=json.load(open('tempo.json'))[A]; SR=48000; N=int(T['end']*SR); rng=np.random.default_rng(3)
def ff(b,*a): return subprocess.run(['ffmpeg','-hide_banner',*a],input=b,capture_output=True)
SRC={}
vz=np.zeros(N,np.float32); fala=np.zeros(N,np.float32)
for r in T['rows']:
    if r['n'] not in SRC: SRC[r['n']]=np.frombuffer(ff(None,'-v','error','-i',f"voz/{A}-{r['n']}.wav",'-ar','48000','-ac','1','-f','f32le','-').stdout,np.float32)
    s=SRC[r['n']][int(r['b']*SR):int(r['e']*SR)].copy()
    I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',ff(s.tobytes(),'-f','f32le','-ar','48000','-ac','1','-i','-','-af','apad=pad_dur=0.5,ebur128','-f','null','-').stderr.decode())[-1])
    f=int(.008*SR); s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f); i=int(r['at']*SR); s=s[:N-i]; vz[i:i+len(s)]+=s*10**((-16-I)/20); fala[i:i+len(s)]=1
mu=np.zeros((N,2),np.float32); hz=lambda m:440*2**((m-69)/12)
def nota(at,d,m,v,tipo,pan=.5):
    n=int((d+.5)*SR); i=int(at*SR)
    if i>=N: return
    t=np.arange(n)/SR; f=hz(m)
    if tipo=='pad': x=(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*1.004*t)+.25*np.sin(4*np.pi*f*t))*np.minimum(1,t/.5)*np.minimum(1,np.maximum(0,(d+.5-t)/.5))
    elif tipo=='pl': x=(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t/.004)
    else: x=np.tanh(1.5*np.sin(2*np.pi*f*t))*np.exp(-t*2.2)*np.minimum(1,t/.01)
    x=x[:N-i]*v; mu[i:i+len(x),0]+=x*(1-pan)*1.4; mu[i:i+len(x),1]+=x*pan*1.4
def ruido(at,d,v,k,sobe=False):
    i=int(at*SR); n=int(d*SR); x=rng.normal(size=n); x=np.convolve(x,np.ones(k)/k,'same')*k**.5; e=np.linspace(0,1,n)**2 if sobe else np.exp(-np.linspace(0,7,n)); x=(x*e*v)[:max(0,N-i)]; mu[i:i+len(x)]+=x[:,None]
CH=[[57,60,64,69],[53,57,60,65],[55,59,62,67],[52,55,59,64]]; RT=[45,41,43,40]; B=60/(84 if A=='politica' else 104); som=A=='politica'
b=0
while b*4*B<T['end']:
    c=b%4; t0=b*4*B
    for m in CH[c][:3]: nota(t0,4*B-.1,m,.05 if som else .035,'pad')
    nota(t0,1.4*B,RT[c],.16,'bx')
    if not som:
        nota(t0+2*B,1*B,RT[c],.13,'bx')
        for q in range(8): nota(t0+q*B/2,.2,CH[c][[0,2,1,3,2,3,1,2][q]]+12,.055,'pl',.3+.4*(q%2))
        for q in range(4): ruido(t0+(q+.5)*B,.05,.03,2)
    else:
        for q in(0,2): nota(t0+q*B,.4,CH[c][q]+12,.045,'pl',.4+.1*q)
    b+=1
for r in T['rows']:
    if r['bloco'] in('passagem','abertura'):
        ruido(max(0,r['ini']-.28),.3,.10 if som else .16,9,True)
        for k,m in enumerate([69,76,81] if not som else [57,64]): nota(r['ini']+.02+k*.09,.7,m,.12,'pl')
        nota(r['ini']+.02,.5,33,.3,'bx')
    elif r['bloco']!='fechamento': nota(r['ini']+.02,.12,84,.035,'pl')
# abaixa a trilha durante a fala
k=int(.18*SR); g=np.convolve(fala,np.ones(k)/k,'same'); mu*=(1-.62*g)[:,None]*.8; f=int(1.4*SR); mu[-f:]*=np.linspace(1,0,f)[:,None]
o=(mu+vz[:,None]).astype(np.float32)
p=ff(o.tobytes(),'-v','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-af','loudnorm=I=-14:TP=-1.2:LRA=9,alimiter=limit=0.87:level=false','-ar','48000','-c:a','pcm_s16le',f'{A}-audio.wav'); print(A,p.stderr.decode()[-200:],re.findall(r'(?:I:|Peak:)\s+\S+ \S+',ff(None,'-i',f'{A}-audio.wav','-af','ebur128=peak=true','-f','null','-').stderr.decode())[-2:], 'fala/trilha dB',round(20*np.log10(np.sqrt((vz[fala>0]**2).mean())/np.sqrt((mu[fala>0]**2).mean())),1))
