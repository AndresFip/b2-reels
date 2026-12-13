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
let uid=0,cardTop='';
/* the card: background layers, scene parts, then the outline on top */
const card=(bg,...k)=>{const id='ilc'+(++uid);return`<svg class="il" viewBox="0 0 320 240" aria-hidden="true"><defs><clipPath id="${id}"><rect x="2" y="2" width="316" height="236" rx="26"/></clipPath></defs><g clip-path="url(#${id})">${bg}${k.join('')}${cardTop}</g><rect x="2" y="2" width="316" height="236" rx="26" fill="none" stroke="${K}" stroke-width="3.5"/></svg>`};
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
/* ---------- idioms: a literal, memorable picture that hints at the real meaning ---------- */
const hammer=(x,y,s=1,r=0)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,R(-4,-6,8,50,3,WD),R(-18,-14,36,16,4,'#8b929b'));
const book=(x,y,w,h,f)=>R(x,y,w,h,3,f)+L(x+6,y+4,x+6,y+h-4,2,'rgba(0,0,0,.35)');
const pig=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,E(0,0,30,20,'#ffb3c7'),C(26,-6,14,'#ffb3c7'),E(36,-4,6,5,'#ff8fab'),C(34,-5,1.4,K,''),C(38,-5,1.4,K,''),C(24,-12,2.2,K,''),P('M14 -18 L18 -30 L24 -20 Z','#ffb3c7'),R(-20,14,8,12,3,'#ffb3c7'),R(10,14,8,12,3,'#ffb3c7'),P('M-30 -4 q-8 -6 -4 -10','none','o',' stroke-width="2.5"'));
const wing=(x,y,f=W)=>P(`M${x} ${y} Q${x-30} ${y-34} ${x-44} ${y-14} Q${x-30} ${y-16} ${x-36} ${y-2} Q${x-20} ${y-8} ${x} ${y} Z`,f);
const cat=(x,y,s=1,f='#ffb347')=>g(`translate(${x} ${y}) scale(${s})`,E(0,0,20,16,f),C(0,-22,15,f),P('M-12 -32 L-10 -44 L-2 -34 Z',f),P('M12 -32 L10 -44 L2 -34 Z',f),C(-5,-24,2,K,''),C(5,-24,2,K,''),P('M-3 -18 Q0 -15 3 -18','none','o',' stroke-width="2"'),P('M18 4 Q34 -4 30 -20','none','o',' stroke-width="5"'));
const ice=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,P('M-30 -20 L28 -24 L34 18 L-26 22 Z','#cdeeff'),P('M-18 -10 L-6 -16','none','o',` stroke="#fff" stroke-width="3"`));
const bed=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,R(-80,-30,160,30,6,'#c9a26a'),R(-80,-62,16,62,4,'#a5835e'),R(-60,-44,40,16,8,W),R(-64,-34,140,18,6,'#9fd3ff'));
const pot=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,P('M-50 -50 H50 L44 0 H-44 Z','#6b7280'),R(-58,-56,116,12,5,'#8b929b'),R(-70,-50,14,8,3,'#3d4250'),R(56,-50,14,8,3,'#3d4250'),...[-30,0,30].map(x=>P(`M${x-8} 10 q8 -14 16 0`,CO,'')));
const id={
'break the ice':()=>card(bgIn('#eef3ff'),table(160,196,220),person(66,160,.66,{sh:TE,m:'happy'}),person(254,160,.66,{sh:PK,hs:'long',m:'happy',f:1,sk:SKIN[1]}),
  g('translate(160 128)',A('a-shake','',ice(0,0,1.2)),P('M-4 -24 L4 -6 L-6 6 L2 24','none','o',' stroke-width="3"')),hammer(196,70,.9,40),A('a-pop','',T(110,60,16,'haha!',CO)),A('a-pop','--d:.6s',T(220,46,16,'haha!',BL))),
'hit the nail on the head':()=>card(bgIn('#fff4e0'),R(0,150,320,46,0,'#c9a26a',''),L(0,150,320,150,3),
  g('translate(150 150)',R(-3,-34,6,34,1,'#9aa0aa'),R(-12,-40,24,6,2,'#9aa0aa')),A('a-hit','',hammer(150,64,1.1,-30)),A('a-pop','--t:1.4s',spark(150,104,1.1,SU)),
  wolf(250,196,.75,{m:'happy',la:[-30,-60],ra:[30,-60]}),check(70,80,1.2)),
'a piece of cake':()=>card(bgIn('#fff0f6'),table(160,196,230),
  g('translate(80 146)',P('M-36 0 L36 0 L36 -32 L-36 -8 Z','#ffe1b0'),P('M-36 -8 L36 -32 L36 -40 L-36 -14 Z',PK),C(30,-44,6,RD),L(-36,-14,-36,0,3)),
  g('translate(180 70) rotate(6)',doc(0,0,62,76,3),T(40,64,26,'A+',GN)),wolf(266,146,.6,{m:'relax',acc:'glasses'})),
'cost an arm and a leg':()=>card(bgIn('#f2f0ff'),R(60,120,90,76,6,'#e5e0f5'),phone(105,92,1.1,R(4,6,16,22,3,PU)),
  g('translate(236 74) rotate(10)',P('M-42 -28 H24 L42 0 L24 28 H-42 Z',SU),C(26,0,5,W),T(-8,-6,12,'PRICE:'),T(-8,12,11,'arm + leg',RD)),
  wolf(220,196,.66,{m:'shock',sweat:1,la:[-30,-30],ra:[30,-30]}),A('a-fall','',coin(270,140,.7)),A('a-fall','--d:.8s',coin(184,150,.6))),
'once in a blue moon':()=>card(bgNight(),A('a-glow','',C(230,70,40,'rgba(127,170,255,.35)','')),C(230,70,30,'#7faaff'),C(220,62,6,'#6a96ee',''),C(240,82,4,'#6a96ee',''),
  wolf(110,196,.85,{m:'happy',la:[-30,-30],ra:[30,-56],hold:g('',E(0,-6,18,8,'#e8a24a'),R(-18,-6,36,6,2,'#6b3a1f'),R(-18,-2,36,3,1,'#3fae49',''),E(0,4,18,6,'#e8a24a'))}),
  g('translate(222 150)',R(-46,-16,92,30,8,W),T(0,5,14,'1× a year',BL))),
'under the weather':()=>card(bgIn('#eef3ff'),bed(160,196,1),wolf(110,170,.55,{m:'sad',la:[-20,-30],ra:[20,-30],hold:''}),
  g('translate(96 120)',L(0,0,22,-6,3,RD)),A('a-bob','',cloud(110,60,.8,'#8b94a8')),...[90,110,130].map((x,i)=>A('a-rain',`--d:${i*.25}s`,L(x,76,x-4,90,3,'#7cc6ff'))),
  g('translate(260 196)',R(-16,-50,32,50,4,W),R(-10,-70,20,20,6,'#ff8fa3'))),
'the ball is in your court':()=>card(bgOut('#dcf0ff','#5fb96b'),P('M20 230 L80 120 H240 L300 230 Z','#3a9a4c'),P('M20 230 L80 120 H240 L300 230 Z','none'),L(50,174,270,174,4,W),L(160,120,160,230,2,W),
  A('a-bob','',C(130,200,9,'#d4f04a')),wolf(110,206,.6,{m:'think'}),person(210,164,.5,{sh:CO,m:'smile',la:[-30,-30],ra:[34,-50],f:1}),bubble(186,22,110,40,T(55,26,14,'your turn!',CO),-20)),
'cut corners':()=>card(bgIn('#eef3ff'),g('translate(40 46)',R(0,0,130,150,8,W),T(65,24,14,'TESTS'),...[0,1,2].map(i=>L(16,48+i*20,114,48+i*20,3,'#b9bec8')),P('M90 150 L130 110 V150 Z','#eef3ff','',' stroke="#1d1d1f" stroke-width="3" stroke-dasharray="6 5"')),
  A('a-shake','',g('translate(140 160) rotate(-45)',C(-6,-6,7,'none'),C(-6,6,7,'none'),L(0,0,18,-10,3),L(0,0,18,10,3))),cross(180,60,1),wolf(250,196,.75,{m:'grr',la:[-30,-30],ra:[30,-30]})),
'get the hang of it':()=>card(bgOut(),R(0,180,320,20,0,'#c9c4b8',''),A('a-walk','',g('translate(150 196)',C(-40,-16,18,'none'),C(40,-16,18,'none'),L(-40,-16,0,-46,3),L(0,-46,40,-16,3),L(-40,-16,40,-16,3),L(0,-46,-6,-60,3),
  g('translate(0 -22)',wolf(0,0,.55,{m:'happy',la:[-10,-50],ra:[24,-54]})))),g('translate(256 80)',R(-36,-20,72,36,10,W),T(0,6,14,'got it!',GN))),
'on the same page':()=>card(bgIn('#f4fff2'),g('translate(160 120)',P('M-70 -40 Q-36 -52 0 -40 Q36 -52 70 -40 V36 Q36 26 0 36 Q-36 26 -70 36 Z',W),L(0,-40,0,36),...[0,1,2,3].map(i=>L(-60,-24+i*14,-12,-24+i*14,3,'#b9bec8')+L(12,-24+i*14,60,-24+i*14,3,'#b9bec8')),R(-62,-12,52,10,4,'rgba(255,201,40,.55)',''),R(10,-12,52,10,4,'rgba(255,201,40,.55)','')),
  wolf(62,196,.6,{m:'happy',ra:[30,-50]}),person(262,196,.6,{sh:BL,m:'happy',f:1,ra:[30,-50],sk:SKIN[1]}),check(160,190,1)),
'let the cat out of the bag':()=>card(bgIn('#fff4e8'),R(30,26,260,26,12,PU),T(160,45,14,'SURPRISE PARTY',W),
  g('translate(120 196)',P('M-40 0 Q-50 -50 -24 -70 L24 -70 Q50 -50 40 0 Z','#c9a26a'),P('M-24 -70 Q0 -80 24 -70','none')),A('a-mv','--y0:30px;--y1:0px;--t:2.4s',cat(120,-0+140,1)),
  person(250,196,.7,{sh:CO,m:'shock',la:[-30,-66],ra:[30,-66],hs:'bun',sk:SKIN[2]}),A('a-pop','',T(200,90,26,'!',RD))),
'call it a day':()=>card(R(0,0,320,240,0,'#ffcf9e',''),C(250,70,24,'#ff8a4c',''),R(0,196,320,44,0,'#e0c49a',''),L(0,196,320,196,3),table(120,196,170),
  g('translate(120 146)',P('M-40 0 L40 0 L36 -6 L-36 -6 Z','#c3c8d2'),A('a-close','',R(-36,-50,72,44,4,'#3d4250'))),clock(60,60,18),T(60,96,13,'6:00 PM',K),
  wolf(250,196,.75,{m:'tired',la:[-30,-30],ra:[30,-62]}),bubble(196,26,80,34,T(40,22,14,'bye!',BL),20)),
'beat around the bush':()=>card(bgOut(),P('M120 196 C100 150 140 120 160 130 C180 110 220 140 200 196 Z','#3fae49'),C(150,150,12,'#4caf50',''),C(176,160,10,'#4caf50',''),
  E(160,180,90,26,'none','o'),A('a-walk','',wolf(84,196,.5,{m:'think'})),person(276,196,.66,{sh:CO,m:'grr',f:1,la:[-26,-40],ra:[26,-40]}),bubble(214,26,96,36,T(48,24,14,'just say it!',CO),20)),
'bite off more than you can chew':()=>card(bgIn('#fff6e0'),wolf(150,196,1,{m:'shock',sweat:1,la:[-36,-70],ra:[36,-70]}),
  g('translate(150 112)',R(-56,-10,112,30,10,'#e8a24a'),R(-58,0,116,8,3,'#3fae49',''),R(-56,6,112,8,3,RD,''),R(-56,12,112,14,8,'#e8a24a')),
  ...['JOB 1','JOB 2','JOB 3'].map((t,i)=>g(`translate(${44+i*0} ${60+i*40})`,R(-30,-12,60,24,6,[BL,TE,PU][i]),T(0,5,12,t,W)))),
'a blessing in disguise':()=>card(bgOut('#e4ecff'),A('a-bob','',g('translate(160 70)',cloud(0,0,1.6,'#9aa3b8'),C(-14,-4,9,'none','o'),C(14,-4,9,'none','o'),L(-5,-4,5,-4),P('M-16 10 Q-8 4 0 10 Q8 4 16 10 Q8 16 0 12 Q-8 16 -16 10 Z',K,''))),
  P('M60 196 A100 100 0 0 1 260 196','none','',` stroke="${RD}" stroke-width="8"`),P('M70 196 A90 90 0 0 1 250 196','none','',` stroke="${SU}" stroke-width="8"`),P('M80 196 A80 80 0 0 1 240 196','none','',` stroke="#3fae49" stroke-width="8"`),P('M90 196 A70 70 0 0 1 230 196','none','',` stroke="${BL}" stroke-width="8"`),
  wolf(160,196,.6,{m:'happy',la:[-30,-60],ra:[30,-60]})),
'hit the books':()=>card(bgIn('#eef3ff'),table(140,196,190),book(70,124,70,14,RD)+book(74,110,62,14,BL)+book(66,96,74,14,TE)+book(72,82,64,14,SU),
  wolf(220,146,.7,{m:'grr',la:[-40,-50],ra:[30,-30]}),g('translate(184 98)',C(0,0,12,RD),R(-10,6,16,8,3,RD)),A('a-pop','--t:1s',spark(150,80,.7,SU)),cal(236,30,'EXAM','Fri','',W)),
'burn the midnight oil':()=>card(bgNight(),R(200,30,80,70,6,'#1b2050'),C(240,60,14,'#ffe9a8'),table(140,196,200),laptop(150,146,.9,R(10,8,60,6,2,'#a7c4ff')+R(10,20,46,6,2,'#a7c4ff')),
  g('translate(70 146)',E(0,0,20,8,'#c9a26a'),R(-6,-14,12,14,3,'#c9a26a'),A('a-pulse','',P('M0 -40 Q12 -26 0 -16 Q-12 -26 0 -40 Z',SU))),clock(270,140,16),T(270,172,11,'12:00',W),wolf(214,206,.55,{m:'tired',la:[-40,-60],ra:[-20,-62]})),
'when pigs fly':()=>card(bgOut(),cloud(70,50,.8),cloud(250,40,.7),A('a-bob','',g('translate(170 90)',wing(-4,-6),pig(0,0,1),g('scale(-1 1)',wing(-10,-10))) ),
  g('translate(60 196)',R(-30,-40,60,40,3,'#ffd6a8'),crate(-12,-6,.5),crate(14,-10,.5)),wolf(260,196,.6,{m:'think'}),T(250,120,13,'never!',RD)),
'speak of the devil':()=>card(bgIn('#fff0ea'),person(60,196,.62,{sh:TE,m:'wow'}),wolf(130,196,.6,{m:'wow'}),bubble(30,26,130,48,g('translate(40 24)',C(0,0,14,SKIN[1]),P('M-14 -4 C-14 -20 14 -20 14 -4 C8 -12 -8 -12 -14 -4 Z','#3b2a20'),C(-5,0,2,K,''),C(5,0,2,K,''),T(32,6,12,'Carlos',K,'start',800)),0),
  g('translate(250 196)',R(-40,-150,80,150,4,'#8b6b4a')),A('a-mv','--x0:40px;--x1:0px;--o0:0;--t:2.6s',g('',person(250,196,.66,{sh:BL,m:'happy',sk:SKIN[1],la:[-26,-60]}),P('M240 136 L236 122 L246 132 Z',RD),P('M260 136 L264 122 L254 132 Z',RD)))),
'miss the boat':()=>card(bgOut('#cfe8ff','#c9a26a'),R(0,140,320,100,0,'#3ec5d9',''),wave(160),R(0,130,130,20,0,'#a5835e',''),R(110,130,10,60,2,'#8b6b4a'),
  A('a-sail','',g('translate(220 150)',P('M-50 0 H50 L36 22 H-36 Z',W),R(-30,-24,50,24,3,BL),R(-24,-18,10,8,1,'#cfeaff'),R(-8,-18,10,8,1,'#cfeaff'),R(10,-40,8,16,2,CO))),
  wolf(70,132,.62,{m:'shock',sweat:1,la:[-30,-30],ra:[34,-70],hold:R(-12,-8,24,16,3,SU)}),g('translate(70 30)',R(-40,-12,80,24,6,RD),T(0,5,12,'SOLD OUT',W))),
"it's not rocket science":()=>card(bgIn('#eef3ff'),g('translate(80 130)',P('M0 -70 Q20 -40 16 10 H-16 Q-20 -40 0 -70 Z','#dfe3ea'),C(0,-26,8,'#9fd3ff'),P('M-16 0 L-30 20 L-16 14 Z',CO),P('M16 0 L30 20 L16 14 Z',CO),A('a-rise','',P('M-8 16 Q0 40 8 16 Z',SU))),
  T(80,214,9,'E=mc²  ∫∂x  ∑',K),L(40,206,120,190,4,RD),g('translate(230 90)',R(-50,-30,100,60,10,W),T(0,10,26,'1+1=2',GN)),check(276,60,.9),wolf(230,196,.55,{m:'happy'})),
'the last straw':()=>card(bgIn('#fff0f0'),g('translate(110 196)',P('M-36 -110 H36 L28 0 H-28 Z','rgba(191,227,255,.8)'),R(-33,-100,66,96,4,'rgba(124,198,255,.7)',''),A('a-drip','',P('M38 -100 Q44 -88 38 -82','none','o',' stroke="#7cc6ff" stroke-width="4"'))),
  A('a-mv','--y0:-40px;--y1:0px;--t:2.6s',g('translate(118 70) rotate(14)',R(-3,-40,6,60,2,PK))),clock(220,60,16),person(240,196,.7,{sh:CO,m:'grr',la:[-30,-30],ra:[30,-30]}),T(220,96,12,'late again!',RD)),
"pull someone's leg":()=>card(bgOut(),wolf(110,190,.75,{m:'shock',ra:[30,-30],la:[-30,-30]}),person(214,196,.75,{sh:PU,m:'happy',f:1,la:[-24,-24],ra:[96,-10],hs:'long',hr:'#7a4a2a'}),
  bubble(186,24,116,40,T(58,26,13,'just kidding!',PU),-30),A('a-pop','',T(80,70,18,'?!',CO))),
'in hot water':()=>card(bgIn('#fff0ea'),R(60,190,120,8,3,'#3d4250'),pot(120,190,1),g('translate(120 140)',wolf(0,0,.6,{m:'shock',sweat:1,la:[-30,-60],ra:[30,-60]})),
  R(60,134,120,10,0,'#7cc6ff',''),steam(90,120),steam(150,116),person(254,196,.75,{sh:'#3d4250',acc:'tie',m:'grr',hs:'bald',la:[-30,-50],ra:[30,-30],f:1})),
'as cool as a cucumber':()=>card(bgOffice(),g('translate(90 150)',E(0,0,26,56,'#3fae49'),...[[-8,-30],[8,-10],[-6,14],[6,34]].map(([a,b])=>C(a,b,3,'#2e8b3e','')),C(-10,-16,9,K),C(10,-16,9,K),L(-2,-16,2,-16),P('M-8 4 Q0 10 8 4','none','o',' stroke-width="2.5"'),limb(-22,0,-40,20,'#3fae49'),limb(22,0,40,-14,'#3fae49')),
  wolf(220,196,.8,{m:'relax',acc:'glasses tie',la:[-30,-30],ra:[30,-30]}),A('a-pop','',spark(150,60,1.2,'#7cc6ff'))),
'as busy as a bee':()=>card(bgIn('#fffbe0'),A('a-buzz','',g('translate(220 80)',E(0,0,22,15,SU),L(-8,-14,-8,14,5),L(4,-15,4,15,5),E(-6,-20,10,8,'rgba(255,255,255,.85)'),E(8,-20,10,8,'rgba(255,255,255,.85)'),C(18,-4,2.5,K,''))),
  wolf(120,196,.85,{m:'shock',sweat:1,la:[-40,-80],ra:[40,-80]}),...[[66,70,BL],[110,46,CO],[170,64,TE]].map(([a,b,c],i)=>A('a-bob',`animation-delay:${i*.3}s`,g(`translate(${a} ${b})`,doc(-14,-18,28,34,2,W),R(-14,-18,28,6,0,c,'')))),cal(236,128,'TODAY','12','tasks')),
'as light as a feather':()=>card(bgIn('#f2f7ff'),A('a-float','',g('translate(220 80) rotate(-30)',P('M0 -40 Q22 -10 0 40 Q-22 -10 0 -40 Z',W),L(0,-40,0,48,2))),
  wolf(110,196,.85,{m:'happy',la:[-30,-30],ra:[34,-86]}),g('translate(144 104) rotate(-8)',laptop(0,0,.55,'')),T(220,160,14,'0.5 kg',BL)),
'as stubborn as a mule':()=>card(bgOut('#ffe9c6','#c9b27a'),g('translate(210 180)',E(0,-30,42,26,'#9b7b5a'),C(40,-56,18,'#9b7b5a'),P('M34 -72 L30 -100 L44 -76 Z','#9b7b5a'),P('M46 -72 L54 -98 L54 -70 Z','#9b7b5a'),C(46,-58,2.5,K,''),P('M50 -48 L58 -50','none','o',' stroke-width="2"'),R(-30,-12,10,16,3,'#9b7b5a'),R(16,-12,10,16,3,'#9b7b5a'),P('M-40 -34 q-14 4 -12 20','none','o',' stroke-width="4"')),
  L(250,128,150,130,3,WD),person(110,196,.75,{sh:CO,m:'grr',sweat:1,la:[-20,-56],ra:[36,-60],sk:SKIN[1]}),A('a-pop','',T(290,110,16,'NO.',K))),
'as clear as mud':()=>card(bgIn('#f6efe6','#c9b28a'),g('translate(160 96)',R(-100,-60,200,110,8,W),P('M-80 -30 C-40 -60 -10 20 30 -20 S70 10 80 -36 M-70 10 C-30 -10 0 40 40 0 M-40 30 L40 -40','none','o',' stroke="#6b4a2a" stroke-width="3"'),E(40,30,30,10,'#8a6a45',''),E(-50,-6,22,8,'#8a6a45','')),
  person(80,214,.55,{sh:TE,m:'think'}),wolf(240,214,.55,{m:'think'}),A('a-pop','',T(160,190,24,'???',PU))),
'as fit as a fiddle':()=>card(bgIn('#f0fff4'),person(130,196,.85,{sh:CO,hs:'bald',m:'happy',acc:'glasses',la:[-40,-80],ra:[40,-80]}),A('a-bob','',g('translate(130 106)',R(-50,-4,100,8,3,'#3d4250'),R(-62,-14,14,28,4,K),R(48,-14,14,28,4,K))),
  g('translate(250 150) rotate(20)',E(0,10,22,30,'#b5651d'),E(0,-22,16,20,'#b5651d'),R(-4,-80,8,46,2,'#5a2e14'),L(-6,-30,6,-30,2),L(-6,10,6,10,2),C(-8,0,3,K,''),C(8,0,3,K,''))),
'as old as the hills':()=>card(bgOut('#ffe9c6','#a8c98a'),P('M0 196 Q60 90 140 196 Z','#8fb872'),P('M100 196 Q190 70 300 196 Z','#9fc77f'),g('translate(196 150)',C(-12,0,3,K,''),C(12,0,3,K,''),P('M-30 10 Q0 70 30 10 Q0 30 -30 10 Z',W)),
  g('translate(70 160)',R(-30,-20,60,40,4,'#c9a26a'),T(0,4,10,'JOKES'),P('M-30 -20 L-14 -8 M-30 -20 L-24 0 M30 -20 L14 -8','none','',' stroke="#999" stroke-width="1.5"'),T(0,16,8,'1850')),A('a-rise','',T(100,110,14,'zzz',K))),
'as right as rain':()=>card(bgOut('#cfe0ff'),cloud(160,40,1.2,'#9aa3b8'),...[100,140,180,220].map((x,i)=>A('a-rain',`--d:${i*.2}s`,L(x,56,x-4,70,3,'#7cc6ff'))),
  g('translate(160 108)',P('M-50 0 Q0 -50 50 0 Z',CO),L(0,0,0,70,4),P('M0 70 q0 10 -10 10','none','o',' stroke-width="4"')),wolf(160,196,.7,{m:'happy',acc:'',la:[-30,-30],ra:[10,-60]}),A('a-pop','',spark(250,120,1,SU))),
};
/* ---------- collocations ---------- */
const co={
'make a decision':()=>card(bgOut(),g('translate(160 196)',L(0,0,0,-130,5,WD),g('translate(0 -110)',P('M0 -14 H60 L74 0 L60 14 H0 Z',BL),T(32,5,13,'A',W)),g('translate(0 -76)',P('M0 -14 H-60 L-74 0 L-60 14 H0 Z',CO),T(-32,5,13,'B',W))),
  check(250,80,1),wolf(70,196,.75,{m:'think'}),cal(220,124,'FRIDAY','!','deadline')),
'take a risk':()=>card(bgOut('#cfe8ff','#9aa6bd'),bld(0,240,60,180,'#8a97b2'),bld(260,240,60,170,'#8a97b2'),L(60,80,260,90,3),A('a-tilt','animation-duration:2s',g('translate(160 86)',wolf(0,0,.5,{m:'grr',sweat:1,la:[-50,-40],ra:[50,-40]}),L(-70,-40,70,-40,3,WD)))),
'pay attention':()=>card(bgIn('#f2f7ff'),g('translate(170 90)',R(-110,-60,220,110,6,W),T(0,-26,14,'DETAILS'),...[0,1,2].map(i=>L(-90,-6+i*18,90,-6+i*18,3,'#b9bec8')),A('a-pulse','',C(40,12,14,'none','o'))),
  wolf(80,214,.75,{m:'wow',acc:'glasses',la:[-30,-30],ra:[30,-30]}),A('a-pop','',T(120,140,18,'!',CO))),
'meet a deadline':()=>card(bgOut('#ffe9c6','#9fd67c'),g('translate(250 196)',L(-30,-90,-30,0,4),L(30,-90,30,0,4),R(-30,-96,60,20,4,W),T(0,-82,11,'SUBMIT',GN)),
  clock(80,56,20),T(80,100,14,'11:59',RD),A('a-walk','animation-duration:1s',wolf(160,196,.7,{m:'grr',sweat:1,la:[-20,-60],ra:[34,-40],hold:doc(-6,-30,24,30,2)}))),
'raise awareness':()=>card(bgOut(),g('translate(120 50)',R(-52,-24,104,48,6,W),T(0,7,16,'RECYCLE',GN)),L(120,74,120,140,4,WD),
  person(110,196,.72,{sh:GN,m:'happy',la:[-30,-30],ra:[10,-56]}),g('translate(220 120)',P('M-20 -12 L20 -30 V30 L-20 12 Z',CO),R(-30,-12,12,24,3,'#3d4250'),...[0,1,2].map(i=>A('a-pop',`--d:${i*.3}s`,P(`M${28+i*10} -20 q10 20 0 40`,'none','o',' stroke-width="3"')))),person(250,196,.55,{sh:TE,m:'wow',f:1})),
'draw a conclusion':()=>card(bgIn('#fff6e8'),g('translate(130 100)',R(-100,-70,200,140,6,'#c9a26a'),...[[-70,-40],[-10,-50],[50,-30],[-50,20],[30,30]].map(([a,b])=>R(a-14,b-12,28,24,2,W)+C(a,b-12,4,RD,'')),
  P('M-70 -40 L-10 -50 L50 -30 L30 30 L-50 20 Z','none','',` stroke="${RD}" stroke-width="2"`),T(80,58,26,'!',CO)),g('translate(270 120)',P('M-16 -30 H16 L0 0 L16 30 H-16 L0 0 Z',W),A('a-fill','',P('M-8 26 H8 L0 14 Z',SU))),wolf(266,206,.5,{m:'think'})),
'catch a cold':()=>card(bgOut('#a9b6c9','#8bb874'),cloud(160,40,1.1,'#7d8799'),...[80,130,180,230].map((x,i)=>A('a-rain',`--d:${i*.2}s`,L(x,56,x-4,70,3,'#dff1ff'))),
  A('a-shake','',wolf(140,196,.85,{m:'tired',acc:'cap',la:[-24,-74],ra:[24,-74]})),g('translate(140 112)',R(-12,-8,24,14,4,W)),A('a-pop','',T(230,110,22,'ACHOO!',BL))),
'break a promise':()=>card(bgIn('#fff0f6'),g('translate(160 110)',limb(-90,20,-24,0,SKIN[0]),limb(90,20,24,0,SKIN[1]),C(-20,0,12,SKIN[0]),C(20,0,12,SKIN[1]),P('M-10 -4 Q0 -16 10 -4','none','o',' stroke-width="4"'),A('a-shake','',P('M-2 -24 L4 -12 L-4 -4 L2 8','none','o',` stroke="${RD}" stroke-width="3"`))),
  person(250,196,.6,{sh:PK,m:'sad',hs:'long'}),heart(70,60,1,'#b9bec8'),P('M70 48 L66 60 L74 66 L70 72','none','o',' stroke-width="2"')),
'do research':()=>card(bgIn('#eef8ff'),table(160,196,240),laptop(110,146,.9,R(8,8,22,30,2,BL)+R(34,18,12,20,2,CO)+R(50,12,12,26,2,GN)),book(180,130,60,16,TE)+book(186,114,52,16,SU),
  wolf(270,196,.7,{m:'think',acc:'glasses',ra:[-36,-60],hold:g('',C(0,0,12,'rgba(191,227,255,.6)'),L(8,8,18,18,5,'#6b4a2a'))})),
'make progress':()=>card(bgIn('#f4f0ff'),...['A1','A2','B1','B2','C1'].map((t,i)=>R(30+i*52,170-i*26,52,26+i*26,4,[BL,TE,GN,SU,CO][i])+T(56+i*52,190-i*26+(i?0:0),14,t,W)),
  A('a-climb','',wolf(56,170,.5,{m:'happy'})),A('a-pop','',spark(286,40,1,SU))),
'take notes':()=>card(bgIn('#f2f7ff'),R(30,30,170,90,6,'#2f5e4e'),T(115,70,14,'past simple','#fff'),T(115,92,12,'I went · she saw','#d9f2e6'),
  table(170,196,200),g('translate(170 140)',R(-34,-10,68,10,2,W),...[0,1].map(i=>L(-26,-6+i*0,26,-6,2,'#b9bec8'))),A('a-wiggle','',g('translate(188 126) rotate(30)',R(-3,-24,6,30,2,SU),P('M-3 6 L0 12 L3 6 Z',K))),wolf(260,196,.66,{m:'think',ra:[-40,-50]})),
'give a speech':()=>card(bgIn('#f2f0ff','#d8d0f0'),R(110,120,100,76,6,'#8a5a00'),T(160,170,12,'CLASS 2026',SU),L(150,120,140,90,3),C(140,86,6,'#3d4250'),
  g('translate(160 110)',person(0,0,.66,{sh:BL,m:'happy',hs:'long',hr:'#7a4a2a',la:[-24,-30],ra:[30,-60]}),P('M-26 -64 L0 -76 L26 -64 L0 -54 Z',K)),heads(30,214,8,8,14),heads(210,214,6,6,14),A('a-pop','',T(260,60,16,'bravo!',CO))),
'make an effort':()=>card(bgOut('#ffe9c6','#b8a990'),P('M0 196 L320 120 V240 H0 Z','#c9b28a'),A('a-push','',g('',C(200,120,40,'#9b968a'),T(200,126,12,'ENGLISH',W),wolf(136,168,.75,{m:'grr',sweat:1,la:[40,-60],ra:[46,-40]})))),
'make a mistake':()=>card(bgIn('#fff4f4'),g('translate(110 120)',R(-60,-76,120,152,6,W),...[0,1,2,3].map(i=>T(-46,-44+i*30,12,['2+2=4','3×3=9','7−2=6','5+5=10'][i],K,'start',800)+(i===2?cross(40,-48+i*30,.6):check(40,-48+i*30,.6)))),
  wolf(240,196,.75,{m:'sad',la:[-30,-30],ra:[-12,-66]}),A('a-pop','',T(260,70,18,'oops!',RD))),
'keep in touch':()=>card(bgOut('#e6f0ff','#9fd67c'),phone(70,120,1.3,R(3,6,18,8,3,BL)+R(4,18,14,8,3,'#cfe0ff')),phone(250,120,1.3,R(5,6,16,8,3,'#cfe0ff')+R(3,18,18,8,3,PU)),
  P('M100 90 Q160 30 220 90','none','o',' stroke-dasharray="6 8"'),A('a-pass2','',heart(100,90,.7,PK)),wolf(120,206,.45,{m:'happy'}),person(200,206,.45,{sh:TE,m:'happy',f:1})),
'take into account':()=>card(bgIn('#eef8ff'),phone(90,110,1.6,g('translate(12 18)',cloud(0,0,.25,'#9aa3b8'),...[-6,0,6].map(x=>L(x,6,x-2,12,1.5,BL)))+T(12,40,8,'80%',BL)),
  g('translate(190 50)',R(0,0,96,110,6,W),...['passport','tickets','weather'].map((t,i)=>R(10,16+i*30,16,16,3,W)+T(34,29+i*30,11,t,K,'start',800)),P('M13 84 l5 6 l9 -12','none','o',` stroke="${GN}" stroke-width="4"`)),
  g('translate(150 196)',L(0,0,0,-40,3),P('M-24 -40 Q0 -64 24 -40 Z',BL)),wolf(250,206,.5,{m:'think'})),
'heavy rain':()=>card(bgOut('#7f8ba3','#6f88a6'),cloud(80,36,1.2,'#4e5566'),cloud(220,40,1.3,'#5d6577'),bld(10,190,50,90,'#a59f94'),bld(250,190,60,110,'#a59f94'),
  ...Array.from({length:14},(_,i)=>A('a-rain',`--d:${(i%5)*.15}s`,L(30+i*20,60+(i%3)*10,24+i*20,80+(i%3)*10,3,'#dff1ff'))),R(0,180,320,60,0,'#5e7fa8',''),wave(196,'#cfe6ff'),
  g('translate(160 190)',wolf(0,0,.6,{m:'shock',ra:[20,-70]}),P('M-30 -86 Q20 -120 60 -86 Z',RD)),T(160,226,12,'Bogotá',W)),
'strong coffee':()=>card(bgIn('#fff2e6'),g('translate(130 150)',P('M-40 -60 H40 L34 20 Q0 34 -34 20 Z',W),E(0,-60,40,8,'#5a3010'),P('M40 -40 Q66 -40 62 -16 Q58 0 38 0','none','o',' stroke-width="5"'),
  A('a-pulse','',g('',limb(-40,-30,-70,-50,SU),C(-70,-56,9,SU))),A('a-pulse','animation-delay:.3s',g('',limb(40,-30,70,-56,SU),C(70,-60,9,SU))),C(-12,-24,3,K,''),C(12,-24,3,K,''),P('M-8 -10 Q0 -4 8 -10','none','o',' stroke-width="2.5"')),
  steam(116,70),steam(146,66),wolf(256,196,.7,{m:'wow',la:[-30,-30],ra:[30,-30]})),
'highly recommend':()=>card(bgIn('#f6fff0'),g('translate(130 104)',R(-90,-60,180,120,10,W),...[0,1,2,3,4].map(i=>A('a-pop',`--d:${i*.15}s`,spark(-60+i*30,-26,1,SU))),T(0,14,15,'Great course!'),T(0,36,11,'– Andrés','#6b6760','middle',800)),
  wolf(256,196,.75,{m:'happy',la:[-30,-30],ra:[30,-74]}),g('translate(286 102)',R(-10,-14,20,28,8,G),R(-6,-28,10,18,5,G))),
'bitterly disappointed':()=>card(bgOut('#c6cede','#3fae49'),g('translate(160 50)',R(-70,-24,140,48,6,K),T(-34,10,26,'0',SU),T(0,8,20,'–',W),T(34,10,26,'3',SU)),
  person(70,196,.7,{sh:BL,m:'sad',la:[-20,-60],ra:[20,-60]}),wolf(160,196,.7,{m:'sad',acc:'cap'}),person(250,196,.7,{sh:BL,m:'sad',hs:'long',f:1,sk:SKIN[2]}),
  ...[[60,104],[150,96],[240,104]].map(([a,b],i)=>A('a-drip',`animation-delay:${i*.4}s`,P(`M${a} ${b} C${a-3} ${b+6} ${a-3} ${b+9} ${a} ${b+10} C${a+3} ${b+9} ${a+3} ${b+6} ${a} ${b} Z`,'#9fd3ff')))),
'fully aware':()=>card(bgIn('#fffbe8'),g('translate(110 104)',R(-60,-70,120,140,6,W),T(0,-46,12,'RISKS',RD),...[0,1,2,3].map(i=>L(-44,-24+i*16,44,-24+i*16,3,'#b9bec8')),P('M-30 50 q10 -10 20 0 t20 0','none','o',' stroke-width="2"')),
  g('translate(110 40)',P('M0 -18 L20 16 H-20 Z',SU),T(0,12,18,'!')),wolf(240,196,.75,{m:'wow',acc:'glasses'}),check(270,70,1)),
'deeply concerned':()=>card(bgNight(),clock(270,50,16),T(270,84,11,'1:00 AM',W),person(70,196,.7,{sh:TE,m:'sad',sweat:1}),person(140,196,.7,{sh:PU,hs:'long',m:'sad',sk:SKIN[1]}),
  g('translate(240 196)',R(-30,-40,60,40,6,'#3b3f7a'),person(0,-6,.45,{sh:CO,m:'smile',ra:[20,-40],hold:phone(0,-6,.35,'',BL)}))),
'highly unlikely':()=>card(bgOut(),sun(250,60,26),phone(110,120,1.6,g('translate(12 14)',C(0,0,6,SU))+T(12,32,10,'2%',BL)+T(12,40,5,'rain')),wolf(220,196,.7,{m:'relax',acc:'glasses'})),
'harmonious coexistence':()=>card(bgIn('#f4fff2'),g('translate(60 40)',R(0,0,96,84,6,W),T(48,16,10,'CHORES'),...['dishes ✓','trash ✓','floor ✓'].map((t,i)=>T(10,38+i*16,10,t,K,'start',800))),
  wolf(190,196,.62,{m:'happy',ra:[30,-40],hold:g('',L(0,0,10,36,3,WD),R(4,32,18,8,3,'#9fd3ff'))}),person(260,196,.62,{sh:CO,m:'happy',f:1,sk:SKIN[2],ra:[30,-40],hold:E(0,0,14,4,W)}),
  A('a-pop','',heart(226,70,.9,PK)),house(90,196,.5,'#ffe1b0',TE)),
};
/* ---------- slang ---------- */
const sl={
'no cap':()=>card(bgIn('#fff4e8'),g('translate(90 110)',P('M-46 30 L0 -46 L46 30 Z','#f4c06a'),P('M-40 24 L0 -40 L40 24 Z','#ff7a4c',''),...[[-10,0],[12,-12],[4,14]].map(([a,b])=>C(a,b,6,'#b8352a',''))),
  g('translate(250 70)',P('M-26 6 Q-24 -24 0 -24 Q24 -24 26 6 Z',BL),P('M4 4 L40 6 Q30 14 4 12 Z',BL),L(-30,-28,40,20,5,RD)),wolf(230,196,.7,{m:'happy',la:[-30,-30],ra:[30,-70]})),
'lowkey':()=>card(bgIn('#f2f0ff'),g('translate(90 90)',C(0,0,34,W),L(0,0,-22,16,5,K),...[0,1,2,3,4,5,6].map(i=>`<path d="M0 -40L0 -46" stroke="${i<2?BL:'#c3c8d2'}" stroke-width="5" stroke-linecap="round" transform="rotate(${-120+i*40})"/>`).join(''),T(0,62,12,'LOW')),
  doc(214,40,56,70,3),T(242,66,11,'EXAM',RD),A('a-shake','animation-duration:.25s',wolf(210,196,.7,{m:'smile',sweat:1}))),
'highkey':()=>card(bgIn('#fff0f6'),g('translate(80 90)',C(0,0,34,W),L(0,0,22,16,5,K),...[0,1,2,3,4,5,6].map(i=>`<path d="M0 -40L0 -46" stroke="${CO}" stroke-width="5" stroke-linecap="round" transform="rotate(${-120+i*40})"/>`).join(''),T(0,62,12,'MAX',CO)),
  A('a-bob','animation-duration:.6s',wolf(210,196,.8,{m:'happy',acc:'phones',la:[-36,-70],ra:[36,-70]})),A('a-rise','',heart(150,70,.8,PK)),A('a-rise','--d:1s',note(270,70,1,PU))),
'it slaps':()=>card(bgNight(),A('a-pulse','animation-duration:.5s',g('translate(90 196)',R(-40,-120,80,120,8,'#2b2f3a'),C(0,-80,20,'#555c6b'),C(0,-80,8,K),C(0,-34,26,'#555c6b'),C(0,-34,10,K))),
  ...[0,1,2].map(i=>A('a-rise',`--d:${i*.5}s`,note(150+i*30,90,1.1,[SU,PK,'#5ff0e0'][i]))),A('a-bob','animation-duration:.5s',wolf(240,196,.75,{m:'happy',acc:'glasses',la:[-36,-70],ra:[36,-70]}))),
'spill the tea':()=>card(bgIn('#fff4ea'),g('translate(150 110) rotate(-30)',P('M-30 -20 H30 L24 20 Q0 30 -24 20 Z',W),P('M30 -10 Q46 -10 44 4 Q42 12 28 10','none','o',' stroke-width="4"')),
  A('a-drip','',P('M118 140 Q110 170 140 186 Q170 196 200 186','none','o',' stroke="#c48a52" stroke-width="8"')),E(170,192,40,6,'#c48a52'),
  person(60,196,.7,{sh:PK,hs:'long',m:'wow'}),wolf(260,196,.7,{m:'wow',f:1}),bubble(40,20,96,40,T(48,24,13,'and then…',PU),-20)),
'ghost someone':()=>card(bgIn('#f2f2ff'),phone(90,116,1.7,R(2,4,18,7,3,BL)+R(2,14,18,7,3,BL)+R(2,24,18,7,3,BL)+T(16,40,5,'seen ✓✓','#6b6760','end')),
  A('a-float','',g('translate(220 100)',P('M-30 40 V-10 Q-30 -44 0 -44 Q30 -44 30 -10 V40 L20 30 L10 40 L0 30 L-10 40 L-20 30 Z',W),E(-10,-14,4,6,K,''),E(10,-14,4,6,K,''),E(0,4,5,4,K,''))),A('a-fade','',T(220,180,12,'…bye',PU))),
'salty':()=>card(bgOut('#dceaff','#3fae49'),g('translate(80 196)',R(-22,-80,44,80,10,W),P('M-22 -80 Q0 -100 22 -80','#c3c8d2'),...[[-8,-94],[0,-96],[8,-94]].map(([a,b])=>C(a,b,2,K,'')),T(0,-36,14,'SALT')),
  ...[0,1,2].map(i=>A('a-fall',`--d:${i*.4}s`,R(150+i*20,60,4,4,1,W))),wolf(200,196,.8,{m:'grr',la:[-20,-40],ra:[20,-40]}),g('translate(264 56)',R(-30,-16,60,32,6,K),T(0,7,16,'2–3',SU))),
'bet':()=>card(bgIn('#f0fff4'),g('translate(160 120)',limb(-80,30,-12,0,G),limb(80,30,12,0,SKIN[1]),C(-6,0,14,G),C(6,0,14,SKIN[1])),wolf(70,196,.66,{m:'happy',ra:[60,-60]}),person(250,196,.66,{sh:CO,m:'happy',f:1,ra:[60,-60]}),
  clock(160,50,18),T(160,86,12,'8:00',K),A('a-pop','',T(240,60,20,'bet!',GN))),
'touch grass':()=>card(bgOut('#cfeaff','#7cc46b'),sun(270,50,20),...Array.from({length:12},(_,i)=>P(`M${20+i*26} 214 l4 -18 l4 18`,'#3fae49','')),
  wolf(150,206,.85,{m:'relax',la:[-36,-4],ra:[36,-4]}),phone(60,200,.6,'','#2b2f3a'),L(40,180,80,220,3,RD)),
'rizz':()=>card(bgIn('#fff0f6'),wolf(160,196,.9,{m:'smile',acc:'glasses',la:[-30,-30],ra:[30,-80]}),...[[70,70],[250,60],[90,140],[240,140]].map(([a,b],i)=>A('a-pop',`--d:${i*.3}s`,heart(a,b,.8,PK))),
  A('a-pop','--d:.6s',spark(200,70,1,SU)),A('a-pop','--d:1.1s',spark(120,60,.8,SU))),
'mid':()=>card(bgIn('#f6f4ee'),g('translate(110 110)',R(-70,-50,140,90,6,K),R(-60,-40,120,70,3,'#555c6b'),T(0,4,22,'5/10',SU),L(-60,52,60,52,6,'#3d4250')),
  g('translate(110 196)',P('M-20 -40 L20 -40 L14 0 H-14 Z',W),...[-10,0,10].map(x=>C(x,-44,6,'#ffe9a8'))),wolf(250,196,.75,{m:'tired',la:[-30,-30],ra:[30,-30]}),A('a-pop','',T(250,70,16,'meh.',K))),
"it's giving":()=>card(bgIn('#fff3fb'),g('translate(110 196)',R(-40,-150,80,150,30,'#cfe6ff'),R(-34,-144,68,138,26,'#e8f3ff','')),
  wolf(110,190,.7,{m:'happy',acc:'glasses cap'}),g('translate(240 70)',R(-36,-22,72,44,6,K),C(-14,0,9,W),C(14,0,9,W),R(-20,14,40,6,2,'#555c6b')),T(240,120,22,"90s",PU),A('a-pop','',spark(276,150,.9,PK))),
'FOMO':()=>card(bgIn('#eef3ff'),g('translate(220 110)',R(-80,-80,160,120,10,'#2b2f3a'),R(-72,-72,144,104,4,'#7c4dff'),...[[-40,30],[0,24],[40,30]].map(([a,b],i)=>g(`translate(${a} ${b})`,person(0,0,.4,{sh:[CO,SU,TE][i],m:'happy',la:[-20,-60],ra:[20,-60]}))),
  ...[[-50,-50,SU],[30,-56,PK],[50,-40,'#5ff0e0']].map(([a,b,c],i)=>A('a-fall',`--d:${i*.4}s`,R(a,b,6,8,1,c)))),
  wolf(70,206,.75,{m:'sad',sweat:1,la:[-30,-30],ra:[30,-30]})),
'hits different':()=>card(R(0,0,320,240,0,'#ffd9b8',''),A('a-glow','',C(160,196,60,'rgba(255,201,40,.4)','')),C(160,196,36,SU),R(0,196,320,44,0,'#e0c49a',''),L(0,196,320,196,3),
  g('translate(110 196)',P('M-24 -40 H24 L20 0 H-20 Z',W),E(0,-40,24,5,'#5a3010'),P('M24 -30 Q36 -30 34 -18 Q32 -12 22 -12','none','o',' stroke-width="4"')),steam(100,140),steam(120,136),
  clock(270,50,16),T(270,84,12,'5:00 AM',K),wolf(230,196,.6,{m:'relax'}),A('a-pop','',spark(60,60,1,W))),
};
for(const k in id)ILL['id:'+k]=id[k];
for(const k in co)ILL['co:'+k]=co[k];
for(const k in sl)ILL['sl:'+k]=sl[k];
/* ---------- compound adjectives: personality, with the two halves on a tag ---------- */
const hyTag=w=>{const[a,...b]=w.split('-'),bb=b.join('-'),wa=a.length*9+16,wb=bb.length*9+16;return g('translate(14 14)',R(0,0,wa,26,13,SU),T(wa/2,18,13,a),T(wa+8,18,15,'-'),R(wa+16,0,wb,26,13,W),T(wa+16+wb/2,18,13,bb))};
const keys=(x,y)=>g(`translate(${x} ${y})`,C(0,0,8,'none','o'),R(6,-3,22,6,2,SU),R(20,3,4,6,1,SU),R(26,3,4,5,1,SU));
const cmp={
'easy-going':()=>card(bgIn('#f0fff6'),R(30,150,110,10,5,'#c9a26a'),L(40,160,30,196,3),L(130,160,140,196,3),L(40,160,130,150,2),wolf(86,150,.6,{m:'relax',la:[-24,-50],ra:[24,-50]}),
  person(240,196,.7,{sh:CO,m:'shock',sweat:1,la:[-34,-70],ra:[34,-70]}),A('a-shake','',T(240,70,16,'DEADLINE!',RD)),T(90,186,13,'no stress',GN)),
'laid-back':()=>card(bgOut('#bfe9ff','#f6dea3'),R(0,150,320,40,0,'#3ec5d9',''),wave(160),palm(60,196,.9),palm(264,196,.8),
  P('M110 196 L150 160 L230 160 L250 196','none','o',' stroke-width="3"'),P('M130 170 Q190 186 240 170','#ffe1b0','o'),wolf(190,182,.5,{m:'relax',acc:'glasses',la:[-30,-60],ra:[30,-60]})),
'open-minded':()=>card(bgIn('#f4f0ff'),g('translate(160 130)',C(0,-20,46,SKIN[0]),P('M-46 -20 C-50 -80 50 -80 46 -20 C40 -40 -40 -40 -46 -20 Z','#3b2a20'),
  A('a-rise','',g('',bulb(-40,-90,.4),heart(0,-110,.6,PK),T(40,-92,18,'?',BL))),face('happy',14)),...[[60,60],[260,60],[70,170],[250,170]].map(([a,b],i)=>A('a-pop',`--d:${i*.3}s`,spark(a,b,.8,[SU,PK,TE,BL][i])))),
'narrow-minded':()=>card(bgIn('#f2f2f2'),g('translate(160 140)',R(-60,-110,120,110,10,'#c3c8d2'),R(-30,-80,60,80,6,'#8b929b'),A('a-pop','',cross(0,-40,.8))),
  ...['new','ideas','?'].map((t,i)=>A('a-mv',`--x0:${i%2?40:-40}px;--x1:0px;--t:2.6s`,g(`translate(${i%2?260:60} ${70+i*36})`,R(-26,-12,52,24,8,[SU,PK,TE][i]),T(0,5,12,t)))),person(160,214,.5,{sh:'#3d4250',m:'grr',la:[-26,-30],ra:[26,-30]})),
'absent-minded':()=>card(bgIn('#eef3ff'),wolf(110,196,.85,{m:'think',la:[-30,-30],ra:[20,-70]}),A('a-pop','',T(110,40,24,'?',PU)),A('a-pop','--d:.5s',T(140,60,18,'?',PU)),
  g('translate(250 196)',R(-36,-50,72,50,4,'#a5835e'),R(-30,-44,60,10,2,'#c9a26a')),A('a-bob','',keys(240,140)),T(250,112,12,'keys?',BL)),
'bad-tempered':()=>card(bgIn('#eef3ff'),R(30,130,150,66,4,'#d8dee8'),person(80,130,.66,{sh:TE,acc:'cap',m:'sad',sweat:1}),
  person(240,196,.85,{sh:RD,m:'grr',hs:'bald',la:[-40,-80],ra:[30,-30]}),A('a-shake','',g('translate(240 52)',cloud(0,0,.9,'#5d6577'),P('M-4 4 L-12 18 L0 16 L-6 30','none','o',` stroke="${SU}" stroke-width="3"`))),bubble(130,30,70,36,T(35,24,16,'!!#@',RD),30)),
'quick-tempered':()=>card(bgIn('#fff0ea'),g('translate(140 150)',C(0,0,40,K),P('M20 -30 Q40 -60 60 -50','none','o',' stroke-width="4"'),A('a-pulse','animation-duration:.4s',spark(62,-52,1,SU))),
  person(250,196,.8,{sh:CO,m:'grr',la:[-34,-60],ra:[34,-60]}),A('a-rise','',steam(234,96)),A('a-rise','--d:.5s',steam(266,96)),T(140,60,14,'3… 2… 1…',RD)),
'hard-working':()=>card(bgIn('#eef3ff'),table(140,196,200),laptop(140,146,.9,R(10,10,60,6,2,'#a7c4ff')+R(10,22,40,6,2,'#a7c4ff')),...[0,1,2].map(i=>doc(56+i*4,96-i*8,34,44,2)),
  wolf(260,196,.8,{m:'grr',acc:'tie',la:[-40,-50],ra:[-30,-58]}),A('a-pop','',spark(200,50,.8,SU)),T(220,40,14,'TEAM MVP',BL)),
'self-confident':()=>card(bgIn('#eef3ff'),R(30,150,90,46,4,'#3d4250'),person(76,150,.6,{sh:'#3d4250',acc:'tie',m:'smile',hs:'bald'}),
  wolf(220,196,.95,{m:'happy',acc:'tie',la:[-30,-30],ra:[34,-80]}),A('a-pop','',spark(270,60,1,SU)),bubble(110,56,110,36,T(55,24,13,"I've got this",BL),30)),
'self-conscious':()=>card(bgIn('#f6f0ff'),R(100,140,120,56,6,'#8a5a00'),L(160,140,160,110,3),C(160,104,6,'#3d4250'),
  g('translate(160 140)',person(0,0,.7,{sh:PU,m:'sad',sweat:1,la:[-14,-40],ra:[14,-40]}),E(-16,-50,5,3,'#ff6b8a',''),E(16,-50,5,3,'#ff6b8a','')),heads(30,222,6,6,14),heads(220,222,6,6,14),...[0,1,2].map(i=>A('a-pop',`--d:${i*.3}s`,T(60+i*100,70,20,'…',K)))),
'self-centred':()=>card(bgIn('#fff4f0'),g('translate(160 90)',R(-40,-50,80,90,4,'#c9a26a'),R(-32,-42,64,74,3,'#ffe7a8'),C(0,-10,16,SKIN[0]),P('M-16 -14 C-18 -32 18 -32 16 -14 C10 -22 -10 -22 -16 -14 Z','#3b2a20'),face('smile',8)),
  person(160,196,.7,{sh:CO,m:'happy',la:[-30,-30],ra:[34,-80]}),person(50,196,.55,{sh:TE,m:'tired'}),wolf(270,196,.5,{m:'tired'}),bubble(200,30,90,34,T(45,22,13,'me, me, me',CO),-30)),
'big-headed':()=>card(bgIn('#fffbe0'),g('translate(160 196)',R(-19,-54,38,42,15,BL),R(-15,-16,12,16,5,PANTS),R(3,-16,12,16,5,PANTS),limb(15,-44,40,-80,BL),C(40,-80,5,SKIN[0]),
  g('translate(0 -112)',C(0,0,50,SKIN[0]),P('M-50 0 C-56 -60 56 -60 50 0 C40 -26 -40 -30 -50 0 Z','#3b2a20'),face('smile',20)),g('translate(40 -96)',P('M-14 -20 H14 V-6 Q14 8 0 10 Q-14 8 -14 -6 Z',SU),R(-4,10,8,8,1,SU),R(-12,18,24,6,2,WD)))),
'level-headed':()=>card(bgIn('#eef8ff'),g('translate(160 196)',wolf(0,0,.8,{m:'relax',la:[-60,-40],ra:[60,-40]}),A('a-tilt','animation-duration:4s',g('',L(-60,-118,60,-118,4),R(-70,-130,20,12,3,SU),R(50,-130,20,12,3,SU))),L(0,-118,0,-104,3)),
  A('a-shake','',T(60,60,16,'CRISIS',RD)),A('a-shake','animation-delay:.2s',T(260,70,16,'!!!',RD))),
'warm-hearted':()=>card(bgIn('#fff0ea'),sofa(160,196,1,'#ff9fb2'),person(130,168,.66,{sh:'#c9743f',hs:'bun',hr:'#d8d8d8',m:'happy',acc:'glasses',la:[-30,-40],ra:[40,-40]}),
  wolf(194,168,.5,{m:'happy'}),A('a-pulse','',heart(160,50,1.4,RD)),steam(250,150),g('translate(254 196)',R(-12,-24,24,24,5,W))),
'kind-hearted':()=>card(bgOut(),person(110,196,.75,{sh:TE,m:'happy',ra:[40,-30],hold:g('',R(-4,-6,30,26,4,'#c9a26a'),L(10,-6,10,-16,3))}),
  person(220,196,.75,{sh:PU,hs:'long',m:'happy',f:1,hr:'#7a4a2a',ra:[40,-30],hold:R(-6,-6,26,30,4,CO)}),A('a-pop','',heart(165,100,1,PK)),T(165,74,14,'Can I help?',TE)),
'cold-hearted':()=>card(bgIn('#e8f2ff'),g('translate(110 196)',person(0,0,.85,{sh:'#7cc6ff',m:'grr',la:[-30,-30],ra:[30,-30]}),g('translate(0 -36)',heart(0,0,.7,'#cfeaff'),...[[-6,-4],[6,2]].map(([a,b])=>L(a-3,b,a+3,b,1.5,'#7cc6ff'))))
  ,...[[200,60],[260,90],[220,140]].map(([a,b],i)=>A('a-fall',`--d:${i*.4}s`,snow(a,b,1))),T(240,190,12,'ignore','#6b6760')),
'two-faced':()=>card(bgIn('#f6f0ff'),g('translate(160 120)',P('M0 -60 A60 60 0 0 0 0 60 Z',SKIN[0]),P('M0 -60 A60 60 0 0 1 0 60 Z','#b8c4d6'),L(0,-60,0,60,3),
  C(-24,-10,5,K,''),P('M-36 16 Q-22 30 -8 16','none','o',' stroke-width="3"'),C(24,-10,5,K,''),P('M8 -24 L36 -16','none','o',' stroke-width="3"'),P('M8 26 Q22 14 36 26','none','o',' stroke-width="3"')),
  T(80,210,14,'nice',GN),T(240,210,14,'mean',RD)),
'well-mannered':()=>card(bgIn('#fff6ea'),table(160,196,240),...[[70,TE],[250,PK]].map(([x,c],i)=>person(x,160,.55,{sh:c,m:'happy',hs:i?'long':'short',f:i})),
  g('translate(160 140)',E(0,0,22,6,W),C(-30,-6,3,'#9aa0aa')),bubble(40,56,90,34,T(45,22,12,'please',TE),20),bubble(190,56,96,34,T(48,22,12,'thank you',CO),-20)),
'strong-willed':()=>card(bgOut('#ffe9c6','#b8a990'),mountain(200,196,240,170,'#8a7a6a'),A('a-walk','',wolf(120,150,.55,{m:'grr',acc:'pack',la:[-30,-50],ra:[30,-40]})),g('translate(200 30)',L(0,0,0,30,3),P('M0 0 L24 6 L0 12 Z',RD))),
'thick-skinned':()=>card(bgIn('#eef3ff'),g('translate(130 196)',wolf(0,0,.85,{m:'relax',acc:'phones'}),P('M-60 -150 Q0 -190 60 -150 V-10 Q0 20 -60 -10 Z','rgba(124,198,255,.25)','o')),
  ...[0,1,2].map(i=>A('a-mv',`--x0:60px;--x1:0px;--t:2s;animation-delay:${i*.6}s`,g(`translate(${236} ${60+i*40})`,R(-30,-12,60,24,8,RD),T(0,5,12,'!!',W))))),
'thin-skinned':()=>card(bgIn('#fff0f0'),person(90,196,.8,{sh:TE,m:'happy',la:[-30,-30],ra:[30,-60]}),bubble(40,56,90,34,T(45,22,13,'haha jk',TE),10),
  wolf(230,196,.8,{m:'sad',la:[-30,-30],ra:[30,-30]}),A('a-drip','',P('M250 104 C247 110 247 113 250 114 C253 113 253 110 250 104 Z','#9fd3ff')),A('a-shake','',T(230,60,20,'!',RD))),
'tight-fisted':()=>card(bgIn('#f6f4ee'),g('translate(110 120)',R(-40,-20,80,50,14,'#c9a26a'),...[0,1,2,3].map(i=>R(-34+i*18,-30,16,24,7,'#c9a26a')),T(0,14,14,'$',WD)),
  person(110,196,.6,{sh:'#3d4250',m:'grr',hs:'bald'}),g('translate(240 140)',P('M-24 -30 H24 L20 20 Q0 30 -20 20 Z',W)),steam(232,100),person(250,196,.55,{sh:CO,m:'sad',f:1}),A('a-pop','',T(110,40,16,'no.',K))),
'quick-witted':()=>card(bgIn('#f4f0ff'),R(0,196,320,44,0,'#8a5a00',''),g('translate(110 196)',person(0,0,.8,{sh:PU,acc:'tie',m:'happy',ra:[30,-56]}),C(30,-56,5,'#3d4250')),
  A('a-pop','',spark(110,40,1,SU)),A('a-pop','--d:.4s',T(200,70,16,'ha ha!',CO)),heads(170,214,8,8,16)),
'good-natured':()=>card(bgOut(),wolf(160,196,.9,{m:'happy',la:[-40,-60],ra:[40,-60]}),person(60,196,.6,{sh:TE,m:'happy'}),person(260,196,.6,{sh:PK,hs:'long',m:'happy',f:1}),
  A('a-pop','',heart(100,70,.8,PK)),A('a-pop','--d:.5s',heart(220,66,.8,PK)),sun(276,44,14)),
};
for(const k in cmp)ILL['cmp:'+k]=()=>{cardTop=hyTag(k);try{return cmp[k]()}finally{cardTop=''}};
/* ---------- binomials: the pair, always in this order ---------- */
const bin={
'wild and crazy':()=>card(bgNight(),...[[60,60,PK],[150,40,SU],[250,70,'#5ff0e0'],[100,130,CO],[220,140,PU]].map(([a,b,c],i)=>A('a-pop',`--d:${i*.2}s;--t:1.6s`,spark(a,b,1,c))),A('a-bob','animation-duration:.4s',person(160,196,.85,{sh:CO,m:'wow',acc:'glasses',la:[-40,-80],ra:[40,-80]}))),
'calm and collected':()=>card(bgOffice(),table(150,196,200),R(110,140,80,8,2,W),person(150,150,.7,{sh:BL,hs:'long',m:'relax',la:[-24,-30],ra:[30,-34]}),...[60,240].map((x,i)=>person(x,196,.55,{sh:[TE,PK][i],m:'shock',sweat:1,la:[-30,-60],ra:[30,-60]})),T(150,46,15,'EXAM',RD)),
'prim and proper':()=>card(bgIn('#fff6fa'),table(160,196,220),g('translate(160 146)',E(0,0,24,7,W),L(-34,-10,-34,6,2),L(34,-10,34,6,2)),
  person(160,146,.72,{sh:PK,hs:'bun',hr:'#7a4a2a',m:'smile',acc:'glasses',la:[-30,-30],ra:[30,-50],hold:g('',P('M0 0 H14 L10 10 H4 Z',W))}),g('translate(160 50)',R(-36,-14,72,28,8,W),T(0,6,12,'manners',PK))),
'high and mighty':()=>card(bgIn('#f6f0ff'),R(140,90,60,106,4,'#c9a26a'),person(170,90,.66,{sh:PU,m:'grr',acc:'glasses',la:[-30,-30],ra:[30,-60]}),P('M150 26 L156 40 L170 30 L184 40 L190 26 V48 H150 Z',SU),
  person(60,196,.55,{sh:TE,m:'tired'}),person(270,196,.55,{sh:CO,m:'tired',f:1})),
'meek and mild':()=>card(bgOut(),g('translate(110 196)',E(0,-30,36,26,W),...[[-24,-50],[0,-58],[24,-50],[-30,-24],[30,-24]].map(([a,b])=>C(a,b,12,W)),C(32,-44,14,'#3d4250'),C(36,-46,2,W,''),R(-20,-8,8,10,2,'#3d4250'),R(14,-8,8,10,2,'#3d4250')),
  wolf(240,196,.8,{m:'smile',la:[-30,-30],ra:[30,-60]}),A('a-pop','',T(250,60,14,'but tough!',CO))),
'sweet and innocent':()=>card(bgIn('#fff0f6'),person(120,196,.85,{sh:PK,hs:'long',hr:'#f4c06a',m:'happy',la:[-30,-30],ra:[30,-30]}),P('M98 104 Q120 92 142 104','none','o',` stroke="${SU}" stroke-width="5"`),
  g('translate(230 120)',L(0,10,0,76,5,W),L(0,10,0,76,2,'#c3c8d2'),C(0,0,24,PK),P('M0 0 m-14 0 a14 14 0 1 1 14 14 a8 8 0 1 1 -8 -8','none','o',' stroke="#fff" stroke-width="4"'))),
'safe and sound':()=>card(bgOut(),house(150,196,1.1,'#ffd6a8',CO,{door:'#ffe7a8'}),wolf(240,196,.65,{m:'happy',acc:'pack'}),person(286,196,.55,{sh:TE,m:'happy',f:1}),check(80,60,1.1),A('a-pop','',heart(150,40,.8,PK))),
'sick and tired':()=>card(bgOut('#dceaff','#c9cfdc'),g('translate(80 196)',L(0,0,0,-130,4,'#6b7280'),R(-24,-150,48,24,4,BL),T(0,-133,12,'BUS',W)),clock(80,40,14),
  wolf(190,196,.8,{m:'tired',la:[-30,-20],ra:[30,-20]}),A('a-rise','',T(250,100,16,'ugh…',K)),T(270,60,13,'45 min',RD)),
'loud and clear':()=>card(bgOut(),g('translate(80 130)',P('M-20 -12 L20 -30 V30 L-20 12 Z',CO),R(-30,-12,12,24,3,'#3d4250'),...[0,1,2].map(i=>A('a-pop',`--d:${i*.3}s`,P(`M${28+i*12} -24 q12 24 0 48`,'none','o',' stroke-width="3"')))),
  wolf(240,196,.8,{m:'happy',la:[-20,-80],ra:[30,-60]}),check(274,60,.9)),
'peace and quiet':()=>card(R(0,0,320,240,0,'#e8f5ef',''),R(0,196,320,44,0,'#cfe6d8',''),L(0,196,320,196,3),R(40,40,90,80,6,'#bfe3ff'),tree(85,112,.6,'#4caf50'),
  wolf(200,196,.85,{m:'relax',acc:'phones',la:[-20,-30],ra:[20,-30]}),T(270,60,14,'shh…',GN),A('a-rise','',note(280,120,.8,'#9aa0aa'))),
'pros and cons':()=>card(bgIn('#f6f6ff'),g('translate(160 196)',L(0,0,0,-120,4),P('M-20 0 H20 L0 -14 Z',K),A('a-tilt','',g('',L(-90,-120,90,-120,4),P('M-110 -120 H-70 L-80 -96 H-100 Z',GN),T(-90,-124,15,'PROS',GN),P('M70 -120 H110 L100 -96 H80 Z',RD),T(90,-124,15,'CONS',RD)))),
  check(70,170,.9),cross(250,170,.9)),
'ups and downs':()=>card(bgOut('#ffeef6','#ffd6e8'),P('M20 160 L60 80 L100 140 L140 60 L180 150 L220 90 L260 160 L300 70','none','o',` stroke="${CO}" stroke-width="8"`),
  A('a-bob','',heart(140,48,.8,PK)),person(70,214,.5,{sh:TE,m:'happy'}),person(250,214,.5,{sh:PK,hs:'long',m:'happy',f:1})),
'odds and ends':()=>card(bgIn('#f6efe6'),R(40,120,240,76,6,'#a5835e'),R(50,96,220,30,4,'#c9a26a'),C(160,111,4,K,''),
  ...[[70,80,'#3d4250','key'],[110,70,SU,'tape'],[150,84,BL,'pen'],[200,72,CO,'clip'],[246,82,TE,'coin']].map(([a,b,c],i)=>A('a-bob',`animation-delay:${i*.2}s`,g(`translate(${a} ${b}) rotate(${i*14-20})`,R(-12,-6,24,12,4,c))))),
'trial and error':()=>card(bgIn('#eef3ff'),laptop(110,180,1.1,T(40,16,9,'run #1',K)+cross(20,32,.5)+T(40,42,9,'run #2 ✓',GN)),...[0,1,2].map(i=>cross(220+i*22,60,.6)),check(286,60,.6),
  wolf(250,196,.66,{m:'happy',la:[-30,-30],ra:[30,-60]})),
'by and large':()=>card(bgIn('#f6fff0'),g('translate(110 110)',C(0,0,56,'#3fae49'),P('M0 0 L0 -56 A56 56 0 0 1 44 34 Z',SU,''),P('M0 0 L44 34 A56 56 0 0 1 22 52 Z',RD,'')),T(110,188,13,'85% useful',GN),wolf(250,196,.75,{m:'happy',la:[-30,-30],ra:[30,-60]})),
'now and then':()=>card(bgIn('#f2f0ff'),g('translate(40 40)',R(0,0,130,110,8,W),R(0,0,130,22,8,PU),R(0,14,130,8,0,PU,''),...Array.from({length:12},(_,i)=>R(8+(i%4)*30,30+Math.floor(i/4)*26,24,20,4,[1,6,9].includes(i)?SU:'#eceaf4',''))),
  g('translate(250 196)',R(-40,-50,80,50,6,K),R(-34,-44,68,38,3,'#5ff0e0'),R(-20,0,40,8,2,'#3d4250')),wolf(210,206,.45,{m:'happy',acc:'phones'})),
'sooner or later':()=>card(bgOut('#ffe9c6','#9fd67c'),P('M20 196 Q160 150 300 120','none','',' stroke="#e9cf9c" stroke-width="12" stroke-linecap="round"'),g('translate(286 120)',L(0,0,0,-60,3),P('M0 -60 L28 -52 L0 -44 Z',GN),T(14,-66,10,'FLUENT')),
  A('a-walk','',wolf(120,186,.55,{m:'happy',acc:'pack'})),clock(60,60,16),A('a-spin','animation-duration:2s',L(60,60,60,48,3))),
'more or less':()=>card(bgIn('#f6f6ff'),g('translate(110 120)',R(-70,-14,140,28,14,'#e1e3ec'),R(-70,-14,96,28,14,BL),T(0,6,14,'~ 70%',W)),
  wolf(250,196,.8,{m:'think',la:[-30,-30],ra:[40,-50]}),A('a-tilt','',g('translate(290 140)',R(-10,-4,20,8,3,G)))),
'give and take':()=>card(bgIn('#f0fff6'),person(70,196,.7,{sh:TE,m:'happy',ra:[40,-50]}),wolf(250,196,.7,{m:'happy',ra:[40,-50],f:1}),
  A('a-pass2','',g('translate(110 140)',R(-12,-10,24,20,4,SU))),A('a-pass2','animation-direction:reverse',g('translate(110 100)',R(-12,-10,24,20,4,PK))),arrow(120,80,200,80,BL,4),arrow(200,170,120,170,CO,4)),
'short and sweet':()=>card(bgIn('#fff0f6'),g('translate(110 110)',R(-60,-30,120,60,30,W),T(0,8,18,'Yes. Done.',PK)),g('translate(230 150)',C(0,0,20,PK),P('M-30 -10 L-20 0 L-30 10 Z',PK),P('M30 -10 L20 0 L30 10 Z',PK)),check(110,180,.9),wolf(240,206,.45,{m:'happy'})),
'born and raised':()=>card(bgOut('#dceaff','#7cc46b'),mountain(80,190,200,120,'#7d9abf'),bld(170,190,40,90),bld(220,190,40,120),bld(270,190,40,80),
  g('translate(90 40)',P('M0 18 C-16 0 -10 -20 0 -20 C10 -20 16 0 0 18 Z',RD),C(0,-6,6,W)),g('translate(150 40)',R(-34,-14,68,26,8,W),T(0,5,14,'Bogotá',K)),wolf(130,206,.45,{m:'happy'})),
'neat and tidy':()=>card(bgIn('#f3fbff','#e2f0f6'),bed(120,196,.8),g('translate(250 196)',R(-40,-90,80,90,4,'#c9a26a'),...[0,1,2].map(i=>R(-34,-84+i*28,68,22,3,'#e9c48f')+book(-30,-80+i*28,12,16,[RD,BL,TE][i])+book(-16,-80+i*28,12,16,[SU,PK,GN][i]))),
  ...[60,180].map((x,i)=>A('a-pop',`--d:${i*.5}s`,spark(x,60,.9,SU)))),
'first and foremost':()=>card(bgIn('#fffbe0'),g('translate(160 110)',P('M-28 -50 H28 V-24 Q28 4 0 8 Q-28 4 -28 -24 Z',SU),T(0,-20,26,'1',K),R(-6,8,12,14,2,SU),R(-20,22,40,10,3,WD)),
  g('translate(160 196)',R(-90,-40,60,40,2,'#c3c8d2'),R(-30,-60,60,60,2,SU),R(30,-30,60,30,2,'#e6b98a'),T(0,-24,13,'honest')),person(60,140,.5,{sh:TE,m:'happy',la:[-20,-50],ra:[20,-50]})),
'hustle and bustle':()=>card(bgOut('#e6ecff','#c9cfdc'),bld(10,150,50,110,'#9aa6bf','#ffe36e',{lit:1}),bld(250,150,60,120,'#9aa6bf','#ffe36e',{lit:1}),R(0,150,320,46,0,'#5b6070',''),
  A('a-flow','--t:1.2s',car(140,190,.5,SU)),A('a-flow','--t:1.6s;--d:.5s',car(80,174,.4,TE)),...[[70,214,CO],[150,220,PU],[230,214,TE]].map(([x,y,c],i)=>A('a-walk',`animation-delay:${i*.4}s`,person(x,y,.42,{sh:c,m:'smile'}))),wolf(290,220,.4,{m:'happy'})),
'rules and regulations':()=>card(bgIn('#f6f2ea'),g('translate(120 40)',R(0,0,110,140,4,W),T(55,20,12,'RULES'),...['1. No noise after 10','2. No pets','3. Recycle'].map((t,i)=>T(10,46+i*24,9,t,K,'start',800))),
  person(270,196,.66,{sh:'#3d4250',acc:'cap',m:'grr',ra:[-36,-70]}),g('translate(60 196)',R(-30,-90,60,90,3,'#c3c8d2'),...[0,1,2].map(i=>R(-20,-80+i*26,14,16,1,'#9fd3ff','')+R(6,-80+i*26,14,16,1,'#9fd3ff','')))),
'black and white':()=>card(R(0,0,320,240,0,K,'')+R(190,0,130,240,0,W,''),...['#3d3d3d','#6b6b6b','#9a9a9a','#c8c8c8'].map((c,i)=>R(130+i*15,0,15,240,0,c,'')),
  T(64,70,26,'YES',W),T(256,70,26,'NO',K),g('translate(160 120)',R(-40,-16,80,30,10,W),T(0,5,13,'maybe…',PU)),wolf(160,214,.6,{m:'think'})),
};
for(const k in bin)ILL['bin:'+k]=bin[k];
/* ---------- OSASCOMP: the thing, with its adjective-order chips ---------- */
const OSC={O:[CO,'Op'],S:[BL,'Si'],A:[TE,'Ag'],Sh:[PU,'Sh'],C:[PK,'Co'],Or:[SU,'Or'],M:['#8a5a00','Ma'],P:[GN,'Pu']};
const osTag=codes=>g('translate(14 202)',...codes.map((c,i)=>g(`translate(${i*36} 0)`,R(0,0,32,24,8,OSC[c][0]),T(16,17,11,OSC[c][1],c==='Or'?K:W))),g(`translate(${codes.length*36} 0)`,R(0,0,52,24,8,K),T(26,17,11,'noun',W)));
const os={
'beautiful big old house':['O S A',()=>[bgOut(),house(160,196,1.6,'#ffe1b0',CO),A('a-pop','',spark(80,50,1,SU)),tree(276,196,.8),P('M120 130 Q128 110 140 130','none','o',' stroke="#6b4a2a" stroke-width="2"')]],
'lovely little round wooden table':['O S Sh M',()=>[bgIn('#fff6ea'),g('translate(160 196)',E(0,-56,70,16,'#b7793f'),R(-6,-56,12,56,3,'#8b5a2b'),E(0,-4,30,6,'#8b5a2b'),...[-40,0,40].map(x=>P(`M${x-20} -58 q20 -6 40 0`,'none','',' stroke="#d79a5a" stroke-width="2"'))),flower(160,140,.6,PK),A('a-pop','',heart(240,60,.8,PK))]],
'expensive new red Italian sports car':['O A C Or P',()=>[bgOut('#dceaff','#c9cfdc'),R(0,170,320,30,0,'#5b6070',''),car(160,196,1.4,RD),g('translate(260 50)',R(-22,-12,14,24,0,'#2e8b3e',''),R(-8,-12,14,24,0,W,''),R(6,-12,14,24,0,RD,''),R(-22,-12,42,24,2,'none')),A('a-pop','',spark(80,60,1,SU))]],
'quiet spacious modern apartment':['O S A',()=>[bgIn('#f6f8ff','#e6e9f2'),R(30,30,140,110,4,'#cfe8ff'),L(100,30,100,140),bld(40,140,30,60,'#b0bbd3'),bld(110,140,40,80,'#9aa6bf'),
  sofa(230,196,.8,'#c3c8d2'),g('translate(250 60)',C(0,0,14,W),L(0,-14,0,-40,2)),T(230,120,14,'shh…',BL)]],
'huge ancient stone castle':['S A M',()=>[bgOut('#e6ecff','#a8c98a'),g('translate(160 196)',R(-90,-90,180,90,2,'#b8b2a8'),R(-110,-140,40,140,2,'#a8a296'),R(70,-140,40,140,2,'#a8a296'),...[-110,-96,-82,70,84,98].map(x=>R(x,-150,12,12,1,'#a8a296')),R(-22,-60,44,60,22,'#5b4a3a'),
  ...[[-60,-70],[-30,-40],[30,-70],[60,-40],[0,-80]].map(([a,b])=>R(a-10,b-6,20,12,2,'none','o'))),T(160,30,13,'1,000 years old','#6b6760')]],
'charming old Colombian coffee farm':['O A Or P',()=>[bgOut('#e8f6ff','#6fbf5c'),P('M0 150 Q80 110 160 130 T320 120 V240 H0 Z','#4aa64a',''),...[[40,170],[80,186],[120,170],[200,180],[250,166],[290,184]].map(([a,b])=>C(a,b,12,'#2e8b3e')+C(a-4,b-2,3,RD,'')+C(a+4,b+2,3,RD,'')),
  house(160,150,.8,'#fff4d6',CO),g('translate(270 60)',R(-20,-12,40,8,0,SU,''),R(-20,-4,40,4,0,BL,''),R(-20,0,40,4,0,RD,''),R(-20,-12,40,16,2,'none'))]],
'cute tiny white Persian cat':['O S C Or',()=>[bgIn('#fff0f6'),g('translate(160 170)',E(0,10,40,26,W),C(0,-30,30,W),P('M-22 -48 L-26 -70 L-8 -56 Z',W),P('M22 -48 L26 -70 L8 -56 Z',W),C(-10,-32,4,'#3fae49'),C(10,-32,4,'#3fae49'),C(-10,-32,2,K,''),C(10,-32,2,K,''),P('M-4 -20 Q0 -16 4 -20','none','o',' stroke-width="2"'),E(0,-24,3,2,PK,''),P('M38 14 Q60 0 54 -20','none','o',` stroke-width="10" stroke="${K}"`),P('M38 14 Q60 0 54 -20','none','',` stroke-width="5" stroke="${W}" stroke-linecap="round"`)),
  A('a-pop','',heart(250,60,.8,PK)),R(110,196,100,10,5,'#ffd6e8')]],
'nice new green running shoes':['O A C P',()=>[bgIn('#f0fff4'),...[[110,0],[210,1]].map(([x,f])=>g(`translate(${x} 170) scale(${f?-1:1} 1)`,P('M-50 10 Q-50 -30 -20 -30 L10 -10 Q50 -6 54 10 Z','#3fae49'),R(-52,10,108,10,5,W),...[0,1,2].map(i=>L(-20+i*10,-22+i*4,-10+i*10,-16+i*4,2,W)))),A('a-pop','',spark(160,70,1,SU)),T(160,46,13,'NEW',GN)]],
'friendly young Canadian roommate':['O A Or',()=>[bgIn('#fff6ea'),person(150,196,.95,{sh:RD,m:'happy',la:[-40,-80],ra:[30,-30],hs:'curly',hr:'#c9743f'}),
  g('translate(250 70)',R(-26,-16,52,32,2,W),R(-26,-16,12,32,0,RD,''),R(14,-16,12,32,0,RD,''),P('M0 -10 L4 -2 L10 -4 L6 4 L8 10 L0 6 L-8 10 L-6 4 L-10 -4 L-4 -2 Z',RD,'')),house(60,196,.5,'#ffe1b0',TE)]],
'strange little square metal box':['O S Sh M',()=>[bgIn('#eef3ff'),g('translate(160 170)',P('M-40 -30 L0 -50 L40 -30 L0 -10 Z','#c3c8d2'),P('M-40 -30 V20 L0 40 V-10 Z','#9aa0aa'),P('M40 -30 V20 L0 40 V-10 Z','#b0b6c0'),C(-20,0,3,K,''),C(20,0,3,K,'')),
  A('a-pop','',T(110,70,26,'?',PU)),A('a-pop','--d:.6s',T(220,60,20,'?',CO)),wolf(260,196,.5,{m:'think'})]],
'gorgeous long silk evening dress':['O S M P',()=>[bgNight(),g('translate(160 196)',P('M-14 -170 H14 L20 -130 Q50 -40 60 0 H-60 Q-50 -40 -20 -130 Z',PU),P('M-14 -170 Q0 -160 14 -170','none'),P('M-30 -40 Q0 -30 30 -40','none','',' stroke="#a98bff" stroke-width="3"'),L(0,-170,0,-186,2,'#c3c8d2')),
  ...[[80,60],[250,80],[230,150]].map(([a,b],i)=>A('a-pop',`--d:${i*.4}s`,spark(a,b,.9,W)))]],
'modern rectangular glass building':['A Sh M',()=>[bgOut('#dceaff','#c9cfdc'),g('translate(160 196)',R(-60,-170,120,170,2,'#9fd3ff'),...[0,1,2,3,4,5,6,7].map(i=>L(-60,-150+i*20,60,-150+i*20,2,'#6fb3e8')),...[-30,0,30].map(x=>L(x,-170,x,0,2,'#6fb3e8')),P('M-50 -160 L-20 -60','none','',' stroke="#fff" stroke-width="4"')),bld(20,196,40,70),bld(260,196,40,90)]],
'ugly old brown wooden fence':['O A C M',()=>[bgOut('#e6e0d2','#a8a07c'),...[0,1,2,3,4,5,6].map(i=>g(`translate(${40+i*40} 196) rotate(${[-6,4,-2,8,-4,2,-8][i]})`,P('M-14 0 V-90 L0 -104 L14 -90 V0 Z','#8b5a2b'),L(-6,-80,4,-60,2,'#5a3a1a'))),R(20,120,280,10,2,'#7a4a20'),R(20,160,280,10,2,'#7a4a20'),
  A('a-buzz','',C(250,80,3,K,'')+P('M250 80 q-5 -6 -8 0 M250 80 q5 -6 8 0','none','o',' stroke-width="2"'))]],
'comfortable large grey cotton sofa':['O S C M',()=>[bgIn('#f6f2ea'),sofa(160,196,1.3,'#9aa0aa'),wolf(130,160,.55,{m:'relax',la:[-24,-30],ra:[24,-30]}),R(190,140,30,24,8,'#c3c8d2'),A('a-rise','',T(250,60,14,'ahh…',K))]],
'peaceful small Mexican fishing village':['O S Or P',()=>[R(0,0,320,240,0,'#ffe4d4',''),C(250,60,18,'#ffb36b',''),R(0,140,320,100,0,'#3ec5d9',''),wave(160),
  ...[[40,'#ff9fb2'],[90,'#7cc6ff'],[140,SU]].map(([x,f])=>g(`translate(${x} 140) scale(.6)`,house(0,0,1,f,CO))),A('a-bob','',g('translate(230 190)',P('M-40 -10 H40 L28 10 H-28 Z',CO),L(0,-10,0,-50,3),P('M0 -50 L24 -14 H0 Z',W),L(20,-30,50,10,2)))]],
'cheap black plastic laptop case':['O C M P',()=>[bgIn('#f2f2f2'),g('translate(150 170)',R(-80,-60,160,100,12,'#2b2f3a'),R(-80,-60,160,24,12,'#3d4250'),R(-20,-70,40,14,6,'none','o'),L(-70,-24,70,-24,2,'#555c6b')),
  g('translate(260 60) rotate(10)',P('M-24 -18 H14 L26 0 L14 18 H-24 Z',SU),C(14,0,4,W),T(-6,5,13,'$9'))]],
};
for(const k in os){const[c,f]=os[k];ILL['os:'+k]=()=>card(...f(),osTag(c.split(' ')))}
/* ---------- reporting verbs: the moment someone says it (direct speech in the bubble) ----------
   The bubble text comes from the item (it.dir), so the picture shows the "before" and the reel text the reported "after". */
