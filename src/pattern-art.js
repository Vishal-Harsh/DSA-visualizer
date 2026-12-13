// A stage is shared by all printing lessons. Each theme supplies its own
// scenery and prop, while the recorded output controls which slots are filled.
const PatternArt = (() => {
  const repeat = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const at = (x,y,contents,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${contents}</g>`;
  const part = (name,contents)=>`<g data-pattern="${name}">${contents}</g>`;
  const gleam = '<path class="spark" d="M0-10Q2-2 9 0Q2 2 0 10Q-2 2-9 0Q-2-2 0-10" fill="#fffead" stroke="#ffc740" stroke-width="1.8"/>';
  const star = '<path d="M0-10L3-4L10-3L5 2L6 9L0 6L-6 9L-5 2L-10-3L-3-4Z" fill="#fffaca" stroke="#c48226" stroke-width="1.5"/>';
  const sign = (x,y,key)=>at(x,y,`<rect x="-56" y="-17" width="112" height="34" rx="13" fill="#274056" stroke="#fff6d9" stroke-width="3"/>
      <text data-pattern="${key}" text-anchor="middle" font-size="19" font-weight="900" y="7" fill="#fffbda"/>`);
  const sky = '<rect width="720" height="280" fill="url(#pattern-sky)"/>';
  const oval = (x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="9" fill="#241533" opacity=".22"/>`;

  function patio(){
    const flower=`<path d="M0 9L-8-1L0 3L8-2L2 9" fill="#579445"/>
      <circle cx="-4" r="5" fill="#fffbed"/><circle cx="4" r="5" fill="#fffbed"/>
      <circle cy="-4" r="5" fill="#fffbed"/><circle r="3.5" fill="#ffb335"/>`;
    return `${sky}
      <path d="M0 85Q135 0 351 96Q493 17 720 75V280H0Z" fill="#79b99c"/>
      <path d="M0 116Q88 72 310 106Q590 46 720 98V280H0Z" fill="#b4df7a"/>
      <path d="M0 100H720M0 121H720" stroke="#c7824b" stroke-width="10"/>
      ${repeat(17,i=>at(11+i*44,143,'<path d="M-10 0V-62L0-74L10-62V0Z" fill="#ffe8b8" stroke="#b17748" stroke-width="2"/>'))}
      <path d="M0 152Q67 116 233 153Q523 112 720 144V280H0Z" fill="#8cca60"/>
      <path d="M0 221Q175 156 367 246L208 280H0Z" fill="#f4ce83"/>
      ${repeat(21,i=>at((i*131+29)%718,248+(i*9%31),flower,.55+i%4*.18))}
      <rect x="301" y="12" width="273" height="254" rx="22" fill="#9d6249"/>
      <rect x="301" y="7" width="273" height="251" rx="22" fill="#f7c67d" stroke="#945d41" stroke-width="4"/>
      <rect x="311" y="17" width="253" height="232" rx="14" fill="#cfa66c" stroke="#ffe3a2" stroke-width="4"/>
      ${repeat(90,i=>at(319+i*83%237,34+i*113%207,'<circle r="2.5" fill="#a77a48" opacity=".35"/>'))}`;
  }

  function festival(){
    const roof=`<path d="M-68 15Q0 2 0-23Q2 2 68 15Q28 28-68 15Z" fill="#2b2c54" stroke="#ca7490" stroke-width="3"/>
      <path d="M-40 21H40V58H-40Z" fill="#623f6b"/>
      <path d="M-31 27H31V46H-31Z" fill="#ffca70"/>
      ${repeat(4,i=>`<path d="M${-24+16*i} 25V48" stroke="#8a4a4a" stroke-width="5"/>`)}`;
    return `${sky}
      <circle cx="192" cy="41" r="38" fill="#ffe8a4"/>
      ${repeat(44,i=>at(28+i*131%703,7+i*97%210,gleam,.25+i%4*.11))}
      <path d="M0 139Q116 69 312 146L615 150L720 93V280H0Z" fill="#6a508b"/>
      ${at(38,109,roof,1.3)}${at(186,130,roof)}${at(671,105,roof,1.6)}
      <path d="M0 182Q363 153 720 186V280H0Z" fill="#382e62"/>
      <path d="M0 246L371 190L720 251V280H0Z" fill="#966188"/>
      <path d="M289 25H584L560 242H319Z" fill="#352457" opacity=".75"/>
      ${repeat(2,i=>at(i?567:308,13,`<rect x="-8" y="2" width="16" height="245" rx="5" fill="#bd4d51" stroke="#643143" stroke-width="4"/>
        ${repeat(4,j=>at(0,j*70+18,'<rect x="-10" width="20" height="9" rx="3" fill="#ffb850"/>'))}
        <rect x="-16" y="230" width="32" height="20" rx="6" fill="#ff8849"/>`))}
      <path d="M287 9Q454 25 587 9L579 26H298Z" fill="#d76350" stroke="#8d3f4a" stroke-width="3"/>`;
  }

  function theatre(){
    const curtain=`<path d="M0 0H318Q284 88 142 105Q224 171 243 280H0Z" fill="#961e47"/>
      <path d="M237 0Q215 54 107 86Q148 39 148 0M102 0Q67 71 17 89Q52 49 50 0Z" fill="#f55e61"/>
      <path d="M144 105Q195 171 194 280H156Q173 204 144 105M86 132Q131 193 112 280H52Z" fill="#dc3a52"/>
      <path d="M0 110Q55 147 154 103" stroke="#f8b956" stroke-width="13" fill="none"/>`;
    return `${sky}<rect y="221" width="720" height="59" fill="#90364f"/>
      ${curtain}<g transform="translate(720) scale(-1 1)">${curtain}</g>
      <rect x="289" y="11" width="294" height="248" rx="30" fill="#472944" stroke="#ffbf53" stroke-width="5"/>
      ${repeat(2,i=>repeat(11,j=>at(i?571:301,32+j*20,'<circle r="4.1" fill="#ffeba1"/>')))}
      <path d="M319 246H556L583 270H295Z" fill="#c85954" stroke="#ffac48" stroke-width="3"/>
      <path d="M311 256H567" stroke="#ffb877" stroke-width="4"/>`;
  }

  function depot(){
    const bin = `<rect x="-47" y="-38" width="94" height="76" rx="5" fill="#ca7a42" stroke="#88452d" stroke-width="3"/>
      <rect x="-10" y="-38" width="20" height="76" fill="#e8ad66"/>
      <path d="M13 26V7L7 14M30 26V7L24 14" stroke="#85472d" stroke-width="4" fill="none"/>`;
    return `${sky}
      ${repeat(3,i=>at(i*100+35,185,`${bin}${at(0,-78,bin)}`))}
      ${at(678,180,bin,1.3)}${at(649,93,bin,.91)}
      <rect y="211" width="720" height="69" fill="#ba7a4f"/>
      <path d="M0 221H720M0 266H720" stroke="#d49759" stroke-width="7"/>
      <rect x="299" y="7" width="276" height="254" rx="8" fill="#73495a" stroke="#492f3b" stroke-width="4"/>
      ${repeat(8,i=>at(327+i*32,19,'<path d="M0 0V223" stroke="#523445" stroke-width="2"/>'))}
      ${repeat(2,i=>at(i?565:309,14,`<rect x="-9" width="18" height="240" rx="3" fill="#da935b" stroke="#66383d" stroke-width="3"/>
        ${repeat(9,j=>at(0,j*26+16,'<circle r="3.7" fill="#89513d"/>'))}`))}
      <rect x="290" y="6" width="295" height="17" rx="6" fill="#ffbd74" stroke="#83402f" stroke-width="3"/>`;
  }

  function cavern(){
    return `${sky}
      <path d="M137 252Q145 55 419-20Q722 83 710 255" fill="#233960"/>
      <path d="M242 238L272 134L256 127L338 1H557L619 88L597 104L666 244Z" fill="#305884"/>
      ${repeat(50,i=>at(28+i*83%682,8+i*97%219,gleam,.2+i%5*.08))}
      <path d="M0 0H720V165L671 82L643 115L607 60L564 26L498 11L367 17L301 35L226 132L112 95L0 218Z" fill="#659fbe"/>
      <path d="M0 72L99 112L138 0L180 40L268 0H0ZM586 0L659 80L673 39L720 109V0Z" fill="#99dfea"/>
      <path d="M0 240Q61 200 273 224L576 234Q642 199 720 214V280H0Z" fill="#cdf5f7"/>
      <path d="M0 255Q245 231 537 260L720 240V280H0Z" fill="#8bd3eb"/>
      ${repeat(2,i=>at(i?682:36,242,`<path d="M0 5L-35-70L-17-61L-13-111L8-92L21-68L33-77L20 0" fill="#76d5f4" stroke="#4176b0" stroke-width="3"/>
        <path d="M-13-111L-1-56L8-92L21-68L12 1" fill="#d2ffff"/>`))}
      ${repeat(3,i=>at(330+99*i,254,'<ellipse rx="30" ry="6" fill="#ecffff" opacity=".53"/>'))}`;
  }

  // Art is drawn around (0,0) in a 44 × 36 cell. A numbered prop has one
  // text node keyed by the cell name. Only the actual printed symbol goes on it.
  const number = (name,y)=>`<text data-pattern="${name}" y="${y}" text-anchor="middle" font-size="19" font-weight="900" fill="#512b3a"/>`;
  const themes = {
    p1:{
      backdrop:patio, sky:['#93dbf4','#f6fad1'], accent:'#fd9745',
      hat:`<path d="M-65-38Q-63-96 0-96Q60-93 65-38" fill="#ffbf36"/>
        <path d="M-11-54V-99H11V-54" fill="#ffdc66"/>
        <path d="M-75-38Q-8-58 75-38L67-26Q0-43-67-26Z" fill="#ffd952"/>`,
      stamp:()=>`<rect x="-19" y="-16" width="38" height="32" rx="5" fill="#217774" stroke="#184e52" stroke-width="2"/>
        <rect x="-17" y="-15" width="34" height="27" rx="4" fill="#55cdb2"/>
        <path d="M-14 8V-12H13" fill="none" stroke="#a8f5ce" stroke-width="2"/>${star}`
    },
    p2:{
      backdrop:festival, sky:['#372d67','#ee7f94'], accent:'#ffb42e',
      hat:'<path d="M-63-32Q0-61 63-32V-19Q0-46-63-19Z" fill="#ed6261"/><circle cy="-41" r="12" fill="#ffe680"/>',
      rail:'<path d="M-126-18H126" stroke="#ffd680" stroke-width="2.6"/>',
      stamp:()=>`<ellipse rx="21" ry="18" fill="#ff9c25" opacity=".20"/>
        <rect x="-8" y="-17" width="16" height="34" rx="3" fill="#febb50" stroke="#8f362e" stroke-width="2"/>
        <rect x="-16" y="-13" width="32" height="26" rx="12" fill="#f04d41" stroke="#a83243" stroke-width="2"/>
        <ellipse rx="10" ry="13" fill="#ff9d39"/>${star}`
    },
    p3:{
      backdrop:theatre, sky:['#68264b','#540c2d'], accent:'#ec6078', numbered:true,
      hat:`<path d="M-52-36L-61-75Q0-91 61-75L52-36Z" fill="#b32351"/>
        <path d="M-53-49Q0-59 53-49V-36Q0-46-53-36Z" fill="#ffc456"/>${at(0,-65,star)}`,
      rail:'<path d="M-120 17H120" stroke="#986181" stroke-width="2"/>',
      stamp:name=>`<rect x="-16" y="-16" width="32" height="30" rx="8" fill="#bf264e" stroke="#781b3c" stroke-width="2"/>
        <path d="M-18 3V13H18V3" stroke="#f96e63" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="-11" y="-13" width="22" height="22" rx="7" fill="#fff0b1"/>${number(name,5)}`
    },
    p4:{
      backdrop:depot, sky:['#5a8791','#c4c585'], accent:'#39b9ad', numbered:true,
      hat:'<path d="M-53-34Q-41-76 0-76Q46-76 53-34Z" fill="#1b9589"/><path d="M-53-33Q57-63 76-26L64-17Q46-39-53-33Z" fill="#62d4aa"/>',
      rail:'<rect x="-126" y="14" width="252" height="6" rx="2" fill="#d68755" stroke="#794035" stroke-width="1.5"/>',
      stamp:name=>`<rect x="-18" y="-15" width="36" height="28" rx="3" fill="#f4a34b" stroke="#853d2b" stroke-width="2.5"/>
        <path d="M-11-13V12" stroke="#ffdf8c" stroke-width="6"/>
        <rect x="-8" y="-12" width="22" height="22" rx="3" fill="#fff6d8"/>${at(3,0,number(name,6))}`
    },
    p5:{
      backdrop:cavern, sky:['#39618c','#c5effb'], accent:'#8bdffe',
      hat:`<path d="M-66 0Q-65-130 66 0" fill="none" stroke="#db4659" stroke-width="12"/>
        ${repeat(2,i=>at(i?69:-69,0,'<ellipse rx="18" ry="25" fill="#dd5360"/><ellipse rx="12" ry="18" fill="#ffd1ca" stroke="none"/>'))}`,
      rail:'<path d="M-124-18H124" stroke="#9adaed" stroke-width="3" stroke-linecap="round"/>',
      stamp:()=>`<path d="M-15-16H15L8 0L1 17L-10 2Z" fill="#77dffb" stroke="#efffff" stroke-width="2"/>
        <path d="M-13-15L-3-3L0 14L8-16Z" fill="#368eda"/>
        <path d="M6-13L1 8L12-13Z" fill="#c4f9ff"/>${at(0,-6,star,.77)}`
    }
  };

  function builder(theme) {
    return part('kit',`<g class="kit"><g stroke="#783922" stroke-width="4">
      <path d="M-27 85Q-87 103-80 41Q-145 81-79 107L-29 113Z" fill="url(#fur)"/>
      <path d="M-80 41Q-100 54-104 70L-96 67L-94 78L-78 64Z" fill="url(#cream)" stroke="none"/>
      ${repeat(2,i=>at(i?-31:31,100,'<rect x="-18" y="-9" width="36" height="26" fill="#326767"/><rect x="-22" y="12" width="44" height="14" rx="6" fill="#ffecc7"/>'))}
      </g>${Art.puppets.kit}
      <g stroke="#763422" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        ${theme.hat}
        <path d="M-58 74Q-18 60-26 87Q-45 103-60 92Q-74 80-58 74" fill="url(#cream)"/>
        ${at(48,74,part('paw',`<path d="M-3-11H35V11H-3" fill="#0e977a"/>
          <path d="M30-10Q35-19 44-11Q64-11 58 6Q54 17 30 11Z" fill="url(#cream)"/>`))}
      </g></g>`);
  }

  // For larger patterns give the theme a capacity of [maximum rows, maximum
  // columns]. The trace supplies the actual board dimensions for every input.
  function scene(id) {
    const t=themes[id], [rows,cols]=t.capacity??[5,5];
    return `<svg class="patternScene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 280" width="100%" height="100%" aria-hidden="true">
      <defs><linearGradient id="pattern-sky" x2="0" y2="1"><stop stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient></defs>
      <style>
        .patternScene [data-pattern]{transform-box:view-box;transform-origin:0 0}
        .patternScene[data-face="glad"] .kit .joy,.patternScene[data-face="think"] .kit .hmm{opacity:1}
        .patternScene[data-face="glad"] .kit .blink,.patternScene[data-face="think"] .kit .smile{visibility:hidden}
        .patternScene[data-face="think"] .kit .head{transform:rotate(-5deg)}
        .patternScene[data-face="glad"] .kit .head{transform:rotate(4deg) translateY(-5px)}
        @media (prefers-reduced-motion:no-preference){
          .patternScene[data-motion="on"] [data-pattern]{transition:transform .36s cubic-bezier(.28,.64,.25,1),opacity .22s ease}
        }
        @media (prefers-reduced-motion:reduce){
          .patternScene *{animation:none!important;transition:none!important}
        }
      </style>
      ${t.backdrop()}
      ${part('stripe','<rect x="-117" y="-19" width="234" height="38" rx="10" fill="#fff68e" opacity=".23"/>')}
      ${t.rail?repeat(rows,r=>part('rail'+r,t.rail)):''}
      ${part('target','<rect x="-20" y="-17" width="40" height="34" rx="7" fill="#ffffca" fill-opacity=".43" stroke="#fffaba" stroke-width="3.3" stroke-dasharray="5 4"/>')}
      ${oval(76,211,53)}${part('prof',`<g class="prof">${Art.puppets.prof}</g>`)}
      ${part('shade',oval(0,0,61))}
      ${part('stick',`<rect x="0" y="-4" width="100" height="8" rx="3" fill="#472e3c"/>
        <rect x="0" y="-2" width="100" height="4" fill="${t.accent}"/>`)}
      ${builder(t)}
      ${part('grip',`<path d="M0-14C-34-14-34 14 0 14" stroke="#4b2c35" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="M0-14C-34-14-34 14 0 14" stroke="#ffc956" stroke-width="4" stroke-linecap="round" fill="none"/>`)}
      ${repeat(rows,r=>repeat(cols,c=>part('obj'+r+'-'+c,t.stamp('label'+r+'-'+c))))}
      ${part('flash',`${at(-18,-15,gleam,.86)}${at(17,9,gleam,.6)}`)}
      ${part('pip',`<g class="pip">${Art.puppets.pip}</g>`)}
      ${part('cheer',`${at(-35,-32,gleam)}${at(34,-6,gleam,.77)}${at(-12,38,gleam,.67)}`)}
      ${sign(77,244,'row')}${sign(645,244,'col')}
    </svg>`;
  }

  function update(root,id,frame,prior) {
    const {phase:p,vars:{row,col,n},width=n,height=n,grid}=frame;
    const theme=themes[id], [rows,cols]=theme.capacity??[5,5];
    const svg=root.querySelector('.patternScene');
    const get=name=>root.querySelector(`[data-pattern="${name}"]`);
    function move(name,x,y,s=1,angle=0,visible=true,sy=s) {
      const node=get(name);
      node.style.transform=`translate(${x}px,${y}px) rotate(${angle}deg) scale(${s},${sy})`;
      node.style.opacity=visible?'1':'0';
    }

    const printing=p==='print', end=p==='end', check=p==='checkCol'||p==='checkRow';
    const activeRow=row!=null&&row<=height;
    const inBounds=activeRow&&col!=null&&col<=(frame.bound??width)&&p!=='nextRow';
    const dx=Math.min(62,232/width), dy=Math.min(50,204/height);
    const scale=Math.min(dx/44,dy/38);
    const centerX=c=>437+dx*(c-(width-1)/2);
    const centerY=r=>134+dy*(r-(height-1)/2);
    const y=activeRow?centerY(row-1):134;
    const x=inBounds?centerX(col-1):437;

    svg.setAttribute('data-motion',prior?'on':'off');
    svg.setAttribute('data-face',end?'glad':check?'think':'');
    get('row').textContent=end?height+(height===1?' row':' rows'):row==null?'n = '+n:'Row '+row;
    get('col').textContent=end?'Done':p==='newline'?'New line':col==null||p==='nextRow'?'–':'Col '+col;
    move('stripe',437,y,1,0,activeRow,dy/38);
    move('target',x,y,scale,0,inBounds&&!printing);
    move('prof',76,162,.63,p==='checkRow'?9:-3);
    move('pip',639,end?132:Math.max(91,Math.min(177,y)),.65,p==='newline'?-15:printing?8:0);
    move('cheer',639,132,1.26,0,end);

    // The wrist turns toward the row. The telescoping tool starts at the
    // wrist and delivers the printed piece to the same coordinate as the grid.
    const kitX=printing?228:211, kitY=154+(y-65)*.145, k=.565;
    const tilt=printing?Math.atan2(y-kitY-41,x-kitX-26):check?-.74:end?-1.15:-.2;
    const wristX=kitX+k*(48+48*Math.cos(tilt)), wristY=kitY+k*(74+48*Math.sin(tilt));
    const carryX=292,carryY=kitY+11;
    const tipX=printing?x:carryX,tipY=printing?y:carryY;
    const a=tipX-wristX,b=tipY-wristY;
    move('kit',kitX,kitY,k);
    move('shade',kitX,kitY+k*126,.94);
    move('paw',0,0,1,tilt*180/Math.PI);
    move('stick',wristX,wristY,Math.hypot(a,b)/100,Math.atan2(b,a)*180/Math.PI,!end,1);
    move('grip',tipX,tipY,printing?scale:.77,0,!end);
    move('flash',x,y,scale,0,printing&&frame.symbol!==' ');

    for(let r=0;r<rows;r++) {
      if(theme.rail) move('rail'+r,437,centerY(r),1,0,r<height,dy/38);
      const printed=Array.from(grid[r]??'');
      for(let c=0;c<cols;c++) {
        const key=r+'-'+c, symbol=printed[c];
        const visible=!!symbol&&symbol!==' ';
        // Keep unprinted pieces at the grip, ready to move on the next write.
        // Blank characters still occupy their printed column.
        move('obj'+key,visible?centerX(c):carryX,visible?centerY(r):carryY,
          visible?scale:.58,visible?0:-13,visible);
        if(theme.numbered) get('label'+key).textContent=symbol??'';
      }
    }
  }
  return {scene,update};
})();
