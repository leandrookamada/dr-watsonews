'use strict';
const TV={};
TV.C={k:'#1b1a17',r:'#a3262a',g:'#e0ab35',b:'#8a5a3b',t:'#d9bf94',w:'#fffaf0',n:'#2f7a47',p:'#2f6f78',s:'#b9b4a8',d:'#5b564d',l:'#a9d3e6',o:'#eab98f',u:'#6b4763'};
TV.AREA={tech:{cor:'#23545c',nome:'TECNOLOGIA',prop:['mon','fone','card']},politica:{cor:'#7a5a1e',nome:'POLÍTICA',prop:['trib','doc','pasta']},ia:{cor:'#5a3a52',nome:'INTELIGÊNCIA ARTIFICIAL',prop:['janela','cursor','boletim']}};
TV.WHO={watson:['Dr. Watson','#f2c14e','#1b1a17','w-parado',290],lestrade:['Lestrade','#a3262a','#fffaf0','lestrade',790],mycroft:['Mycroft','#23545c','#fffaf0','mycroft',790],hudson:['Sra. Hudson','#6b4763','#fffaf0','sp-hudson',790]};
const L3=(y,w)=>`d 7 ${y} ${w||10} 1;`;
TV.I={
hosp:'w 3 8 18 15;s 3 8 18 1;w 8 1 8 8;r 11 2 2 6;r 9 4 6 2;l 5 11 3 3;l 16 11 3 3;l 5 17 3 3;l 16 17 3 3;b 10 15 4 8',
clip:'b 4 3 16 20;w 6 6 12 15;s 9 1 6 4;d 8 9 8 1;d 8 12 6 1;d 8 15 8 1;d 8 18 5 1',
monoff:'d 1 3 22 14;k 3 5 18 10;s 10 17 4 3;s 6 20 12 2',mon:'d 1 3 22 14;w 3 5 18 10;p 3 5 18 2;d 5 9 9 1;d 5 12 12 1;s 10 17 4 3;s 6 20 12 2',
pipe:'s 0 10 9 6;s 15 10 9 6;d 8 9 8 8;r 6 3 12 3;d 11 6 2 3;l 18 18 2 3;l 21 20 2 3',
ficha:'w 3 1 18 22;p 3 1 18 4;o 5 7 6 6;b 5 7 6 2;d 13 8 6 1;d 13 11 5 1;d 5 15 14 1;d 5 18 11 1',
pill:'r 2 8 10 8;w 12 8 10 8;t 4 10 6 1',
loja:'w 1 3 22 18;r 1 3 22 4;w 3 4 1 2;w 5 4 1 2;d 5 9 3 1;d 7 10 1 5;d 8 10 9 1;d 8 12 9 1;d 8 14 8 1;d 9 17 2 2;d 14 17 2 2',
card:'n 1 5 22 15;g 4 9 5 4;k 1 15 22 2',cardv:'n 1 4 22 16;k 1 6 22 4;w 3 12 12 5;g 16 12 5 5;k 17 14 1 1;k 19 14 1 1',
lupa:'g 5 1 9 2;g 3 3 2 9;g 14 3 2 9;g 5 12 9 2;l 5 3 9 9;w 6 4 3 2;b 15 14 3 3;b 17 16 3 3;b 19 18 3 4',
extrato:'w 4 1 16 22;d 7 4 10 1;d 7 7 7 1;d 7 10 10 1;r 7 13 10 2;d 7 17 7 1;d 7 20 9 1',
fone:'d 6 1 12 22;l 8 3 8 15;w 11 20 2 1;n 9 6 6 6;w 10 8 4 2',
flor:'r 9 1 6 6;r 3 6 6 6;r 15 6 6 6;r 9 11 6 5;g 9 6 6 6;n 11 16 2 7;n 6 18 5 2;n 13 20 5 2',
casa:'t 4 11 16 12;b 10 2 4 2;b 8 4 8 2;b 5 6 14 2;b 2 8 20 3;d 10 16 4 7;l 5 13 4 4;l 15 13 4 4',
pin:'r 7 1 10 9;r 8 10 8 3;r 9 13 6 3;r 10 16 4 3;r 11 19 2 4;w 10 4 4 4',
cal:'w 2 4 20 19;r 2 4 20 5;s 6 1 2 5;s 16 1 2 5;d 5 12 3 2;d 11 12 3 2;d 17 12 3 2;d 5 17 3 2;d 11 17 3 2',
trib:'t 10 1 4 2;t 7 3 10 2;t 3 5 18 3;w 4 8 4 11;w 10 8 4 11;w 16 8 4 11;s 3 19 18 2;s 1 21 22 2',
pasta:'g 2 4 9 4;w 5 6 15 5;g 2 8 20 14;t 7 13 10 4',
doc:'w 4 1 16 22;d 7 5 10 1;d 7 8 10 1;d 7 11 7 1;d 7 14 10 1;r 7 18 5 2',
cad:'p 2 3 3 12;p 2 12 8 3;d 2 15 2 8;d 8 15 2 8;r 19 3 3 12;r 14 12 8 3;d 14 15 2 8;d 20 15 2 8',
trator:'l 5 3 7 7;n 4 1 9 2;n 11 9 11 6;d 18 4 2 5;d 1 11 11 11;s 4 14 5 5;d 16 15 7 7;s 18 17 3 3',
aviao:'w 10 1 4 22;w 1 9 22 5;w 6 19 12 2;l 11 4 2 3;s 1 12 22 1',
cursor:'w 5 1 2 17;w 7 3 2 14;w 9 5 2 12;w 11 7 2 12;w 13 9 2 6;w 15 11 2 4;w 12 17 3 5',
janela:'w 1 2 22 20;p 1 2 22 4;w 3 3 1 2;w 5 3 1 2;s 3 8 8 5;n 13 8 8 5;s 3 15 8 5;s 13 15 8 5',
boletim:'w 3 1 18 22;d 6 4 12 1;d 6 7 8 1;p 6 15 3 5;n 11 11 3 9;r 16 13 3 7',
desp:'b 0 9 24 2;b 0 21 24 2;r 2 3 6 6;g 10 2 4 7;n 17 4 5 5;t 2 14 6 7;r 10 15 5 6;g 17 13 5 8',
prato:'w 8 4 8 16;w 6 6 12 12;w 5 8 14 8;s 9 8 6 8;s 8 9 8 6;s 0 4 1 6;s 2 4 1 6;s 0 9 3 2;s 1 11 1 9;s 22 4 1 16;s 21 4 1 8',
lixo:'s 4 6 16 17;d 2 4 20 2;d 9 1 6 3;d 7 9 2 11;d 11 9 2 11;d 15 9 2 11',
poema:'w 2 3 15 20;d 5 7 8 1;d 5 10 9 1;d 5 13 6 1;d 5 16 9 1;l 18 1 4 9;p 19 3 1 9;b 17 10 2 8',
quadro:'b 0 3 24 18;l 2 5 20 14;n 2 13 20 6;n 6 10 6 3;g 15 6 4 4',balao:'w 1 2 22 14;w 5 16 5 4;d 5 6 14 1;d 5 9 10 1;d 5 12 12 1',
baixar:'n 9 1 6 9;n 5 9 14 3;n 7 12 10 2;n 9 14 6 2;n 11 16 2 2;d 3 19 18 4'};
TV.cache={};TV.img={};
TV.mk=(w,h,fn)=>{const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d');fn(c);return o;};
TV.icon=(n)=>TV.cache['i'+n]||=TV.mk(26,26,c=>{const G=Array.from({length:26},()=>Array(26).fill(0));for(const r of TV.I[n].split(';')){const[k,x,y,w,h]=r.split(' ');for(let j=+y;j<+y+ +h;j++)for(let i=+x;i<+x+ +w;i++)if(G[j+1])G[j+1][i+1]=k;}
 for(let j=0;j<26;j++)for(let i=0;i<26;i++){let v=G[j][i];if(!v){for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(G[j+b]&&G[j+b][i+a])v='k';if(!v)continue;}c.fillStyle=TV.C[v];c.fillRect(i,j,1,1);}});
TV.di=(c,n,cx,cy,k)=>{c.imageSmoothingEnabled=false;c.drawImage(TV.icon(n),Math.round(cx-13*k),Math.round(cy-13*k),26*k,26*k);};
const cl=(v)=>Math.max(0,Math.min(1,v)),ez=k=>1-Math.pow(1-cl(k),3),pop=(t,a)=>{const k=cl((t-a)/.22)-1;return t<a?0:1+.15*(2.4*k*k*k+1.4*k*k)*1.6;};
TV.F=(s,f,w)=>`${w||700} ${s}px "${f=='D'?'Playfair Display':f=='M'?'IBM Plex Mono':'Source Serif 4'}"`;
TV.wrap=(c,s,w)=>{const o=[];let l='';for(const p of s.split(' ')){const q=l?l+' '+p:p;if(c.measureText(q).width>w&&l){o.push(l);l=p;}else l=q;}o.push(l);return o;};
TV.txt=(c,s,cx,y,w,size,f,cor,max)=>{let z=size,ls;do{c.font=TV.F(z,f,f=='D'?900:700);ls=TV.wrap(c,s,w);z-=3;}while(ls.length>(max||2)&&z>24);z+=3;c.fillStyle=cor||'#1b1a17';c.textAlign='center';c.textBaseline='alphabetic';ls.forEach((l,i)=>c.fillText(l,cx,y+z*.95+i*z*1.12));return ls.length*z*1.12;};
TV.box=(c,x,y,w,h,f,r,lw,st)=>{c.beginPath();c.roundRect(x,y,w,h,r||0);c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=st||'#1b1a17';c.stroke();}};
TV.tag=(c,s,cx,cy,size,bg,fg,al)=>{c.font=TV.F(size,'M',700);const w=c.measureText(s).width+size*1.1,h=size*1.6,x=al=='l'?cx:al=='r'?cx-w:cx-w/2;TV.box(c,x,cy-h/2,w,h,bg,8,5);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x+w/2,cy+2);return w;};
TV.set=(area)=>TV.cache['s'+area]||=TV.mk(1080,1920,c=>{const A=TV.AREA[area];
 c.fillStyle='#cdb48c';c.fillRect(0,0,1080,1920);for(let x=0;x<1080;x+=120){c.fillStyle='#c2a77c';c.fillRect(x,0,60,1500);}
 c.fillStyle=A.cor;c.fillRect(0,930,1080,150);c.fillStyle='#1b1a17';c.fillRect(0,922,1080,8);c.fillRect(0,1080,1080,8);
 c.fillStyle='#8a5a3b';c.fillRect(0,1088,1080,400);for(let x=10;x<1080;x+=178){TV.box(c,x,1120,160,300,'#7a4d31',0,6,'#5d3a25');}
 for(const x of[90,990]){c.fillStyle='#1b1a17';c.fillRect(x-4,0,8,110);TV.box(c,x-60,100,120,46,'#e0ab35',[40,40,0,0],7);const g=c.createRadialGradient(x,170,10,x,170,230);g.addColorStop(0,'rgba(255,226,140,.6)');g.addColorStop(1,'rgba(255,226,140,0)');c.fillStyle=g;c.fillRect(x-230,146,460,260);}
 TV.box(c,215,96,650,132,'#1b1a17',14,10,'#e0ab35');c.font=TV.F(84,'D',900);c.fillStyle='#fffaf0';c.textAlign='center';c.textBaseline='middle';c.fillText('Dr. Watsonews',540,160);
 TV.box(c,46,262,988,706,'#1b1a17',22,0);TV.box(c,60,276,960,678,'#3a372f',14,0);
 TV.di(c,A.prop[0],130,205,4.6);TV.di(c,A.prop[1],950,205,4.6);});
