// Objects are keyed by their distance from the right edge. A dropped digit
// keeps its identity when we go back, including repeated digits and zeroes.
const DigitArt = (() => {
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const at=(x,y,svg,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;
  const prop=(key,svg)=>`<g data-fx="${key}">${svg}</g>`;
  const text=(key,y=8,size=23,ink='#492938')=>`<text data-fx="${key}" y="${y}" font-size="${size}" fill="${ink}" font-weight="900" text-anchor="middle"/>`;
  const sign=at(638,241,`<rect x="-72" y="-19" width="144" height="38" rx="16" fill="#273e56" stroke="#fff8d4" stroke-width="3"/>${text('counter',7,19,'#fff9da')}`);
  const spark='<path class="spark" d="M0-12Q2-1 10 0Q2 1 0 12Q-2 1-10 0Q-2-1 0-12" fill="#fffcab" stroke="#ffc241" stroke-width="1.7"/>';
  const shadow=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="9" fill="#372047" opacity=".19"/>`;
  const glint=prop('glint',at(-25,-20,spark)+at(23,19,spark,.8));
  const pip=()=>prop('pip',`<g class="pip">${Art.puppets.pip}</g>`);
  const prof=()=>prop('prof',`<g transform="scale(-1 1)"><g class="prof">${Art.puppets.prof}</g></g>`);
  const sky='<rect width="720" height="280" fill="url(#digit-sky)"/>';
  const clouds=times(4,i=>at(i*184+45,36+i%2*24,'<path d="M-52 0Q-60-19-34-14Q-24-46-7-26Q16-51 32-19Q59-17 53 0Z" fill="#fffdec" opacity=".83"/>'));
  const pointer=prop('pointer','<path d="M-12-9H12L0 4Z" fill="#fff4a1" stroke="#8f4e2d" stroke-width="2.6"/>');
  const field=`${sky}${clouds}
    <path d="M0 121Q87 57 178 110Q332 31 469 114Q579 35 720 107V280H0Z" fill="#68bba4"/>
    <path d="M0 156Q147 89 310 143Q465 91 720 139V280H0Z" fill="#b6d972"/>`;
  function kit(hat=''){
    return prop('kit',`<g class="kit"><g stroke="#763720" stroke-width="4">
      <path d="M-21 85Q-93 94-83 41Q-139 75-87 107L-33 110Z" fill="url(#fur)"/>
      <path d="M-83 41Q-101 54-107 69L-96 65L-96 76L-79 61Z" stroke="none" fill="url(#cream)"/>
      ${times(2,i=>at(i?32:-32,107,'<rect x="-20" y="-17" width="40" height="28" fill="#364860"/><rect x="-22" y="2" width="44" height="18" rx="8" fill="url(#cream)"/>'))}
      </g>${Art.puppets.kit}
      <g stroke="#773823" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        ${hat}
        <path d="M-60 75Q-21 63-27 88Q-57 107-64 85Z" fill="url(#cream)"/>
        ${at(46,75,prop('hand',`<path d="M-3-10L38-13V12H-3" fill="#179b83"/>
          <path d="M34-10Q40-19 50-11Q72-12 63 8Q54 18 34 11Z" fill="url(#cream)"/>`))}
      </g></g>`);
  }

  function parcels(){
    const box=`<rect x="-47" y="-39" width="94" height="78" rx="5" fill="#dd8c57" stroke="#914934" stroke-width="3"/>
      <rect x="-10" y="-37" width="20" height="74" fill="#f9c376"/><path d="M-46-12H46" stroke="#a55d40" stroke-width="2"/>`;
    const cap=`<path d="M-52-43L-65-79Q0-94 63-77L54-43Z" fill="#297699"/>
      <path d="M-60-50H58Q35-24 0-30Q-43-24-60-50" fill="#215576"/>
      <rect x="-19" y="-74" width="38" height="22" fill="#fff0d8"/><path d="M-17-71L0-59L17-71" fill="none"/>`;
    return `${sky}${times(8,i=>at(40+i*96,120,box+at(0,-81,box)))}
      ${kit(cap)}${prof()}
      <rect y="175" width="720" height="105" fill="#f3b56a"/>
      <path d="M0 185H720M0 261H720" stroke="#ffe4a3" stroke-width="8"/>
      <rect x="199" y="75" width="358" height="110" rx="11" fill="#aa513a" stroke="#764437" stroke-width="3"/>
      <rect x="206" y="80" width="344" height="91" rx="8" fill="#ffefcf" stroke="#d38450" stroke-width="3"/>
      ${times(2,j=>times(15,i=>at(218+i*22,j?165:87,`<path d="M-7 0L6-1" stroke="${i%2?'#d5504f':'#5583b7'}" stroke-width="5"/>`)))}
      <rect x="199" y="193" width="358" height="70" rx="17" fill="#6b4044" stroke="#e08b44" stroke-width="5"/>
      ${times(4,i=>at(252+i*84,228,'<rect x="-27" y="-27" width="54" height="54" rx="9" fill="#90585b"/>'))}
      ${times(4,i=>prop('item'+i,`<rect x="-29" y="-28" width="58" height="56" rx="5" fill="#fffbd6" stroke="#764637" stroke-width="2"/>
        <rect x="-25" y="-24" width="50" height="48" fill="${i%2?'#b2e0e4':'#fed58c'}" stroke="#a75a45" stroke-width="2.5" stroke-dasharray="4 3"/>
        <circle r="18.5" fill="#fff5d9"/>${text('num'+i,10,29)}`))}
      ${pointer}${glint}${pip()}${sign}`;
  }
  function count({move,act,write},s) {
    const {atIndex,index,active,take,done,zero,vars:v,answer}=s;
    const collecting=take||zero&&done;
    act(collecting?134:100,136,.7,collecting?-18:6);
    move('prof',642,142,.67,active?-8:5);
    move('pip',Math.max(337,atIndex(index)),44,.55,take?12:-8);
    move('pointer',atIndex(index),90,1,0,active&&!take);
    move('glint',252+index*84,228,1,0,collecting&&!zero);
    for(let i=0;i<4;i++){
      const picked=i<index||(take&&i===index)||zero&&done;
      move('item'+i,picked?252+i*84:atIndex(i),picked?228:126,picked?.86:1,picked?i%2?-5:4:0,s.has(i));
    }
    const total=done?answer:v.count;
    write('counter',total==null?'–':total+(total===1?' digit':' digits'));
  }

  function meadow(){
    const leaf=`<path d="M-39 10Q-23-8 0 1Q28-9 40-1Q32 35 0 29Q-35 32-39 10Z" fill="#40905b" stroke="#326542" stroke-width="2"/>
      <path d="M-27 11Q-2 17 26 9" stroke="#9dd567" stroke-width="4" fill="none"/>`;
    const flower=`${times(7,i=>`<ellipse transform="rotate(${i*360/7})" cy="-24" rx="12" ry="17" fill="#fffadf"/>`)}
      <circle r="22" fill="#ffc652"/>`;
    return `${field}<path d="M0 201Q222 140 720 191V280H0Z" fill="#7ab358"/>
      <path d="M0 240Q310 196 720 228V280H0Z" fill="#b1d562"/>
      ${times(12,i=>at(i*67,254+(i*19)%22,flower,.36))}
      ${shadow(101,238,68)}${shadow(638,209,55)}
      ${kit('<path d="M-75-39Q-33-66 0-55Q34-66 75-39L55-26Q2-47-57-26Z" fill="#f7d26f"/><path d="M-56-49Q-5-103 56-49" fill="#ecaf4a"/>')}${prof()}
      <path d="M184 155Q370 136 565 161" stroke="#327356" stroke-width="10" fill="none"/>
      ${times(4,i=>at(252+i*84,216,flower))}
      ${times(4,i=>prop('nest'+i,leaf))}
      ${times(4,i=>prop('item'+i,`
        <path d="M-3-25Q-22-51-22-32M3-25Q22-51 22-32" stroke="#37243e" stroke-width="3" fill="none"/>
        <ellipse cy="-19" rx="18" ry="14" fill="#39293e"/>
        ${times(2,j=>at(j?7:-7,-23,'<circle r="5" fill="white"/><circle r="2.7" fill="#2e1f2a"/>'))}
        <ellipse cy="6" rx="30" ry="24" fill="#ec5241" stroke="#542733" stroke-width="3"/>
        ${times(4,j=>at(j%2?21:-21,j>1?13:-1,'<circle r="4" fill="#321f36"/>'))}
        <circle cy="6" r="16" fill="#fff6e5"/>${text('num'+i,14,24)}`))}
      ${prop('lens','<path d="M-29 26L-63 57" stroke="#834135" stroke-width="11" stroke-linecap="round"/><circle r="40" fill="none" stroke="#e5fbfe" stroke-width="7"/><circle r="44" fill="none" stroke="#335267" stroke-width="3"/>')}
      ${glint}${pip()}${sign}`;
  }
  function hunt({move,act,write},s){
    const {index,active,take,done,vars:v,answer,atIndex}=s;
    const test=s.phase==='test';
    act(test?135:96,156,.64,test?-9:take?-46:43);
    move('prof',642,159,.62,done?8:-4);
    move('pip',test?525:404,55,.61,take?12:-9);
    move('lens',atIndex(index),124,.93,0,test);
    let found=0;
    for(let i=0;i<4;i++){
      const picked=(i<index||i===index&&take)&&s.values[i]%2===1;
      const x=picked?252+found*84:atIndex(i);
      const away=i<index&&!picked&&!s.zero;
      move('nest'+i,atIndex(i),144,.98,0,s.has(i));
      move('item'+i,x,picked?214:away?45:123,picked?.9:1,away?22:0,s.has(i)&&!away);
      if(picked) found++;
    }
    move('glint',252+(found-1)*84,216,1,0,take);
    const total=done?answer:v.count;
    write('counter',total==null?'–':total+' odd');
  }

  function railway(){
    const coach=i=>`<path d="M-37 13H37" stroke="#32435c" stroke-width="7"/>
      <rect x="-30" y="-24" width="60" height="42" rx="5" fill="${['#ed8861','#4abeae','#eba93e','#9079be'][i]}" stroke="#384052" stroke-width="3"/>
      <rect x="-23" y="-19" width="46" height="32" rx="6" fill="#fff8db"/>
      <rect x="-33" y="-28" width="66" height="8" rx="4" fill="#27384e"/>
      ${times(2,j=>at(j?18:-18,20,'<circle r="8" fill="#38445b"/><circle r="4" fill="#b6cbcf"/>'))}
      ${text('num'+i,7,29)}`;
    const track=`<rect x="118" y="-2" width="438" height="13" fill="#9b6749"/>
      ${times(15,i=>at(126+i*30,0,'<rect width="9" height="14" fill="#70453c"/>'))}
      <path d="M110 0H561" stroke="#455266" stroke-width="5" stroke-linecap="round"/>`;
    const engine=`<path d="M-62 14V-9H-27V-32H9V16Z" fill="#ed6a49" stroke="#493744" stroke-width="3"/>
      <path d="M-52-10V-25H-40V-10Z" fill="#35596e"/>
      <rect x="-32" y="-35" width="45" height="8" rx="4" fill="#254657"/>
      <rect x="-21" y="-23" width="23" height="19" rx="4" fill="#bdeef1"/>
      ${times(2,i=>at(i?0:-46,18,'<circle r="11" fill="#33425a"/><circle r="6" fill="#ffce60"/>'))}`;
    return `${field}<path d="M0 212Q330 144 720 212V280H0Z" fill="#e7bf7b"/>
      ${at(0,150,track)}${at(0,237,track)}
      ${at(215,122,engine)}${at(215,209,engine)}
      ${shadow(638,210,58)}${prof()}
      ${kit('<path d="M-54-38L-67-78Q0-94 67-78L54-38Z" fill="#30628a"/><path d="M-60-51H60Q34-22 0-31Q-32-22-60-51Z" fill="#ffd465"/><circle cy="-65" r="11" fill="#ffe28a"/>')}
      ${times(4,i=>prop('item'+i,coach(i)))}
      ${dropped()}${pointer}${glint}${pip()}${sign}`;
  }
  const dropped=()=>times(4,i=>prop('cross'+i,`<path d="M-17 16L17-16" stroke="#fffbeb" stroke-width="8" stroke-linecap="round"/>
    <path d="M-17 16L17-16" stroke="#bc354b" stroke-width="4" stroke-linecap="round"/>`));
  function lake(){
    const lantern=(key,mirror)=>`<path d="M0-25V-36" stroke="#fed36a" stroke-width="3"/>
      <rect x="-11" y="-27" width="22" height="54" rx="4" fill="#e49838"/>
      <rect x="-27" y="-22" width="54" height="44" rx="18" fill="${mirror?'#61d5db':'#f87749'}" stroke="#5a3443" stroke-width="2.7"/>
      <ellipse rx="19" ry="21" fill="#fff3ac"/>${text(key,10,28)}`;
    return `${sky}
      <path d="M353 11Q349 49 391 41A25 25 0 1 1 353 11" fill="#fff9ce"/>
      ${times(20,i=>at(19+i*111%703,9+i*63%111,spark,.25+i%5*.07))}
      <path d="M0 115L128 53L216 132L400 59L494 121L630 69L720 118V280H0Z" fill="#68487a"/>
      <rect y="153" width="720" height="127" fill="#31638b"/>
      ${times(33,i=>at(15+i*83%708,169+i*53%106,'<path d="M-18 0H18" stroke="#9deaea" opacity=".36" stroke-width="3" stroke-linecap="round"/>'))}
      <path d="M0 205H203V232H0ZM569 196H720V221H569Z" fill="#96534f" stroke="#773f38" stroke-width="4"/>
      <path d="M177 79H566" stroke="#feb360" stroke-width="4"/>
      ${kit('<path d="M-73-37L-4-91L74-37Q0-50-73-37" fill="#f8c25b"/>')}${prof()}
      ${times(4,i=>prop('source'+i,lantern('old'+i,false))+prop('item'+i,lantern('num'+i,true)))}
      ${times(4,i=>prop('match'+i,`<circle r="14" fill="currentColor" stroke="#fff6dc" stroke-width="2"/>${text('mark'+i,7,21,'#fffdf5')}`))}
      ${dropped()}${pointer}${glint}${pip()}${sign}`;
  }

  // The objects arrive in right-to-left order. Only zeroes before the first
  // nonzero digit go to the crossed-out area, never a zero inside the number.
  function backwards({move,act,write,colour},s) {
    const {index,active,take,done,zero,values,vars:v,answer}=s;
    const mirror=s.id==='palin', top=mirror?114:122, bottom=mirror?202:209;
    const first=zero?0:values.findIndex(d=>d!==0);
    const used=zero&&done?1:index+Number(take);
    const width=mirror?77:71;
    const left=mirror?371-(values.length-1)*width/2:252;
    const original=i=>left+(values.length-1-i)*width;
    act(take?108:89,mirror?139:150,mirror?.53:.63,take?-20:40);
    move('prof',640,mirror?149:160,.62,done?7:-5);
    move('pip',done?547:445,47,.57,take?10:-9);
    move('pointer',original(index),top-35,1,0,active&&!take);
    move('glint',left+(index-first)*width,bottom,.95,0,take&&index>=first);
    const result=String(v.rev??'');
    for(let i=0;i<4;i++){
      const read=i<used, hiddenZero=read&&i<first;
      const x=hiddenZero?244+45*i:read?left+width*(i-first):original(i);
      const y=hiddenZero?258:read?bottom:top;
      move('item'+i,x,y,hiddenZero?.51:1,0,s.has(i)&&(!mirror||read));
      move('cross'+i,x,y,.72,0,hiddenZero);
      if(mirror) {
        const k=values.length-1-i;
        const same=String(values[i])===result[k];
        move('source'+i,original(i),top,1,0,s.has(i));
        write('old'+i,values[i]??'');
        move('match'+i,original(i),157,1,0,s.has(i)&&done);
        colour('match'+i,same?'#158268':'#b52a45');
        write('mark'+i,same?'✓':'×');
      }
    }
    write('counter',mirror&&done?(answer?'Match':'Different'):v.rev==null?'–':'rev '+v.rev);
  }

  function beach(){
    const umbrella=`<path d="M0 0V144" stroke="#7a5133" stroke-width="7"/>
      <path d="M-110 0Q-88-64 0-61Q82-61 110 0Z" fill="#e65f4b"/>
      <path d="M-68 0Q-52-58 0-61Q-19-31-18 0ZM18 0Q15-38 0-61Q51-55 68 0Z" fill="#fff5d5"/>`;
    return `${sky}${clouds}<circle cx="387" cy="62" r="42" fill="#fff1a6"/>
      <rect y="112" width="720" height="168" fill="#37bacc"/>
      <path d="M0 146Q98 204 273 162Q508 118 720 175V280H0Z" fill="#b1f4e7"/>
      <path d="M0 166Q97 216 268 177Q535 141 720 189V280H0Z" fill="#ffe3a4" stroke="white" stroke-width="6"/>
      ${at(78,112,umbrella,.76)}${at(675,93,umbrella,.75)}
      ${shadow(104,240,69)}${shadow(638,208,54)}
      ${kit('<path d="M-61-5Q0-19 61-5M-52-12L-66-27M52-12L66-27" stroke-width="7" fill="none"/><path d="M-56-11L-10-9Q-21 30-51 6ZM56-11L10-9Q21 30 51 6Z" fill="#286077"/><path d="M-40-5L-45 1M40-5L35 1" stroke="#b6f9ee"/>')}${prof()}
      <path d="M434 252H558L544 228H448Z" fill="#e7a144" stroke="#955331" stroke-width="3"/>
      ${prop('crown','<path d="M-26 0L-30-23L-12-13L0-32L12-13L30-23L26 0Z" fill="#ffdd47" stroke="#9f542a" stroke-width="3"/>')}
      ${times(4,i=>prop('item'+i,`<path d="M0-51Q35-32 23 44L0 50L-23 44Q-35-32 0-51Z" fill="${['#fc7a51','#38bda6','#f8c541','#a580d4'][i]}" stroke="#694036" stroke-width="3"/>
        <path d="M0-44V45" stroke="#fff4d0" stroke-width="6"/><circle r="19" fill="#fff9d1"/>${text('num'+i,10,29)}`))}
      ${pointer}${glint}${pip()}${sign}`;
  }
  function surf({move,act,write},s) {
    const {values,index,active,take,done,vars:v,atIndex}=s;
    const used=s.zero&&done?1:index+Number(take);
    const winner=values.findIndex((value,i)=>i<used&&value===v.best);
    act(take?124:97,157,.65,take?-28:34);
    move('prof',640,160,.63,take?9:-7);
    move('pip',461,45,.54,take?12:-8);
    move('pointer',atIndex(index),75,1,0,active&&!take);
    move('crown',496,151,.84,0,winner>=0);
    move('glint',496,191,1.31,0,done||take&&winner===index);
    for(let i=0;i<4;i++){
      const selected=i===winner, behind=i<used&&!selected;
      move('item'+i,selected?496:behind?210+43*i:atIndex(i),selected?196:behind?226:136,
        selected?.92:behind?.54:1,selected?0:behind?-9:i%2?6:-5,s.has(i));
    }
    write('counter',v.best==null?'–':'Best '+v.best);
  }

  const scenes={digits:parcels,odd:meadow,reverse:railway,palin:lake,largest:beach};
  const render={digits:count,odd:hunt,reverse:backwards,palin:backwards,largest:surf};
  function scene(id) {
    const [top,bottom]=id==='palin'?['#2e265b','#ee927b']:id==='digits'?['#ffdc93','#ce8f66']:['#86d5f0','#fff7d1'];
    return `<svg class="digitScene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 280" width="100%" height="100%" aria-hidden="true">
      <defs><linearGradient id="digit-sky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
      <style>
        .digitScene [data-fx]{transform-box:view-box;transform-origin:0 0}
        .digitScene[data-face="joy"] .kit .joy,.digitScene[data-face="think"] .kit .hmm{opacity:1}
        .digitScene[data-face="joy"] .kit .blink,.digitScene[data-face="think"] .kit .smile{visibility:hidden}
        .digitScene[data-face="think"] .kit .head{transform:rotate(-6deg)}
        .digitScene[data-face="joy"] .kit .head{transform:rotate(4deg) translateY(-3px)}
        @media (prefers-reduced-motion:no-preference) {
          .digitScene[data-motion="on"] [data-fx]{transition:transform .45s cubic-bezier(.22,.67,.28,1),opacity .3s ease}
        }
        @media (prefers-reduced-motion:reduce) {
          .digitScene *{animation:none!important;transition:none!important}
        }
      </style>
      ${scenes[id]()}
    </svg>`;
  }
  function update(root,id,frame,prior){
    const svg=root.querySelector('.digitScene');
    const get=name=>root.querySelector(`[data-fx="${name}"]`);
    const write=(name,value)=>{get(name).textContent=value;};
    const colour=(name,value)=>{get(name).style.color=value;};
    function move(name,x,y,k=1,turn=0,visible=true) {
      const node=get(name);
      node.style.transform=`translate(${x}px,${y}px) rotate(${turn}deg) scale(${k})`;
      node.style.opacity=visible?'1':'0';
    }
    function act(x,y,k,hand) {
      move('kit',x,y,k);
      move('hand',0,0,1,hand);
    }
    const {vars,index,phase,result:answer}=frame;
    const values=Array.from(String(vars.n),Number).reverse();
    const has=i=>i>=0&&i<values.length;
    const atIndex=i=>(id==='largest'?321:378)+((values.length-1)/2-i)*(id==='largest'?68:84);
    const take=phase==='take', done=phase==='end', active=has(index)&&['check','test','take'].includes(phase);
    svg.setAttribute('data-face',done?'joy':phase==='check'||phase==='test'?'think':'');
    svg.setAttribute('data-motion',prior?'on':'off');
    for(let i=0;i<4;i++) write('num'+i,values[i]??'');
    render[id]({act,move,write,colour},{id,values,vars,index,phase,answer,take,done,active,atIndex,has,zero:vars.n===0});
  }
  return {scene,update};
})();
