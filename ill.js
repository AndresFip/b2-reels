/* B2 Reels illustrations — one flat SVG scene per expression, keyed by item key ("pv:roll out").
   Drawn in code (no external images). Style: light card, 3px dark outline, app palette, the wolf as protagonist.
   viewBox 320×240, ground around y 196. Animations are CSS classes a-* (paused off-screen, off with reduced motion).
   Add a scene: ILL['<type>:<w>']=()=>card(bgX(), ...parts). Helpers below. */
(()=>{
const K='#1d1d1f',G='#8b929b',G2='#6f7680',W='#fff',CR='#fff7e8',BL='#2340ff',CO='#ff5a36',SU='#ffc928',TE='#0f8f8c',PK='#ff8fc7',PU='#7c4dff',GN='#2fb344',RD='#e5484d',SKY='#bfe3ff',TAN='#e8b88a',WD='#b7793f',PANTS='#3a3f58',SKIN=['#f1c7a3','#c98f62','#8d5a3b','#f6d7b8'];
/* ---------- primitives ---------- */
const P=(d,f='none',c='o',x='')=>`<path class="${c}" fill="${f}" d="${d}"${x}/>`;
const R=(x,y,w,h,r,f,c='o',e='')=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${e}/>`;
const C=(x,y,r,f,c='o')=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const E=(x,y,rx,ry,f,c='o')=>`<ellipse class="${c}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const L=(x1,y1,x2,y2,w=3,s=K,dash='')=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" fill="none"${dash?` stroke-dasharray="${dash}"`:''}/>`;
const T=(x,y,s,t,f=K,a='middle',w=900)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${f}" text-anchor="${a}" font-family="Archivo,system-ui,sans-serif">${t}</text>`;
const g=(tr,...k)=>`<g${tr?` transform="${tr}"`:''}>${k.join('')}</g>`;
/* animated group: never put an SVG transform on the same element (CSS transform would replace it) */
const A=(cls,st,...k)=>`<g class="${cls}"${st?` style="${st}"`:''}>${k.join('')}</g>`;
const limb=(x1,y1,x2,y2,f)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${f}" stroke-width="6" stroke-linecap="round"/>`;
let uid=0;
/* the card: background layers, scene parts, then the outline on top */
const card=(bg,...k)=>{const id='ilc'+(++uid);return`<svg class="il" viewBox="0 0 320 240" aria-hidden="true"><defs><clipPath id="${id}"><rect x="2" y="2" width="316" height="236" rx="26"/></clipPath></defs><g clip-path="url(#${id})">${bg}${k.join('')}</g><rect x="2" y="2" width="316" height="236" rx="26" fill="none" stroke="${K}" stroke-width="3.5"/></svg>`};
/* backgrounds */
const bgIn=(wall=CR,floor='#f0dcb8')=>R(0,0,320,240,0,wall,'')+R(0,196,320,44,0,floor,'')+L(0,196,320,196,3);
const bgOut=(sky=SKY,grass='#9fd67c')=>R(0,0,320,240,0,sky,'')+P('M0 188 Q80 178 160 188 T320 186 V240 H0 Z',grass,'')+P('M0 188 Q80 178 160 188 T320 186',`none`);
const bgDesert=()=>R(0,0,320,240,0,'#ffe7ae','')+P('M0 192 Q70 176 150 190 T320 184 V240 H0 Z','#f2c063','')+P('M0 192 Q70 176 150 190 T320 184');
const bgNight=()=>R(0,0,320,240,0,'#29306b','')+[[30,30],[90,52],[250,28],[290,70],[190,40],[140,22]].map(([x,y])=>C(x,y,2,'#fff','')).join('')+R(0,196,320,44,0,'#3b3f7a','')+L(0,196,320,196,3);
const bgOffice=()=>bgIn('#eef3ff','#d9def0')+R(222,26,70,54,6,'#cfe6ff')+L(257,26,257,80)+L(222,53,292,53);
/* ---------- faces: centred on (0,0) between the eyes; my = mouth y ---------- */
function face(m,my=14){const dot=(x,y=0)=>E(x,y,3.6,4.6,K,'')+C(x+1.3,y-1.6,1.3,W,'');
const arc=(x,up)=>P(up?`M${x-5} 1 Q${x} -5 ${x+5} 1`:`M${x-5} -1 Q${x} 4 ${x+5} -1`);
switch(m){
case'happy':return arc(-11,1)+arc(11,1)+P(`M-8 ${my-3} Q0 ${my+9} 8 ${my-3} Z`,'#5a1f24');
case'sad':return dot(-11,1)+dot(11,1)+P('M-17 -8 L-7 -5')+P('M17 -8 L7 -5')+P(`M-6 ${my+3} Q0 ${my-3} 6 ${my+3}`);
case'shock':return C(-11,0,6,W)+C(11,0,6,W)+C(-11,0,2.2,K,'')+C(11,0,2.2,K,'')+E(0,my+2,4,5,'#5a1f24');
case'think':return E(-10,-2,3.6,4.6,K,'')+E(12,-2,3.6,4.6,K,'')+P('M-16 -10 L-6 -9')+P(`M-4 ${my} L6 ${my-2}`);
case'relax':return arc(-11,0)+arc(11,0)+P(`M-5 ${my} Q0 ${my+4} 5 ${my}`);
case'grr':return dot(-11,1)+dot(11,1)+P('M-17 -9 L-6 -5')+P('M17 -9 L6 -5')+P(`M-6 ${my} L6 ${my}`);
case'wow':return C(-11,0,6,W)+C(11,0,6,W)+C(-10,1,2.6,K,'')+C(12,1,2.6,K,'')+P(`M-7 ${my-2} Q0 ${my+8} 7 ${my-2} Z`,'#5a1f24');
case'tired':return P('M-16 0 L-6 0')+P('M6 0 L16 0')+P(`M-5 ${my+2} Q0 ${my-1} 5 ${my+2}`);
default:return dot(-11)+dot(11)+P(`M-6 ${my-1} Q0 ${my+5} 6 ${my-1}`)}}
const sweat=(x=24,y=-14)=>P(`M${x} ${y} C${x-4} ${y+8} ${x-5} ${y+12} ${x} ${y+14} C${x+5} ${y+12} ${x+4} ${y+8} ${x} ${y} Z`,'#9fd3ff');
/* ---------- the wolf (origin = between the feet) ----------
   o: m mood · la/ra hand positions relative to the origin · f flip · acc: tie hat pack phones glasses · hold: svg drawn at the right hand */
function wolf(x,y,s=1,o={}){const la=o.la||[-28,-22],ra=o.ra||[28,-22],acc=o.acc||'';
const tail=P('M14 -22 C34 -20 46 -36 40 -58 C34 -46 28 -40 16 -38 Z',G)+P('M40 -58 C36 -50 31 -46 27 -44 C33 -46 39 -50 40 -58 Z',W,'');
const legs=R(-17,-14,13,14,5,G2)+R(4,-14,13,14,5,G2);
const body=R(-21,-54,42,46,18,G)+P('M-11 -50 Q0 -42 11 -50 L8 -18 Q0 -12 -8 -18 Z',W,'');
const pack=acc.includes('pack')?R(-34,-54,16,34,6,TE)+L(-24,-50,-14,-50,3):'';
const tie=acc.includes('tie')?P('M-4 -52 L4 -52 L2 -46 L5 -30 L0 -25 L-5 -30 L-2 -46 Z',CO):'';
const head=g('translate(0 -80)',
P('M-24 -8 L-30 -42 L-5 -22 Z',G)+P('M-22 -14 L-25 -33 L-11 -21 Z',TAN,'')+P('M24 -8 L30 -42 L5 -22 Z',G)+P('M22 -14 L25 -33 L11 -21 Z',TAN,''),
P('M0 -26 C22 -26 32 -10 32 4 L40 10 L31 13 L35 22 L22 21 C16 28 8 31 0 31 C-8 31 -16 28 -22 21 L-35 22 L-31 13 L-40 10 L-32 4 C-32 -10 -22 -26 0 -26 Z',G),
P('M0 -2 C10 -2 14 8 26 13 C24 23 12 29 0 29 C-12 29 -24 23 -26 13 C-14 8 -10 -2 0 -2 Z',W,''),E(-11,0,10,10.5,W,''),E(11,0,10,10.5,W,''),
face(o.m||'smile',20),P('M-6 10 C-6 6 6 6 6 10 C6 13 3 15 0 15 C-3 15 -6 13 -6 10 Z',K,''),
E(-22,15,6,3.5,'#ff8fa3','')+E(22,15,6,3.5,'#ff8fa3',''),
acc.includes('hat')?P('M-34 -16 Q0 -24 34 -16 L30 -10 Q0 -16 -30 -10 Z','#c8a36a')+P('M-20 -18 Q-18 -40 0 -40 Q18 -40 20 -18 Z','#c8a36a')+P('M-19 -24 Q0 -28 19 -24','none'):'',
acc.includes('phones')?P('M-30 2 Q-32 -36 0 -36 Q32 -36 30 2','none','o',' stroke-width="5"')+R(-38,-6,12,20,5,CO)+R(26,-6,12,20,5,CO):'',
acc.includes('glasses')?C(-11,0,9,'none')+C(11,0,9,'none')+L(-2,0,2,0):'',
acc.includes('cap')?P('M-26 -12 Q-24 -36 0 -36 Q24 -36 26 -12 Z',BL)+P('M0 -14 L40 -12 Q30 -6 0 -8 Z',BL):'',
o.sweat?sweat(30,-20):'');
const arms=limb(-17,-44,la[0],la[1],G)+C(la[0],la[1],5.5,G)+limb(17,-44,ra[0],ra[1],G)+C(ra[0],ra[1],5.5,G);
return g(`translate(${x} ${y}) scale(${o.f?-s:s} ${s})`,tail,pack,legs,body,tie,arms,head,o.hold?g(`translate(${ra[0]} ${ra[1]})`,o.hold):'')}
/* ---------- a person (origin = between the feet) ----------
   o: sk skin · sh shirt · hr hair colour · hs hair style short|long|bun|bald|curly · m mood · la/ra · f · acc tie|glasses|cap */
function person(x,y,s=1,o={}){const sk=o.sk||SKIN[0],sh=o.sh||CO,hr=o.hr||'#3b2a20',hs=o.hs||'short',la=o.la||[-26,-20],ra=o.ra||[26,-20],acc=o.acc||'';
const hair={short:P('M-23 2 C-26 -28 26 -28 23 2 C18 -10 -12 -14 -23 2 Z',hr),
long:P('M-23 22 C-30 -30 30 -30 23 22 L16 22 C18 0 14 -10 0 -12 C-14 -10 -18 0 -16 22 Z',hr),
bun:P('M-23 2 C-26 -28 26 -28 23 2 C18 -10 -12 -14 -23 2 Z',hr)+C(0,-26,9,hr),
curly:[[-16,-12],[-6,-20],[6,-20],[16,-12],[21,-1],[-21,-1]].map(([a,b])=>C(a,b,9,hr)).join(''),bald:''}[hs];
const head=g('translate(0 -74)',hs==='long'?P('M-23 22 C-30 -30 30 -30 23 22 Z',hr):'',C(0,0,22,sk),hair,face(o.m||'smile',10),E(-15,8,5,3,'#ff8fa3',''),E(15,8,5,3,'#ff8fa3',''),
acc.includes('glasses')?C(-10,0,8,'none')+C(10,0,8,'none')+L(-2,0,2,0):'',acc.includes('cap')?P('M-23 -4 Q-22 -26 0 -26 Q22 -26 23 -4 Z',BL)+P('M2 -6 L36 -4 Q28 2 2 0 Z',BL):'',o.sweat?sweat(24,-16):'');
const legs=R(-15,-16,12,16,5,PANTS)+R(3,-16,12,16,5,PANTS);
const body=R(-19,-54,38,42,15,sh)+(acc.includes('tie')?P('M-3 -52 L3 -52 L5 -30 L0 -24 L-5 -30 Z',BL):'');
const arms=limb(-15,-44,la[0],la[1],sh)+C(la[0],la[1],5,sk)+limb(15,-44,ra[0],ra[1],sh)+C(ra[0],ra[1],5,sk);
return g(`translate(${x} ${y}) scale(${o.f?-s:s} ${s})`,legs,body,arms,head,o.hold?g(`translate(${ra[0]} ${ra[1]})`,o.hold):'')}
/* ---------- props ---------- */
const laptop=(x,y,s,scr='',sc='#dff0ff')=>g(`translate(${x} ${y}) scale(${s})`,R(-46,-62,92,58,6,'#3d4250'),R(-40,-56,80,46,3,sc),g('translate(-40 -56)',scr),P('M-56 -4 L56 -4 L62 4 L-62 4 Z','#c3c8d2'));
const monitor=(x,y,s,scr='',sc='#dff0ff')=>g(`translate(${x} ${y}) scale(${s})`,R(-8,-22,16,18,2,'#3d4250'),R(-26,-6,52,6,3,'#3d4250'),R(-52,-86,104,66,8,'#3d4250'),R(-45,-79,90,52,3,sc),g('translate(-45 -79)',scr));
const phone=(x,y,s,scr='',sc='#dff0ff')=>g(`translate(${x} ${y}) scale(${s})`,R(-16,-30,32,60,7,'#2b2f3a'),R(-12,-24,24,46,3,sc),g('translate(-12 -24)',scr));
const bubble=(x,y,w,h,inner='',tx=0,f=W)=>g(`translate(${x} ${y})`,P(`M14 0 H${w-14} Q${w} 0 ${w} 14 V${h-14} Q${w} ${h} ${w-14} ${h} H${w/2+10+tx} L${w/2+tx-6} ${h+14} L${w/2-4+tx} ${h} H14 Q0 ${h} 0 ${h-14} V14 Q0 0 14 0 Z`,f),inner);
const think=(x,y,w,h,inner='',f=W)=>g(`translate(${x} ${y})`,R(0,0,w,h,h/2.4,f),C(w*0.3,h+10,6,f),C(w*0.22,h+22,3.5,f),inner);
const bulb=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -36L0 -46" stroke="${SU}" stroke-width="5" stroke-linecap="round" transform="rotate(${a})"/>`).join(''),C(0,-4,22,'#ffe36e'),R(-10,16,20,14,4,'#b9bec8'),L(-10,22,10,22),P('M-7 0 Q0 -10 7 0 L3 16 M-3 16 L-7 0','none','o',' stroke-width="2.5"'));
const cloud=(x,y,s=1,f=W)=>g(`translate(${x} ${y}) scale(${s})`,P('M-30 10 C-44 10 -44 -10 -28 -10 C-26 -26 -4 -28 2 -16 C10 -26 30 -22 30 -8 C44 -8 44 10 30 10 Z',f));
const sun=(x,y,r=18)=>g(`translate(${x} ${y})`,A('a-spin','',[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 ${-r-6}L0 ${-r-14}" stroke="${SU}" stroke-width="5" stroke-linecap="round" transform="rotate(${a})"/>`).join('')),C(0,0,r,SU));
const tree=(x,y,s=1,f='#4caf50')=>g(`translate(${x} ${y}) scale(${s})`,R(-6,-34,12,34,4,WD),C(0,-52,26,f),C(-18,-38,14,f),C(18,-38,14,f));
const palm=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,P('M-3 0 Q-8 -40 6 -78 L12 -76 Q2 -40 6 0 Z',WD),...[[-40,-62],[44,-60],[-30,-90],[34,-92]].map(([a,b])=>P(`M8 -78 Q${a/2+4} ${b-24} ${a} ${b}  Q${a/2+8} ${b-6} 8 -78 Z`,'#3fae49')));
const flower=(x,y,s=1,f=PK)=>g(`translate(${x} ${y}) scale(${s})`,L(0,0,0,-26,4,'#2e8b3e'),P('M0 -12 Q10 -20 14 -12 Q8 -6 0 -12 Z','#3fae49'),[0,72,144,216,288].map(a=>`<ellipse class="o" cx="0" cy="-36" rx="5" ry="8" fill="${f}" transform="rotate(${a} 0 -28)"/>`).join(''),C(0,-28,5,SU));
const mountain=(x,y,w,h,f='#8aa1c7')=>P(`M${x-w/2} ${y} L${x} ${y-h} L${x+w/2} ${y} Z`,f)+P(`M${x-w*0.12} ${y-h*0.76} L${x} ${y-h} L${x+w*0.12} ${y-h*0.76} L${x+w*0.04} ${y-h*0.7} L${x-w*0.04} ${y-h*0.78} Z`,W);
const car=(x,y,s=1,f=CO,o={})=>g(`translate(${x} ${y}) scale(${o.f?-s:s} ${s})`,P('M-56 -14 L-52 -34 Q-50 -40 -42 -40 L-30 -40 L-18 -58 Q-14 -62 -8 -62 L24 -62 Q30 -62 34 -56 L44 -40 L50 -40 Q58 -40 58 -32 L58 -14 Z',f),P('M-14 -42 L-4 -56 L10 -56 L10 -42 Z','#cfeaff'),P('M16 -42 L16 -56 L26 -56 L36 -42 Z','#cfeaff'),C(-32,-12,12,'#2b2f3a'),C(-32,-12,5,'#c3c8d2'),C(36,-12,12,'#2b2f3a'),C(36,-12,5,'#c3c8d2'),R(48,-34,8,6,2,SU),o.in||'');
const house=(x,y,s=1,f='#ffd6a8',roof=CO,o={})=>g(`translate(${x} ${y}) scale(${s})`,R(-40,-56,80,56,2,f),P('M-50 -54 L0 -92 L50 -54 Z',roof),R(-12,-34,24,34,3,o.door||WD),C(6,-16,2,K,''),R(-32,-44,16,14,2,'#cfeaff'),R(16,-44,16,14,2,'#cfeaff'));
const doc=(x,y,w=54,h=70,lines=4,f=W)=>g(`translate(${x} ${y})`,P(`M0 0 H${w-14} L${w} 14 V${h} H0 Z`,f),P(`M${w-14} 0 V14 H${w}`),Array.from({length:lines},(_,i)=>L(9,22+i*11,w-10-(i%2)*10,22+i*11,3,'#b9bec8')).join(''));
const check=(x,y,s=1,f=GN)=>g(`translate(${x} ${y}) scale(${s})`,C(0,0,14,f),P('M-7 0 L-2 6 L8 -6','none','o',` stroke="${W}" stroke-width="4"`));
const cross=(x,y,s=1,f=RD)=>g(`translate(${x} ${y}) scale(${s})`,C(0,0,14,f),P('M-6 -6 L6 6 M6 -6 L-6 6','none','o',` stroke="${W}" stroke-width="4"`));
const spark=(x,y,s=1,f=SU)=>g(`translate(${x} ${y}) scale(${s})`,P('M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14 Z',f));
const heart=(x,y,s=1,f=RD)=>g(`translate(${x} ${y}) scale(${s})`,P('M0 12 C-20 0 -20 -16 -8 -16 C-3 -16 0 -12 0 -9 C0 -12 3 -16 8 -16 C20 -16 20 0 0 12 Z',f));
const note=(x,y,s=1,f=K)=>g(`translate(${x} ${y}) scale(${s})`,E(-5,6,6,4.6,f,''),L(1,6,1,-14,3,f),P('M1 -14 Q8 -10 9 -4','none','',` stroke="${f}" stroke-width="3" stroke-linecap="round"`));
const arrow=(x1,y1,x2,y2,f=BL,w=6)=>{const a=Math.atan2(y2-y1,x2-x1),h=13,b=0.5;return L(x1,y1,x2-Math.cos(a)*6,y2-Math.sin(a)*6,w,f)+P(`M${x2} ${y2} L${x2-h*Math.cos(a-b)} ${y2-h*Math.sin(a-b)} L${x2-h*Math.cos(a+b)} ${y2-h*Math.sin(a+b)} Z`,f,'',` stroke="${f}" stroke-width="3" stroke-linejoin="round"`)};
const cal=(x,y,top,big,small='',f=W)=>g(`translate(${x} ${y})`,R(0,0,76,80,8,f),P('M0 24 V8 Q0 0 8 0 H68 Q76 0 76 8 V24 Z',CO),T(38,17,12,top,W),T(38,56,26,big),small?T(38,72,10,small,'#6b6760','middle',800):'',R(16,-6,6,14,3,'#c3c8d2'),R(54,-6,6,14,3,'#c3c8d2'));
const clock=(x,y,r=16)=>g(`translate(${x} ${y})`,C(0,0,r,W),A('a-spin','animation-duration:3s',L(0,0,0,-r+5,3)),L(0,0,r-7,0,3),C(0,0,2.5,K,''));
const coin=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,C(0,0,12,SU),T(0,5,14,'$','#8a5a00'));
const bug=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,L(-12,-6,12,6,3)+L(-12,6,12,-6,3)+L(-13,0,13,0,3),E(0,0,8,11,RD),C(0,-12,5,K,''),L(0,-8,0,10,2),C(-3,-3,1.6,K,''),C(3,3,1.6,K,''));
const server=(x,y,s=1,o={})=>g(`translate(${x} ${y}) scale(${s})`,R(-30,-100,60,100,6,'#3d4250'),[0,1,2,3].map(i=>R(-24,-94+i*24,48,18,3,'#555c6b')+C(14,-85+i*24,3,o.red?RD:GN,'')+L(-18,-85+i*24,0,-85+i*24,3,'#8b929b')).join(''));
const box=(x,y,w,h,f='#d8a868')=>g(`translate(${x} ${y})`,R(-w/2,-h,w,h,3,f),L(-w/2,-h+12,w/2,-h+12),R(-8,-h,16,12,0,'#e9c48f'));
const sofa=(x,y,s=1,f=PU)=>g(`translate(${x} ${y}) scale(${s})`,R(-60,-56,120,34,14,f),R(-70,-36,26,36,10,f),R(44,-36,26,36,10,f),R(-46,-30,92,22,8,f),R(-60,-6,8,6,2,K,''),R(52,-6,8,6,2,K,''));
const table=(x,y,w=120,f=WD)=>g(`translate(${x} ${y})`,R(-w/2,-50,w,10,4,f),R(-w/2+8,-42,8,42,3,f),R(w/2-16,-42,8,42,3,f));
const crate=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,R(-14,-14,28,28,3,'#c99a5b'),L(-14,-14,14,14,3),L(14,-14,-14,14,3));
const steam=(x,y)=>A('a-rise','',P(`M${x} ${y} q-6 -8 0 -16 q6 -8 0 -16`,'none','o',' stroke-width="3"'));
/* ---------- scenes ---------- */
const ILL={};
const pv={
'roll out':()=>card(bgIn('#fff1f6'),R(40,28,240,24,12,PU),T(160,46,15,'NEW APP · LAUNCH DAY',W),
  box(110,192,92,54),A('a-mv','--y0:30px;--y1:-6px;--t:2.8s',phone(110,128,1.3,R(4,8,16,16,4,BL)+T(12,40,8,'NEW',BL))),
  A('a-pop','--d:.6s',spark(64,96,1)),A('a-pop','--d:1.1s',spark(160,84,.8,PK)),
  wolf(230,196,.95,{m:'happy',la:[-28,-24],ra:[-30,-58]}),
  [[50,70,CO],[180,66,BL],[72,120,SU],[178,112,TE]].map(([a,b,c],i)=>A('a-pop',`--d:${i*.25}s`,R(a,b,8,8,2,c,'o',` transform="rotate(${i*20} ${a} ${b})"`))).join('')),
'roll back':()=>card(bgIn('#eef3ff'),
  g('translate(34 66)',R(0,0,84,70,10,W),T(42,30,22,'v1.9',GN),T(42,52,11,'works fine','#6b6760','middle',800)),check(112,72,.9),
  monitor(226,190,1.05,R(10,8,70,12,3,RD)+T(45,18,10,'v2.0',W)+g('translate(45 36)',bug(0,0,.8)),'#ffe0e0'),A('a-shake','',cross(276,84,.9)),
  A('a-pulse','',P('M214 64 C200 24 120 20 104 50','none','o',' stroke="#2340ff" stroke-width="6"')+P('M96 40 L102 60 L116 46 Z',BL,'',' stroke="#2340ff" stroke-width="3" stroke-linejoin="round"')),
  wolf(76,196,.5,{m:'happy',la:[-30,-60],ra:[30,-60]})),
'bring up':()=>card(bgIn('#fff4e0'),table(160,196,210),E(110,142,16,5,W),E(210,142,16,5,W),
  person(84,152,.7,{sh:BL,hs:'long',hr:'#7a4a2a',m:'shock',sk:SKIN[1],sweat:1}),person(236,152,.7,{sh:TE,hs:'short',m:'shock',f:1}),
  wolf(160,152,.68,{m:'smile',ra:[32,-82]}),
  A('a-mv','--y0:20px;--y1:0px;--o0:0;--t:3s',bubble(150,16,130,52,T(65,33,17,'Politics?',CO),-30))),
'come up with':()=>card(bgIn('#fffbe0'),
  A('a-pulse','',bulb(160,62,1.05)),A('a-pop','--d:.2s',spark(104,46,.8)),A('a-pop','--d:.7s',spark(220,50,.7,CO)),
  wolf(160,196,1,{m:'wow',la:[-30,-30],ra:[34,-72]})),
'figure out':()=>card(bgIn('#eef8ff'),
  g('translate(40 54)',R(0,0,120,96,8,'#dbe7ff'),
    P('M0 0 H60 V30 Q72 22 72 36 Q72 50 60 42 V48 H0 Z',PU),P('M60 0 H120 V48 H60 V42 Q48 50 48 36 Q48 22 60 30 Z',TE),
    P('M0 48 H60 V96 H0 Z',SU)),
  A('a-mv','--x0:40px;--y0:-40px;--x1:0px;--y1:0px;--t:3s',g('translate(100 102)',P('M0 0 H60 V48 H30 Q38 38 26 36 Q14 38 22 48 H0 Z',CO))),
  A('a-fade','',T(214,60,34,'?',PU)),A('a-pop','--d:1.6s',T(250,60,34,'!',CO)),
  wolf(236,196,.85,{m:'think',la:[-26,-24],ra:[-12,-66]})),
'carry out':()=>card(bgOffice(),
  g('translate(34 34)',R(0,0,132,156,10,W),R(40,-8,52,18,6,'#b9bec8'),
   ...['Test 1','Test 2','Test 3','Test 4'].map((t,i)=>T(16,44+i*32,15,t,K,'start',800)+R(92,28+i*32,22,22,5,W)+A('a-pop',`--d:${i*.45}s;--t:4s`,P(`M96 ${40+i*32} L102 ${46+i*32} L112 ${32+i*32}`,'none','o',` stroke="${GN}" stroke-width="5"`)))),
  wolf(236,196,.95,{m:'happy',acc:'tie',la:[-30,-30],ra:[30,-70]})),
'put off':()=>card(bgIn('#f3efff'),sofa(110,196,1,PU),
  wolf(104,168,.72,{m:'relax',la:[-24,-32],ra:[26,-48],hold:phone(6,-8,.45,'',BL)}),
  doc(196,96,48,60,3),T(220,90,12,'HOMEWORK',CO),
  A('a-mv','--x0:0px;--x1:46px;--t:2.6s',arrow(200,174,240,174,CO,5)),
  cal(232,108,'LATER',':)','',W),bubble(36,18,104,40,T(52,26,15,'later...',K,'middle',800),-10)),
'call off':()=>card(bgOffice(),
  g('translate(46 40)',R(0,0,150,120,10,W),R(0,0,150,30,10,BL),R(0,20,150,10,0,BL,''),T(75,21,15,'MEETING',W),T(75,66,26,'3:00 PM'),T(75,94,13,'Room 4B','#6b6760','middle',800)),
  A('a-pop','--t:3.2s',g('translate(121 132) rotate(-10)',R(-74,-20,148,40,8,'#fff8f8','o',` stroke="${RD}" stroke-width="5"`),T(0,10,24,'CANCELLED',RD))),
  wolf(258,196,.75,{m:'sad',la:[-30,-30],ra:[22,-74],hold:phone(0,0,.4)})),
'look into':()=>card(bgIn('#eef3ff'),
  g('translate(44 70)',P('M0 10 Q0 0 10 0 H50 L60 12 H130 Q140 12 140 22 V110 Q140 120 130 120 H10 Q0 120 0 110 Z','#f5c26b'),R(14,28,112,78,4,W),T(70,52,13,'CASE #42',K),L(26,66,114,66,3,'#b9bec8'),L(26,80,100,80,3,'#b9bec8'),L(26,94,108,94,3,'#b9bec8')),
  A('a-mv','--x0:-30px;--y0:0px;--x1:30px;--y1:20px;--t:3s',g('translate(116 118)',C(0,0,26,'rgba(191,227,255,.55)'),L(18,18,40,40,9,'#6b4a2a'))),
  wolf(250,196,.9,{m:'think',acc:'hat',la:[-30,-40],ra:[-40,-52]})),
'break down':()=>card(bgOffice(),
  A('a-shake','',server(120,196,1.2,{red:1})),
  A('a-rise','--d:0s',cloud(110,58,.6,'#9aa0aa')),A('a-rise','--d:1s',cloud(140,40,.5,'#b5bac2')),
  A('a-pop','--d:.3s;--t:1.4s',P('M160 92 L172 84 L168 96 L182 90','none','o',` stroke="${SU}" stroke-width="4"`)),
  A('a-pop','--d:.9s;--t:1.4s',P('M78 120 L66 112 L70 124 L56 118','none','o',` stroke="${SU}" stroke-width="4"`)),
  T(120,26,14,'ERROR',RD),wolf(246,196,.9,{m:'shock',sweat:1,la:[-34,-74],ra:[34,-74]})),
'set up':()=>card(bgIn('#eef8f6'),table(130,196,200),
  laptop(130,146,1.1,R(8,6,64,12,3,BL)+T(40,16,8,'BOOT MENU',W)+R(8,22,64,8,2,'#a7c4ff')+T(40,29,7,'▸ System A')+R(8,32,64,8,2,'#e1e8f5')+T(40,39,7,'System B')),
  A('a-spin','',g('translate(234 70)',P('M-5 -22 H5 L6 -15 L13 -19 L20 -12 L15 -6 L22 -5 V5 L15 6 L20 13 L13 20 L6 15 L5 22 H-5 L-6 15 L-13 20 L-20 13 L-15 6 L-22 5 V-5 L-15 -6 L-20 -13 L-13 -20 L-6 -15 Z',SU),C(0,0,7,W))),
  wolf(250,196,.75,{m:'grr',la:[-30,-40],ra:[-20,-60],hold:P('M0 0 L-14 -18','none','o',' stroke-width="6"')})),
'turn down':()=>card(bgIn('#eef3ff'),table(160,196,230),
  person(70,160,.8,{sh:'#3d4250',acc:'tie',m:'smile',ra:[44,-40],sk:SKIN[2],hs:'bald'}),
  g('translate(108 96) rotate(-6)',doc(0,0,50,62,3),T(25,-6,10,'JOB OFFER',BL)),
  wolf(236,160,.8,{m:'grr',la:[-36,-70],ra:[26,-26]}),
  A('a-shake','',g('translate(196 62)',R(-14,-18,28,36,12,G),L(-6,-16,-6,-4,2),L(0,-17,0,-4,2),L(6,-16,6,-4,2))),
  A('a-pop','--d:.4s',cross(170,42,.9))),
'get over':()=>card(bgOut(),sun(270,48,16),
  g('translate(130 196)',R(-22,-70,44,70,4,'#c9b8b8'),...[0,1,2,3].map(i=>L(-22,-58+i*16,22,-58+i*16,3)),heart(0,-90,1.2,'#7d7f8c'),P('M-2 -102 L4 -92 L-4 -86 L2 -78','none','o',' stroke-width="3"')),
  A('a-hop','',wolf(130,110,.7,{m:'happy',la:[-30,-60],ra:[30,-60]})),
  wolf(250,196,.55,{m:'happy',la:[-30,-60],ra:[30,-60]}),A('a-pop','--d:.4s',heart(250,108,.7,PK))),
'run out of':()=>card(bgDesert(),sun(64,54,22),
  g('translate(130 188) rotate(-70)',R(-14,-60,28,60,8,'#dff4ff'),R(-8,-70,16,12,3,BL),R(-12,-12,24,8,2,'#7cc6ff','')),
  A('a-drip','',P('M190 160 C186 168 185 172 190 175 C195 172 194 168 190 160 Z','#7cc6ff')),
  wolf(230,196,.9,{m:'tired',sweat:1,la:[-30,-30],ra:[30,-28]}),g('translate(150 40)',P('M0 -14 C-6 -4 -9 2 -9 6 C-9 12 -5 15 0 15 C5 15 9 12 9 6 C9 2 6 -4 0 -14 Z','#bfe3ff'),T(30,10,18,'0%',RD))),
'keep up with':()=>card(bgOut('#e8f0ff','#cfd6e6'),L(0,196,320,196,3),
  A('a-flow','--t:1s',L(30,120,70,120,4,'#8b929b')),A('a-flow','--t:1s;--d:.5s',L(20,150,60,150,4,'#8b929b')),
  A('a-bob','animation-duration:.5s',g('translate(240 96)',R(-20,-30,40,60,8,'#2b2f3a'),R(-16,-24,32,46,3,'#9ff0d8'),T(0,4,10,'NEW',K),P('M-20 -6 Q-44 -26 -40 2 Z',W),P('M20 -6 Q44 -26 40 2 Z',W))),
  A('a-bob','animation-duration:.4s',wolf(120,190,.95,{m:'grr',sweat:1,la:[-6,-56],ra:[34,-40]})),T(240,170,13,'new tech',BL)),
'give up':()=>card(bgOut(),mountain(236,196,170,140,'#7f8fb3'),A('a-sway','',g('translate(236 56)',L(0,0,0,-30,3),P('M0 -30 L22 -24 L0 -18 Z',CO))),
  P('M96 196 Q100 186 140 186 Q150 186 150 196','#b7a48a'),
  wolf(110,190,.9,{m:'tired',la:[-24,-14],ra:[30,-62]}),
  A('a-wave','',g('translate(137 128)',L(0,0,0,-60,4),P('M0 -60 Q20 -66 36 -58 Q20 -48 36 -40 Q18 -34 0 -40 Z',W)))),
'point out':()=>card(bgOffice(),
  monitor(118,194,1.35,T(8,14,8,'def total(a,b):',K,'start',800)+T(14,26,8,'  return a - b',K,'start',800)+T(8,38,8,'print(total(2,2))',K,'start',800),'#f4f7ff'),
  A('a-pulse','',g('translate(126 115)',E(0,0,46,12,'none','o',` stroke="${RD}" stroke-width="4"`))),
  bug(66,88,.8),wolf(252,196,.9,{m:'grr',la:[-30,-30],ra:[-70,-80]})),
'back up':()=>card(bgIn('#eef3ff'),laptop(86,180,1.05,R(14,10,22,18,3,SU)+R(44,10,22,18,3,BL)+R(29,28,22,14,3,TE)),
  cloud(240,76,1.4,W),check(258,88,.75),
  ...[0,1,2].map(i=>A('a-mv',`--x0:0px;--y0:0px;--x1:120px;--y1:-70px;--o1:0;--t:2.4s;animation-delay:${i*.8}s`,g('translate(110 130)',R(-10,-12,20,24,3,[SU,BL,TE][i])))),
  T(240,148,14,'BACKUP',BL)),
'shut down':()=>card(bgNight(),
  monitor(130,194,1.35,A('a-off','',R(0,0,90,52,0,'#9fd3ff','')+T(45,32,12,'Bye!',BL))),
  wolf(250,196,.85,{m:'relax',la:[-30,-30],ra:[-46,-34]}),A('a-pop','--d:1s',T(270,72,18,'z z',W))),
'take over':()=>card(bgOffice(),
  R(110,70,100,96,12,'#3d4250'),R(118,78,84,56,8,'#555c6b'),R(122,160,8,36,3,'#3d4250'),R(190,160,8,36,3,'#3d4250'),
  wolf(160,170,.85,{m:'grr',acc:'tie',la:[-34,-34],ra:[34,-34]}),
  g('translate(128 176)',R(0,0,64,20,4,SU),T(32,15,11,'MANAGER')),
  person(52,196,.62,{sh:TE,m:'wow'}),person(268,196,.62,{sh:PK,hs:'bun',hr:'#1d1d1f',sk:SKIN[2],m:'wow',f:1}),
  A('a-pop','',spark(108,58,.8))),
'go through':()=>card(bgIn('#f6f2ea'),table(160,196,240),
  g('translate(96 34)',R(0,0,128,128,6,W),T(64,20,12,'REPORT'),...[0,1,2,3,4,5].map(i=>L(14,36+i*15,i%2?100:114,36+i*15,3,'#b9bec8'))),
  A('a-scan','',g('translate(160 72)',R(-60,-8,120,16,6,'rgba(255,201,40,.45)',''))),
  wolf(56,196,.65,{m:'think',ra:[34,-62]}),person(270,196,.62,{sh:BL,hs:'curly',hr:'#2b1d14',sk:SKIN[1],m:'think',f:1,ra:[34,-62]})),
'pull off':()=>card(bgOut('#fff0d6','#f0cf8a'),
  g('translate(160 104)',P('M-26 -40 H26 V-16 Q26 10 0 14 Q-26 10 -26 -16 Z',SU),P('M-26 -34 Q-46 -34 -40 -14 Q-36 -4 -24 -8','none','o',' stroke-width="5"'),P('M26 -34 Q46 -34 40 -14 Q36 -4 24 -8','none','o',' stroke-width="5"'),R(-6,14,12,14,2,SU),R(-20,28,40,10,3,WD),T(0,-8,14,'★',W)),
  wolf(70,196,.8,{m:'happy',la:[-30,-70],ra:[30,-70]}),cal(220,120,'DEADLINE','✓','on time'),
  [[40,40,CO],[120,30,BL],[220,38,PK],[280,56,TE],[100,70,SU]].map(([a,b,c],i)=>A('a-fall',`--d:${i*.4}s`,R(a,b,8,10,2,c))).join('')),
'wind down':()=>card(bgNight(),R(200,40,80,70,6,'#1b2050'),C(240,70,14,'#ffe9a8'),L(240,40,240,110),L(200,75,280,75),
  sofa(120,196,1,TE),wolf(116,168,.75,{m:'relax',acc:'phones',la:[-28,-34],ra:[28,-34]}),
  g('translate(250 196)',R(-14,-26,28,26,6,W),P('M14 -20 Q24 -20 22 -10 Q20 -4 14 -6','none','o',' stroke-width="3"')),steam(246,166),
  A('a-rise','',note(70,90,1,SU)),A('a-rise','--d:1.2s',note(170,80,1,PK))),
'think over':()=>card(bgIn('#f5f0ff'),
  think(150,20,140,96,g('translate(70 44)',L(0,-20,0,30,4),P('M-12 36 H12 L0 26 Z',K),A('a-tilt','',L(-50,-18,50,-18,4)+P('M-62 -18 L-38 -18 L-50 0 Z',SU)+T(-50,-24,16,'A',BL)+P('M38 -18 L62 -18 L50 0 Z',PK)+T(50,-24,16,'B',CO)))),
  wolf(110,196,1,{m:'think',la:[-28,-24],ra:[-4,-70]})),
'pull over':()=>card(bgOut(),mountain(80,170,180,120,'#7f8fb3'),mountain(210,170,160,90,'#97a6c6'),
  R(0,176,320,40,0,'#5b6070',''),L(0,196,320,196,4,'#fff','14 12'),R(0,212,320,30,0,'#9fd67c',''),
  A('a-park','',g('translate(170 214)',car(0,0,.85,CO,{in:g('translate(-2 -50) scale(.36)',wolf(0,40,1,{m:'happy',ra:[40,-40],hold:R(-8,-10,22,16,3,'#3d4250')+C(3,-2,5,'#9fd3ff')}))}))),
  A('a-pop','--d:1.6s',spark(250,150,.9,W))),
'pass on':()=>card(bgOut(),
  person(50,196,.7,{sh:TE,m:'smile',ra:[30,-56],sk:SKIN[1]}),wolf(160,196,.75,{m:'wow',la:[-30,-60],ra:[30,-56]}),person(270,196,.7,{sh:PK,hs:'long',hr:'#7a4a2a',m:'wow',f:1}),
  A('a-pass','',g('translate(60 52)',P('M0 18 C-16 0 -10 -20 0 -20 C10 -20 16 0 0 18 Z',RD),C(0,-6,6,W))),
  P('M78 92 Q105 60 132 92','none','o',' stroke-dasharray="6 8"'),P('M188 92 Q215 60 242 92','none','o',' stroke-dasharray="6 8"'),
  g('translate(268 54)',P('M-14 16 L0 -14 L14 16 Z',SU),L(0,-14,0,22,3),P('M-28 22 Q0 8 28 22',`#7cc6ff`))),
'mess up':()=>card(bgOut('#9aa6bd','#8bb874'),
  A('a-bob','',cloud(110,48,1.2,'#5d6577')),A('a-bob','animation-delay:.6s',cloud(220,40,1,'#6c7588')),
  A('a-flash','',P('M150 62 L136 96 L152 96 L140 128 L170 86 L154 86 L166 62 Z',SU)),
  ...[60,100,190,240,270].map((x,i)=>A('a-rain',`--d:${i*.25}s`,L(x,70,x-6,86,3,'#cfe6ff'))),
  R(0,168,320,28,0,'#5b6070',''),P('M120 168 L132 180 L124 186 L138 196','none','o',' stroke-width="3"'),P('M210 196 L218 182 L212 176 L224 168','none','o',' stroke-width="3"'),
  g('translate(262 196) rotate(28)',L(0,0,0,-50,5),P('M-16 -64 L0 -80 L16 -64 L0 -48 Z',SU)),
  wolf(70,196,.6,{m:'shock',la:[-30,-70],ra:[30,-70]})),
'back out of':()=>card(bgIn('#efe6d8'),
  g('translate(150 196)',R(-46,-150,92,150,4,'#8b6b4a'),R(-34,-136,68,124,3,'#a5835e'),C(26,-70,4,SU)),
  g('translate(150 40)',R(-36,-14,72,26,4,W),T(0,5,13,'FOR RENT',RD)),
  ...[[120,92],[176,120],[132,150]].map(([a,b],i)=>A('a-buzz',`--d:${i*.3}s`,C(a,b,3,K,'')+P(`M${a} ${b} q-5 -6 -8 0 M${a} ${b} q5 -6 8 0`,'none','o',' stroke-width="2"'))),
  A('a-mv','--x0:0px;--x1:-40px;--t:2.4s',wolf(266,196,.85,{m:'shock',sweat:1,la:[-34,-70],ra:[34,-70]}))),
'die down':()=>card(bgOut('#d9ecff','#8fd0c7'),
  R(0,150,320,50,0,'#7cc6ff',''),P('M0 150 H320','none'),
  g('translate(72 112)',R(-14,-26,28,52,6,'#3d4250'),C(0,-10,8,'#6b7280'),C(0,12,10,'#6b7280')),
  ...[0,1,2].map(i=>A('a-shrink',`--d:${i*.3}s`,P(`M${98+i*16} ${86-i*4} Q${110+i*18} 112 ${98+i*16} ${138+i*4}`,'none','o',` stroke="${CO}" stroke-width="4"`))),
  A('a-bob','',P('M180 172 Q200 166 220 172 Q240 178 260 172','none','o',' stroke="#fff" stroke-width="3"')),
  P('M200 150 L220 110 L240 150 Z','#4caf50'),wolf(276,196,.55,{m:'relax'})),
'end up':()=>card(bgOut(),
  P('M20 220 C60 160 20 130 80 120 S150 170 170 120 S120 60 200 70','none','o',' stroke="#c9a46a" stroke-width="16"'),
  P('M20 220 C60 160 20 130 80 120 S150 170 170 120 S120 60 200 70','none','',' stroke="#e9cf9c" stroke-width="10" stroke-linecap="round"'),
  house(250,112,.8,'#ffe1b0',TE),g('translate(250 30)',R(-30,-12,60,22,5,BL),T(0,4,12,'HOSTEL',W)),T(250,128,12,'$15/night',K),
  A('a-walk','',wolf(196,84,.42,{m:'happy',acc:'pack'}))),
'drive up':()=>card(bgIn('#eef3ff'),
  ...[[40,40],[90,70],[140,104],[190,140]].map(([x,h],i)=>R(x,196-h,36,h,4,[TE,BL,PU,CO][i])),
  A('a-mv','--y0:20px;--y1:-4px;--t:2.4s',arrow(46,140,234,40,RD,7)),
  g('translate(262 120) rotate(12)',P('M-24 -30 H18 L30 -18 V30 H-24 Z',SU),C(18,-18,4,W),T(2,4,13,'$299'),T(2,22,10,'was $99','#6b4a00')),
  A('a-pop','--d:.4s',coin(250,60,1)),A('a-pop','--d:.9s',coin(286,46,.8))),
'bring back':()=>card(bgIn('#fff0e6'),
  g('translate(96 196)',R(-46,-60,92,60,10,'#c8693a'),C(-18,-30,18,'#3d4250'),C(-18,-30,8,'#6b7280'),R(10,-48,28,8,3,SU),R(10,-34,28,8,3,SU),L(30,-60,46,-92,3),C(46,-92,4,K,'')),
  A('a-rise','',note(70,100,1,CO)),
  think(150,18,150,104,g('translate(16 12)',...[[0,10,-8,SU],[48,4,6,PK],[90,14,-4,'#9fd3ff']].map(([a,b,r,c])=>g(`translate(${a} ${b}) rotate(${r})`,R(0,0,40,48,3,W),R(4,4,32,30,2,c),C(14,16,5,'rgba(255,255,255,.7)',''))))),
  wolf(200,196,.7,{m:'relax',la:[-28,-30],ra:[-30,-48]})),
'stand out':()=>card(bgOut('#dceaff','#b9d99c'),
  ...[[40,70],[82,90],[250,80],[292,64]].map(([x,h])=>R(x-18,190-h,36,h,3,'#c3c8d2')+R(x-8,170-h+30,6,8,1,'#9aa0aa','')+R(x+2,170-h+30,6,8,1,'#9aa0aa','')),
  A('a-glow','',C(166,112,74,'rgba(255,201,40,.35)','')),
  g('translate(166 190)',R(-40,-82,80,82,2,SU),R(-52,-112,26,112,2,SU),R(26,-112,26,112,2,SU),...[-52,-44,-36,26,34,42].map(x=>R(x,-122,8,12,1,SU)),R(-14,-40,28,40,12,'#8a5a00'),P('M-39 -112 L-39 -140 L-22 -134 L-39 -128','#ff5a36'),P('M39 -112 L39 -140 L56 -134 L39 -128',CO)),
  A('a-pop','',spark(110,60,1,W)),A('a-pop','--d:.8s',spark(228,64,.8,W))),
'come across':()=>card(bgOut(),
  g('translate(196 196)',R(-6,-120,12,120,3,'#3d4250'),R(84,-120,12,120,3,'#3d4250'),P('M6 -120 Q45 -150 84 -120','none','o',' stroke="#3d4250" stroke-width="6"')),
  ...[[220,PK],[244,SU],[268,'#c7a4ff'],[232,CO],[256,'#ff9fb2']].map(([x,c],i)=>flower(x,196-(i>2?0:6),1-(i>2?.2:0),c)),
  A('a-pop','',spark(244,98,.9,W)),
  P('M60 196 C40 150 110 140 110 196 Z','#3fae49')+P('M110 196 C120 150 170 160 168 196 Z','#4caf50'),
  wolf(126,196,.8,{m:'wow',la:[-30,-30],ra:[34,-70]}),A('a-pop','--d:.3s',T(150,64,34,'!',CO))),
'set off':()=>card(bgOut('#ffe8c8','#7cc46b'),sun(160,52,22),
  ...[[220,'#2e8b3e'],[262,'#3fae49'],[300,'#2e8b3e']].map(([x,c],i)=>palm(x,196,.9+i*.08)),
  P('M30 230 Q120 190 220 196','none','',' stroke="#e9cf9c" stroke-width="12" stroke-linecap="round"'),
  g('translate(46 196)',L(0,0,0,-60,3),P('M0 -60 L26 -52 L0 -44 Z',RD),T(13,-66,9,'START')),
  A('a-walk','',wolf(110,196,.8,{m:'happy',acc:'hat pack',la:[-30,-26],ra:[34,-30],hold:P('M0 0 L10 40','none','o',' stroke-width="4"')}))),
'hold up':()=>card(bgOut('#dceaff','#9fd67c'),R(0,150,320,50,0,'#5b6070',''),L(0,176,320,176,3,'#fff','12 10'),
  car(50,192,.62,TE),car(140,192,.62,SU),A('a-shake','',car(226,192,.62,CO,{in:g('translate(-4 -48) scale(.3)',wolf(0,40,1,{m:'grr'}))})),
  g('translate(290 140)',L(0,0,0,56,4),R(-12,-60,24,58,6,'#2b2f3a'),C(0,-46,7,RD),C(0,-30,7,'#5a4a10'),C(0,-14,7,'#1f4d2a')),
  clock(160,60,20),T(160,104,13,'8:45 → late!',RD)),
'cut off':()=>card(bgOut('#cfe0ff','#7cc46b'),
  R(0,150,120,90,0,'#7cc6ff',''),P('M120 150 Q160 140 200 150 L320 150 V240 H120 Z','#7cc46b',''),
  house(230,160,.8,'#a5835e','#6b4a2a'),tree(286,160,.7,'#2e8b3e'),
  g('translate(40 120)',L(0,0,0,-60,4),L(-14,-50,14,-50,4)),
  P('M44 70 Q100 76 130 96','none','o',' stroke-width="3"'),P('M146 100 Q180 110 214 124','none','o',' stroke-width="3"'),
  A('a-shake','',g('translate(138 98)',C(-6,-6,6,'none'),C(-6,6,6,'none'),L(0,0,14,-8,3),L(0,0,14,8,3))),
  g('translate(258 52)',R(-50,-22,100,46,12,W),P('M-30 -2 Q0 -26 30 -2','none','o',' stroke="#b9bec8" stroke-width="5"'),P('M-18 8 Q0 -8 18 8','none','o',' stroke="#b9bec8" stroke-width="5"'),C(0,14,4,'#b9bec8',''),L(-26,18,26,-18,5,RD)),wolf(214,152,.32,{m:'relax'})),
'take in':()=>card(bgOut(),house(110,196,1.15,'#ffd6a8',CO,{door:'#ffe7a8'}),
  person(110,196,.62,{sh:PU,hs:'bun',hr:'#7a4a2a',sk:SKIN[1],m:'happy',la:[-34,-62],ra:[34,-62]}),
  A('a-walk','',wolf(232,196,.72,{m:'happy',acc:'pack hat',f:1})),person(282,196,.6,{sh:TE,m:'smile',acc:'cap',f:1}),
  A('a-pop','',heart(170,70,1,PK))),
'wither away':()=>card(bgDesert(),sun(260,54,22),
  P('M60 196 L90 186 L120 196 M150 196 L176 188 L204 196','none','o',' stroke-width="2"'),
  A('a-droop','',g('translate(140 196)',P('M0 0 Q4 -40 -20 -70','none','o',' stroke="#7a8a3a" stroke-width="5"'),P('M-2 -34 Q-24 -40 -26 -26 Q-14 -24 -2 -34 Z','#a3a85a'),C(-22,-76,9,'#c8a36a'),...[0,72,144,216,288].map(a=>`<ellipse class="o" cx="-22" cy="-88" rx="5" ry="8" fill="#d99a6a" transform="rotate(${a} -22 -76)"/>`))),
  A('a-drop','',E(110,130,4,7,'#d99a6a')),A('a-drop','--d:1.2s',E(130,150,4,7,'#d99a6a')),
  wolf(244,196,.6,{m:'sad',sweat:1})),
'carry away':()=>card(bgOut('#cfe8ff','#7cc46b'),R(0,84,320,40,0,'#7cc46b',''),
  P('M0 120 Q80 110 160 120 T320 116 V200 Q240 210 160 200 T0 206 Z','#4aa3e8'),
  ...[0,1,2,3].map(i=>A('a-flow',`--t:1.6s;--d:${i*.4}s`,P(`M${40+i*70} ${140+(i%2)*30} q14 -8 28 0`,'none','o',' stroke="#fff" stroke-width="3"'))),
  A('a-drift','',g('translate(60 154) rotate(-10)',R(-30,-5,60,10,5,WD),L(-10,-5,-20,-20,4,'#6b4a2a'))),
  A('a-drift','--d:1.4s',g('translate(60 170)',crate(0,0,.9))),
  wolf(262,118,.55,{m:'shock',la:[-30,-70],ra:[30,-70]})),
};
for(const k in pv)ILL['pv:'+k]=pv[k];
/* ---------- adjectives: the B2 word in its place, with the A1 → B2 upgrade tag ---------- */
const bld=(x,y,w,h,f='#c3c8d2',win='#9fd3ff',o={})=>{let s=R(x,y-h,w,h,3,f);const cols=Math.max(1,Math.floor((w-8)/14)),rows=Math.max(1,Math.floor((h-14)/18));
for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)s+=R(x+6+c*14,y-h+8+r*18,8,10,1,o.lit&&((r*7+c*3)%4===0)?SU:win,'');return s};
const cactus=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,R(-8,-56,16,56,8,'#3fae49'),P('M-8 -26 H-18 Q-24 -26 -24 -32 V-42 Q-24 -46 -20 -46 Q-16 -46 -16 -42 V-34 H-8','#3fae49'),P('M8 -34 H18 Q22 -34 22 -38 V-48 Q22 -52 18 -52 Q14 -52 14 -48 V-42 H8','#3fae49'));
const snow=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,L(-7,0,7,0,2.5,W),L(0,-7,0,7,2.5,W),L(-5,-5,5,5,2.5,W),L(-5,5,5,-5,2.5,W));
const thermo=(x,y,hot,label)=>g(`translate(${x} ${y})`,R(-7,-60,14,60,7,W),C(0,6,11,hot?RD:'#7cc6ff'),R(-3,hot?-54:-20,6,hot?56:22,3,hot?RD:'#7cc6ff',''),T(18,-40,14,label,hot?RD:BL,'start'));
const heads=(x0,y0,n,cols,sp=16)=>Array.from({length:n},(_,i)=>{const c=i%cols,r=Math.floor(i/cols);return C(x0+c*sp+(r%2)*sp/2,y0+r*14,7,[SKIN[0],SKIN[1],SKIN[2],SKIN[3]][(i*7)%4])+P(`M${x0+c*sp+(r%2)*sp/2-7} ${y0+r*14-2} Q${x0+c*sp+(r%2)*sp/2} ${y0+r*14-12} ${x0+c*sp+(r%2)*sp/2+7} ${y0+r*14-2}`,['#3b2a20','#1d1d1f','#7a4a2a',SU][(i*5)%4],'')}).join('');
const column=(x,y,h,broken)=>g(`translate(${x} ${y})`,R(-14,-h,28,h,2,'#efe3c8'),L(-6,-h+6,-6,-4,2,'#cbbd9c'),L(0,-h+6,0,-4,2,'#cbbd9c'),L(6,-h+6,6,-4,2,'#cbbd9c'),broken?P(`M-16 ${-h} L-6 ${-h-10} L4 ${-h-4} L16 ${-h-12} L16 ${-h} Z`,'#efe3c8'):R(-20,-h-10,40,10,2,'#efe3c8'),R(-20,-6,40,8,2,'#efe3c8'));
const stall=(x,y,f=CO)=>g(`translate(${x} ${y})`,R(-34,-40,68,40,2,'#f4e1c1'),P('M-40 -40 L-34 -64 H34 L40 -40 Z',f),...[-26,-10,6,22].map((a,i)=>P(`M${a} -40 q4 8 8 0`,i%2?W:f)),...[-20,-4,12].map((a,i)=>C(a,-28,6,[RD,SU,'#3fae49'][i])));
const wave=(y,f='#fff')=>P(`M0 ${y} q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`,'none','o',` stroke="${f}" stroke-width="3"`);
const upTag=(a1,w)=>{const a=a1.replace(/ \(.*\)/,''),wa=a.length*8+10,ww=w.length*10.5+16,tw=wa+ww+34;return g('translate(14 14)',R(0,0,tw,28,14,W),T(10+wa/2,19,13,a,'#8b8b8b','middle',800),L(10,14,10+wa,14,2.5,'#8b8b8b'),arrow(wa+14,14,wa+28,14,K,3),R(wa+32,3,ww,22,11,SU,''),T(wa+32+ww/2,19,14,w,K))};
const adj={
vast:['big',()=>[bgDesert(),sun(270,46,16),P('M0 150 Q80 140 160 150 T320 146','none','',' stroke="#e5b45a" stroke-width="3"'),cactus(256,150,.35),cactus(60,190,.5),
  arrow(90,118,24,118,BL,4),arrow(230,118,296,118,BL,4),T(160,124,18,'miles and miles',BL),wolf(160,196,.3,{m:'wow'})]],
compact:['small',()=>[bgOut(),A('a-shake','',g('translate(160 196)',R(-58,-80,116,80,4,'#c99a5b'),P('M-68 -78 L0 -122 L68 -78 Z',CO),R(-44,-66,88,56,4,'#ffe7a8'),
  g('translate(-18 -8)',wolf(0,0,.48,{m:'shock',la:[-22,-52],ra:[22,-52],sweat:1})),g('translate(22 -8)',person(0,0,.5,{sh:TE,m:'shock',la:[-22,-50],ra:[22,-50]})))),
  arrow(44,150,92,150,CO,5),arrow(276,150,228,150,CO,5)]],
ancient:['old',()=>[bgOut('#ffe9c6','#e7cf96'),column(70,196,96,1),column(122,196,120,0),column(174,196,70,1),R(48,70,100,12,2,'#efe3c8'),
  g('translate(210 196) rotate(8)',R(-26,-14,52,14,3,'#efe3c8')),person(262,196,.75,{sh:'#c8a36a',acc:'glasses hat',m:'think',hs:'bald',ra:[-30,-60],sk:SKIN[1],hold:''}),
  A('a-mv','--x0:0px;--x1:-14px;--t:2.6s',g('translate(222 124)',C(0,0,14,'rgba(191,227,255,.5)'),L(10,10,22,22,6,'#6b4a2a')))]],
contemporary:['new',()=>[bgOut('#dceaff','#b9d99c'),bld(30,190,54,70,'#c98f62','#f4d9b0'),
  g('translate(190 190)',P('M-46 0 V-120 Q-46 -150 -10 -158 L40 -150 Q50 -148 50 -138 V0 Z','#9fd3ff'),...[0,1,2,3,4,5].map(i=>L(-46,-20-i*20,50,-20-i*20,2,'#6fb3e8')),L(2,-154,2,0,2,'#6fb3e8')),
  g('translate(110 190)',L(0,0,0,-150,5,SU),L(-10,-150,80,-150,5,SU),L(70,-150,70,-110,2),R(62,-110,16,10,2,'#6b7280')),
  A('a-pop','',spark(276,50,.9,W))]],
charming:['nice',()=>[bgOut(),house(70,196,.8,'#ffe1b0',CO),house(160,196,.95,'#d9f2ff',TE),house(254,196,.8,'#ffd6e8',PU),
  P('M20 80 Q90 104 160 80 T300 80','none','o',' stroke-width="2"'),...[40,70,100,130,190,220,250,280].map((x,i)=>P(`M${x} ${86+((x-160)**2)/1600*-1+(i%2?2:4)} l7 0 l-3.5 9 Z`,[CO,SU,BL,PK][i%4],'')),
  flower(118,196,.7,PK),flower(208,196,.7,SU),A('a-pop','',heart(276,40,.8,PK))]],
picturesque:['beautiful',()=>[R(0,0,320,240,0,'#ffd9b8',''),C(160,120,30,'#ffb36b',''),mountain(80,170,200,120,'#8a7fc4'),mountain(240,170,200,100,'#a493d6'),
  P('M0 170 Q160 150 320 170 V240 H0 Z','#8fd07b'),P('M140 240 Q170 200 150 170 Q170 172 176 170 Q190 200 180 240 Z','#7cc6ff'),
  wolf(70,226,.55,{m:'happy',acc:'',ra:[30,-50],hold:R(-14,-12,28,20,4,'#3d4250')+C(0,-2,7,'#9fd3ff')}),A('a-flash','',spark(98,150,1,W))]],
unappealing:['ugly',()=>[bgOut('#c9c4b8','#a79f8c'),g('translate(110 196)',R(-60,-70,120,70,2,'#8b8478'),P('M-60 -70 L-30 -90 V-70 L0 -90 V-70 L30 -90 V-70 L60 -90 V-70 Z','#7a7366'),R(30,-130,16,60,2,'#6b655a'),R(-40,-120,14,50,2,'#6b655a')),
  A('a-rise','',cloud(78,60,.5,'#8a8578')),A('a-rise','--d:1.4s',cloud(150,52,.5,'#9b968a')),
  g('translate(250 196)',L(0,0,0,-50,4,'#6b4a2a'),L(0,-30,-14,-44,3,'#6b4a2a'),L(0,-38,12,-52,3,'#6b4a2a')),crate(190,186,.6),E(214,192,14,4,'#7d7a6a'),
  wolf(280,196,.5,{m:'grr',la:[-30,-30],ra:[-8,-80]})]],
superb:['good',()=>[bgOut('#bfe9ff','#f6dea3'),R(0,150,320,40,0,'#3ec5d9',''),wave(160),sun(60,48,18),palm(268,196,1),
  P('M120 196 L150 120','none','o',' stroke-width="3"'),P('M110 128 Q150 96 190 128 Z',CO),wolf(176,212,.55,{m:'happy',acc:'glasses',ra:[34,-58]}),
  g('translate(230 60)',...[0,1,2,3,4].map(i=>g(`translate(${i*20-40} 0)`,A('a-pop',`--d:${i*.2}s`,spark(0,0,.7,SU)))))]],
dreadful:['bad',()=>[bgOut('#8f97a8','#7f8f6a'),A('a-bob','',cloud(100,40,1.1,'#4e5566')),cloud(240,48,.9,'#5d6577'),
  g('translate(80 196)',P('M-36 0 V-80 L-10 -70 L4 -90 L36 -80 V0 Z','#a59f94'),P('M-10 -70 L-2 -50 L-12 -34','none','o',' stroke-width="2"'),R(-24,-50,14,14,1,'#5d6577')),
  g('translate(200 196) rotate(-8)',R(-30,-60,60,60,2,'#b5a99a'),P('M-40 -58 L0 -86 L40 -58 Z','#7a5b4a')),E(150,206,40,6,'#6f88a6'),
  wolf(268,196,.6,{m:'shock',sweat:1,la:[-30,-70],ra:[30,-70]})]],
spotless:['clean',()=>[bgIn('#f3f8ff','#e6eefb'),P('M0 196 H320 V240 H0 Z','#dfe9fb',''),...[60,140,230].map((x,i)=>A('a-pop',`--d:${i*.4}s`,spark(x,214,.8,W))),
  R(30,60,90,70,6,'#bfe3ff'),R(200,70,90,60,6,'#ffe7a8'),T(245,108,14,'LOBBY',WD),
  person(170,196,.8,{sh:TE,acc:'cap',m:'happy',ra:[40,-30],hold:g('',L(0,0,22,40,4,WD),R(10,36,30,10,4,'#9fd3ff'))}),
  g('translate(72 196)',P('M-16 -30 H16 L12 0 H-12 Z','#7cc6ff'),L(-16,-30,16,-30,3)),A('a-pop','',spark(270,40,1.1,SU))]],
filthy:['dirty',()=>[bgIn('#e7dcc4','#cdb78f'),E(60,190,30,8,'#8a7a55'),E(210,206,38,8,'#7a6a45'),P('M40 80 q10 30 -4 50','none','o',' stroke="#8a7a55" stroke-width="5"'),
  crate(120,186,.7),R(150,176,40,20,4,'#9b8a62'),C(256,120,18,'#b8a578'),...[[100,80],[200,60],[160,120]].map(([a,b],i)=>A('a-buzz',`--d:${i*.3}s`,C(a,b,3,K,'')+P(`M${a} ${b} q-5 -6 -8 0 M${a} ${b} q5 -6 8 0`,'none','o',' stroke-width="2"'))),
  wolf(270,196,.7,{m:'grr',la:[-26,-60],ra:[-14,-64]})]],
serene:['quiet',()=>[R(0,0,320,240,0,'#ffe4d4',''),C(230,70,20,'#ffb6a0',''),mountain(90,150,180,90,'#b9a8de'),mountain(230,150,170,70,'#cbbde8'),
  R(0,150,320,90,0,'#9bd4f2',''),E(230,180,20,4,'#ffc9b8',''),A('a-bob','',g('translate(150 168)',E(0,0,14,8,W),C(10,-8,6,W),P('M15 -8 L22 -6 L15 -4 Z',SU))),
  g('translate(70 226)',E(0,-4,26,6,'#7cc46b')),wolf(70,222,.45,{m:'relax',la:[-18,-30],ra:[18,-30]})]],
bustling:['noisy',()=>[bgOut('#ffe6c6','#e8d3a8'),stall(70,180,CO),stall(170,170,BL),stall(266,180,GN),
  person(40,214,.55,{sh:PK,hs:'long',m:'happy'}),person(110,220,.55,{sh:TE,m:'smile',sk:SKIN[2]}),person(200,216,.55,{sh:SU,hs:'bun',m:'wow',sk:SKIN[1]}),person(286,220,.55,{sh:PU,m:'happy',acc:'cap'}),
  A('a-pop','',bubble(210,54,80,32,T(40,22,13,'SALE!',CO),0))]],
scorching:['hot',()=>[bgDesert(),A('a-pulse','',sun(80,64,30)),...[0,1,2].map(i=>A('a-rise',`--d:${i*.6}s`,P(`M${150+i*40} 170 q-6 -10 0 -20 q6 -10 0 -20`,'none','o',` stroke="${CO}" stroke-width="3"`))),
  cactus(270,196,.8),thermo(220,150,1,'45°'),wolf(140,196,.75,{m:'tired',sweat:1,la:[-30,-30],ra:[30,-30]})]],
frigid:['cold',()=>[R(0,0,320,240,0,'#2c4a7a',''),P('M0 0 H320 V60 Q290 40 270 70 Q250 40 220 66 Q190 40 160 70 Q130 40 100 66 Q70 40 40 70 Q20 44 0 60 Z','#cfe8ff'),
  ...[50,120,190,260].map((x,i)=>P(`M${x} 64 l6 24 l6 -24`,'#e9f6ff')),R(0,196,320,44,0,'#dff1ff',''),L(0,196,320,196,3),
  ...[[60,110],[260,120],[150,90],[220,150]].map(([a,b],i)=>A('a-fall',`--d:${i*.5}s`,snow(a,b,1))),thermo(70,180,0,'-20°'),
  A('a-shake','',wolf(190,196,.8,{m:'sad',acc:'cap',la:[-12,-40],ra:[12,-40]}))]],
hectic:['busy',()=>[bgOut('#e6ecff','#c9cfdc'),bld(10,150,40,100),bld(56,150,40,130),bld(230,150,40,110),bld(276,150,40,90),R(0,150,320,46,0,'#5b6070',''),
  ...[0,1,2,3,4,5].map(i=>R(70+i*30,150,16,46,0,W,'')),
  A('a-flow','--t:1s',person(60,214,.5,{sh:CO,m:'grr'})),A('a-flow','--t:.9s;--d:.4s',person(150,220,.5,{sh:BL,m:'shock',f:1,hs:'long'})),A('a-flow','--t:1.1s;--d:.2s',person(240,214,.5,{sh:TE,m:'grr',acc:'tie'})),
  clock(280,40,16),A('a-pulse','',T(244,48,20,'!',RD))]],
secure:['safe',()=>[bgOut('#dceaff','#9fc78a'),R(20,120,280,6,0,'#6b7280',''),...[30,70,110,150,190,230,270].map(x=>R(x,110,6,86,1,'#6b7280','')),P('M20 110 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6','none','o',' stroke-width="2"'),
  g('translate(160 80)',P('M0 -40 L30 -28 Q30 10 0 28 Q-30 10 -30 -28 Z',BL),R(-10,-8,20,16,3,SU),P('M-6 -8 V-14 Q0 -22 6 -14 V-8','none','o',' stroke-width="3"')),
  person(70,196,.7,{sh:'#3d4250',acc:'cap',m:'grr'}),g('translate(266 40)',R(-14,-8,28,16,4,'#3d4250'),C(-6,0,5,RD,''),L(14,0,24,10,4))]],
hazardous:['dangerous',()=>[bgOut('#e9e2d2','#b5a88a'),P('M0 120 L120 60 L320 100 V196 H0 Z','#a89a7e'),P('M40 196 Q120 150 220 150 T320 130','none','o',' stroke="#e9cf9c" stroke-width="10"'),
  ...[0,1,2].map(i=>A('a-fall',`--d:${i*.7}s`,C(170+i*30,70,8,'#7d7466'))),
  g('translate(90 150)',P('M0 -40 L34 20 H-34 Z',SU),T(0,12,30,'!',K)),g('translate(220 196)',R(-40,-30,80,14,3,RD),R(-40,-30,20,14,0,W,''),R(0,-30,20,14,0,W,''),L(-34,-16,-34,0,4),L(34,-16,34,0,4))]],
affordable:['cheap',()=>[bgOut(),house(110,196,1,'#ffe1b0',TE),g('translate(110 72)',R(-34,-12,68,22,5,BL),T(0,4,12,'HOSTEL',W)),
  g('translate(240 70) rotate(10)',P('M-30 -20 H16 L30 0 L16 20 H-30 Z',SU),C(18,0,4,W),T(-6,6,18,'$15')),
  wolf(220,196,.7,{m:'happy',acc:'pack',la:[-30,-30],ra:[30,-62]}),person(280,196,.62,{sh:PK,acc:'cap',m:'happy',f:1})]],
exorbitant:['expensive',()=>[bgOut('#d4f1ff','#f6dea3'),R(0,150,320,40,0,'#3ec5d9',''),g('translate(110 160)',R(-60,-90,120,90,4,W),...[0,1,2].map(i=>R(-50+i*36,-80,26,26,2,'#bfe3ff')),R(-70,-100,140,12,4,SU)),
  g('translate(214 96) rotate(-8)',R(-60,-16,120,32,8,RD),T(0,7,16,'$9,999/night',W)),
  wolf(250,196,.75,{m:'shock',sweat:1,la:[-30,-30],ra:[30,-50],hold:R(-12,-8,24,16,3,WD)}),A('a-fall','',T(276,120,14,'$0',RD))]],
luminous:['bright',()=>[bgNight(),bld(20,196,60,140,'#3b3f7a','#ffe36e',{lit:1}),bld(240,196,64,150,'#3b3f7a','#ffe36e',{lit:1}),
  A('a-neon','',g('translate(160 70)',R(-60,-22,120,44,10,'#29306b','o',` stroke="${PK}" stroke-width="4"`),T(0,9,24,'OPEN',PK))),
  A('a-neon','animation-delay:.5s',g('translate(150 140)',R(-40,-16,80,32,8,'#29306b','o',` stroke="#5ff0e0" stroke-width="4"`),T(0,7,16,'NOODLES','#5ff0e0'))),
  wolf(150,216,.5,{m:'wow'})]],
gloomy:['dark',()=>[R(0,0,320,240,0,'#3a3550',''),C(250,50,22,'#e9e4c8',''),P('M40 196 Q160 120 300 196 Z','#2b283c'),
  g('translate(160 160)',R(-50,-70,100,70,2,'#4b4560'),P('M-60 -70 L0 -110 L60 -70 Z','#2f2a40'),R(-30,-130,14,40,1,'#4b4560'),R(-10,-30,20,30,8,'#2f2a40'),R(-40,-56,14,16,1,'#f4d35e'),R(26,-56,14,16,1,'#5d5670')),
  g('translate(46 196)',L(0,0,0,-70,5,'#2b283c'),L(0,-40,-24,-60,4,'#2b283c'),L(0,-54,20,-76,4,'#2b283c')),
  ...[[90,50],[200,40]].map(([a,b],i)=>A('a-buzz',`--d:${i*.4}s`,P(`M${a} ${b} q-8 -8 -16 0 q8 -2 8 6 q0 -8 8 -6 q8 -8 16 0 q-8 -2 -8 6 q0 -8 -8 -6 Z`,K)))]],
arid:['dry',()=>[bgDesert(),sun(64,52,20),P('M30 210 L60 200 L80 214 L110 204 M150 220 L170 206 L196 214 M220 204 L250 214 L280 202','none','o',' stroke-width="2"'),
  A('a-roll','',g('translate(110 186)',C(0,0,14,'none','o'),P('M-10 -6 Q0 6 10 -8 M-12 4 Q0 -4 12 6 M-4 -12 Q2 0 -2 12','none','o',' stroke="#a0784a" stroke-width="2"'))),
  cactus(240,196,.9),g('translate(180 196)',L(0,0,-10,-20,3,'#a0784a'),L(0,0,8,-22,3,'#a0784a'),L(0,0,0,-26,3,'#a0784a'))]],
soggy:['wet',()=>[bgOut('#a9b6c9','#7a9a62'),cloud(110,36,1,'#7d8799'),cloud(230,44,.9,'#8a94a6'),...[60,110,160,210,260].map((x,i)=>A('a-rain',`--d:${i*.2}s`,L(x,60,x-5,76,3,'#dff1ff'))),
  E(80,206,46,8,'#6f88a6'),E(240,212,40,7,'#6f88a6'),...[40,58,276,292].map(x=>L(x,196,x+3,150,3,'#5a7a42')+E(x+3,148,3,8,WD,'')),
  wolf(170,206,.75,{m:'sad',la:[-30,-30],ra:[30,-30]}),A('a-drip','',P('M190 140 C186 148 186 152 190 154 C194 152 194 148 190 140 Z','#9fd3ff'))]],
crowded:['full',()=>[R(0,0,320,240,0,'#2a3a6a',''),...[24,48,72,96].map((y,i)=>R(0,y,320,22,0,['#c4302b','#2340ff','#c4302b','#2340ff'][i],'')),heads(14,34,80,20,16),
  P('M0 140 H320 V240 H0 Z','#3fae49',''),L(160,140,160,240,3,W),C(160,190,26,'none','o',''),P('M136 190 a24 24 0 0 1 48 0','none','',` stroke="#fff" stroke-width="3"`),C(160,190,24,'none','',''),
  A('a-hop2','',g('translate(120 200)',C(0,0,8,W),P('M-4 -4 L4 -4 L0 4 Z',K,'')))]],
deserted:['empty',()=>[R(0,0,320,240,0,'#bfe9ff',''),R(0,130,320,110,0,'#3ec5d9',''),wave(150),wave(190),E(170,150,90,22,'#f6dea3'),palm(190,150,.8),
  ...[0,1,2,3].map(i=>E(130+i*12,152-i*2,3,2,'#e0c27a','')),A('a-bob','',g('translate(60 200)',P('M-34 -10 H34 L24 8 H-24 Z',CO),L(0,-10,0,-46,3),P('M0 -46 L22 -14 H0 Z',W),g('translate(-6 -10) scale(.3)',wolf(0,0,1,{m:'happy',ra:[30,-60]}))))]],
affluent:['rich',()=>[bgOut('#dceaff','#8fd07b'),g('translate(130 170)',R(-80,-80,160,80,2,W),P('M-90 -78 L0 -120 L90 -78 Z','#c9c4d8'),...[-60,-30,0,30,60].map(x=>R(x-6,-70,12,70,2,'#efeaf6')),R(-14,-36,28,36,3,'#8a5a00')),
  R(30,190,110,22,10,'#7cd6f0'),car(250,210,.55,SU),g('translate(276 80)',P('M-20 20 Q-26 -4 -8 -14 H8 Q26 -4 20 20 Z','#c9a26a'),P('M-8 -14 L-12 -22 H12 L8 -14','#c9a26a'),T(0,12,18,'$','#5a3a00')),A('a-pop','',spark(250,50,.8,SU))]],
impoverished:['poor',()=>[bgOut('#e6dccb','#b9a98a'),...[[40,90],[100,120],[170,96]].map(([x,w])=>g(`translate(${x} 196)`,R(0,-50,w*.5,50,1,'#b49a74'),P(`M-4 -50 L${w*.25} -64 L${w*.5+4} -50 Z`,'#8f9aa6'))),
  g('translate(256 196)',P('M-44 0 L0 -70 L44 0 Z',W),P('M0 -70 V0','none'),g('translate(0 -34)',R(-4,-12,8,24,1,RD,''),R(-12,-4,24,8,1,RD,''))),
  person(206,196,.6,{sh:W,m:'smile',acc:'glasses',hs:'bun',sk:SKIN[2]})]],
magnificent:['great',()=>[bgOut('#fff0d6','#cfe3a6'),g('translate(160 196)',R(-100,-60,200,60,2,'#fff4d6'),...[-80,-50,-20,10,40,70].map(x=>R(x,-56,14,56,2,'#f3e2b8')),
  P('M-50 -60 Q-50 -130 0 -140 Q50 -130 50 -60 Z',SU),L(0,-140,0,-162,3),P('M0 -162 L18 -156 L0 -150 Z',CO),R(-110,-6,220,8,2,'#e8d2a0')),
  ...[[40,96,CO],[276,56,BL],[250,104,PK]].map(([a,b,c],i)=>A('a-pop',`--d:${i*.5}s`,spark(a,b,1.1,c)))]],
fascinating:['interesting',()=>[bgOut('#ffe9c6','#e7cf96'),P('M120 196 L190 70 L260 196 Z','#e3b866'),P('M190 70 L226 196 H260 Z','#c99a48',''),
  person(70,196,.75,{sh:TE,acc:'cap',m:'happy',ra:[40,-90],hold:g('',L(0,0,0,-50,3),P('M0 -50 L24 -44 L0 -38 Z',CO))}),
  wolf(140,196,.55,{m:'wow',la:[-26,-50],ra:[26,-50]}),A('a-pop','',spark(118,108,.7,SU)),A('a-pop','--d:.6s',spark(164,104,.6,SU))]],
tedious:['boring',()=>[R(0,0,320,240,0,'#e8e6dc',''),R(0,120,320,120,0,'#d8d0b4',''),P('M150 120 L170 120 L250 240 L70 240 Z','#8f8a7e',''),L(160,124,160,240,3,'#fff','10 12'),
  g('translate(160 196)',car(0,0,.55,BL,{in:g('translate(-4 -48) scale(.3)',wolf(0,40,1,{m:'tired'}))})),A('a-rise','',T(220,150,16,'z',K)),A('a-rise','--d:1s',T(236,130,20,'z',K)),T(160,80,14,'200 km of nothing','#6b6760')]],
renowned:['famous',()=>[bgIn('#fff4f0','#e8d8cc'),g('translate(40 50)',R(0,0,70,56,3,'#c9a26a'),R(6,6,58,44,2,'#9fd3ff'),C(22,22,8,SU,''),P('M6 50 L30 28 L46 40 L64 24 V50 Z','#3fae49','')),
  g('translate(210 40)',R(0,0,70,76,3,'#c9a26a'),R(6,6,58,64,2,'#ffd6e8'),C(35,30,12,PU,''),E(35,58,16,8,PU,'')),
  ...[0,1,2,3,4].map(i=>A('a-pop',`--d:${i*.2}s`,spark(112+i*24,124,.6,SU))),person(130,196,.6,{sh:BL,m:'wow',sk:SKIN[1]}),person(186,196,.6,{sh:CO,hs:'long',m:'happy',f:1}),
  g('translate(160 144)',R(-34,-12,68,22,6,K),T(0,4,11,'ART HUB',SU))]],
trendy:['popular',()=>[bgIn('#f2fff7','#d7c3a3'),R(40,40,240,30,8,K),A('a-neon','',T(160,62,18,'CAFÉ ✦ NEW',PK)),
  table(110,196,80),g('translate(110 140)',R(-10,-12,20,14,4,W),P('M10 -8 q8 0 6 6','none'),E(0,-12,8,2,'#c48a52','')),
  person(64,196,.62,{sh:PU,acc:'glasses',hs:'bun',m:'smile',sk:SKIN[2]}),person(230,196,.62,{sh:TE,acc:'cap glasses',m:'happy',f:1}),g('translate(286 196)',R(-12,-24,24,24,4,CO),C(0,-38,14,'#3fae49'),C(-8,-50,8,'#3fae49'))]],
welcoming:['friendly',()=>[bgOut(),g('translate(160 78)',R(-80,-16,160,32,10,SU),T(0,7,18,'WELCOME!',K)),L(80,94,80,196,4,WD),L(240,94,240,196,4,WD),
  person(110,196,.7,{sh:CO,m:'happy',la:[-34,-64],ra:[34,-64]}),person(200,196,.7,{sh:TE,hs:'long',hr:'#7a4a2a',m:'happy',la:[-34,-64],ra:[34,-64],sk:SKIN[1]}),
  A('a-walk','',wolf(280,196,.55,{m:'happy',acc:'pack',f:1})),A('a-pop','',heart(156,104,.8,PK))]],
exquisite:['fine',()=>[bgOut('#e6f5ff','#9fd67c'),g('translate(270 196)',P('M-30 0 L-6 -150 H6 L30 0 Z','none','o',' stroke="#6b7280" stroke-width="4"'),L(-20,-60,20,-60,3,'#6b7280'),L(-14,-100,14,-100,3,'#6b7280')),
  g('translate(140 196)',R(-40,-20,80,20,4,'#d8dee8'),R(-8,-60,16,40,3,'#d8dee8'),E(0,-62,24,6,'#d8dee8'),A('a-rise','',P('M0 -64 q-10 -20 -18 -10 M0 -64 q10 -20 18 -10','none','o',' stroke="#7cc6ff" stroke-width="3"'))),
  C(60,168,24,'#2e8b3e'),C(60,136,16,'#2e8b3e'),flower(196,196,.7,PK),flower(214,196,.6,SU),flower(90,196,.6,'#c7a4ff'),A('a-pop','',spark(140,80,.8,SU))]],
sprawling:['open',()=>[R(0,0,320,240,0,'#cfe8ff',''),P('M0 90 L320 90 V240 H0 Z','#b9d99c',''),
  ...Array.from({length:42},(_,i)=>{const c=i%7,r=Math.floor(i/7),s=.5+r*.12;return g(`translate(${30+c*44-r*6+(r%2)*10} ${104+r*22+r*r*1.5}) scale(${s})`,R(-12,-14,24,14,1,[CO,'#ffd6a8',BL,'#ffe1b0',TE][(i*3)%5]),P('M-15 -14 L0 -24 L15 -14 Z','#7a5b4a'))}).join(''),
  arrow(150,84,40,84,BL,4),arrow(170,84,280,84,BL,4),T(160,72,14,'it never ends',BL)]],
towering:['high',()=>[bgOut('#e6ecff','#c9cfdc'),bld(50,200,50,180,'#9aa6bf'),bld(110,200,60,220,'#7f8db0'),bld(186,200,54,200,'#9aa6bf'),bld(250,200,46,150,'#b0bbd3'),
  A('a-flow','--t:5s',cloud(80,60,1,'rgba(255,255,255,.9)')),A('a-flow','--t:6s;--d:2s',cloud(230,80,1.2,'rgba(255,255,255,.9)')),wolf(240,222,.32,{m:'wow',la:[-20,-60],ra:[20,-60]})]],
sunken:['low',()=>[bgOut('#dceaff','#b9b3a6'),P('M0 120 H80 V180 H240 V120 H320 V240 H0 Z','#a79f8c',''),P('M0 120 H80 V180 H240 V120 H320','none'),...[0,1,2].map(i=>R(80-i*0,120+i*20,20-i*0,20,0,'#c3bba8','')),
  A('a-fill','',R(82,140,156,40,0,'rgba(76,163,232,.8)','')),wave(150),tree(160,180,.6),person(40,120,.6,{sh:CO,m:'shock'})]],
profound:['deep',()=>[R(0,0,320,240,0,'#ffe0bf',''),P('M0 40 H110 L130 240 H0 Z','#c9743f'),P('M320 40 H200 L180 240 H320 Z','#b8652f'),P('M110 40 L130 240 H180 L200 40 Z','#5a2e14',''),
  L(150,40,150,170,2),A('a-bob','',wolf(150,190,.4,{m:'shock',la:[-4,-60],ra:[4,-60]})),arrow(260,60,260,200,W,4),T(286,140,13,'500 m',W)]],
swift:['fast',()=>[bgOut('#cfe8ff','#7cc46b'),P('M0 100 Q160 80 320 100 V200 Q160 220 0 200 Z','#2f8fe0'),...[0,1,2,3,4].map(i=>A('a-flow',`--t:.8s;--d:${i*.16}s`,L(30+i*60,120+(i%3)*24,60+i*60,120+(i%3)*24,3,W))),
  E(90,160,18,8,'#7d7466'),E(220,130,14,7,'#7d7466'),A('a-drift','',g('translate(80 150)',P('M-30 0 Q0 12 30 0 L24 -6 H-24 Z',CO),C(0,-12,7,G))),wolf(270,100,.5,{m:'wow'})]],
sluggish:['slow',()=>[bgOut('#dceaff','#9fd67c'),R(0,150,320,50,0,'#5b6070',''),L(0,176,320,176,3,'#fff','12 10'),
  A('a-crawl','',g('translate(210 194)',E(0,0,34,10,'#c9b27a'),C(6,-22,20,'#c9743f'),P('M6 -22 m-12 0 a12 12 0 1 1 12 12 a6 6 0 1 1 -6 -6','none','o',' stroke-width="3"'),L(-28,-6,-34,-26,3),L(-22,-6,-24,-28,3),C(-34,-28,3,K,''),C(-24,-30,3,K,''))),
  car(90,192,.55,TE,{in:g('translate(-4 -48) scale(.3)',wolf(0,40,1,{m:'grr'}))}),clock(160,60,18),T(160,104,14,'2 km/h',RD)]],
dense:['heavy',()=>[R(0,0,320,240,0,'#c9d4cf',''),...[[20,.9],[70,1.1],[120,.8],[180,1.2],[240,.9],[290,1.1],[45,.7],[150,.7],[265,.7]].map(([x,s],i)=>tree(x,196+(i>5?10:0),s,i%2?'#2e7d3b':'#3c9a4a')),
  A('a-flow','--t:6s',R(-40,110,200,30,15,'rgba(255,255,255,.7)','')),A('a-flow','--t:7s;--d:2s',R(120,150,200,30,15,'rgba(255,255,255,.7)','')),
  wolf(160,214,.55,{m:'think',sweat:1}),A('a-pop','',T(190,120,26,'?',PU))]],
breezy:['light',()=>[R(0,0,320,240,0,'#c9eeff',''),R(0,110,320,40,0,'#3ec5d9',''),wave(126),R(0,150,320,90,0,'#d8b07a',''),...[0,1,2,3,4,5,6,7].map(i=>L(i*44,150,i*44,240,2,'#b88a4a')),
  g('translate(280 150)',L(0,0,0,-90,3),A('a-wave','',P('M0 -90 Q16 -96 30 -88 Q16 -80 30 -72 Q14 -66 0 -72 Z',CO))),
  ...[0,1,2].map(i=>A('a-flow',`--t:2s;--d:${i*.6}s`,P(`M${60+i*30} ${50+i*18} q20 -10 40 0`,'none','o',' stroke="#fff" stroke-width="3"'))),
  P('M90 230 L150 180 L170 186 L114 230 Z',SU),wolf(130,206,.6,{m:'relax',acc:'glasses',la:[-24,-60],ra:[24,-60]})]],
adjacent:['close',()=>[bgOut(),g('translate(80 196)',tree(-30,0,.8),tree(20,0,.9),R(-60,-6,120,6,0,'#7cc46b','')),T(80,70,14,'PARK',GN),
  g('translate(236 196)',R(-60,-100,120,100,3,'#ffd6e8'),R(-60,-110,120,14,3,PK),T(0,-98,10,'SHOPPING',K),R(-16,-40,32,40,2,'#bfe3ff'),...[-44,24].map(x=>R(x,-80,24,20,2,'#bfe3ff'))),
  arrow(150,150,170,150,BL,5),arrow(170,160,150,160,BL,5),T(160,128,11,'next door',BL)]],
remote:['far',()=>[bgOut('#e2ecff','#9fd67c'),mountain(220,196,240,150,'#8aa1c7'),g('translate(240 74) scale(.5)',house(0,0,1,'#a5835e','#6b4a2a')),
  P('M20 230 Q120 200 160 160 T240 76','none','',' stroke="#e9cf9c" stroke-width="6" stroke-dasharray="2 10" stroke-linecap="round"'),g('translate(60 60)',R(-40,-16,80,32,8,W),T(0,6,14,'200 km',BL)),
  g('translate(286 30)',L(-12,0,12,0,3,RD),P('M-8 6 Q0 -2 8 6','none','o',' stroke="#b9bec8"'),L(-10,12,10,-8,3,RD)),wolf(50,206,.5,{m:'tired',acc:'pack'})]],
untamed:['wild',()=>[R(0,0,320,240,0,'#bfe8c0',''),...[[0,'#2e7d3b'],[80,'#3c9a4a'],[160,'#2e7d3b'],[240,'#3c9a4a']].map(([x,c])=>P(`M${x} 240 Q${x+20} 120 ${x+40} 60 Q${x+60} 120 ${x+80} 240 Z`,c)),
  ...[40,120,200,280].map(x=>P(`M${x} 0 Q${x+6} 40 ${x-4} 80`,'none','o',' stroke="#2e7d3b" stroke-width="4"')),
  g('translate(230 70)',E(0,0,16,10,K),C(10,-6,8,K),P('M16 -8 Q36 -6 32 4 Q22 0 16 -2 Z',CO),C(12,-8,2.4,W,'')),
  g('translate(80 150)',E(-8,0,6,4,SU,''),E(8,0,6,4,SU,''),C(-8,0,2,K,''),C(8,0,2,K,'')),
  person(160,216,.6,{sh:'#c8a36a',acc:'cap',m:'wow',ra:[30,-56]}),wolf(220,216,.5,{m:'wow',acc:'hat pack'})]],
hygienic:['safe (health)',()=>[bgIn('#f3fbff','#e2f0f6'),stall(110,186,TE),stall(220,186,'#7cc6ff'),...[80,170,250].map((x,i)=>A('a-pop',`--d:${i*.4}s`,spark(x,100,.8,'#7cc6ff'))),
  person(280,196,.65,{sh:W,acc:'cap',m:'smile',ra:[-32,-40],hold:g('',R(-12,-18,24,30,3,'#c9a26a'),R(-9,-14,18,24,2,W),P('M-5 -2 l4 4 l7 -8','none','o',` stroke="${GN}" stroke-width="3"`))}),check(60,60,1.1)]],
austere:['simple',()=>[bgIn('#ece6dc','#c9bfae'),P('M34 140 V84 A28 28 0 0 1 90 84 V140 Z','#dfe9f5'),L(62,58,62,140,3),L(34,100,90,100,3),
  R(150,160,110,20,4,'#a5835e'),R(150,176,8,20,2,'#8b6b4a'),R(252,176,8,20,2,'#8b6b4a'),R(160,150,40,12,4,W),
  g('translate(120 196)',R(-6,-40,12,40,2,'#efe3c8'),A('a-pulse','',P('M0 -56 Q8 -46 0 -40 Q-8 -46 0 -56 Z',SU))),
  person(70,196,.7,{sh:'#c9743f',hs:'bald',m:'relax',la:[-8,-40],ra:[8,-40]})]],
peculiar:['strange',()=>[bgOut('#f0e8ff','#c9d99c'),g('translate(150 196)',P('M-40 0 L-30 -60 L-60 -90 L-10 -140 L30 -100 L10 -60 L50 -30 L40 0 Z','#c7a4ff'),C(-20,-96,10,'#9fd3ff'),R(0,-50,16,16,2,'#9fd3ff'),R(-24,-30,14,30,2,'#8a5a00')),
  person(256,196,.7,{sh:SU,acc:'glasses',m:'think',hs:'curly',hr:'#1d1d1f',sk:SKIN[2],ra:[-34,-50],hold:g('',R(-14,-18,28,24,2,'#bfe3ff'),L(-8,-10,8,-10,2,BL),L(-8,-4,4,-4,2,BL))}),
  A('a-pop','',T(70,70,30,'?',PU)),A('a-pop','--d:.6s',T(100,50,22,'?',CO))]],
authentic:['real',()=>[bgOut('#ffe9d0','#b8a990'),...[[40,'#f4e1c1'],[120,'#ffe1b0'],[200,'#f4e1c1'],[280,'#ffd6a8']].map(([x,f],i)=>g(`translate(${x} 196)`,R(-36,-90-i%2*10,72,90+i%2*10,2,f),P(`M-42 ${-90-i%2*10} L0 ${-126-i%2*10} L42 ${-90-i%2*10} Z`,'#8b5a3c'),L(-36,-60,36,-60,4,'#6b4a2a'),L(-12,-90,-12,0,4,'#6b4a2a'),L(12,-90,12,0,4,'#6b4a2a'),L(-36,-90,36,-30,3,'#6b4a2a'))),
  P('M0 206 H320','none','o',' stroke-dasharray="10 6" stroke-width="2"'),g('translate(160 120)',L(0,0,0,-20,3),R(-8,0,16,18,3,SU),A('a-pulse','',C(0,9,4,'#fff3a8','')))]],
};
for(const k in adj){const[a1,f]=adj[k];ILL['adj:'+k]=()=>card(...f(),upTag(a1,k))}
/* ---------- styles ---------- */
const css=`.ill{width:100%;display:grid;place-items:center}
.il{display:block;width:min(100%,340px);height:auto;max-height:100%;border-radius:26px;box-shadow:0 8px 0 rgba(0,0,0,.18)}
.il .o{stroke:${K};stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.il [class^="a-"]{transform-box:fill-box;transform-origin:center}
.a-bob{animation:ilBob 2.4s ease-in-out infinite}@keyframes ilBob{50%{transform:translateY(-6px)}}
.a-pulse{animation:ilPulse 1.6s ease-in-out infinite}@keyframes ilPulse{50%{transform:scale(1.1)}}
.a-spin{animation:ilSpin 6s linear infinite}@keyframes ilSpin{to{transform:rotate(360deg)}}
.a-shake{animation:ilShake .5s ease-in-out infinite}@keyframes ilShake{25%{transform:translateX(-3px) rotate(-2deg)}75%{transform:translateX(3px) rotate(2deg)}}
.a-sway{transform-origin:bottom center!important;animation:ilSway 1.6s ease-in-out infinite}@keyframes ilSway{50%{transform:rotate(10deg)}}
.a-wave{transform-origin:bottom left!important;animation:ilSway 1.2s ease-in-out infinite}
.a-tilt{animation:ilTilt 3s ease-in-out infinite}@keyframes ilTilt{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}
.a-mv{animation:ilMv var(--t,3s) ease-in-out infinite}@keyframes ilMv{0%{transform:translate(var(--x0,0px),var(--y0,0px));opacity:var(--o0,1)}60%,100%{transform:translate(var(--x1,0px),var(--y1,0px));opacity:var(--o1,1)}}
.a-pop{animation:ilPop var(--t,3s) ease-out infinite;animation-delay:var(--d,0s)}@keyframes ilPop{0%,10%{transform:scale(0);opacity:0}25%{transform:scale(1.2);opacity:1}35%,85%{transform:none;opacity:1}100%{transform:none;opacity:0}}
.a-fade{animation:ilFade 3s ease-in-out infinite}@keyframes ilFade{0%,40%{opacity:1}55%,100%{opacity:0}}
.a-flow{animation:ilFlow var(--t,2.4s) linear infinite;animation-delay:var(--d,0s)}@keyframes ilFlow{0%{transform:translateX(-50px);opacity:0}20%,80%{opacity:1}100%{transform:translateX(60px);opacity:0}}
.a-drift{animation:ilDrift 3.2s linear infinite;animation-delay:var(--d,0s)}@keyframes ilDrift{0%{transform:translateX(-80px) rotate(-8deg);opacity:0}15%,85%{opacity:1}100%{transform:translateX(240px) rotate(10deg);opacity:0}}
.a-rise{animation:ilRise 3s ease-out infinite;animation-delay:var(--d,0s)}@keyframes ilRise{0%{transform:translateY(10px) scale(.7);opacity:0}30%{opacity:1}100%{transform:translateY(-30px) scale(1.1);opacity:0}}
.a-fall{animation:ilFall 2.6s linear infinite;animation-delay:var(--d,0s)}@keyframes ilFall{0%{transform:translateY(-20px) rotate(0);opacity:0}15%{opacity:1}100%{transform:translateY(80px) rotate(200deg);opacity:0}}
.a-drop{animation:ilDrop 2.4s ease-in infinite;animation-delay:var(--d,0s)}@keyframes ilDrop{0%{transform:translate(0,-20px) rotate(0);opacity:0}20%{opacity:1}100%{transform:translate(-20px,50px) rotate(160deg);opacity:0}}
.a-drip{animation:ilDrip 1.8s ease-in infinite}@keyframes ilDrip{0%{transform:translateY(-6px);opacity:0}30%{opacity:1}100%{transform:translateY(18px);opacity:0}}
.a-rain{animation:ilRain .8s linear infinite;animation-delay:var(--d,0s)}@keyframes ilRain{0%{transform:translateY(-10px);opacity:0}30%{opacity:1}100%{transform:translateY(50px);opacity:0}}
.a-flash{animation:ilFlash 2s steps(1) infinite}@keyframes ilFlash{0%,70%{opacity:0}72%,80%{opacity:1}82%,86%{opacity:0}88%,100%{opacity:1}}
.a-hop{animation:ilHop 2.6s ease-in-out infinite}@keyframes ilHop{0%{transform:translate(-80px,86px)}45%{transform:translate(0,-6px)}100%{transform:translate(80px,86px)}}
.a-walk{animation:ilWalk 3.2s ease-in-out infinite}@keyframes ilWalk{0%{transform:translateX(-14px)}25%{transform:translate(0,-3px)}50%{transform:translateX(14px)}75%{transform:translate(0,-3px)}100%{transform:translateX(-14px)}}
.a-park{animation:ilPark 3.6s ease-in-out infinite}@keyframes ilPark{0%{transform:translate(-200px,-30px)}55%{transform:translate(0,-30px)}75%,100%{transform:translate(0,0)}}
.a-pass{animation:ilPass 3.6s ease-in-out infinite}@keyframes ilPass{0%{transform:translate(0,0)}35%{transform:translate(110px,0)}50%{transform:translate(110px,0)}85%,100%{transform:translate(220px,0)}}
.a-scan{animation:ilScan 3s ease-in-out infinite}@keyframes ilScan{0%{transform:translateY(-36px)}100%{transform:translateY(54px)}}
.a-off{animation:ilOff 3.4s ease-in-out infinite}@keyframes ilOff{0%,40%{opacity:1}60%,100%{opacity:0}}
.a-shrink{animation:ilShrink 3s ease-in-out infinite;animation-delay:var(--d,0s)}@keyframes ilShrink{0%{transform:scale(1);opacity:1}80%,100%{transform:scale(.3);opacity:0}}
.a-glow{animation:ilPulse 2s ease-in-out infinite}
.a-droop{transform-origin:bottom center!important;animation:ilDroop 3.2s ease-in-out infinite}@keyframes ilDroop{0%{transform:rotate(14deg)}60%,100%{transform:rotate(-6deg)}}
.a-neon{animation:ilNeon 2.4s steps(1) infinite}@keyframes ilNeon{0%,46%,54%,100%{opacity:1}50%{opacity:.35}}
.a-roll{animation:ilRoll 3s linear infinite}@keyframes ilRoll{0%{transform:translateX(-90px) rotate(0)}100%{transform:translateX(120px) rotate(540deg)}}
.a-hop2{animation:ilHop2 1.4s ease-in-out infinite}@keyframes ilHop2{0%,100%{transform:translate(0,0)}50%{transform:translate(40px,-30px)}}
.a-fill{transform-origin:bottom center!important;animation:ilFill 3s ease-in-out infinite}@keyframes ilFill{0%{transform:scaleY(.1)}70%,100%{transform:scaleY(1)}}
.a-crawl{animation:ilCrawl 4s ease-in-out infinite}@keyframes ilCrawl{0%{transform:translateX(-6px)}50%{transform:translateX(6px)}100%{transform:translateX(-6px)}}
.a-buzz{animation:ilBuzz 1.2s ease-in-out infinite;animation-delay:var(--d,0s)}@keyframes ilBuzz{25%{transform:translate(6px,-4px)}50%{transform:translate(-4px,3px)}75%{transform:translate(3px,5px)}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
window.ILL=ILL;
})();
