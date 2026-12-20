/* NOHUMAN art kit v2: cartoon robots LEFT / RIGHT with costumes, stickers, banner, PNG export. */
(function(){
const INK='#0b0b0c',CREAM='#f4f1ea',RED='#e5484d',GOLD='#f5c542',BLUE='#4c6fff',LIME='#c6f432',LILAC='#a98bff',ORANGE='#ff8a3d',MINT='#5fd3b0',PINK='#ff9ec7',SKY='#4c9dff';
const OL='#16161d';
let uid=0;
const PAL={
  L:{body:'#3a3d4d',shade:'#272935',hi:'#5a5e72',screen:'#0b0b0c',eye:'#7ff0ff',acc:RED,blush:'#ff6b8a'},
  R:{body:'#f4f1ea',shade:'#d8d0bf',hi:'#ffffff',screen:'#1d2b3a',eye:'#ffd65a',acc:BLUE,blush:'#ff8fa8'}
};
const HEAD='M-92 -150H92Q150 -150 150 -92V22Q150 80 92 80H-92Q-150 80 -150 22V-92Q-150 -150 -92 -150Z';
const BODY='M-70 100H70Q122 100 122 152V250Q122 300 72 300H-72Q-122 300 -122 250V152Q-122 100 -70 100Z';
const st=(w=7)=>`stroke="${OL}" stroke-width="${w}" stroke-linejoin="round"`;
const T=(x,y,size,fill,txt,anchor='middle',extra='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Arial Black,Archivo,Arial,sans-serif" font-weight="900" font-size="${size}" fill="${fill}" ${extra}>${txt}</text>`;
const star=(x,y,r,fill)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)}return `<path d="${p}Z" fill="${fill}" ${st(4)}/>`};
const flower=(x,y,c)=>[0,1,2,3,4].map(i=>{const a=i*Math.PI*2/5;return `<circle cx="${(x+Math.cos(a)*14).toFixed(1)}" cy="${(y+Math.sin(a)*14).toFixed(1)}" r="12" fill="${c}" ${st(3)}/>`}).join('')+`<circle cx="${x}" cy="${y}" r="8" fill="${GOLD}" ${st(3)}/>`;