TV.desk=(area)=>TV.cache['d'+area]||=TV.mk(1080,560,c=>{const A=TV.AREA[area];c.fillStyle='rgba(27,26,23,.25)';c.fillRect(0,0,1080,14);TV.box(c,-20,10,1120,58,'#a86f48',0,8);c.fillStyle='#8a5a3b';c.fillRect(0,72,1080,488);c.fillStyle='#7a4d31';for(let y=150;y<560;y+=90)c.fillRect(0,y,1080,6);c.fillStyle=A.cor;c.fillRect(0,372,1080,96);c.fillStyle='#1b1a17';c.fillRect(0,366,1080,6);c.fillRect(0,468,1080,6);c.fillStyle='#fffaf0';let z=44;c.font=TV.F(z,'M',700);c.textAlign='center';c.textBaseline='middle';c.fillText(A.nome+' · '+TV.data,540,422);});
TV.sel={CONFIRMADO:'#1f6b3a','PROVÁVEL':'#1d4f8a',EXAGERADO:'#9a5200'};
TV.card=(c,D,x,y,w,h,t,dur,ver,area)=>{const s=w/940,cx=x+w/2,A=TV.AREA[area];c.save();c.beginPath();c.roundRect(x,y,w,h,12);c.clip();c.fillStyle='#fffaf0';c.fillRect(x,y,w,h);c.fillStyle=A.cor;c.fillRect(x,y,w,16*s);
 if(D){let top=y+40*s,bot=y+h-(ver?96*s:34*s);if(D.h)top+=TV.txt(c,D.h,cx,top,w-90*s,70*s,'D','#1b1a17',2)+14*s;
 let sh=0;if(D.s){c.font=TV.F(44*s,'S');const n=Math.min(3,TV.wrap(c,D.s,w-110*s).length);sh=n*44*s*1.12+20*s;TV.txt(c,D.s,cx,bot-sh,w-110*s,44*s,'S','#3a372f',3);}
 const my=(top+bot-sh)/2,mh=bot-sh-top;TV.mid(c,D,cx,my,w,mh,s,t,dur,top);
 if(ver){const v=ver.split(' ');TV.tag(c,v[0]+' · '+v[1],cx,y+h-56*s,36*s,TV.sel[v[0]]||'#646464','#fffaf0');}}c.restore();};
