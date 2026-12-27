# uso, na pasta de trabalho (roteiro-<area>.json e <area>.md com as notas): checar.py tech
import json,sys,re
P={'tech':'Lestrade','politica':'Mycroft','ia':'Sra. Hudson'}
for a in sys.argv[1:] or P:
    r=json.load(open(f'roteiro-{a}.json')); L=r['linhas']; md=open(f'{a}.md').read()
    w=sum(len(l['fala'].split()) for l in L); t=w/2.2+.3*len(L); e=[]
    if not 95<=t<=115.5: e.append('fora de 95-115 s')
    if len(L)>24: e.append('mais de 24 linhas')
    B=[l['bloco'] for l in L]
    for i,l in enumerate(L):
        n=len(l['fala'].split())
        if n>22: e.append(f'linha {i+1}: {n} palavras')
        if l['quem'] not in('Dr. Watson',P[a]): e.append(f'linha {i+1}: quem')
        if not re.match(r'(MESA|TELA CHEIA|VINHETA)',l['tela']): e.append(f'linha {i+1}: tela sem enquadramento')
        for x in l['ids']:
            if x not in md: e.append(f'id inexistente {x}')
        if i and l['bloco']!=B[i-1] and l['bloco'] in('principal2','principal3','giro') and B[i-1]!='passagem': e.append(f'linha {i+1}: sem passagem')
    print(a,w,'palavras',round(t),'s',len(L),'linhas',e or 'OK')