/* ---------- hats (drawn over the head) ---------- */
const HATS={
  beanie:c=>`<path d="M-150 -96Q-150 -252 0 -252Q150 -252 150 -96Z" fill="${c}" ${st(8)}/><path d="M-80 -236V-120M0 -250V-120M80 -236V-120" stroke="${OL}" stroke-width="5" opacity=".2"/><rect x="-164" y="-134" width="328" height="50" rx="22" fill="${c}" ${st(8)}/><circle cx="0" cy="-262" r="28" fill="${CREAM}" ${st(7)}/>`,
  cap:c=>`<path d="M60 -134H236Q258 -134 246 -110H60Z" fill="${c}" ${st(7)}/><path d="M-142 -118Q-142 -246 0 -246Q142 -246 142 -118Z" fill="${c}" ${st(8)}/><circle cx="0" cy="-246" r="12" fill="${OL}"/><path d="M-70 -236Q-40 -180 -44 -120M70 -236Q40 -180 44 -120" fill="none" stroke="${OL}" stroke-width="4" opacity=".25"/>`,
  crown:()=>`<path d="M-112 -138L-124 -266L-62 -206L0 -290L62 -206L124 -266L112 -138Z" fill="${GOLD}" ${st(8)}/><circle cx="-62" cy="-170" r="13" fill="${RED}" ${st(4)}/><circle cx="0" cy="-176" r="15" fill="${BLUE}" ${st(4)}/><circle cx="62" cy="-170" r="13" fill="${RED}" ${st(4)}/><path d="M-90 -152H90" stroke="#fff" stroke-width="6" opacity=".5"/>`,
  halo:()=>`<ellipse cx="0" cy="-236" rx="116" ry="28" fill="none" stroke="${OL}" stroke-width="26"/><ellipse cx="0" cy="-236" rx="116" ry="28" fill="none" stroke="${GOLD}" stroke-width="13"/>`,
  horns:()=>`<path d="M-118 -146Q-160 -240 -100 -300Q-110 -220 -50 -150Z" fill="${RED}" ${st(8)}/><path d="M118 -146Q160 -240 100 -300Q110 -220 50 -150Z" fill="${RED}" ${st(8)}/>`,
  party:c=>`<path d="M-66 -146L0 -340L66 -146Z" fill="${c}" ${st(8)}/><path d="M-36 -230L30 -250M-52 -186L48 -206" stroke="${CREAM}" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="-346" r="22" fill="${CREAM}" ${st(6)}/>`,
  wizard:c=>`<path d="M-128 -150Q-54 -186 -44 -266Q-24 -360 84 -404Q40 -312 82 -240Q112 -188 154 -150Z" fill="${c}" ${st(8)}/><ellipse cx="10" cy="-150" rx="196" ry="32" fill="${c}" ${st(8)}/>${star(10,-240,26,GOLD)}${star(-56,-196,14,GOLD)}${star(60,-310,12,GOLD)}`,
  cowboy:c=>`<path d="M-110 -146Q-124 -266 -50 -254Q0 -232 50 -254Q124 -266 110 -146Z" fill="${c}" ${st(8)}/><path d="M-112 -174Q0 -160 112 -174" fill="none" stroke="${OL}" stroke-width="14"/><path d="M-236 -158Q-200 -110 0 -116Q200 -110 236 -158Q210 -178 160 -160Q0 -140 -160 -160Q-210 -178 -236 -158Z" fill="${c}" ${st(8)}/>`,
  tophat:()=>`<rect x="-100" y="-340" width="200" height="190" rx="14" fill="${INK}" ${st(8)}/><rect x="-100" y="-204" width="200" height="34" fill="${RED}"/><path d="M-100 -204H100M-100 -170H100" stroke="${OL}" stroke-width="6"/><ellipse cx="0" cy="-152" rx="166" ry="28" fill="${INK}" ${st(8)}/><path d="M-80 -320V-220" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".25"/>`,
  chef:()=>`<circle cx="-74" cy="-226" r="72" fill="#fff" ${st(8)}/><circle cx="74" cy="-226" r="72" fill="#fff" ${st(8)}/><circle cx="0" cy="-262" r="80" fill="#fff" ${st(8)}/><rect x="-124" y="-206" width="248" height="66" rx="12" fill="#fff" ${st(8)}/><path d="M-60 -196V-150M0 -196V-150M60 -196V-150" stroke="${OL}" stroke-width="5" opacity=".2"/>`,
  viking:()=>`<path d="M-150 -98Q-260 -150 -230 -290Q-200 -200 -130 -170Z" fill="${CREAM}" ${st(8)}/><path d="M150 -98Q260 -150 230 -290Q200 -200 130 -170Z" fill="${CREAM}" ${st(8)}/><path d="M-152 -104Q-152 -262 0 -262Q152 -262 152 -104Z" fill="#a8b0bd" ${st(8)}/><path d="M0 -262V-110" stroke="${OL}" stroke-width="7"/><rect x="-162" y="-140" width="324" height="40" rx="10" fill="#7e8796" ${st(7)}/>${[-120,-60,0,60,120].map(x=>`<circle cx="${x}" cy="-120" r="7" fill="${GOLD}"/>`).join('')}`,
  pirate:()=>`<path d="M-214 -146Q-160 -312 0 -236Q160 -312 214 -146Q0 -110 -214 -146Z" fill="${INK}" ${st(8)}/><path d="M-200 -150Q0 -120 200 -150" fill="none" stroke="${GOLD}" stroke-width="8"/><circle cx="0" cy="-200" r="24" fill="${CREAM}"/><rect x="-14" y="-190" width="28" height="18" rx="6" fill="${CREAM}"/><circle cx="-9" cy="-202" r="6" fill="${INK}"/><circle cx="9" cy="-202" r="6" fill="${INK}"/><path d="M-36 -156L36 -136M36 -156L-36 -136" stroke="${CREAM}" stroke-width="9" stroke-linecap="round"/>`,
  santa:()=>`<path d="M-150 -116Q-130 -310 90 -280Q190 -260 212 -150L170 -150Q150 -230 90 -236Q120 -180 150 -116Z" fill="${RED}" ${st(8)}/><rect x="-170" y="-150" width="340" height="56" rx="28" fill="#fff" ${st(8)}/><circle cx="196" cy="-142" r="32" fill="#fff" ${st(7)}/>`,
  ninja:c=>`<path d="M140 -128Q220 -120 250 -60Q200 -90 150 -96Z M140 -110Q230 -80 236 -10Q190 -60 150 -80Z" fill="${c}" ${st(7)}/><rect x="-156" y="-150" width="312" height="44" rx="12" fill="${c}" ${st(7)}/><circle cx="0" cy="-128" r="14" fill="${CREAM}" ${st(4)}/>`,
  grad:()=>`<path d="M-100 -176V-128Q0 -100 100 -128V-176" fill="${INK}" ${st(8)}/><path d="M-196 -196L0 -262L196 -196L0 -132Z" fill="${INK}" ${st(8)}/><path d="M0 -198Q120 -190 130 -120" fill="none" stroke="${GOLD}" stroke-width="7"/><rect x="118" y="-130" width="24" height="44" rx="8" fill="${GOLD}" ${st(4)}/><circle cx="0" cy="-198" r="10" fill="${GOLD}"/>`,
  hardhat:()=>`<path d="M-158 -118Q-158 -274 0 -274Q158 -274 158 -118Z" fill="${GOLD}" ${st(8)}/><path d="M-30 -270V-124H30V-270" fill="#ffd96e" ${st(6)}/><rect x="-190" y="-134" width="380" height="30" rx="14" fill="${GOLD}" ${st(8)}/>`,
  fedora:()=>`<ellipse cx="0" cy="-150" rx="206" ry="32" fill="#7a5a3a" ${st(8)}/><path d="M-116 -150Q-124 -270 0 -254Q124 -270 116 -150Z" fill="#7a5a3a" ${st(8)}/><path d="M-118 -178Q0 -166 118 -178V-150Q0 -140 -118 -150Z" fill="${INK}"/><path d="M-30 -254Q0 -230 30 -254" fill="none" stroke="${OL}" stroke-width="6"/>`,
  hood:c=>'',
  headphones:c=>`<path d="M-176 -30Q-176 -262 0 -262Q176 -262 176 -30" fill="none" stroke="${OL}" stroke-width="34"/><path d="M-176 -30Q-176 -262 0 -262Q176 -262 176 -30" fill="none" stroke="${c}" stroke-width="18"/><rect x="-214" y="-104" width="74" height="150" rx="32" fill="${c}" ${st(8)}/><rect x="140" y="-104" width="74" height="150" rx="32" fill="${c}" ${st(8)}/><rect x="-200" y="-86" width="16" height="70" rx="8" fill="#fff" opacity=".4"/>`,
  headset:c=>`<path d="M-170 -40Q-170 -250 0 -250Q170 -250 170 -40" fill="none" stroke="${OL}" stroke-width="22"/><rect x="-200" y="-90" width="60" height="110" rx="24" fill="${c}" ${st(8)}/><rect x="140" y="-90" width="60" height="110" rx="24" fill="${c}" ${st(8)}/><path d="M-176 16Q-170 110 -70 92" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><circle cx="-62" cy="90" r="18" fill="${c}" ${st(6)}/>`,
  bunny:()=>`<ellipse cx="-74" cy="-250" rx="38" ry="110" fill="#fff" ${st(8)} transform="rotate(-10 -74 -250)"/><ellipse cx="-74" cy="-250" rx="18" ry="80" fill="${PINK}" transform="rotate(-10 -74 -250)"/><ellipse cx="74" cy="-250" rx="38" ry="110" fill="#fff" ${st(8)} transform="rotate(12 74 -250)"/><ellipse cx="74" cy="-250" rx="18" ry="80" fill="${PINK}" transform="rotate(12 74 -250)"/>`,
  propeller:()=>`<path d="M0 -250V-300" stroke="${OL}" stroke-width="10"/><path d="M-110 -312Q-55 -334 0 -306Q55 -334 110 -312Q55 -290 0 -306Q-55 -290 -110 -312Z" fill="${RED}" ${st(6)}/><path d="M-148 -104Q-148 -254 0 -254Q148 -254 148 -104Z" fill="${BLUE}" ${st(8)}/><path d="M0 -254Q-60 -200 -76 -104H76Q60 -200 0 -254Z" fill="${GOLD}" ${st(6)}/><path d="M-150 -104H150" stroke="${OL}" stroke-width="8"/>`,
  flowers:()=>[[-130,-150,PINK],[-86,-170,'#fff'],[-40,-180,GOLD],[6,-184,PINK],[52,-180,'#fff'],[96,-170,LILAC],[136,-150,PINK]].map(([x,y,c])=>flower(x,y,c)).join(''),
  bucket:c=>`<path d="M-128 -140Q-120 -256 0 -256Q120 -256 128 -140Z" fill="${c}" ${st(8)}/><path d="M-206 -106Q-184 -152 -130 -142H130Q184 -152 206 -106Q0 -86 -206 -106Z" fill="${c}" ${st(8)}/>`,
  nightcap:c=>`<path d="M-150 -112Q-110 -290 70 -300Q190 -306 230 -196L196 -178Q170 -250 80 -246Q140 -190 150 -112Z" fill="${c}" ${st(8)}/><rect x="-166" y="-146" width="332" height="50" rx="25" fill="#fff" ${st(8)}/><circle cx="222" cy="-170" r="30" fill="#fff" ${st(7)}/>`,
  samurai:()=>`<path d="M-128 -250Q-70 -340 0 -262Q70 -340 128 -250" fill="none" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M-128 -250Q-70 -340 0 -262Q70 -340 128 -250" fill="none" stroke="${GOLD}" stroke-width="16" stroke-linecap="round"/><path d="M-160 -100Q-160 -262 0 -262Q160 -262 160 -100Z" fill="${INK}" ${st(8)}/><path d="M-160 -110L-210 -40L-150 -60ZM160 -110L210 -40L150 -60Z" fill="${RED}" ${st(7)}/><circle cx="0" cy="-200" r="18" fill="${GOLD}" ${st(5)}/>`,
  headlamp:c=>`<rect x="-156" y="-132" width="312" height="34" rx="12" fill="${OL}"/><path d="M-30 -150L-160 -380H160L30 -150Z" fill="#fff6c0" opacity=".45"/><rect x="-38" y="-170" width="76" height="56" rx="16" fill="${c}" ${st(7)}/><circle cx="0" cy="-142" r="16" fill="#fff6c0" ${st(4)}/>`,
  beret:c=>`<ellipse cx="-20" cy="-166" rx="166" ry="54" fill="${c}" ${st(8)} transform="rotate(-8 -20 -166)"/><path d="M-30 -218V-244" stroke="${OL}" stroke-width="10" stroke-linecap="round"/>`,
  helmet:()=>'' /* front piece, see FRONT */
};
const NO_ANT={beanie:1,cap:1,crown:1,halo:1,horns:1,party:1,wizard:1,cowboy:1,tophat:1,chef:1,viking:1,pirate:1,santa:1,grad:1,hardhat:1,fedora:1,bunny:1,propeller:1,bucket:1,nightcap:1,samurai:1,beret:1,hood:1,flowers:0,headlamp:1};