const wrap=(t,n=17)=>{const out=[];let l='';for(const w of t.split(' ')){if((l+' '+w).trim().length>n&&l){out.push(l);l=w}else l=(l+' '+w).trim()}if(l)out.push(l);return out};
const sayB=(x,y,t,col=K,tx=0,f=W)=>{const ls=wrap(t),w=Math.max(...ls.map(l=>l.length))*7.4+26,h=ls.length*17+16,bx=Math.max(8,Math.min(312-w,x-w/2));
  return bubble(bx,y,w,h,ls.map((l,i)=>T(w/2,20+i*17,13,l.replace(/&/g,'&amp;'),col)).join(''),x-bx-w/2+tx,f)};
const vTag=w=>g('translate(14 14)',R(0,0,w.length*9.5+20,24,12,K),T((w.length*9.5+20)/2,17,12,w.toUpperCase(),W));
const S1=(x,o={})=>person(x,196,o.s||.72,o),W1=(x,o={})=>wolf(x,196,o.s||.72,o);
const rep={
add:[()=>[bgIn('#fff6ea'),R(150,140,150,56,4,'#c9a26a'),g('translate(230 120)',R(-20,-20,40,40,6,BL),R(-30,-34,40,18,6,GN),T(-10,-21,11,'FREE',W)),S1(80,{sh:CO,m:'happy',ra:[40,-50]}),W1(270,{m:'wow',s:.55})],90],
admit:[()=>[bgIn('#f4f0ff'),...[[150,190,-20],[176,186,30],[200,192,-50]].map(([a,b,r])=>g(`translate(${a} ${b}) rotate(${r})`,P('M-12 0 L0 -18 L12 0 Z','#7cc6ff'))),R(220,130,60,66,4,'#c9a26a'),S1(90,{sh:TE,m:'sad',sweat:1,la:[-20,-40],ra:[20,-40]})],90],
ask:[()=>[bgIn('#eef3ff'),g('translate(250 196)',R(-30,-140,60,140,3,'#8b6b4a'),P('M-30 -140 L-10 -130 V-6 L-30 0 Z','#a5835e'),C(-16,-70,3,SU)),S1(80,{sh:PU,m:'smile',ra:[40,-60],hs:'long'}),W1(170,{m:'think',s:.6})],80],
know:[()=>[bgOut(),S1(160,{sh:BL,m:'happy',s:.8}),P('M134 96 Q160 84 186 96','none','o',` stroke="${SU}" stroke-width="5"`),check(200,110,.7),...[50,90,230,270].map((x,i)=>S1(x,{sh:[TE,PK,CO,PU][i],m:'happy',s:.5,f:i>1}))],160],
remember:[()=>[bgIn('#f6f2ea'),g('translate(250 196)',R(-30,-140,60,140,3,'#8b6b4a'),R(-6,-80,12,20,3,SU),P('M-4 -80 V-88 Q0 -96 4 -88 V-80','none','o',' stroke-width="2.5"')),keys(170,140),S1(90,{sh:CO,m:'think',hs:'bun',ra:[10,-70]})],90],
say:[()=>[bgIn('#eef3ff'),sofa(220,196,.9,TE),S1(90,{sh:BL,m:'tired',la:[-30,-30],ra:[20,-70]}),A('a-rise','',T(140,110,16,'z',K))],90],
see:[()=>[bgOut(),g('translate(230 196)',R(-60,-90,120,90,3,'#ffe1b0'),P('M-70 -90 L-60 -110 H60 L70 -90 Z',CO),R(-20,-60,40,60,3,'#cfeaff'),g('translate(0 -40) rotate(-6)',R(-26,-10,52,20,4,RD),T(0,5,11,'CLOSED',W))),S1(80,{sh:PU,m:'wow',ra:[46,-60]})],80],
agree:[()=>[bgIn('#f0fff4'),g('translate(160 140)',limb(-70,30,-10,0,G),limb(70,30,10,0,SKIN[1]),C(-6,0,12,G),C(6,0,12,SKIN[1])),W1(70,{m:'happy',ra:[60,-60]}),S1(250,{sh:CO,m:'happy',f:1,ra:[60,-60]})],70],
announce:[()=>[bgIn('#fff0f6'),S1(110,{sh:PK,hs:'long',m:'happy',la:[-30,-70],ra:[30,-40]}),S1(170,{sh:'#3d4250',acc:'tie',m:'happy',ra:[30,-70],f:1}),g('translate(94 120)',C(0,0,7,'none','o'),P('M-4 -8 L0 -14 L4 -8 Z','#9fd3ff')),...[[60,70,SU],[250,60,BL],[220,110,PU]].map(([a,b,c],i)=>A('a-pop',`--d:${i*.3}s`,spark(a,b,.9,c)))],140],
answer:[()=>[bgIn('#eef8ff'),R(200,40,100,70,4,'#2f5e4e'),T(250,80,14,'Ready?',W),S1(80,{sh:SU,m:'happy',la:[-20,-90],ra:[24,-30]}),S1(250,{sh:TE,m:'smile',s:.6,f:1,acc:'glasses'})],80],
argue:[()=>[bgOffice(),g('translate(230 90) rotate(10)',P('M-40 -24 H24 L40 0 L24 24 H-40 Z',SU),C(26,0,4,W),T(-6,6,16,'$$$$',RD)),arrow(170,150,200,110,RD,5),S1(90,{sh:CO,m:'grr',la:[-30,-60],ra:[40,-50]})],90],
boast:[()=>[bgOut('#dcf0ff','#3fae49'),S1(150,{sh:BL,m:'happy',la:[-30,-80],ra:[30,-80],hold:''}),g('translate(150 92)',P('M-14 -20 H14 V-6 Q14 8 0 10 Q-14 8 -14 -6 Z',SU)),S1(50,{sh:TE,m:'tired',s:.55}),W1(270,{m:'tired',s:.55})],150],
claim:[()=>[bgNight(),A('a-float','',g('translate(230 70)',E(0,0,40,12,'#c3c8d2'),E(0,-8,18,12,'#9fd3ff'),...[-24,0,24].map(x=>C(x,4,3,SU,'')))),A('a-fade','',P('M200 82 L180 180 H280 L260 82 Z','rgba(255,233,110,.25)','')),S1(80,{sh:PU,m:'wow',ra:[44,-80]})],80],
comment:[()=>[bgIn('#fff6ea'),table(160,196,220),g('translate(160 140)',E(0,0,36,10,W),E(0,-4,24,6,'#e8a24a','')),g('translate(210 128)',R(-6,-16,12,18,4,W),C(-2,-20,1.5,K,''),C(2,-20,1.5,K,'')),S1(80,{sh:CO,m:'think',s:.66,ra:[34,-40]}),W1(260,{s:.55,m:'smile'})],80],
complain:[()=>[bgIn('#e8f2ff'),thermo(270,170,0,'12°'),...[[200,60],[240,100]].map(([a,b],i)=>A('a-fall',`--d:${i*.4}s`,snow(a,b,1))),R(150,140,70,56,4,'#c9a26a'),S1(186,{sh:'#3d4250',acc:'tie',m:'smile',s:.55}),A('a-shake','',S1(80,{sh:PK,hs:'long',m:'grr',la:[-14,-40],ra:[14,-40]}))],80],
confirm:[()=>[bgOffice(),cal(196,96,'MEETING','3:00','today'),check(272,96,.9),S1(90,{sh:TE,m:'happy',ra:[20,-70],hold:phone(0,-8,.4)})],90],
consider:[()=>[bgIn('#f6f6ff'),think(150,30,140,90,g('translate(70 44)',R(-36,-22,72,44,2,W),R(-36,-22,18,44,0,RD,''),R(18,-22,18,44,0,RD,''),P('M0 -14 L4 -4 L12 -6 L6 2 L8 12 L0 6 L-8 12 L-6 2 L-12 -6 L-4 -4 Z',RD,''))),S1(100,{sh:CO,m:'think',ra:[6,-74]})],100],
deny:[()=>[bgIn('#f4f0ff'),table(240,196,120),R(220,140,30,10,3,'#c3c8d2'),A('a-shake','',S1(90,{sh:BL,m:'grr',la:[-40,-60],ra:[40,-60]})),A('a-pop','',T(236,116,18,'?',PU))],90],
doubt:[()=>[bgIn('#f6f2ea'),clock(250,60,18),g('translate(240 196)',R(-24,-60,48,10,3,WD),R(-24,-60,8,60,2,WD),R(16,-50,8,50,2,WD),R(-24,-110,8,50,2,WD)),S1(90,{sh:TE,m:'think',acc:'glasses',la:[-24,-30],ra:[24,-30]})],90],
estimate:[()=>[bgIn('#eef8ff'),g('translate(240 120)',R(-34,-50,68,100,8,'#3d4250'),R(-26,-42,52,22,3,'#9ff0d8'),T(22,-26,13,'$500',K,'end'),...Array.from({length:9},(_,i)=>R(-26+(i%3)*18,-12+Math.floor(i/3)*18,14,14,3,'#8b929b'))),S1(90,{sh:SU,m:'think',acc:'glasses',ra:[40,-50]})],90],
explain:[()=>[bgOffice(),server(240,196,1,{red:1}),S1(90,{sh:TE,acc:'cap',m:'smile',ra:[50,-60]}),S1(170,{sh:'#3d4250',acc:'tie',m:'shock',s:.6,hs:'bald'})],90],
fear:[()=>[bgOut('#c6cede','#3fae49'),g('translate(240 60)',R(-50,-20,100,40,6,K),T(-22,8,22,'0',SU),T(22,8,22,'2',SU)),S1(70,{sh:BL,m:'sad',sweat:1}),W1(150,{m:'sad',acc:'cap',sweat:1}),S1(230,{sh:BL,m:'sad',s:.6,f:1})],90],
feel:[()=>[bgOffice(),g('translate(230 110)',R(-40,-50,80,100,4,W),T(0,-30,11,'PLAN'),A('a-tilt','',g('translate(0 10)',L(-26,0,26,0,3),P('M-34 0 H-18 L-26 14 Z',SU),P('M18 0 H34 L26 -14 Z',CO))),L(0,10,0,30,3)),S1(90,{sh:PU,hs:'long',m:'grr'})],90],
insist:[()=>[bgIn('#fff6ea'),table(160,196,240),g('translate(160 140)',R(-16,-10,32,20,3,W),T(0,5,10,'$48')),S1(70,{sh:CO,m:'grr',s:.66,ra:[84,-60]}),S1(250,{sh:TE,m:'shock',s:.66,f:1,ra:[84,-60]})],70],
mention:[()=>[bgIn('#f6f6ff'),g('translate(240 196)',R(-30,-60,60,60,8,BL),R(-10,-72,20,14,5,'none','o'),C(-16,4,5,K),C(16,4,5,K)),S1(110,{sh:CO,m:'smile',ra:[34,-80]})],110],
observe:[()=>[bgIn('#eef3ff'),g('translate(30 192)',R(0,-84,150,84,4,W),P('M12 -70 L46 -54 L80 -60 L114 -28 L136 -14','none','',` stroke-linecap="round" stroke="${RD}" stroke-width="4"`)),S1(250,{sh:'#3d4250',acc:'tie glasses',m:'think',f:1,ra:[34,-60]})],250],
persuade:[()=>[bgIn('#f0fff6'),g('translate(250 150)',R(-40,-6,80,12,4,'#3d4250'),R(-52,-20,14,40,4,K),R(38,-20,14,40,4,K)),S1(100,{sh:GN,m:'happy',ra:[50,-30]}),W1(170,{m:'tired',s:.6})],100],
propose:[()=>[bgOffice(),cal(196,90,'MONDAY','10','AM'),S1(90,{sh:PK,hs:'bun',m:'happy',ra:[50,-70]})],90],
remark:[()=>[bgOut('#f1efe6','#d8d0b4'),bld(180,190,50,90),bld(240,190,60,110),...[[200,170],[260,180]].map(([a,b],i)=>A('a-drift',`--d:${i*1.2}s`,P(`M${a} ${b} q6 -6 12 0 q-6 6 -12 0 Z`,'#d9a24a'))),S1(80,{sh:TE,m:'relax'})],80],
repeat:[()=>[bgIn('#f6f6ff'),laptop(240,190,.9,R(10,8,60,6,2,'#a7c4ff')),A('a-pop','',T(240,70,14,'2nd time…',RD)),S1(90,{sh:CO,m:'grr',la:[-40,-60],ra:[40,-60]})],90],
reply:[()=>[bgIn('#f0fff6'),phone(240,120,1.6,R(2,6,18,7,3,'#cfe0ff')+R(2,18,18,7,3,GN)),S1(90,{sh:TE,m:'happy',ra:[30,-50]})],90],
report:[()=>[bgIn('#eef3ff'),g('translate(200 150) scale(.62)',R(-110,-70,220,140,8,'#3d4250'),R(-100,-60,200,110,4,'#cfe0ff'),R(-100,30,200,20,0,RD,''),T(0,45,12,'BREAKING NEWS',W),
  g('translate(50 20)',R(-30,-30,60,30,4,W),R(-8,-24,16,16,0,RD,'')),g('translate(-50 10)',person(0,0,.5,{sh:BL,acc:'tie',m:'smile'})))],150],
reveal:[()=>[bgIn('#fff0f6'),table(220,196,140),g('translate(220 146)',R(-40,-30,80,30,6,PK),R(-40,-30,80,10,4,W),T(0,-6,14,'40',W),...[-24,-8,8,24].map(x=>R(x-2,-44,4,14,1,SU)+A('a-pulse','',C(x,-48,3,CO,'')))),S1(80,{sh:PU,hs:'long',m:'happy',ra:[40,-60]})],80],
state:[()=>[bgIn('#f0f6ff'),R(70,120,80,76,6,'#3d4250'),L(110,120,104,96,3),C(104,92,5,K),S1(110,{sh:'#3d4250',acc:'tie',m:'smile',s:.62,ra:[-6,-60]}),
  g('translate(240 150)',R(-34,-40,68,80,6,W),P('M0 -26 L20 -18 Q20 6 0 18 Q-20 6 -20 -18 Z',GN),P('M-8 -4 L-2 4 L10 -10','none','o',' stroke="#fff" stroke-width="3"'))],110],
suggest:[()=>[bgOut('#dceaff','#c9cfdc'),R(0,170,320,30,0,'#5b6070',''),car(230,196,.7,SU,{in:g('translate(-4 -64)',R(-16,-6,32,12,3,K),T(0,4,8,'TAXI',SU))}),S1(70,{sh:CO,m:'happy',ra:[50,-60]}),W1(130,{m:'smile',s:.55})],70],
suppose:[()=>[bgNight(),house(240,196,1,'#5b5f9a','#3b3f7a',{door:'#8b6b4a'}),R(208,-0+140,16,14,2,'#ffe36e'),S1(90,{sh:TE,m:'think',ra:[20,-70],hold:phone(0,-8,.4)})],90],
tell:[()=>[bgIn('#f6f2ea'),clock(250,56,18),S1(100,{sh:PU,hs:'bun',m:'grr',ra:[50,-60]}),S1(230,{sh:CO,m:'smile',s:.56,f:1,acc:'cap'}),R(250,140,12,30,4,TE)],100],
think:[()=>[bgOut('#c9d4e6','#9fc78a'),cloud(230,56,1.2,'#8b94a8'),S1(110,{sh:BL,m:'think',ra:[40,-74],hold:g('',L(0,0,0,40,3),P('M-20 0 Q0 -24 20 0 Z',CO))})],110],
understand:[()=>[bgIn('#f6efe6'),box(220,196,70,50),box(270,196,50,40),box(244,146,50,40),S1(90,{sh:TE,m:'smile',la:[-24,-30],ra:[24,-30]})],90],
warn:[()=>[bgIn('#fff6e8'),P('M180 196 Q220 150 260 180 T320 160','none','o',' stroke-width="5"'),A('a-pop','--t:1s',spark(250,170,.9,SU)),S1(80,{sh:CO,m:'shock',la:[-20,-60],ra:[60,-50]}),W1(170,{m:'shock',s:.6})],80],
decide:[()=>[bgIn('#f0f6ff'),g('translate(240 140)',R(-40,-50,80,100,6,W),R(-6,-30,12,36,1,RD,''),R(-18,-18,36,12,1,RD,'')),P('M190 160 Q180 196 220 196','none','o',' stroke-width="4"'),S1(90,{sh:TE,m:'grr',ra:[40,-60]})],90],
expect:[()=>[bgIn('#eef8ff'),g('translate(240 110) rotate(6)',doc(-30,-40,60,80,3),T(0,32,22,'A',GN)),S1(90,{sh:SU,m:'happy',acc:'glasses',ra:[40,-60]})],90],
guarantee:[()=>[bgIn('#f0fff4'),g('translate(240 110)',C(0,0,40,SU),C(0,0,30,'none','o'),T(0,-4,10,'MONEY'),T(0,10,10,'BACK'),P('M-20 34 L-30 60 L-14 54 L-6 66 L0 38','#ffc928'),P('M20 34 L30 60 L14 54 L6 66 L0 38','#ffc928')),S1(90,{sh:BL,acc:'tie',m:'happy',ra:[40,-60]})],90],
hope:[()=>[bgOut(),house(240,196,.9,'#ffe1b0',TE),S1(80,{sh:PK,hs:'long',m:'happy',ra:[30,-80]}),A('a-walk','',W1(190,{m:'happy',acc:'pack',s:.55,f:1})),A('a-pop','',heart(120,70,.8,PK))],80],
promise:[()=>[bgNight(),C(260,50,18,'#ffe9a8'),C(252,44,16,'#29306b',''),S1(90,{sh:TE,m:'happy',ra:[24,-70],hold:phone(0,-8,.4)}),phone(220,150,1,'',BL)],90],
swear:[()=>[bgIn('#f6f6ff'),S1(120,{sh:BL,m:'grr',la:[-6,-50],ra:[40,-90]}),heart(110,152,.5,RD)],120],
threaten:[()=>[bgIn('#fff0ea'),g('translate(250 90)',P('M0 -26 L22 -14 V8 Q22 22 0 30 Q-22 22 -22 8 V-14 Z',BL),P('M0 -12 L4 -2 L14 -2 L6 4 L10 14 L0 8 L-10 14 L-6 4 L-14 -2 L-4 -2 Z',SU,'')),S1(100,{sh:RD,m:'grr',ra:[20,-70],hold:phone(0,-8,.4)}),W1(220,{m:'shock',s:.55,sweat:1})],100],
describe:[()=>[bgOut(),mountain(240,196,140,130,'#7f8fb3'),g('translate(240 66)',L(0,0,0,-24,3),P('M0 -24 L18 -18 L0 -12 Z',RD)),S1(80,{sh:CO,acc:'cap',m:'happy',ra:[40,-60]}),S1(150,{sh:TE,m:'wow',s:.55})],80],
discover:[()=>[bgIn('#f6f2ea'),g('translate(240 196)',R(-30,-140,60,140,3,'#3d3020'),P('M-30 -140 L10 -128 V-8 L-30 0 Z','#a5835e'),C(0,-70,3,SU)),A('a-pop','',T(180,130,30,'!',CO)),S1(100,{sh:PU,m:'shock',la:[-30,-60],ra:[30,-60]})],100],
discuss:[()=>[bgOffice(),table(160,196,220),g('translate(250 110)',R(-40,-12,80,24,8,BL),T(0,5,12,'+3 people?',W)),S1(70,{sh:TE,m:'think',s:.66}),S1(250,{sh:CO,m:'think',s:.66,f:1,hs:'bun'}),W1(160,{m:'think',s:.5})],70],
forget:[()=>[bgIn('#eef8ff'),g('translate(240 196)',R(-40,-150,80,150,8,'#e1e8f5'),L(-40,-100,40,-100,3),R(26,-140,6,30,3,'#9aa0aa'),R(-30,-90,60,4,1,'#c3c8d2',''),R(-30,-60,60,4,1,'#c3c8d2',''),T(0,-70,10,'no milk','#6b6760')),S1(100,{sh:TE,m:'shock',ra:[-6,-80]})],100],
guess:[()=>[bgIn('#fff0f6'),g('translate(240 110)',C(0,0,30,'none','o'),T(0,10,26,'25?',PU)),S1(90,{sh:PK,hs:'long',m:'think',ra:[30,-70]}),W1(240,{m:'happy',s:.5})],90],
imagine:[()=>[bgIn('#f6f6ff'),think(150,24,140,100,g('translate(70 92)',P('M-20 0 L-4 -78 H4 L20 0 Z','none','o',' stroke="#6b7280" stroke-width="3"'),L(-12,-30,12,-30,3,'#6b7280'),L(-8,-54,8,-54,3,'#6b7280'))),W1(100,{m:'relax',ra:[8,-74]})],100],
learn:[()=>[bgOut(),g('translate(230 196)',R(-60,-90,120,90,3,'#e1e3ec'),P('M-70 -90 L-60 -110 H60 L70 -90 Z','#9aa0aa'),L(-50,-80,50,-10,4,'#9aa0aa'),L(50,-80,-50,-10,4,'#9aa0aa'),g('translate(0 -100)',R(-46,-12,92,22,4,RD),T(0,4,10,'CLOSED FOREVER',W))),S1(80,{sh:TE,m:'sad'})],80],
realize:[()=>[bgIn('#fff0ea'),clock(240,70,26),T(240,116,14,'9:15!',RD),A('a-walk','animation-duration:.8s',S1(110,{sh:CO,m:'shock',sweat:1,la:[-30,-70],ra:[30,-70]}))],110],
wonder:[()=>[bgOut(),R(200,170,90,10,4,WD),S1(246,{sh:BL,m:'sad',s:.6,f:1}),S1(90,{sh:PK,hs:'bun',m:'think',ra:[16,-70]})],90],
advise:[()=>[bgIn('#f0f8ff'),bed(220,196,.7),S1(200,{sh:'#ffb3c7',m:'tired',s:.45}),S1(80,{sh:W,acc:'glasses',m:'smile',ra:[40,-50],hold:''}),P('M68 140 Q80 160 92 140','none','o',' stroke="#6b7280" stroke-width="3"')],80],
beg:[()=>[bgIn('#f6f2ea'),g('translate(250 196)',person(0,0,.7,{sh:TE,m:'sad',f:1}),R(20,-40,30,40,6,BL)),S1(110,{sh:PK,hs:'long',m:'sad',s:.6,la:[30,-50],ra:[40,-56]})],110],
command:[()=>[bgOut('#dceaff','#c9cfdc'),R(0,170,320,30,0,'#5b6070',''),car(240,196,.7,TE),S1(80,{sh:'#2b3a6b',acc:'cap',m:'grr',ra:[50,-80]})],80],
forbid:[()=>[bgIn('#f2f7ff'),R(200,40,100,70,4,'#2f5e4e'),phone(250,74,.8),cross(276,56,.8),S1(90,{sh:SU,acc:'glasses',m:'grr',hs:'bun',ra:[40,-74]})],90],
instruct:[()=>[bgIn('#eef3ff'),g('translate(240 170)',R(-40,-20,80,26,6,W),...[-20,0,20].map(x=>C(x,-6,3,GN,'')),L(-24,-20,-30,-56,3),L(24,-20,30,-56,3)),S1(90,{sh:TE,acc:'phones',m:'smile',ra:[30,-50]})],90],
invite:[()=>[bgIn('#fff0f6'),...[[220,60,PK],[250,50,SU],[280,66,BL]].map(([a,b,c])=>L(a,b+20,a+4,b+70,2)+E(a,b,12,16,c)),g('translate(240 160) rotate(-6)',R(-34,-22,68,44,4,W),T(0,4,11,'PARTY!',PK)),S1(90,{sh:PU,m:'happy',ra:[60,-40]})],90],
teach:[()=>[bgIn('#eef8ff'),laptop(220,190,1,T(8,14,9,'print("hi")',K,'start',800)+T(8,30,9,'> hi',GN,'start',800)),S1(80,{sh:BL,acc:'glasses',m:'happy',ra:[50,-50]}),W1(290,{m:'wow',s:.45})],80],
accuse:[()=>[bgOffice(),bulb(240,90,.7),S1(80,{sh:CO,hs:'long',m:'grr',ra:[60,-56]}),S1(240,{sh:TE,m:'shock',s:.62,f:1,sweat:1})],80],
apologize:[()=>[bgIn('#f6f2ea'),clock(250,56,16),T(250,86,12,'9:20',RD),g('translate(110 196) rotate(-18)',person(0,0,.72,{sh:TE,m:'sad'})),S1(230,{sh:PK,m:'smile',s:.6,f:1,hs:'bun'})],110],
blame:[()=>[bgOut('#c6cede','#3fae49'),g('translate(250 120)',R(-46,-16,92,32,6,K),T(0,8,18,'1 – 4',SU)),S1(70,{sh:BL,m:'grr',ra:[70,-50]}),W1(170,{m:'sad',acc:'cap',sweat:1}),S1(260,{sh:BL,m:'grr',f:1,ra:[70,-50]})],70],
congratulate:[()=>[bgIn('#fffbe0'),S1(90,{sh:CO,m:'happy',ra:[50,-80]}),S1(220,{sh:TE,m:'happy',f:1,ra:[46,-80],la:[-20,-30],hold:''}),g('translate(250 140) rotate(-10)',R(-24,-8,48,16,8,W),L(-14,-8,-14,8,3,RD)),...[[60,60,SU],[160,40,PK],[280,60,BL]].map(([a,b,c],i)=>A('a-fall',`--d:${i*.4}s`,R(a,b,8,10,2,c)))],90],
encourage:[()=>[bgOffice(),g('translate(240 100)',R(-40,-40,80,80,4,'#c9a26a'),R(-30,-30,60,40,2,W),T(0,-8,10,'JOB:'),T(0,6,10,'Designer',BL)),S1(90,{sh:'#3d4250',acc:'tie',m:'happy',ra:[50,-80]}),W1(170,{m:'wow',s:.55})],90],
offer:[()=>[bgOut(),S1(90,{sh:TE,m:'happy',ra:[54,-30]}),g('translate(150 160)',R(-20,-20,40,36,6,'#c9743f'),P('M-10 -20 Q0 -34 10 -20','none','o',' stroke-width="3"')),S1(220,{sh:PK,hs:'long',m:'wow',f:1,s:.66})],90],
refuse:[()=>[bgOffice(),table(220,196,140),g('translate(220 140) rotate(-4)',doc(-24,-20,48,34,2),L(-10,8,10,8,2,BL)),S1(100,{sh:CO,m:'grr',la:[10,-40],ra:[-10,-40]})],100],
recommend:[()=>[bgIn('#fff6ea'),table(230,196,140),g('translate(230 140)',E(0,0,30,8,W),P('M-28 -2 Q0 22 28 -2 Z','#e8a24a')),steam(222,120),S1(110,{sh:W,acc:'tie',m:'happy',ra:[50,-46]}),S1(266,{sh:PU,m:'smile',s:.55,f:1})],110],
remind:[()=>[bgIn('#eef3ff'),g('translate(250 196)',R(-28,-120,56,120,3,'#8b6b4a')),g('translate(190 120)',R(-26,-30,52,10,3,WD),L(-10,-20,-10,-10,3),keys(-16,-2)),S1(90,{sh:PK,hs:'bun',m:'smile',ra:[50,-70]})],90],
urge:[()=>[bgIn('#f0f8ff'),g('translate(260 90)',C(0,0,22,W),R(-4,-14,8,28,1,RD,''),R(-14,-4,28,8,1,RD,'')),S1(80,{sh:TE,m:'shock',ra:[50,-50]}),S1(170,{sh:CO,m:'tired',s:.62,sweat:1})],80],
convince:[()=>[bgIn('#f6f6ff'),laptop(240,170,.9,R(10,8,60,30,3,'#a7c4ff')),g('translate(250 92)',R(-24,-12,48,22,6,SU),T(0,4,11,'$599')),S1(90,{sh:GN,m:'happy',ra:[40,-70]}),W1(160,{m:'think',s:.55})],90],
demand:[()=>[bgIn('#fff0ea'),R(170,130,140,66,4,'#c9a26a'),g('translate(240 60)',R(-46,-14,92,26,6,K),T(0,5,12,'MANAGER',W)),S1(250,{sh:TE,acc:'cap',m:'shock',s:.6,f:1}),A('a-shake','',S1(90,{sh:RD,hs:'bun',m:'grr',la:[-30,-60],ra:[40,-60]}))],90],
acknowledge:[()=>[bgOffice(),g('translate(240 110) rotate(4)',doc(-30,-40,60,80,3),cross(16,20,.7)),S1(100,{sh:BL,m:'sad',la:[-20,-30],ra:[0,-52]})],100],
object:[()=>[bgOffice(),cal(196,96,'SUNDAY','✕','work?'),S1(100,{sh:PU,hs:'long',m:'grr',la:[10,-40],ra:[-10,-40]})],100],
regret:[()=>[bgOut('#e6e6ee','#b9c4a6'),bld(200,190,80,120,'#a5adc0'),g('translate(240 60)',R(-34,-12,68,24,4,W),T(0,5,12,'I QUIT',RD)),S1(90,{sh:TE,m:'sad',f:1})],90],
};
const repDir={};
for(const k in rep){const[f,sx]=rep[k];ILL['rep:'+k]=it=>{const d=(it&&it.dir)||repDir[k]||'';return card(...f(),sayB(sx,44,d,sx>160?CO:BL),vTag(k))}}
ILL.__repDir=repDir;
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
.a-hit{transform-origin:right bottom!important;animation:ilHit 1.4s ease-in infinite}@keyframes ilHit{0%,30%{transform:rotate(-30deg)}50%,100%{transform:rotate(0)}}
.a-close{transform-origin:bottom center!important;animation:ilClose 3s ease-in-out infinite}@keyframes ilClose{0%,30%{transform:none}70%,100%{transform:scaleY(.08)}}
.a-sail{animation:ilSail 4s ease-in infinite}@keyframes ilSail{0%{transform:translateX(-60px)}100%{transform:translateX(140px)}}
.a-float{animation:ilFloat 3.4s ease-in-out infinite}@keyframes ilFloat{0%,100%{transform:translate(0,-8px) rotate(-6deg)}50%{transform:translate(10px,8px) rotate(8deg)}}
.a-climb{animation:ilClimb 4s steps(5) infinite}@keyframes ilClimb{to{transform:translate(260px,-130px)}}
.a-wiggle{animation:ilWig .4s ease-in-out infinite}@keyframes ilWig{50%{transform:translate(6px,2px)}}
.a-push{animation:ilPush 3s ease-in-out infinite}@keyframes ilPush{0%{transform:translate(-20px,8px)}100%{transform:translate(20px,-8px)}}
.a-pass2{animation:ilPass2 2.4s ease-in-out infinite}@keyframes ilPass2{0%{transform:translate(0,0)}50%{transform:translate(60px,-40px)}100%{transform:translate(120px,0)}}
.a-buzz{animation:ilBuzz 1.2s ease-in-out infinite;animation-delay:var(--d,0s)}@keyframes ilBuzz{25%{transform:translate(6px,-4px)}50%{transform:translate(-4px,3px)}75%{transform:translate(3px,5px)}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
window.ILL=ILL;
})();