TV.mid=(c,D,cx,my,w,mh,s,t,dur,top)=>{const ks=(n,mw)=>Math.max(3,Math.floor(Math.min(mh/27,mw/(27*n))));
 if(D.li){const n=D.li.length,ic=D.ic&&D.ic[0],lx=ic?cx+w*.16:cx,lw=ic?w*.6:w*.84,rh=Math.min(150*s,mh/n);if(ic){const k=ks(1,w*.33);TV.di(c,ic,cx-w*.31,my,k*pop(t,.05));}
  D.li.forEach((l,i)=>{const a=.25+i*Math.min(1.3,(dur-.8)/n),p=pop(t,a);if(!p)return;const yy=my+(i-(n-1)/2)*rh;c.save();c.translate(lx,yy);c.scale(p,p);TV.box(c,-lw/2,-rh*.42,lw,rh*.84,i%2?'#f0e2c4':'#f6ecd6',10,5);let z=54*s;do{c.font=TV.F(z,'S');z-=2;}while(c.measureText(l).width>lw-36*s);c.fillStyle='#1b1a17';c.textAlign='center';c.textBaseline='middle';c.fillText(l,0,3);c.restore();});return;}
 if(D.bar){const n=D.bar.length,rh=mh/n;D.bar.forEach((b,i)=>{const yy=top+rh*(i+.5),bw=w-330*s-185*s,p=ez((t-.3-i*.5)/.9);c.font=TV.F(42*s,'S');c.textAlign='left';c.textBaseline='middle';c.fillStyle='#1b1a17';c.fillText(b[0],cx-w/2+50*s,yy);const x0=cx-w/2+330*s;TV.box(c,x0,yy-34*s,bw,68*s,'#eadcc0',8,5);TV.box(c,x0,yy-34*s,Math.max(10,bw*b[1]/b[2]*p),68*s,b[3]||'#2f7a47',8,5);c.font=TV.F(46*s,'M');c.fillStyle='#1b1a17';c.fillText(b[4]||Math.round(b[1]*p),x0+bw+14*s,yy);});return;}
 if(D.quad){const n=40,co=10,q=Math.min((w-140*s)/co,mh/4)*.92,x0=cx-q*5,y0=my-q*2;for(let i=0;i<n;i++){const on=t>.3+i*.035,miss=i>=34;TV.box(c,x0+(i%co)*q+4,y0+(i/co|0)*q+4,q-10,q-10,!on?'#eadcc0':miss?'#a3262a':'#2f7a47',6,4);if(on&&miss){c.font=TV.F(q*.6,'M');c.fillStyle='#fffaf0';c.textAlign='center';c.textBaseline='middle';c.fillText('?',x0+(i%co)*q+q/2,y0+(i/co|0)*q+q/2+2);}}return;}
 if(D.form){const fw=Math.min(w*.62,mh*1.05),fh=mh*.96,F=(x,y,col,tt)=>{TV.box(c,x-fw/2,y-fh/2,fw,fh,'#fffaf0',10,8);TV.box(c,x-fw/2,y-fh/2,fw,fh*.2,col,[10,10,0,0],8);c.font=TV.F(fh*.095,'M');c.fillStyle='#fffaf0';c.textAlign='center';c.textBaseline='middle';c.fillText(tt,x,y-fh*.4);['número','validade','código'].forEach((l,i)=>{const yy=y-fh*.2+i*fh*.23;TV.box(c,x-fw*.4,yy,fw*.8,fh*.17,'#f0e2c4',6,5);c.font=TV.F(fh*.08,'S');c.fillStyle='#5b564d';c.textAlign='left';c.fillText(l,x-fw*.36,yy+fh*.09);});};F(cx,my,'#2f7a47','VERDADEIRO');const p=ez((t-1.6)/.6);if(p>0)F(cx+(1-p)*w,my+8*s,'#a3262a','FALSO');return;}
 if(D.flor){c.font=TV.F(mh*1.05,'D',900);const o=TV.cache.fl||=TV.mk(500,500,q=>{q.font=TV.F(460,'D',900);q.textAlign='center';q.textBaseline='middle';q.fillText('W',250,250);});const k=mh/500*1.2,d=TV.cache.fd||=(()=>{const im=o.getContext('2d').getImageData(0,0,500,500).data,P=[];let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<9000&&P.length<150;i++){const x=R()*500,y=R()*500;if(im[((y|0)*500+(x|0))*4+3]>100&&P.every(a=>Math.hypot(a[0]-x,a[1]-y)>19))P.push([x,y,R()]);}return P;})();c.globalAlpha=.14;c.drawImage(o,cx-250*k,my-250*k,500*k,500*k);c.globalAlpha=1;d.forEach((a,i)=>{const pz=pop(t,.3+i*.022);if(pz)TV.di(c,'flor',cx+(a[0]-250)*k,my+(a[1]-250)*k,1.55*k*pz);});return;}
 if(D.passo){const n=D.passo.length,rh=mh/n;D.passo.forEach((l,i)=>{const p=pop(t,.2+i*dur*.5);if(!p)return;const yy=top+rh*(i+.5);c.save();c.translate(cx,yy);c.scale(p,p);TV.box(c,-w*.43,-rh*.38,w*.86,rh*.76,'#f0e2c4',12,6);TV.box(c,-w*.43+20*s,-42*s,84*s,84*s,'#a3262a',42*s,6);c.font=TV.F(50*s,'M');c.fillStyle='#fffaf0';c.textAlign='center';c.textBaseline='middle';c.fillText(i+1,-w*.43+62*s,3);let z=48*s;do{c.font=TV.F(z,'S');z-=2;}while(c.measureText(l).width>w*.7);c.fillStyle='#1b1a17';c.fillText(l,50*s,3);c.restore();});return;}
 let my2=my,m2=mh;if(D.big){const z=Math.min(120*s,mh*.4);const p=pop(t,.35);c.save();c.translate(cx,top+z*.62);c.scale(p||.001,p||.001);let q=z;do{c.font=TV.F(q,'D',900);q-=3;}while(c.measureText(D.big).width>w-90*s);c.fillStyle='#a3262a';c.textAlign='center';c.textBaseline='middle';c.fillText(D.big,0,0);c.restore();my2=my+z*.62;m2=mh-z*1.25;}
 if(D.ic){const n=D.ic.length,k=Math.max(3,Math.floor(Math.min(m2/27,(w-90*s)/(28*n))));D.ic.forEach((q,i)=>{const p=pop(t,.08+i*.28);if(p)TV.di(c,q,cx+(i-(n-1)/2)*28*k,my2+(Math.floor(t/.6+i)%2?0:-k*.5),k*p);});}
};
TV.partes=(s)=>{s=s.replace(/watsonews ponto lkamadas.*$/,'watsonews.lkamadas.com.br');const F=[];let l='';for(const p of s.split(' ')){l=l?l+' '+p:p;if(/[.!?:]$/.test(p)&&p!='Dr.'){F.push(l);l='';}}if(l)F.push(l);
 const G=[];for(const f of F){if(G.length&&(G[G.length-1]+' '+f).length<=58)G[G.length-1]+=' '+f;else G.push(f);}
 const o=[];for(const f of G){const n=Math.ceil(f.length/54);if(n<2){o.push(f);continue;}const W=f.split(' ');let q='',m=0;const al=f.length/n;for(let i=0;i<W.length;i++){q=q?q+' '+W[i]:W[i];const resto=W.slice(i+1).join(' ').length;if(m<n-1&&resto&&(q.length>=al-3||(q.length>al*.62&&/,$/.test(W[i])))&&!/^(a|o|e|de|do|da|dos|das|em|que|com|para|por|um|uma|os|as|ao|no|na|seu|seus|até)$/i.test(W[i])){o.push(q);q='';m++;}}if(q)o.push(q);}return o;};