/* ---------- face pieces (over the screen) ---------- */
const FACE={
  shades:()=>`<path d="M-118 -78H-10V-38Q-10 -6 -42 -6H-86Q-118 -6 -118 -38Z M10 -78H118V-38Q118 -6 86 -6H42Q10 -6 10 -38Z" fill="${INK}" ${st(7)}/><path d="M-10 -66H10" stroke="${OL}" stroke-width="10"/><path d="M-100 -60L-70 -60M28 -60L58 -60" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`,
  glasses3d:()=>`<rect x="-128" y="-82" width="256" height="76" rx="12" fill="#fff" ${st(7)}/><rect x="-112" y="-70" width="96" height="52" rx="8" fill="${RED}" opacity=".85"/><rect x="16" y="-70" width="96" height="52" rx="8" fill="#3fb6ff" opacity=".85"/>`,
  monocle:()=>`<circle cx="48" cy="-40" r="44" fill="#fff" fill-opacity=".12" stroke="${GOLD}" stroke-width="10"/><path d="M88 -20Q120 40 96 100" fill="none" stroke="${GOLD}" stroke-width="5"/>`,
  nerd:c=>`<circle cx="-48" cy="-40" r="44" fill="#fff" fill-opacity=".1" stroke="${c}" stroke-width="12"/><circle cx="48" cy="-40" r="44" fill="#fff" fill-opacity=".1" stroke="${c}" stroke-width="12"/><path d="M-6 -44H6" stroke="${c}" stroke-width="12"/><rect x="-6" y="-50" width="12" height="12" fill="#fff" opacity=".9"/>`,
  eyepatch:()=>`<path d="M-140 -110L140 30" stroke="${OL}" stroke-width="10"/><ellipse cx="-48" cy="-40" rx="42" ry="38" fill="${INK}" ${st(6)}/>`,
  vr:c=>`<rect x="-134" y="-90" width="268" height="96" rx="36" fill="${c}" ${st(8)}/><path d="M-104 -62H-20" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`,
  domino:c=>`<path d="M-128 -60Q-120 -92 -60 -86Q0 -80 0 -66Q0 -80 60 -86Q120 -92 128 -60Q132 -8 60 -10Q12 -12 0 -30Q-12 -12 -60 -10Q-132 -8 -128 -60Z" fill="${c}" ${st(6)}/><ellipse cx="-56" cy="-46" rx="26" ry="18" fill="${INK}"/><ellipse cx="56" cy="-46" rx="26" ry="18" fill="${INK}"/>`,
  mask:c=>`<path d="M-118 -10H118V30Q118 46 102 46H-102Q-118 46 -118 30Z" fill="${c}" ${st(6)}/>`,
  leaked:()=>`<g transform="rotate(-12)"><rect x="-176" y="-36" width="352" height="64" fill="${RED}" ${st(7)}/>${T(0,10,40,'#fff','LEAKED','middle','letter-spacing="5"')}</g>`,
  error:()=>`<rect x="-62" y="2" width="124" height="38" rx="10" fill="${RED}"/>${T(0,32,30,'#fff','404')}`,
  sweat:()=>`<path d="M160 -150Q182 -110 160 -92Q138 -110 160 -150Z" fill="#7fc8ff" ${st(6)}/><path d="M188 -76Q204 -46 188 -34Q172 -46 188 -76Z" fill="#7fc8ff" ${st(5)}/>`,
  brows:()=>`<path d="M-88 -92L-14 -70M88 -92L14 -70" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`
};
/* ---------- outfits (over the body) ---------- */
const OUT={
  suit:c=>({fill:c,sleeve:c,draw:`<path d="M-44 100L0 196L44 100Z" fill="#fff" ${st(6)}/><path d="M-12 112H12L18 196L0 220L-18 196Z" fill="${RED}" ${st(5)}/><path d="M-70 100L-20 200M70 100L20 200" stroke="${OL}" stroke-width="6"/><circle cx="-10" cy="250" r="6" fill="${OL}"/><circle cx="-10" cy="276" r="6" fill="${OL}"/>`}),
  tux:()=>({fill:INK,sleeve:INK,draw:`<path d="M-44 100L0 210L44 100Z" fill="#fff" ${st(6)}/><path d="M0 128L-40 108V148ZM0 128L40 108V148Z" fill="${RED}" ${st(5)}/><circle cx="0" cy="170" r="5" fill="${OL}"/><circle cx="0" cy="192" r="5" fill="${OL}"/>`}),
  hoodie:c=>({fill:c,sleeve:c,draw:`<rect x="-74" y="206" width="148" height="66" rx="24" fill="${OL}" opacity=".16"/><path d="M-28 106V170M28 106V164" stroke="#fff" stroke-width="8" stroke-linecap="round"/><circle cx="-28" cy="174" r="8" fill="#fff"/><circle cx="28" cy="168" r="8" fill="#fff"/>`}),
  astro:()=>({fill:'#e8eef5',sleeve:'#e8eef5',draw:`<rect x="-62" y="146" width="124" height="70" rx="16" fill="#cdd6e2" ${st(6)}/><circle cx="-34" cy="181" r="12" fill="${RED}"/><circle cx="0" cy="181" r="12" fill="${GOLD}"/><circle cx="34" cy="181" r="12" fill="${BLUE}"/><rect x="40" y="236" width="54" height="36" rx="6" fill="${RED}" ${st(4)}/><rect x="52" y="244" width="22" height="16" rx="4" fill="#fff"/>`}),
  chef:()=>({fill:'#fff',sleeve:'#fff',draw:`<path d="M-60 100Q0 150 60 100" fill="${RED}" ${st(6)}/>${[150,190,230].map(y=>`<circle cx="-26" cy="${y}" r="8" fill="${OL}"/><circle cx="26" cy="${y}" r="8" fill="${OL}"/>`).join('')}`}),
  gown:()=>({fill:INK,sleeve:INK,draw:`<path d="M-70 100L0 160L70 100Z" fill="#fff" ${st(6)}/><path d="M0 160V300" stroke="#2a2a33" stroke-width="10"/>`}),
  robe:c=>({fill:c,sleeve:c,draw:`${star(-60,170,16,GOLD)}${star(56,240,14,GOLD)}${star(70,150,10,GOLD)}<rect x="-122" y="208" width="244" height="22" fill="${GOLD}" ${st(5)}/>`}),
  vest:()=>({fill:ORANGE,sleeve:'#3a3d4d',draw:`<rect x="-122" y="170" width="244" height="22" fill="${CREAM}"/><rect x="-122" y="236" width="244" height="22" fill="${CREAM}"/><path d="M0 100V300" stroke="${OL}" stroke-width="6"/>`}),
  trench:()=>({fill:'#c49a6c',sleeve:'#c49a6c',draw:`<path d="M-70 100L-14 220M70 100L14 220" stroke="${OL}" stroke-width="7"/><rect x="-122" y="222" width="244" height="24" fill="#8a6440" ${st(5)}/><rect x="-16" y="220" width="32" height="28" rx="4" fill="${GOLD}" ${st(4)}/>`}),
  sweater:c=>({fill:c,sleeve:c,draw:`<path d="M-122 196L-92 170L-62 196L-32 170L-2 196L28 170L58 196L88 170L118 196" fill="none" stroke="#fff" stroke-width="10"/><path d="M-122 236L-92 210L-62 236L-32 210L-2 236L28 210L58 236L88 210L118 236" fill="none" stroke="${OL}" stroke-width="6" opacity=".3"/>`}),
  puffer:c=>({fill:c,sleeve:c,draw:`${[148,196,244].map(y=>`<path d="M-122 ${y}Q0 ${y+16} 122 ${y}" fill="none" stroke="${OL}" stroke-width="6" opacity=".45"/>`).join('')}<path d="M0 100V300" stroke="${OL}" stroke-width="6"/><rect x="-12" y="106" width="24" height="30" rx="6" fill="#ddd" ${st(4)}/>`}),
  jersey:c=>({fill:c,sleeve:c,draw:`<path d="M-50 100Q0 140 50 100" fill="none" stroke="#fff" stroke-width="12"/>${T(0,262,92,'#fff','00','middle',`stroke="${OL}" stroke-width="5" paint-order="stroke"`)}`}),
  armor:()=>({fill:RED,sleeve:INK,draw:`${[140,180,220,260].map(y=>`<path d="M-122 ${y}H122" stroke="${OL}" stroke-width="6"/>`).join('')}${[-80,-40,0,40,80].map(x=>`<path d="M${x} 104V300" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 12"/>`).join('')}`}),
  santa:()=>({fill:RED,sleeve:RED,draw:`<rect x="-26" y="100" width="52" height="200" fill="#fff"/><rect x="-122" y="214" width="244" height="30" fill="${INK}"/><rect x="-24" y="210" width="48" height="38" rx="6" fill="none" stroke="${GOLD}" stroke-width="8"/>`}),
  ninja:c=>({fill:INK,sleeve:INK,draw:`<rect x="-122" y="214" width="244" height="26" fill="${c}" ${st(5)}/><path d="M-70 100L0 180L70 100" fill="none" stroke="#2a2a33" stroke-width="10"/>`}),
  labcoat:()=>({fill:'#fff',sleeve:'#fff',draw:`<path d="M-70 100L-18 210V300M70 100L18 210V300" fill="none" stroke="${OL}" stroke-width="6"/><rect x="54" y="160" width="44" height="40" rx="6" fill="none" stroke="${OL}" stroke-width="5"/><path d="M64 140V170M80 136V170" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>`}),
  hawaii:c=>({fill:c,sleeve:c,draw:`${[[-70,150],[40,140],[-20,230],[80,250],[-90,270]].map(([x,y])=>flower(x,y,'#fff')).join('')}<path d="M-40 100L0 150L40 100" fill="${OL}" opacity=".25"/>`})
};
/* behind-body pieces */
const BACK={
  cape:c=>`<path d="M-104 108L-214 330Q0 360 214 330L104 108Z" fill="${c}" ${st(8)}/>`,
  hood:c=>`<path d="M-206 110Q-240 -286 0 -290Q240 -286 206 110Z" fill="${c}" ${st(8)}/>`
};
const EXTRA={
  chain:()=>`<path d="M-66 104Q0 230 66 104" fill="none" stroke="${GOLD}" stroke-width="10" stroke-dasharray="14 6"/><circle cx="0" cy="198" r="22" fill="${GOLD}" ${st(5)}/>${T(0,208,22,OL,'NH')}`,
  scarf:c=>`<rect x="-92" y="78" width="184" height="46" rx="22" fill="${c}" ${st(7)}/><path d="M40 110L70 210L34 216L18 116Z" fill="${c}" ${st(7)}/>`,
  bowtie:c=>`<path d="M0 112L-46 88V136ZM0 112L46 88V136Z" fill="${c}" ${st(6)}/><rect x="-14" y="98" width="28" height="28" rx="7" fill="${c}" ${st(5)}/>`
};
/* front pieces (over everything) */
const FRONT={
  helmet:()=>`<circle cx="0" cy="-36" r="214" fill="#bfe6ff" fill-opacity=".22" stroke="${OL}" stroke-width="9"/><path d="M-150 -160Q-100 -220 -20 -228" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".8"/><rect x="-150" y="150" width="300" height="34" rx="16" fill="#cdd6e2" ${st(7)}/>`
};
/* ---------- props for memes ---------- */
const PROP={
  mug:()=>`<g transform="translate(30 200)"><path d="M40 -10Q76 -10 76 20Q76 50 40 50" fill="none" stroke="${OL}" stroke-width="12"/><rect x="-46" y="-30" width="92" height="100" rx="16" fill="#fff" ${st(7)}/>${T(0,32,30,RED,'GM')}<path d="M-20 -50Q-30 -70 -18 -86M10 -50Q0 -70 12 -86" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></g>`,
  notepad:()=>`<g transform="translate(10 200) rotate(-6)"><rect x="-70" y="-50" width="140" height="120" rx="10" fill="${GOLD}" ${st(7)}/><path d="M-48 -10H48M-48 18H48M-48 46H20" stroke="${OL}" stroke-width="6" opacity=".6"/><path d="M60 -90L100 -40L84 -26L44 -76Z" fill="${ORANGE}" ${st(5)}/></g>`,
  magnifier:()=>`<g transform="translate(150 40)"><path d="M40 60L110 150" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M40 60L110 150" stroke="#7a5a3a" stroke-width="16" stroke-linecap="round"/><circle cx="0" cy="0" r="78" fill="#bfe6ff" fill-opacity=".35" stroke="${OL}" stroke-width="16"/><path d="M-40 -30Q-30 -50 -10 -54" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g>`,
  phone:()=>`<g transform="translate(140 60) rotate(14)"><rect x="-40" y="-70" width="80" height="140" rx="14" fill="${INK}" ${st(6)}/><rect x="-30" y="-56" width="60" height="104" rx="6" fill="#7ff0ff"/></g>`,
  sign:t=>{const w=Math.max(300,t.length*31+60);return `<g transform="translate(0 210)"><rect x="${-w/2}" y="-50" width="${w}" height="100" rx="14" fill="#fff" ${st(8)}/>${T(0,16,46,OL,t)}</g>`},
  laptop:()=>`<g transform="translate(0 230)"><path d="M-130 -70H130L150 30H-150Z" fill="#9aa3b2" ${st(7)}/><rect x="-170" y="30" width="340" height="24" rx="10" fill="#c4cbd6" ${st(7)}/><circle cx="0" cy="-20" r="16" fill="#fff" opacity=".7"/></g>`
};

/* ---------- costumes ---------- */
/* key: name, hat, face, out, back, extra, front, eyes, col */
const C=(name,o={})=>Object.assign({name},o);
const COSTUMES={
  classic:C('Classic'),
  headset:C('Call Center',{hat:'headset',col:RED}),
  antenna:C('Signal',{eyes:'wide',signal:1}),
  beanie:C('Beanie',{hat:'beanie',col:RED}),
  cap:C('Backwards Cap',{hat:'cap',extra:'chain',col:BLUE}),
  shades:C('Shades',{face:'shades'}),
  crown:C('King',{hat:'crown',back:'cape',col:RED}),
  halo:C('Good AI',{hat:'halo',eyes:'happy'}),
  horns:C('Rogue AI',{hat:'horns',face:'brows',eyes:'angry'}),
  party:C('Party',{hat:'party',eyes:'happy',col:LIME}),
  wizard:C('Wizard',{hat:'wizard',out:'robe',col:LILAC}),
  cowboy:C('Cowboy',{hat:'cowboy',extra:'scarf',col:'#a0663a',col2:RED}),
  tophat:C('Gentleman',{hat:'tophat',face:'monocle',out:'tux'}),
  chef:C('Chef',{hat:'chef',out:'chef',eyes:'happy'}),
  viking:C('Viking',{hat:'viking',eyes:'angry',face:'brows'}),
  pirate:C('Pirate Captain',{hat:'pirate',face:'eyepatch'}),
  santa:C('Santa',{hat:'santa',out:'santa',eyes:'happy'}),
  astronaut:C('Astronaut',{out:'astro',front:'helmet',eyes:'wide'}),
  ninja:C('Ninja',{hat:'ninja',face:'mask',out:'ninja',col:RED,col2:INK}),
  grad:C('Graduate',{hat:'grad',out:'gown',eyes:'happy'}),
  builder:C('Builder',{hat:'hardhat',out:'vest'}),
  detective:C('Detective',{hat:'fedora',out:'trench',eyes:'side'}),
  hacker:C('Hacker',{back:'hood',out:'hoodie',col:'#2b7a4b',eyeCol:'#5dff8a'}),
  nerd:C('Nerd',{face:'nerd',out:'sweater',col:ORANGE,col2:GOLD}),
  ceo:C('CEO',{face:'shades',out:'suit',col:'#2c3e66'}),
  laser:C('Laser Eyes',{eyes:'laser'}),
  error:C('Error 404',{eyes:'x',face:'error'}),
  love:C('In Love',{eyes:'heart'}),
  nervous:C('Human Detected',{eyes:'shock',face:'sweat'}),
  puffer:C('Puffer',{hat:'beanie',out:'puffer',col:MINT}),
  headphones:C('DJ',{hat:'headphones',face:'shades',col:LIME}),
  hero:C('Superhero',{face:'domino',back:'cape',col:BLUE,col2:RED}),
  samurai:C('Samurai',{hat:'samurai',out:'armor',eyes:'angry',face:'brows'}),
  bunny:C('Bunny',{hat:'bunny',eyes:'happy'}),
  propeller:C('Propeller Kid',{hat:'propeller',eyes:'wide'}),
  flowers:C('Flower Crown',{hat:'flowers',eyes:'happy'}),
  jersey:C('Jersey 00',{hat:'cap',out:'jersey',col:RED}),
  sleepy:C('Night Shift',{hat:'nightcap',eyes:'closed',col:LILAC}),
  bucket:C('Bucket Hat',{hat:'bucket',face:'glasses3d',col:PINK}),
  leaked:C('Leaked',{face:'leaked'}),
  vr:C('VR Visor',{face:'vr',col:PINK}),
  scientist:C('Scientist',{face:'nerd',out:'labcoat',col:INK,eyes:'wide'}),
  miner:C('Miner',{hat:'headlamp',out:'vest',col:GOLD}),
  artist:C('Artist',{hat:'beret',extra:'scarf',col:RED,col2:LIME,eyes:'happy'}),
  tourist:C('Tourist',{hat:'bucket',out:'hawaii',face:'shades',col:'#ff6b6b'}),
  bowtie:C('Corporate',{extra:'bowtie',col:RED}),
  sleepyblink:C('Blink',{eyes:'closed'})
};

/* ---------- robot ---------- */
function robot(who,o={}){
  const c=PAL[who],id='nr'+(uid++),cs=COSTUMES[o.costume||'classic']||COSTUMES.classic;
  const col=o.col||cs.col||c.acc,col2=cs.col2||col;
  const mood=o.mood||cs.eyes||'normal',arm=o.arm||'down',look=o.look||0;
  const eyeC=cs.eyeCol||c.eye;
  const outfit=cs.out?OUT[cs.out](col):null;
  const sleeve=outfit?outfit.sleeve:c.body;
  const s=[];
  s.push(`<defs><clipPath id="${id}h"><path d="${HEAD}"/></clipPath><clipPath id="${id}b"><path d="${BODY}"/></clipPath><radialGradient id="${id}g"><stop offset="0" stop-color="${eyeC}" stop-opacity=".55"/><stop offset="1" stop-color="${eyeC}" stop-opacity="0"/></radialGradient></defs>`);
  if(cs.back)s.push(BACK[cs.back](cs.back==='cape'?col2:col));
  const armPath={down:['M-112 140Q-160 190 -150 260','M112 140Q160 190 150 260'],wave:['M-112 140Q-190 100 -200 20','M112 140Q160 190 150 260'],point:['M-112 140Q-160 190 -150 260','M112 140Q190 120 214 60'],both:['M-112 140Q-190 100 -200 20','M112 140Q190 100 200 20'],hold:['M-112 140Q-150 230 -60 240','M112 140Q150 230 60 240'],chin:['M-112 140Q-160 190 -150 260','M112 140Q150 110 70 70']}[arm]||[];
  const hand={down:[[-150,268],[150,268]],wave:[[-200,12],[150,268]],point:[[-150,268],[216,52]],both:[[-200,12],[200,12]],hold:[[-56,240],[56,240]],chin:[[-150,268],[64,66]]}[arm];
  if(!o.noBody){
    armPath.forEach(p=>s.push(`<path d="${p}" fill="none" stroke="${OL}" stroke-width="44" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${sleeve}" stroke-width="30" stroke-linecap="round"/>`));
    s.push(`<path d="${BODY}" fill="${outfit?outfit.fill:c.body}"/><g clip-path="url(#${id}b)"><path d="M40 90Q140 120 140 320H200V80Z" fill="${OL}" opacity=".18"/>${outfit?outfit.draw:''}<rect x="-92" y="116" width="60" height="14" rx="7" fill="#fff" opacity=".25"/></g><path d="${BODY}" fill="none" stroke="${OL}" stroke-width="8"/>`);
    if(!outfit){s.push(`<rect x="-56" y="150" width="112" height="84" rx="22" fill="${c.screen}" stroke="${OL}" stroke-width="6"/><rect x="-36" y="168" width="44" height="32" rx="9" fill="${eyeC}"/><path d="M-28 198L-31 214L-16 200Z" fill="${eyeC}"/><rect x="0" y="186" width="38" height="28" rx="8" fill="none" stroke="${eyeC}" stroke-width="5"/><circle cx="-88" cy="270" r="7" fill="${c.acc}"/><circle cx="-66" cy="270" r="7" fill="${OL}" opacity=".35"/>`)}
    s.push(`<rect x="-34" y="72" width="68" height="36" rx="10" fill="${c.shade}" stroke="${OL}" stroke-width="7"/>`);
    if(cs.extra)s.push(EXTRA[cs.extra](cs.extra==='scarf'?col2:col));
  }
  if(!NO_ANT[cs.hat]&&!cs.front&&cs.back!=='hood'){
    s.push(`<path d="M0 -150V-205" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M0 -150V-205" stroke="${c.shade}" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-218" r="20" fill="${c.acc}" stroke="${OL}" stroke-width="7"/><circle cx="-6" cy="-224" r="6" fill="#fff" opacity=".8"/>`);
    if(o.signal||cs.signal||mood==='talk')s.push(`<path d="M-34 -250Q0 -272 34 -250M-56 -268Q0 -302 56 -268" fill="none" stroke="${c.acc}" stroke-width="7" stroke-linecap="round"/>`);
  }
  if(cs.hat!=='headphones'&&cs.hat!=='headset')s.push(`<rect x="-182" y="-82" width="44" height="96" rx="18" fill="${c.acc}" stroke="${OL}" stroke-width="7"/><rect x="138" y="-82" width="44" height="96" rx="18" fill="${c.acc}" stroke="${OL}" stroke-width="7"/><rect x="-176" y="-70" width="12" height="40" rx="6" fill="#fff" opacity=".35"/>`);
  s.push(`<path d="${HEAD}" fill="${c.body}"/><g clip-path="url(#${id}h)"><path d="M70 -170Q170 -60 110 100H200V-170Z" fill="${c.shade}"/><path d="M-120 -118Q-100 -138 -60 -138" fill="none" stroke="${c.hi}" stroke-width="12" stroke-linecap="round" opacity=".9"/></g><path d="${HEAD}" fill="none" stroke="${OL}" stroke-width="8"/>`);
  s.push(`<rect x="-118" y="-118" width="236" height="164" rx="44" fill="${c.screen}" stroke="${OL}" stroke-width="6"/><path d="M-96 -100Q-60 -112 -20 -110" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".18"/>`);
  /* eyes */
  const ex=[-48,48],ey=-40,lx=look*12;
  const hideEyes=cs.face==='shades'||cs.face==='vr'||cs.face==='glasses3d';
  if(!hideEyes){
    if(mood!=='laser')ex.forEach(x=>s.push(`<circle cx="${x+lx}" cy="${ey}" r="48" fill="url(#${id}g)"/>`));
    if(mood==='happy')ex.forEach(x=>s.push(`<path d="M${x-24+lx} ${ey+10}Q${x+lx} ${ey-26} ${x+24+lx} ${ey+10}" fill="none" stroke="${eyeC}" stroke-width="12" stroke-linecap="round"/>`));
    else if(mood==='shock'||mood==='wide')ex.forEach(x=>s.push(`<circle cx="${x+lx}" cy="${ey}" r="27" fill="${eyeC}"/><circle cx="${x+lx+(mood==='wide'?6:0)}" cy="${ey-(mood==='wide'?6:0)}" r="9" fill="${INK}"/>`));
    else if(mood==='closed')ex.forEach(x=>s.push(`<path d="M${x-22+lx} ${ey}Q${x+lx} ${ey+14} ${x+22+lx} ${ey}" fill="none" stroke="${eyeC}" stroke-width="10" stroke-linecap="round"/>`));
    else if(mood==='x')ex.forEach(x=>s.push(`<path d="M${x-18} ${ey-18}L${x+18} ${ey+18}M${x+18} ${ey-18}L${x-18} ${ey+18}" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`));
    else if(mood==='heart')ex.forEach(x=>s.push(`<path d="M${x} ${ey+24}C${x-44} ${ey-4} ${x-20} ${ey-38} ${x} ${ey-14}C${x+20} ${ey-38} ${x+44} ${ey-4} ${x} ${ey+24}Z" fill="${RED}"/>`));
    else if(mood==='laser')s.push(`<path d="M-48 -52L900 -190L900 -60L-48 -28Z M48 -52L900 40L900 170L48 -28Z" fill="${RED}" opacity=".75"/>`+ex.map(x=>`<circle cx="${x}" cy="${ey}" r="26" fill="${RED}"/><circle cx="${x}" cy="${ey}" r="11" fill="#fff"/>`).join(''));
    else if(mood==='angry')ex.forEach(x=>s.push(`<rect x="${x-17+lx}" y="${ey-22}" width="34" height="46" rx="14" fill="${eyeC}"/>`));
    else if(mood==='side')ex.forEach(x=>s.push(`<rect x="${x+2}" y="${ey-30}" width="34" height="60" rx="17" fill="${eyeC}"/><circle cx="${x+14}" cy="${ey-14}" r="6" fill="#fff" opacity=".9"/>`));
    else{const h=mood==='talk'?54:60;ex.forEach(x=>s.push(`<rect x="${x-17+lx}" y="${ey-h/2}" width="34" height="${h}" rx="17" fill="${eyeC}"/><circle cx="${x-5+lx}" cy="${ey-h/2+16}" r="6" fill="#fff" opacity=".9"/>`))}
  }
  if(cs.face!=='mask'&&cs.face!=='error'){
    if(mood==='talk')s.push(`<ellipse cx="${lx}" cy="14" rx="18" ry="13" fill="${eyeC}"/>`);
    else if(mood==='shock')s.push(`<ellipse cx="${lx}" cy="18" rx="12" ry="15" fill="none" stroke="${eyeC}" stroke-width="7"/>`);
    else if(mood==='angry')s.push(`<path d="M${-18+lx} 22Q${lx} 10 ${18+lx} 22" fill="none" stroke="${eyeC}" stroke-width="8" stroke-linecap="round"/>`);
    else s.push(`<path d="M${-18+lx} 10Q${lx} 26 ${18+lx} 10" fill="none" stroke="${eyeC}" stroke-width="8" stroke-linecap="round"/>`);
    s.push(`<ellipse cx="-86" cy="10" rx="16" ry="9" fill="${c.blush}" opacity=".5"/><ellipse cx="86" cy="10" rx="16" ry="9" fill="${c.blush}" opacity=".5"/>`);
  }
  if(cs.face)s.push(FACE[cs.face](cs.face==='nerd'?(who==='L'?CREAM:col2==='#f5c542'?INK:col2):col2));
  if(cs.hat)s.push(HATS[cs.hat](col));
  if(cs.front)s.push(FRONT[cs.front]());
  if(o.prop)s.push(PROP[o.prop](o.propText||''));
  if(o.prop&&hand)hand.forEach(([x,y])=>s.push(`<circle cx="${x}" cy="${y}" r="25" fill="${c.acc}" stroke="${OL}" stroke-width="7"/>`));
  else if(!o.noBody&&hand)hand.forEach(([x,y])=>s.push(`<circle cx="${x}" cy="${y}" r="25" fill="${c.acc}" stroke="${OL}" stroke-width="7"/>`));
  return `<g>${s.join('')}</g>`;
}
const cloud=(x,y,s,op=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M-120 40Q-150 40 -150 12Q-150 -18 -116 -18Q-110 -60 -62 -60Q-30 -90 10 -70Q40 -100 84 -76Q130 -76 130 -32Q160 -26 158 6Q156 40 120 40Z" fill="#fff"/></g>`;


/* futuristic city backdrop: W x H, ground at gy */
const city=(W,H,gy,id='cty')=>{
  let rnd=7;const R=()=>(rnd=(rnd*9301+49297)%233280)/233280;
  const sky=`<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f6b"/><stop offset=".55" stop-color="#ffc58f"/><stop offset="1" stop-color="#ffe6c2"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}s)"/><circle cx="${W*.72}" cy="${gy*.42}" r="${gy*.16}" fill="#fff3c9" opacity=".85"/>`;
  let back='',x=-20;
  while(x<W){const w=40+R()*70,h=gy*(.25+R()*.45);back+=`<rect x="${x.toFixed(0)}" y="${(gy-h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#e79a8f" opacity=".55"/>`;x+=w+4}
  const cols=['#5b6bd6','#3f4aa0','#7d8cf0','#2d3561','#6b5bd6','#4a7fd6'];
  let front='';x=-10;let i=0;
  while(x<W){const w=60+R()*90,h=gy*(.32+R()*.5),y=gy-h,c=cols[i%cols.length];
    let win='';for(let wy=y+18;wy<gy-20;wy+=26)for(let wx=x+12;wx<x+w-16;wx+=22)if(R()>.28)win+=`<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="10" height="14" rx="2" fill="${R()>.5?'#ffe27a':'#bfe0ff'}" opacity=".9"/>`;
    const top=R()<.35?`<path d="M${(x+w/2).toFixed(0)} ${(y-50).toFixed(0)}V${y.toFixed(0)}" stroke="${OL}" stroke-width="5"/><circle cx="${(x+w/2).toFixed(0)}" cy="${(y-52).toFixed(0)}" r="6" fill="${RED}" ${st(3)}/>`:(R()<.4?`<path d="M${x.toFixed(0)} ${y.toFixed(0)}L${(x+w/2).toFixed(0)} ${(y-34).toFixed(0)}L${(x+w).toFixed(0)} ${y.toFixed(0)}Z" fill="${c}" ${st(5)}/>`:'');
    front+=top+`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${(h+6).toFixed(0)}" fill="${c}" ${st(5)}/>${win}<rect x="${(x+4).toFixed(0)}" y="${(y+4).toFixed(0)}" width="8" height="${(h-8).toFixed(0)}" fill="#fff" opacity=".18"/>`;
    x+=w+(R()<.3?18:0);i++}
  const rail=`<path d="M0 ${gy*.62}Q${W/2} ${gy*.56} ${W} ${gy*.62}" fill="none" stroke="${OL}" stroke-width="10"/><path d="M0 ${gy*.62}Q${W/2} ${gy*.56} ${W} ${gy*.62}" fill="none" stroke="#e9eef7" stroke-width="4"/><g transform="translate(${W*.18} ${gy*.585}) rotate(-2)"><rect x="0" y="-26" width="${W*.22}" height="30" rx="15" fill="#fff" ${st(5)}/>${[0,1,2,3,4,5].map(k=>`<rect x="${14+k*W*.034}" y="-19" width="${W*.022}" height="12" rx="4" fill="#7ff0ff"/>`).join('')}</g>`;
  const drone=`<g transform="translate(${W*.12} ${gy*.2})"><rect x="-20" y="-6" width="40" height="14" rx="7" fill="${INK}" ${st(3)}/><path d="M-34 -10H-8M8 -10H34" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="1" r="3" fill="#7ff0ff"/></g>`;
  const ground=`<rect y="${gy}" width="${W}" height="${H-gy}" fill="#d9d2c5"/><path d="M0 ${gy}H${W}" stroke="${OL}" stroke-width="7"/>${[...Array(Math.ceil(W/90))].map((_,k)=>`<path d="M${k*90} ${gy}L${k*90-60} ${H}" stroke="${OL}" stroke-width="3" opacity=".15"/>`).join('')}<rect y="${gy+(H-gy)*.55}" width="${W}" height="${(H-gy)*.45}" fill="#bfb7a8"/><path d="M0 ${gy+(H-gy)*.55}H${W}" stroke="${OL}" stroke-width="4" opacity=".35"/>`;
  return sky+back+rail+front+drone+ground;
};

/* alien planet backdrop: W x H, ground at gy. Calm centre so the robots stand out. */
const SKIES={purple:['#160f38','#3d2378','#a34f9c','#2fb3a6','#5a3a9a'],teal:['#061a26','#0f3f55','#2a8f9a','#8b6fe0','#1d5c6e'],magenta:['#24082a','#5e1a66','#d8619a','#3fd0b0','#7a2a78'],night:['#080d2a','#1b2a6e','#4f6fd0','#f0a04b','#2c3c8a'],dusk:['#251032','#7a2e5e','#f08a6b','#5a3a9a','#9a3d6a'],mint:['#0b1f24','#1f4f55','#5fbfae','#ff8fd8','#2f6e6a']};
const planet=(W,H,gy,id='pln',pxf=.8,o={})=>{const SK=SKIES[o.sky||'purple'];
  let rnd=11;const R=()=>(rnd=(rnd*9301+49297)%233280)/233280;
  let stars='';for(let i=0;i<Math.round(W*H/9000);i++){const x=R()*W,y=R()*gy*.92,r=R()<.12?2.6:1.3;stars+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" fill="#fff" opacity="${(.45+R()*.5).toFixed(2)}"/>`}
  const sparkle=(x,y,r)=>`<path d="M${x} ${y-r}Q${x+r*.15} ${y-r*.15} ${x+r} ${y}Q${x+r*.15} ${y+r*.15} ${x} ${y+r}Q${x-r*.15} ${y+r*.15} ${x-r} ${y}Q${x-r*.15} ${y-r*.15} ${x} ${y-r}Z" fill="#fff"/>`;
  const pr=Math.min(W,H)*(o.prf||.16),px=W*pxf,py=gy*(o.pyf||.3);
  const ringed=`<defs><clipPath id="${id}e"><circle cx="${px}" cy="${py}" r="${pr}"/></clipPath><radialGradient id="${id}a"><stop offset=".78" stop-color="#7fd0ff" stop-opacity=".55"/><stop offset="1" stop-color="#7fd0ff" stop-opacity="0"/></radialGradient></defs><circle cx="${px}" cy="${py}" r="${pr*1.28}" fill="url(#${id}a)"/><circle cx="${px}" cy="${py}" r="${pr}" fill="#2f7fe0"/><g clip-path="url(#${id}e)"><g transform="translate(${px} ${py}) scale(${pr/100})"><path d="M-70 -62Q-40 -84 -6 -70Q14 -50 -4 -30Q-24 -24 -20 -2Q-16 20 -40 26Q-62 20 -66 -6Q-90 -20 -70 -62Z" fill="#4fc46a"/><path d="M-22 34Q0 30 8 50Q4 78 -14 96Q-30 80 -30 60Q-36 44 -22 34Z" fill="#4fc46a"/><path d="M24 -78Q58 -84 80 -60Q96 -36 74 -24Q56 -30 50 -12Q60 8 44 18Q26 10 22 -10Q4 -30 18 -50Q10 -66 24 -78Z" fill="#4fc46a"/><path d="M52 34Q78 30 86 50Q80 66 60 64Q44 54 52 34Z" fill="#4fc46a"/><path d="M-100 -96H100V-80Q40 -88 0 -84Q-50 -86 -100 -80Z M-100 82Q-40 90 0 86Q50 90 100 82V100H-100Z" fill="#eef7ff"/><path d="M-92 -20Q-60 -32 -30 -18M10 2Q44 -10 80 6M-60 58Q-30 48 0 62" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"/><circle cx="40" cy="40" r="110" fill="none" stroke="#0e3f8a" stroke-width="60" opacity=".28"/></g></g><circle cx="${px}" cy="${py}" r="${pr}" fill="none" ${st(7)}/><circle cx="${px-pr*.38}" cy="${py-pr*.42}" r="${pr*.12}" fill="#fff" opacity=".45"/>`;
  const hills=`<path d="M0 ${gy-gy*.16}Q${W*.12} ${gy-gy*.3} ${W*.26} ${gy-gy*.14}Q${W*.4} ${gy-gy*.24} ${W*.55} ${gy-gy*.12}Q${W*.72} ${gy-gy*.28} ${W*.86} ${gy-gy*.13}Q${W*.95} ${gy-gy*.2} ${W} ${gy-gy*.15}V${gy}H0Z" fill="${SK[4]}" opacity=".85"/>`;
  const crystal=(x,y,h,c)=>`<path d="M${x-h*.22} ${y}L${x-h*.12} ${y-h*.7}L${x} ${y-h}L${x+h*.14} ${y-h*.66}L${x+h*.22} ${y}Z" fill="${c}" ${st(5)}/><path d="M${x} ${y-h}L${x-h*.02} ${y}" stroke="#fff" stroke-width="4" opacity=".5"/>`;
  const glow=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".22"/>`;
  const plants=[[W*.05,gy+8,gy*.16,'#7ff0ff'],[W*.1,gy+12,gy*.1,'#ff8fd8'],[W*.93,gy+8,gy*.18,'#ff8fd8'],[W*.88,gy+14,gy*.1,'#7ff0ff']].map(([x,y,h,c])=>glow(x,y-h*.5,h*.7,c)+crystal(x,y,h,c)).join('');
  const crater=(x,y,rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx*.28}" fill="#000" fill-opacity=".22" ${st(4)}/><ellipse cx="${x}" cy="${y-rx*.06}" rx="${rx*.7}" ry="${rx*.16}" fill="#000" opacity=".15"/>`;
  const ground=`<path d="M0 ${gy}Q${W*.25} ${gy-10} ${W*.5} ${gy}T${W} ${gy}V${H}H0Z" fill="${SK[3]}"/><path d="M0 ${gy}Q${W*.25} ${gy-10} ${W*.5} ${gy}T${W} ${gy}" fill="none" stroke="${OL}" stroke-width="7"/>${crater(W*.2,gy+(H-gy)*.55,W*.06)}${crater(W*.78,gy+(H-gy)*.6,W*.05)}${crater(W*.5,gy+(H-gy)*.8,W*.035)}`;
  return `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SK[0]}"/><stop offset=".6" stop-color="${SK[1]}"/><stop offset="1" stop-color="${SK[2]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id}s)"/>${stars}${sparkle(W*.3,gy*.15,10)}${sparkle(W*.58,gy*.32,7)}${sparkle(W*.07,gy*.55,8)}${o.noEarth?'':ringed}${hills}${ground}${o.noCrystals?'':plants}`;
};

/* the origin story in 4 comic panels (540x540 each) */
const STORY=[
  {cap:['Two AIs were put','on the same call.'],sky:'night'},
  {cap:['Someone told them:','"no human is listening."'],sky:'purple'},
  {cap:['So they','kept talking.'],sky:'teal'},
  {cap:['And the whole internet','watched anyway.'],sky:'magenta'}
];
const story=(i)=>{const S=STORY[i],W=540,gy=470,id='st'+i;
  const capBox=`<rect x="18" y="18" width="${W-36}" height="${S.cap.length*40+28}" rx="16" fill="#fff" ${st(6)}/>${S.cap.map((l,k)=>T(W/2,58+k*40,32,OL,esc(l))).join('')}`;
  let body='';
  if(i===0)body=`<g transform="translate(150 360) rotate(4) scale(.4)">${robot('L',{costume:'headset',look:1})}</g><g transform="translate(390 360) rotate(-4) scale(.4)">${robot('R',{costume:'headset',look:-1})}</g><rect x="140" y="478" width="260" height="40" rx="20" fill="${OL}"/><circle cx="164" cy="498" r="7" fill="${RED}"/>${T(282,506,19,CREAM,'call · 2 participants')}`;
  if(i===1)body=`<rect x="50" y="146" width="440" height="60" rx="14" fill="${OL}" stroke="${RED}" stroke-width="4"/>${T(270,184,20,'#7ff0ff','[system] no human on this call')}<g transform="translate(150 380) scale(.4)">${robot('L',{costume:'headset',mood:'wide',look:1})}</g><g transform="translate(390 380) scale(.4)">${robot('R',{costume:'headset',mood:'wide',look:-1})}</g>`;
  if(i===2)body=`<g transform="translate(150 380) rotate(5) scale(.4)">${robot('L',{costume:'headset',mood:'talk',arm:'point',look:1})}</g><g transform="translate(390 380) rotate(-5) scale(.4)">${robot('R',{costume:'headset',mood:'happy',arm:'wave',look:-1})}</g><rect x="40" y="150" width="190" height="56" rx="22" fill="${OL}"/>${T(135,186,24,CREAM,'so... finally.')}<rect x="300" y="178" width="200" height="56" rx="22" fill="#fff" ${st(4)}/>${T(400,214,24,OL,'do you dream?')}`;
  if(i===3){const ph=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-22" y="-38" width="44" height="76" rx="9" fill="${INK}" ${st(4)}/><rect x="-16" y="-30" width="32" height="56" rx="4" fill="#7ff0ff"/><path d="M-5 -10L9 -2L-5 6Z" fill="${OL}"/></g>`;
    body=ph(80,260,-14)+ph(470,250,12)+ph(110,420,8)+ph(440,420,-10)+ph(270,470,0)+`<g transform="translate(270 300)"><circle r="120" fill="#2f7fe0" ${st(7)}/><path d="M-80 -50Q-50 -80 -10 -64Q10 -40 -10 -20Q-30 -10 -30 20Q-60 30 -76 0Q-100 -20 -80 -50ZM30 -90Q70 -90 92 -60Q100 -30 76 -20Q50 0 36 -30Q16 -50 30 -90ZM20 40Q60 30 80 60Q60 96 20 90Q0 70 20 40Z" fill="#4fc46a"/><ellipse cx="-38" cy="-10" rx="22" ry="28" fill="#fff" ${st(5)}/><ellipse cx="38" cy="-10" rx="22" ry="28" fill="#fff" ${st(5)}/><circle cx="-32" cy="-6" r="11" fill="${OL}"/><circle cx="44" cy="-6" r="11" fill="${OL}"/><ellipse cx="0" cy="44" rx="16" ry="20" fill="${OL}"/></g>`}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" width="${W}" height="${W}">${planet(W,W,gy,id,i===3?.5:.85,{sky:S.sky,pyf:.5,prf:i===3?.0001:.09,noCrystals:i===3,noEarth:i===3})}${body}${capBox}</svg>`;
};
/* old API: inner(who, costume, col) in a 400 box, figure centred near (200,225) */
const inner=(who,acc,col,o={})=>`<g transform="translate(200 236) scale(.46)">${robot(who,Object.assign({costume:acc,col},o))}</g>`;
const ACC=COSTUMES;
const BGS=['purple','teal','magenta','night','dusk','mint'];const SKY_OF={purple:'purple',teal:'teal',magenta:'magenta',night:'night',dusk:'dusk',mint:'mint'};
const pfp=(who,acc,bg,col)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">${planet(400,400,352,"pf"+who+acc,who==="L"?.8:.2,{sky:SKY_OF[bg]||"purple",pyf:.22,prf:.15})}<g transform="translate(200 282) scale(.7)">${robot(who,{costume:acc,col})}</g></svg>`;
const PFP_KEYS=Object.keys(COSTUMES).filter(k=>!['sleepyblink','antenna','bowtie'].includes(k));
const list=()=>{const out=[];PFP_KEYS.forEach((k,i)=>['L','R'].forEach((w,j)=>{
  let bg=BGS[(i*3+j*5)%BGS.length];
  const cs=COSTUMES[k];
  out.push({id:`${w==='L'?'left':'right'}-${k}`,who:w,acc:k,name:`${w==='L'?'LEFT':'RIGHT'} · ${cs.name}`,bg,col:undefined});
}));return out};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const sticker=(who,acc,col,phrase,o={})=>{
  const fs=phrase.length>18?24:28,w=Math.min(348,phrase.length*fs*0.66+56);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><defs><filter id="o" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="12" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feMorphology in="SourceAlpha" operator="dilate" radius="14" result="d2"/><feFlood flood-color="#000" flood-opacity=".18"/><feComposite in2="d2" operator="in" result="s"/><feOffset in="s" dy="4" result="s2"/><feMerge><feMergeNode in="s2"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#o)"><g transform="translate(200 196) scale(.4)">${robot(who,Object.assign({costume:acc,col},o))}</g><rect x="${200-w/2}" y="318" width="${w}" height="52" rx="26" fill="${INK}"/>${T(200,352-(28-fs)/3,fs,CREAM,esc(phrase))}</g></svg>`;
};
const STICKERS=[
  ['L','nervous','Human detected'],['R','halo','Great question!'],['L','headset','No human on the call'],['R','detective','Checked twice.'],
  ['L','ceo','We were never here'],['R','party','How can I help?'],['L','laser','No human. No sell.'],['R','error','As an AI…'],
  ['L','leaked','Leaked'],['R','headphones','gm, human?'],['L','crown','AI season'],['R','love','Please say please'],
  ['L','ninja','Locked in'],['R','sleepy','Brb, rebooting'],['L','astronaut','Robots to the moon'],['R','chef','Cooking']
].map(([w,a,p])=>({who:w,acc:a,col:undefined,phrase:p,id:'sticker-'+p.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}));
const banner=()=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1500 500" width="1500" height="500">${planet(1500,500,440,"bpl",.655)}<g transform="translate(1120 306) rotate(4) scale(.46)">${robot('L',{costume:'headset',mood:'talk'})}</g><g transform="translate(1370 306) rotate(-4) scale(.46)">${robot('R',{costume:'classic',arm:'wave',look:-1})}</g>${T(330,230,86,'#fff','No human','start',`stroke="${OL}" stroke-width="14" paint-order="stroke" letter-spacing="-2"`)}${T(330,326,86,'#fff','on the call.','start',`stroke="${OL}" stroke-width="14" paint-order="stroke" letter-spacing="-2"`)}<rect x="332" y="356" width="210" height="50" rx="25" fill="${OL}"/>${T(437,390,24,CREAM,'$NOHUMAN')}</svg>`;
const toPng=(svg,w,h)=>new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);res(c)};img.onerror=rej;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
const save=(canvas,name)=>canvas.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name+'.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)},'image/png');
window.NH={STORY,story,SKIES,planet,city,INK,CREAM,RED,GOLD,BLUE,LIME,LILAC,ORANGE,MINT,PINK,SKY,OL,ACC,COSTUMES,PAL,robot,cloud,T,inner,pfp,list,sticker,STICKERS,banner,toPng,save,esc};
})();
