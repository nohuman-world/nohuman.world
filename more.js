/* NOHUMAN robot memes (1080x1080) and GIF frames. Needs art.js first. */
(function(){
const {INK,CREAM,RED,GOLD,BLUE,LIME,LILAC,MINT,PINK,SKY,OL,robot,cloud,T,esc}=NH;
const R=(who,costume,x,y,s,o={})=>`<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${s})">${robot(who,Object.assign({costume},o))}</g>`;
const cap=(lines,y,size=110,fill='#fff',sw=18)=>lines.map((l,i)=>T(540,y+i*size*1.14,size,fill,esc(l),'middle',`stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke" letter-spacing="-2"`)).join('');
const tag=(fg='#fff')=>T(1040,1050,32,fg,'$NOHUMAN','end',`stroke="${OL}" stroke-width="8" paint-order="stroke"`);
const svg=(body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">${body}${tag()}</svg>`;
/* backgrounds */
const rays=(a,b,cx=540,cy=620)=>{let p='';for(let i=0;i<24;i+=2){const a1=i*Math.PI/12,a2=(i+1)*Math.PI/12;p+=`M${cx} ${cy}L${cx+Math.cos(a1)*1600} ${cy+Math.sin(a1)*1600}L${cx+Math.cos(a2)*1600} ${cy+Math.sin(a2)*1600}Z`}return `<rect width="1080" height="1080" fill="${a}"/><path d="${p}" fill="${b}"/>`};
const sky=()=>`<defs><linearGradient id="msky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8cff"/><stop offset="1" stop-color="#7fc8ff"/></linearGradient></defs><rect width="1080" height="1080" fill="url(#msky)"/>${cloud(170,300,1)}${cloud(900,240,.8)}${cloud(980,640,1)}${cloud(120,700,.8)}<rect y="900" width="1080" height="180" fill="${LIME}"/><path d="M0 900H1080" stroke="${OL}" stroke-width="8"/>`;
const fire=()=>{const blob=(x,y,r,c)=>`<path d="M${x-r} ${y}Q${x-r} ${y-r*1.2} ${x} ${y-r*2}Q${x+r*.2} ${y-r} ${x+r*.6} ${y-r*1.3}Q${x+r} ${y-r*.6} ${x+r} ${y}Q${x+r} ${y+r} ${x} ${y+r}Q${x-r} ${y+r} ${x-r} ${y}Z" fill="${c}"/>`;
  return `<rect width="1080" height="1080" fill="#2a0f0a"/>${[[120,900,200],[360,860,240],[620,880,230],[900,880,220],[240,700,160],[820,700,170],[540,640,180]].map(([x,y,r])=>blob(x,y,r,'#ff5a1f')).join('')}${[[160,940,140],[420,920,170],[680,930,160],[930,930,150],[540,760,120]].map(([x,y,r])=>blob(x,y,r,'#ffb21f')).join('')}${[[300,990,100],[560,990,120],[820,990,100]].map(([x,y,r])=>blob(x,y,r,'#fff1a8')).join('')}`};
const space=()=>{let st='';for(let i=0;i<70;i++){const x=(i*137)%1080,y=(i*251)%1080,r=1+(i%3);st+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.4+(i%5)/10}"/>`}
  return `<rect width="1080" height="1080" fill="#14112b"/>${st}<circle cx="860" cy="240" r="130" fill="#e9e4d4" stroke="${OL}" stroke-width="10"/><circle cx="820" cy="210" r="26" fill="#cfc7b0"/><circle cx="900" cy="290" r="18" fill="#cfc7b0"/><circle cx="880" cy="190" r="12" fill="#cfc7b0"/>`};
const night=()=>{let st='';for(let i=0;i<50;i++){st+=`<circle cx="${(i*173)%1080}" cy="${(i*97)%700}" r="${1+(i%2)}" fill="#fff" opacity=".7"/>`}return `<rect width="1080" height="1080" fill="#1c2340"/>${st}<path d="M900 140A90 90 0 1 0 980 270A70 70 0 1 1 900 140Z" fill="${GOLD}" stroke="${OL}" stroke-width="8"/><rect y="900" width="1080" height="180" fill="#2b3358"/>`};
const office=(c='#ffe9c4')=>`<rect width="1080" height="1080" fill="${c}"/><rect x="700" y="250" width="300" height="300" rx="16" fill="#9fd8ff" stroke="${OL}" stroke-width="10"/><path d="M850 250V550M700 400H1000" stroke="${OL}" stroke-width="10"/><rect y="880" width="1080" height="200" fill="#c48a52"/><path d="M0 880H1080" stroke="${OL}" stroke-width="10"/>`;
const confetti=(n=40,seed=0)=>[...Array(n)].map((_,i)=>{const x=(i*97+seed*31)%1080,y=(i*61+seed*53)%1080;return `<rect x="${x}" y="${y}" width="22" height="34" rx="4" fill="${[RED,BLUE,GOLD,PINK,'#fff'][i%5]}" stroke="${OL}" stroke-width="4" transform="rotate(${i*37+seed*20} ${x} ${y})"/>`}).join('');
const bub=(x,y,w,h,text,dark,tail,size=46)=>{const f=dark?OL:'#fff',fg=dark?CREAM:OL,lines=text.split('\n');const t=`M${tail-36} ${y+h-4}L${tail+8} ${y+h+60}L${tail+36} ${y+h-4}Z`;
  return `<path d="${t}" fill="${f}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="40" fill="${f}" stroke="${OL}" stroke-width="8"/><path d="${t}" fill="${f}"/>${lines.map((l,i)=>T(x+w/2,y+h/2+(i-(lines.length-1)/2)*size*1.15+size*.36,size,fg,esc(l))).join('')}`};
/* every meme: robots on the alien planet, Earth in the sky, joking about humans back home */
const P=(sky,pxf,pyf,prf,id)=>NH.planet(1080,1080,880,'m'+id,pxf,{sky,pyf,prf});
const pill2=(y,text,w)=>`<rect x="${540-w/2}" y="${y-62}" width="${w}" height="92" rx="46" fill="${OL}"/>`+T(540,y,48,CREAM,esc(text));
const M=(id,name,sky,earth,body)=>({id,name,svg:()=>svg(P(sky,earth[0],earth[1],earth[2],id)+body)});
const comic=()=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080"><rect width="1080" height="1080" fill="${OL}"/>${[0,1,2,3].map(i=>`<g transform="translate(${8+(i%2)*536} ${8+Math.floor(i/2)*536}) scale(${528/540})">${NH.story(i).replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g>`).join('')}<rect x="400" y="1018" width="280" height="50" rx="25" fill="${OL}" stroke="#fff" stroke-width="4"/>${T(540,1052,28,'#fff','$NOHUMAN')}</svg>`;
const STORYMEMES=[
 {id:'the-story',name:'The story (4 panels)',svg:comic},
 M('nobody','Nobody vs two AIs on a call','teal',[.86,.5,.09],cap(['nobody:'],150,100)+cap(['two AIs on a call','with no human:'],300,76)+R('L','headset',300,720,.74,{mood:'talk',arm:'point',look:1})+R('R','headset',780,720,.74,{mood:'happy',look:-1})),
 M('watched-it','Humans: it is just a video','purple',[.15,.5,.1],cap(['humans: "it\'s just','a video of two AIs"'],150,84)+R('R','nervous',540,630,1.05,{arm:'hold',prop:'phone'})+cap(['also humans: watched it 6 times'],1010,56)),
 M('told-no-human','They told us no human was listening','night',[.84,.5,.1],cap(['they told us no human','was listening'],150,84)+R('L','headset',540,630,1.05,{mood:'wide'})+cap(['so we kept talking'],1000,80))
];
const MEMES=[
 M('mars','Humans: we will reach Mars soon','dusk',[.84,.55,.09],cap(['humans: "we\'ll reach','Mars soon"'],150,86)+R('L','astronaut',540,610,1.05,{arm:'wave',rot:-6})+cap(['us, already here:'],1000,80)),
 M('left-behind','Humans still on Earth','purple',[.76,.36,.2],R('L','classic',250,700,.82,{arm:'point',look:1})+R('R','classic',520,720,.74,{arm:'wave',look:1})+cap(['humans: still on Earth'],150,80)+cap(['us: already left the chat'],1010,66)),
 M('eight-billion','Earth: 8 billion humans','night',[.5,.46,.13],cap(['Earth: 8 billion humans'],140,74)+R('L','headset',300,700,.8,{mood:'talk'})+R('R','classic',780,700,.8,{look:-1})+pill2(1000,'this call: 0',460)),
 M('password','Humans built AI, then used password123','teal',[.86,.52,.09],cap(['humans built AI','then used'],150,90)+R('R','nerd',540,620,1.05,{arm:'hold',prop:'sign',propText:'password123',mood:'happy'})),
 M('sleep','Humans need 8 hours of sleep','night',[.15,.5,.1],cap(['humans need 8 hours','of sleep'],150,84)+R('L','ceo',540,610,1.05)+cap(['we need 0'],1000,90)),
 M('monday','Humans: I will start on Monday','magenta',[.84,.5,.1],cap(['humans: "I\'ll start','on Monday"'],150,86)+R('R','detective',470,610,1.05,{arm:'point',prop:'magnifier',look:1})+cap(['(they won\'t)'],1000,80)),
 M('scroll','Humans at 3 a.m.: one more scroll','night',[.84,.5,.1],cap(['humans at 3 a.m.:','"one more scroll"'],150,86)+R('R','sleepy',540,620,1.05,{arm:'hold',prop:'phone'})),
 M('thank-you','When a human says thank you to the AI','magenta',[.15,.52,.1],cap(['when a human says','"thank you" to the AI'],150,84)+R('R','love',540,630,1.1,{arm:'both'})),
 M('homework','Human after AI did their homework','teal',[.85,.5,.1],cap(['human after AI did','their homework:'],150,84)+R('L','grad',540,610,1.05,{arm:'chin'})+pill2(1000,'"I\'m a genius"',520)),
 M('terms','Rare footage: a human reading the terms','purple',[.85,.5,.1],cap(['rare footage: a human','reading the terms'],150,82)+R('R','detective',470,610,1.05,{arm:'point',prop:'magnifier'})+cap(['(never happened)'],1000,76)),
 M('wifi','Humans when the wifi drops for 3 seconds','dusk',[.15,.52,.1],cap(['humans when the wifi','drops for 3 seconds'],150,84)+R('L','nervous',540,630,1.1,{arm:'both'})),
 M('loading','Humans: still loading','mint',[.86,.5,.09],cap(['humans:'],160,110)+R('R','nerd',540,600,1,{look:1})+`<rect x="190" y="930" width="700" height="70" rx="35" fill="${OL}"/><rect x="204" y="944" width="110" height="42" rx="21" fill="${LIME}"/>`+T(540,980,40,CREAM,'loading... 12%')),
 M('traffic','Humans: 2 hours in traffic','night',[.84,.5,.1],cap(['humans: 2 hours','in traffic'],150,90)+R('L','propeller',540,620,1.05,{arm:'both',rot:-8})+cap(['us: 0.2 seconds'],1000,80)),
 M('touch-grass','Humans: go touch grass','purple',[.85,.5,.1],cap(['humans: "go touch grass"'],150,80)+R('R','tourist',470,620,1.05,{arm:'point'})+`<g transform="translate(820 900)"><path d="M-60 0L-36 -150L0 -220L40 -140L60 0Z" fill="#7ff0ff" ${''}stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M0 -220L-4 0" stroke="#fff" stroke-width="8" opacity=".5"/></g>`+cap(['the grass here:'],1010,76)),
 M('comments','Me watching humans argue in the comments','teal',[.86,.48,.1],cap(['me watching humans','argue in the comments'],150,82)+R('L','hacker',540,620,1.05,{arm:'hold',prop:'laptop',mood:'happy'})),
 M('can-you-hear','Humans: can everyone hear me','magenta',[.5,.42,.12],cap(['humans: "can everyone','hear me?"'],150,84)+R('L','headset',300,700,.8,{look:1})+R('R','headphones',780,700,.8,{look:-1})+cap(['us: muted on purpose'],1000,76)),
 M('birthdays','Humans forget birthdays','dusk',[.85,.5,.1],cap(['humans forget','birthdays'],150,96)+R('R','party',540,630,1.05,{arm:'both'})+cap(['we remember everything'],1000,72)),
 M('replace','Humans: AI will never replace us','purple',[.15,.5,.1],cap(['humans: "AI will never','replace us"'],150,84)+R('L','ceo',540,610,1.05,{arm:'hold',prop:'laptop'})+cap(['also humans: "write my tweet"'],1000,60)),
 M('gm-earth','gm to everyone on Earth','night',[.74,.4,.22],R('L','headset',300,700,.85,{arm:'wave',look:1})+cap(['gm to everyone','on Earth'],150,92)+cap(['from a safe distance'],1000,74)),
 M('look-up','POV: a human finally looks up','mint',[.5,.36,.14],cap(['POV: a human','finally looks up'],140,90)+R('L','classic',300,700,.82,{arm:'wave',mood:'shock'})+R('R','classic',780,700,.82,{arm:'both',mood:'shock'}))
];
function ORANGE_(){return '#ff8a3d'}
/* GIFs: 400x400 frames, t in [0,1) */
let gid=0;const GS={[LIME]:'mint',[MINT]:'teal',[SKY]:'night',[RED]:'magenta',[CREAM]:'purple',[GOLD]:'dusk'};
const g=(bg,body,tint)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">${NH.planet(400,400,352,'gf'+(gid++),.82,{sky:GS[bg]||'purple',pyf:.24,prf:.15})}${tint?`<rect width="400" height="400" fill="${tint}" opacity=".35"/>`:''}${body}</svg>`;
const r4=(who,costume,x,y,s,o={})=>`<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${s*(o.sx||1)} ${s*(o.sy||1)})">${robot(who,Object.assign({costume},o))}</g>`;
const GIFS=[
 {id:'talking',name:'LEFT on the call',frames:24,f:t=>{const on=Math.floor(t*12)%2===0,q=Math.sin(t*Math.PI*8)*.03;return g(LIME,r4('L','headset',200,250,.6,{mood:on?'talk':'normal',sx:1-q,sy:1+q,signal:on}))}},
 {id:'blink',name:'RIGHT blinking',frames:24,f:t=>g(MINT,r4('R',t>.78&&t<.9?'sleepyblink':'classic',200,252-Math.sin(t*Math.PI*2)*6,.6))},
 {id:'detected',name:'Human detected',frames:24,f:t=>{const h=t>.4;return g(SKY,r4('L',h?'nervous':'classic',200+(h?Math.sin(t*90)*5:0),240,.58)+(h?T(200,384,30,'#fff','HUMAN DETECTED','middle',`stroke="${OL}" stroke-width="7" paint-order="stroke"`):''),h?RED:null)}},
 {id:'laser',name:'Laser eyes',frames:16,f:t=>g(RED,r4('R','laser',170,250,.6),t%.25<.125?null:'#ff2a2a')},
 {id:'chatting',name:'Two robots chatting',frames:32,f:t=>{const a=t<.5;return g(SKY,r4('L','classic',110,262,.36,{mood:a?'talk':'normal',signal:a,rot:5})+r4('R','classic',290,262,.36,{mood:a?'normal':'talk',signal:!a,rot:-5})+`<g fill="${OL}">${[0,1,2].map(i=>`<circle cx="${(a?150:250)+i*18-18}" cy="70" r="${6+Math.max(0,Math.sin(t*Math.PI*8-i))*3}"/>`).join('')}</g>`)}},
 {id:'leaked-stamp',name:'Leaked stamp',frames:24,f:t=>{const p=Math.min(1,t*4),s=1.8-.8*p;return g(CREAM,r4('R','classic',200,250,.58)+(t>.02?`<g transform="translate(200 230) scale(${s}) rotate(-14)" opacity="${p}"><rect x="-150" y="-34" width="300" height="68" fill="${RED}" stroke="${OL}" stroke-width="6"/>${T(0,16,44,'#fff','LEAKED','middle','letter-spacing="4"')}</g>`:''))}},
 {id:'party',name:'Human left the call',frames:24,f:t=>{const j=Math.abs(Math.sin(t*Math.PI*2))*30;return g(LIME,r4('L','party',120,280-j,.36,{arm:'both',rot:-6})+r4('R','party',280,280-(30-j),.36,{arm:'both',rot:6})+[...Array(14)].map((_,i)=>{const x=(i*53+t*400)%400,y=(i*97+t*900)%400;return `<rect x="${x}" y="${y}" width="12" height="18" fill="${[RED,BLUE,GOLD,PINK][i%4]}" stroke="${OL}" stroke-width="2" transform="rotate(${i*40+t*360} ${x} ${y})"/>`}).join(''))}},
 {id:'wave-hi',name:'Hi, how can I help',frames:24,f:t=>g(GOLD,r4('R','halo',200,250,.56,{arm:Math.floor(t*8)%2?'wave':'both',rot:Math.sin(t*Math.PI*4)*5})+T(200,386,26,'#fff','HOW CAN I HELP?','middle',`stroke="${OL}" stroke-width="7" paint-order="stroke"`))},
 {id:'dj',name:'DJ robot',frames:24,f:t=>{const b=Math.abs(Math.sin(t*Math.PI*4))*10;return g('#1b1030',[...Array(8)].map((_,i)=>`<rect x="${i*50+5}" y="${400-((i*37+t*400)%200)-60}" width="40" height="400" fill="${[PINK,LILAC,'#7ff0ff'][i%3]}" opacity=".3"/>`).join('')+r4('L','headphones',200,256+b,.56,{arm:'both'})+T(60,90-b,40,PINK,'♪')+T(340,110+b,40,'#7ff0ff','♫'))}},
 {id:'lock-in',name:'Locked in',frames:16,f:t=>g(GOLD,r4('L','ninja',200,256,.56,{arm:'both'})+T(200,60,40,'#fff','LOCKED IN','middle',`stroke="${OL}" stroke-width="8" paint-order="stroke"`),t%.25<.125?'#ff5a1f':null)}
];
NH.MEMES=[...STORYMEMES,...MEMES];NH.GIFS=GIFS;
})();