TV.vin=(c,V,area,t,T)=>{const a=ez(t/.25),b=ez((t-T+.3)/.3);const x=(a-1)*1080+b*1080;if(b>=1)return;c.save();c.translate(x,0);c.fillStyle=TV.AREA[area].cor;c.fillRect(0,0,1080,1920);c.fillStyle='rgba(255,250,240,.07)';for(let i=-4;i<9;i++){c.save();c.translate(i*220+(t*40%220),0);c.transform(1,0,-.35,1,0,0);c.fillRect(0,0,100,1920);c.restore();}
 TV.box(c,80,620,920,560,'#fffaf0',18,14);c.fillStyle='#a3262a';c.fillRect(120,668,840,10);c.fillRect(120,1122,840,10);if(V.ab){TV.txt(c,'JORNAL DO',540,700,820,60,'M','#a3262a',1);TV.txt(c,'Dr. Watsonews',540,775,840,124,'D','#1b1a17',1);TV.txt(c,TV.AREA[area].nome,540,945,820,64,'M','#1b1a17',1);TV.txt(c,TV.extenso,540,1035,820,48,'S','#5b564d',1);}else{TV.txt(c,V.n,540,720,840,140,'D','#a3262a',1);TV.txt(c,V.th,540,905,820,78,'S','#1b1a17',2);}c.restore();};
