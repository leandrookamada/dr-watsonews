# uso, na pasta de trabalho: render.py <area> folha saida.jpg [t1,t2,...]  |  render.py <area> video saida.mp4
import sys,json,base64,io,subprocess,os,time
from playwright.sync_api import sync_playwright
A=sys.argv[1]; modo=sys.argv[2]
AQUI=os.path.dirname(os.path.abspath(__file__))
T=json.load(open('tempo.json')); FPS=30
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
ff=''.join(f"@font-face{{font-family:'{n}';font-weight:{w};src:url(data:font/woff2;base64,{b64(f'node_modules/@fontsource/{d}/files/{d}-latin-{w}-normal.woff2')})}}" for d,n,w in(('playfair-display','Playfair Display',900),('source-serif-4','Source Serif 4',700),('ibm-plex-mono','IBM Plex Mono',700)))
imgs={n:b64(f'{AQUI}/../assets/{n}.png') for n in('w-parado','w-ok','lestrade','mycroft','sp-hudson')}
js='const DADOS={};'+open(f'{AQUI}/tv.js').read()+"\nconst S9={h:'A checagem completa está no site',ic:['lupa','mon'],s:'watsonews.lkamadas.com.br'};\n"+''.join(open(f'cenas-{a}.js').read() for a in('tech','politica','ia') if os.path.exists(f'cenas-{a}.js'))
html=f"<style>{ff}</style><canvas id=c width=1080 height=1920></canvas><script>{js}</script>"
with sync_playwright() as p:
    x='/opt/pw-browsers/chromium-1243/chrome-linux/chrome'; b=p.chromium.launch(**({'executable_path':x} if os.path.exists(x) else {})); g=b.new_page(); g.on('pageerror',lambda e:print('ERRO',e)); g.set_content(html)
    g.evaluate("""async([I,A,T])=>{for(const f of['900 40px "Playfair Display"','700 40px "Source Serif 4"','700 40px "IBM Plex Mono"'])await document.fonts.load(f,'ãç');for(const n in I){const i=new Image();i.src='data:image/png;base64,'+I[n];await i.decode();TV.img[n]=i;}TV.data=T[A].data;TV.extenso=T[A].extenso;window.V=Object.assign(DADOS[A],T[A]);window.cx=document.getElementById('c').getContext('2d');window.Q=t=>{cx.setTransform(1,0,0,1,0,0);TV.quadro(cx,V,t);return c.toDataURL('image/jpeg',.93).slice(23);};}""",[imgs,A,T])
    n=g.evaluate("[V.d.length,V.rows.length]"); assert n[0]==n[1],n
    if modo=='folha':
        from PIL import Image,ImageDraw
        R=T[A]['rows']; end=T[A]['end']; ts=[]
        if len(sys.argv)>4: ts=[float(v) for v in sys.argv[4].split(',')]
        else:
            for i,r in enumerate(R): z=R[i+1]['ini'] if i+1<len(R) else end; ts.append(z-.35)
        S=[]
        for t in ts: im=Image.open(io.BytesIO(base64.b64decode(g.evaluate('t=>Q(t)',t)))).resize((324,576)); ImageDraw.Draw(im).text((5,5),f'{t:.1f}',fill='red'); S.append(im)
        c=6;M=Image.new('RGB',(c*330,-(-len(S)//c)*582));[M.paste(s,(i%c*330,i//c*582)) for i,s in enumerate(S)]; M.save(sys.argv[3])
    else:
        N=int(T[A]['end']*FPS); f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-i',f'{A}-audio.wav','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',sys.argv[3]],stdin=subprocess.PIPE); t0=time.time()
        for i in range(0,N,15):
            for u in g.evaluate('([a,b,f])=>{const o=[];for(let i=a;i<b;i++)o.push(Q(i/f));return o}',[i,min(N,i+15),FPS]): f.stdin.write(base64.b64decode(u))
        f.stdin.close(); f.wait(); print(A,N,'quadros',round(time.time()-t0),'s')
    b.close()
