# uso, na pasta de trabalho: cortes.py tech politica ia
# le roteiro-<area>.json e voz/<area>-<personagem>.wav; grava tempo.json
# se o corte automatico errar, criar voz/<area>-<personagem>-cortes.json com [[inicio,fim],...]
import json,os,sys,wave,numpy as np
NOME={'Dr. Watson':'watson','Sra. Hudson':'hudson','Lestrade':'lestrade','Mycroft':'mycroft'}
def load(f):
    w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float),w.getframerate()
def gaps(x,R):
    h=R//100; e=np.array([np.abs(x[i:i+h]).max() for i in range(0,len(x)-h,h)]); q=e<450; G=[];s=None
    for i,v in enumerate(list(q)+[False]):
        if v and s is None: s=i
        if not v and s is not None:
            if i-s>=18: G.append((s/100,i/100))
            s=None
    return G,len(e)/100
out=json.load(open('tempo.json')) if os.path.exists('tempo.json') else {}
for a in sys.argv[1:]:
    RT=json.load(open(f'roteiro-{a}.json')); L=RT['linhas']; seg=[None]*len(L)
    for q in dict.fromkeys(l['quem'] for l in L):
        ix=[i for i,l in enumerate(L) if l['quem']==q]; n=NOME[q]; x,R=load(f'voz/{a}-{n}.wav'); G,T=gaps(x,R)
        # numeros por extenso contam pela escrita; endereco vale o que e falado
        ch=[len(L[i]['fala'].replace('watsonews.lkamadas.com.br','watsonews ponto ele camadas ponto com ponto be erre').replace('IAs','i as').replace('IA','i a'))+6*sum(c in '.:?!,' for c in L[i]['fala']) for i in ix]
        st=G[0][1] if G and G[0][0]<.05 else 0; en=G[-1][0] if G and G[-1][1]>T-.1 else T; I=[g for g in G if g[0]>st+.1 and g[1]<en]
        k=(en-st)/sum(ch); m=len(ix); inf=1e9
        P=[(st,st)]+I+[(en,en)]; D=np.full((m+1,len(P)),inf); B={}; D[0][0]=0
        for j in range(1,m+1):
            for p in range(1,len(P)):
                if j==m and p!=len(P)-1: continue
                for r in range(p):
                    if D[j-1][r]>=inf: continue
                    d=P[p][0]-P[r][1]; e=ch[j-1]*k
                    c=D[j-1][r]+((d-e)/(.35+.18*e))**2-3.2*min(.9,P[p][1]-P[p][0])
                    if c<D[j][p]: D[j][p]=c; B[j,p]=r
        p=len(P)-1; s=[]
        for j in range(m,0,-1): r=B[j,p]; s.append((P[r][1],P[p][0])); p=r
        for i,(b,e) in zip(ix,s[::-1]): seg[i]=(n,max(0,round(b-.04,2)),round(e+.06,2))
    for q in dict.fromkeys(l['quem'] for l in L):
        m=f'voz/{a}-{NOME[q]}-cortes.json'
        if os.path.exists(m):
            for i,(b,e) in zip([i for i,l in enumerate(L) if l['quem']==q],json.load(open(m)),strict=True): seg[i]=(NOME[q],b,e)
    t=0;rows=[]
    for i,(l,(n,b,e)) in enumerate(zip(L,seg)):
        lead=.35 if l['bloco'] in('passagem',) else .15; at=round(t+lead,2); d=e-b; gap=.45 if l['bloco']=='passagem' or(i+1<len(L) and L[i+1]['bloco']=='passagem') else .25
        rows.append(dict(i=i+1,n=n,b=b,e=e,at=at,fim=round(at+d,2),ini=round(t,2),bloco=l['bloco'],fala=l['fala'],tela=l['tela'],ver=l['veredito'])); t=at+d+gap
    END=round(t+1.6,2); out[a]=dict(rows=rows,end=END,data=RT['data'],extenso=RT['extenso'])
    print('##',a,'total',END)
    for r in rows: print(r['i'],r['n'],r['b'],r['e'],'| cena',r['ini'],'|',r['fala'][:46])
json.dump(out,open('tempo.json','w'),ensure_ascii=False,indent=1)