// estado de cada linha: M mesa, T mesa+telao, C tela cheia, V vinheta
TV.rec=(m)=>m=='C'?[40,262,1000,1080]:[60,276,960,678];
TV.quadro=(c,V,tt)=>{const R=V.rows;let i=R.length-1;while(i>0&&tt<R[i].ini)i--;const r=R[i],D=V.d[i],t=tt-r.ini,dur=(R[i+1]?R[i+1].ini:V.end)-r.ini,A=V.area;
 const eff=(j)=>{let q=j;while(q>0&&!V.d[q].c&&V.d[q].m!='V')q--;return V.d[q].c?q:-1;};const md=D.m,pm=i?V.d[i-1].m:'M';
 const z=(m)=>m=='M'||m=='V'?1.05:1,k=ez(t/.35),Z=z(pm)+(z(md)-z(pm))*k,f0=pm=='C'?1:0,f1=md=='C'?1:0,fk=f0+(f1-f0)*k;
 const dono=V.par,falando=tt>=r.at&&tt<r.fim;
 c.save();c.translate(540,1400);c.scale(Z,Z);c.translate(-540,-1400);c.drawImage(TV.set(A),0,0);
 const j=eff(i),base=TV.rec('T');let cd=null,ct=0,cdur=dur,cv='';if(j>=0){cd=V.d[j].c;ct=tt-R[j].ini;cdur=(R[j+1]?R[j+1].ini:V.end)-R[j].ini;cv=R[j].ver;const X=V.d[j].x;if(X&&ct>X[0]*cdur){ct-=X[0]*cdur;cdur*=1-X[0];cd=X[1];}}
 if(cd&&fk<.02)TV.card(c,cd,...base,ct,cdur,cv,A);else if(!cd){TV.card(c,{h:'Dr. Watsonews',ic:TV.AREA[A].prop},...base,9,9,'',A);}
 for(const w of['watson',dono]){const W=TV.WHO[w],sp=TV.img[W[3]],fl=falando&&r.n==w,by=1404-(fl?(Math.floor((tt-r.at)/.2)%2?0:14):(Math.floor(tt/.9+(w=='watson'?0:1))%2?0:4));c.imageSmoothingEnabled=false;const n=w=='watson'&&A!='politica'&&(tt%4.3)<.16?TV.img['w-ok']:sp;c.drawImage(n,0,0,32,32,W[4]-208,by-416,416,416);}
 c.drawImage(TV.desk(A),0,1396);TV.di(c,TV.AREA[A].prop[2],540,1392,4.4);c.restore();
 if(cd&&fk>=.02){const a=base,b=TV.rec('C'),q=a.map((v,n)=>v+(b[n]-v)*fk);c.fillStyle=`rgba(27,26,23,${.55*fk})`;c.fillRect(0,0,1080,1920);TV.box(c,q[0]-14,q[1]-14,q[2]+28,q[3]+28,'#1b1a17',20,0);TV.card(c,cd,...q,ct,cdur,cv,A);}
 if(md=='V')TV.vin(c,D,A,t,D.T||1.7);
 // legenda
 if(tt>=r.at-.05&&tt<r.fim+.2){const P=TV.cache['p'+A+i]||=TV.partes(r.fala),tot=P.join('').length;let q=(tt-r.at)/(r.fim-r.at)*tot,n=0;while(n<P.length-1&&q>P[n].length){q-=P[n].length;n++;}
  const W=TV.WHO[r.n];c.font=TV.F(56,'S');const ls=TV.wrap(c,P[n],860),h=ls.length*70+56,y=1500;TV.box(c,60,y,960,h,'#1b1a17',26,6,'#fffaf0');c.fillStyle='#fffaf0';c.textAlign='center';c.textBaseline='middle';ls.forEach((l,m)=>c.fillText(l,540,y+30+35+m*70));
  const lado=r.n=='watson';if(fk>.5){const sx=lado?110:970;c.save();c.beginPath();c.rect(0,0,1080,y+2);c.clip();c.imageSmoothingEnabled=false;c.drawImage(TV.img[W[3]],0,0,32,32,sx-80,y-160-(falando&&Math.floor((tt-r.at)/.2)%2?8:0),160,160);c.restore();TV.tag(c,W[0],lado?200:880,y,40,W[1],W[2],lado?'l':'r');}else TV.tag(c,W[0],lado?90:990,y,40,W[1],W[2],lado?'l':'r');}
};
