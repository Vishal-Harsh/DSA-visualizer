// All four scenes retain one movable object per original array position.
// A new picture can be restored directly from a single trace snapshot.
const ArrayArt = (() => {
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const at=(x,y,svg,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;
  const part=(name,svg)=>`<g data-fx="${name}">${svg}</g>`;
  const colors=['#ef7851','#29b4a2','#fbc04b','#9683db','#ec6d94','#5fa7e1'];
  const text=(name,y=7,size=20,color='#44283a')=>`<text data-fx="${name}" text-anchor="middle" y="${y}" font-weight="900" font-size="${size}" fill="${color}"/>`;
  const sign=(name,x,y,w=136)=>at(x,y,`<rect x="${-w/2}" y="-18" width="${w}" height="36" rx="13" fill="#263d57" stroke="#fff8d8" stroke-width="3"/>
    ${text(name,7,19,'#fff6cb')}`);
  const point=part('point','<path d="M-13-10H13L0 5Z" fill="#fff5ad" stroke="#89442c" stroke-width="3" stroke-linejoin="round"/>');
  const spark='<path class="spark" d="M0-11Q2-1 10 0Q2 1 0 11Q-2 1-10 0Q-2-1 0-11Z" fill="#fffec2" stroke="#ffc43d" stroke-width="1.7"/>';
  const glint=part('glint',at(-27,-17,spark)+at(26,14,spark,.72));
  const shadow=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="9" fill="#381d38" opacity=".19"/>`;
  const sky=`<rect width="720" height="280" fill="url(#array-sky)"/>
    ${repeat(4,i=>at(i*204+28,44+i%2*21,'<path d="M-65 0Q-62-17-33-14Q-30-38-4-30Q18-51 34-21Q50-24 49-9L69 0Z" fill="#fffdf4" opacity=".82"/>'))}
    <path d="M0 122Q134 53 280 132Q393 46 523 125Q670 59 720 112V280H0Z" fill="#71b292"/>
    <path d="M0 161Q95 102 306 160Q567 104 720 133V280H0Z" fill="#b1d477"/>`;
  const prof=()=>part('prof',`<g class="prof">${Art.puppets.prof}</g>`);
  const pip=()=>part('pip',`<g class="pip">${Art.puppets.pip}</g>`);
  function kit(hat='',tool=''){
    return part('kit',`<g class="kit">
      <g stroke="#72361f" stroke-width="4">
        <path d="M-32 84Q-73 100-84 39Q-145 97-35 112Z" fill="url(#fur)"/>
        <path d="M-84 39Q-96 49-102 66L-92 61L-92 74L-82 66Z" fill="url(#cream)" stroke="none"/>
        ${repeat(2,i=>at(i?31:-31,100,'<rect x="-18" y="-18" width="36" height="36" rx="6" fill="#374865"/><rect x="-22" y="11" width="44" height="17" rx="7" fill="#ffeec6"/>'))}
      </g>${Art.puppets.kit}
      <g stroke="#793b23" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${hat}
        <path d="M-67 78Q-49 58-34 73Q-21 93-53 98Q-67 96-67 78" fill="url(#cream)"/>
        ${at(47,75,part('hand',`<path d="M-4-11H39V11H-4" fill="#1e9d83"/>
          ${at(46,0,tool)}<path d="M34-10Q40-20 48-11Q65-13 62 3Q61 17 34 12Z" fill="url(#cream)"/>`))}
      </g>
    </g>`);
  }

  function road(){
    const tree=`<path d="M-9 0L-5-109H11L16 0Z" fill="#946141"/>
      <path d="M-48-65Q-76-98-35-127Q-28-189 12-161Q52-158 42-118Q81-74 27-57Q-11-40-48-65" fill="#419869"/>
      <path d="M-31-110Q-40-161 0-146Q44-166 40-115Q15-136-31-110" fill="#88c34d"/>`;
    const wheel=`<circle r="21" fill="#f0c46b" stroke="#773e30" stroke-width="6"/>
      ${repeat(4,i=>`<path d="M-18 0H18" transform="rotate(${i*45})" stroke="#a65732" stroke-width="4"/>`)}
      <circle r="6" fill="#8d4834"/>`;
    const purse=i=>`<path d="M-9-15L-16-30L-1-27L11-32L8-14Q30-3 25 18Q11 31-15 25Q-37 18-9-15Z" stroke="#764035" stroke-width="2.7" fill="${colors[i]}"/>
      <path d="M-12-16H11" stroke="#713733" stroke-width="6" stroke-linecap="round"/>
      <circle cy="5" r="17" fill="#ffe391" stroke="#c7742e" stroke-width="2"/>
      ${text('num'+i,12,20)}`;
    return `${sky}${at(21,182,tree,1.17)}${at(695,154,tree,.9)}
      <path d="M0 186Q143 158 307 194Q597 155 720 186V280H0Z" fill="#78b657"/>
      <path d="M0 222Q138 179 720 209V267L0 280Z" fill="#efcb85"/>
      <path d="M168 103V74H561V103" stroke="#8a4b36" stroke-width="7" fill="none"/>
      ${shadow(648,207,48)}${prof()}
      ${part('cart',`${shadow(360,262,185)}
        ${at(233,241,part('backWheel',wheel))}${at(476,241,part('frontWheel',wheel))}
        <path d="M83 193L173 210" stroke="#824530" stroke-width="10" stroke-linecap="round"/>
        <path d="M164 172H547L536 228H174Z" fill="#b36a35" stroke="#7b3e30" stroke-width="4"/>
        <path d="M169 178H541M171 218H537" stroke="#edb05a" stroke-width="6"/>
        ${repeat(6,i=>at(200+i*62,196,'<rect x="-25" y="-23" width="50" height="47" rx="8" fill="#93512f"/>'))}`)}
      ${kit('<path d="M-61-37Q-46-101 32-68L56-38Z" fill="#278575"/><path d="M-79-36Q0-53 79-36Q72-19 0-33L-71-24Z" fill="#78d5ab"/>')}
      ${repeat(6,i=>part('hook'+i,'<path d="M0 0V21Q6 29 10 19" fill="none" stroke="#81482f" stroke-width="3"/>')+part('item'+i,purse(i)))}
      ${point}${glint}${pip()}${sign('result',644,242)}`;
  }
  function collect({move,act,write},s) {
    const {arr,i,done,take,x}=s, shift=done?22:0;
    act(92+shift,151,.64,take?-35:9);
    move('prof',643,157,.65,take?-9:4);
    move('pip',Math.max(345,x(i)),41,.51,take?10:-4);
    move('cart',shift,0);
    for(const key of ['backWheel','frontWheel']) move(key,0,0,1,done?60:0);
    move('point',x(i),87,.85,0,s.active&&!take);
    move('glint',200+62*i,197,.83,0,take);
    for(let j=0;j<6;j++) {
      const inCart=j<i||take&&i===j||done;
      move('hook'+j,x(j),74,1,0,j<arr.length);
      move('item'+j,inCart?200+j*62+shift:x(j),inCart?196:125,inCart?.85:1,inCart?j%2?6:-6:0,j<arr.length);
      write('num'+j,arr[j]??'');
    }
    write('result',s.v.sum==null?'–':'Total '+s.v.sum);
  }

  function stadium(){
    const goal=(label,color)=>`<rect x="-89" y="-37" width="178" height="93" rx="9" fill="${color}" stroke="#fff9cf" stroke-width="5"/>
      ${repeat(11,i=>`<path d="M${i*16-80}-36V55" stroke="white" opacity=".22" stroke-width="2"/>`)}
      ${repeat(5,i=>`<path d="M-87 ${i*17-25}H87" stroke="white" opacity=".22" stroke-width="2"/>`)}
      <rect x="-56" y="-59" width="112" height="28" rx="12" fill="${color}" stroke="#fff7d5" stroke-width="2"/>
      <text text-anchor="middle" y="-39" font-size="17" font-weight="900" fill="white">${label}</text>`;
    const ball=i=>`<circle r="24" fill="${colors[i]}" stroke="#392b40" stroke-width="3"/>
      <path d="M0-22V22M-22 0H22M-15-17Q3 0-15 17M15-17Q-3 0 15 17" stroke="#684248" stroke-width="2" fill="none"/>
      <circle r="16.5" fill="#fffce6"/>${text('num'+i,7)}`;
    return `${sky}<rect y="63" width="720" height="84" fill="#6380ad"/>
      ${repeat(75,i=>at(i%25*30,79+Math.floor(i/25)*21,`<circle r="8" fill="${colors[(i*5)%6]}"/>`))}
      <path d="M0 131H720V280H0Z" fill="#50aa6d"/>
      <path d="M0 132H720M0 256H720M366 130V280" stroke="#e5f6c5" stroke-width="5"/>
      ${at(257,213,goal('Odd','#176952'))}${at(473,213,goal('Even','#365795'))}
      ${shadow(83,242,58)}${shadow(641,212,49)}
      ${kit('<path d="M-64-44Q0-64 64-43V-25Q0-39-64-26Z" fill="#e94a62"/>',
        '<path d="M0 14V-82" stroke-width="6"/><path d="M0-80H53V-47H0Z" fill="#ffdb51"/>')}
      ${prof()}${repeat(6,i=>part('item'+i,ball(i)))}
      ${glint}${point}${pip()}${sign('result',642,242)}`;
  }
  function score({move,act,write},s){
    const {arr,i,take,x,done}=s;
    act(83,164,.6,take?-27:s.test?-9:44);
    move('prof',644,158,.67,s.test?-7:4);
    move('pip',Math.min(533,Math.max(352,x(i))),38,.53,take?13:-8);
    move('point',x(i),71,.83,0,s.active&&!take);
    const sizes=[0,0];
    for(let j=0;j<6;j++) {
      const odd=arr[j]%2===1, slot=sizes[+odd]++;
      const sorted=j<i||done||take&&i===j, focus=s.test&&i===j;
      const px=(odd?257:473)+(slot%3-1)*53,py=202+Math.floor(slot/3)*43;
      move('item'+j,sorted?px:x(j),sorted?py:focus?120:103,sorted?.83:1,sorted?0:focus?10:0,j<arr.length);
      write('num'+j,arr[j]??'');
      if(j===i) move('glint',px,py,.8,0,take);
    }
    if(i==null||i>=6) move('glint',0,0,1,0,false);
    write('result',s.v.count==null?'–':'Score '+s.v.count);
  }

  function crossing(){
    const stone=i=>`<path d="M-29-6Q-29-19-19-19H20Q29-18 29-7L33 73H-32Z" fill="#748892" stroke="#424263" stroke-width="3"/>
      <path d="M-28 11L-16 21L-19 55L-30 58ZM28 23L17 18L9 35L28 57" fill="#566677"/>
      <rect x="-29" y="-18" width="58" height="36" rx="10" fill="currentColor" stroke="#495069" stroke-width="2.5"/>
      <path d="M-20-15H19" stroke="#fffbe8" stroke-width="3" opacity=".7"/>${text('num'+i,7,20)}`;
    return `${sky}
      <path d="M0 152H720V280H0Z" fill="#47baca"/>
      ${repeat(23,i=>at(37+i*163%685,157+i*69%112,'<path d="M-16 1Q-8-6 0 0Q8-5 16 1" stroke="#b9f7e5" stroke-width="3.5" fill="none"/>'))}
      <path d="M0 136Q152 123 139 219L0 248ZM720 129Q602 130 589 197L720 230Z" fill="#a1c164"/>
      <path d="M0 203L126 171L146 229L0 257ZM720 191L608 177L582 224L720 247Z" fill="#917255"/>
      ${repeat(6,i=>part('item'+i,stone(i)))}
      <path d="M0 257Q223 234 370 253Q537 237 720 258V280H0Z" fill="#399bb3"/>
      ${repeat(14,i=>at(30+i*51,253+i%3*8,'<path d="M-10 1Q0-5 10 1" fill="none" stroke="#81eff6" stroke-width="4"/>'))}
      ${prof()}${pip()}${kit('<path d="M-55-34Q-54-73-1-77Q53-73 57-35Z" fill="#ffda65"/><path d="M-74-33Q0-60 74-33L64-22Q0-40-64-22Z" fill="#efa43b"/>',
        '<path d="M0-42L9 67" stroke="#855134" stroke-width="8"/>')}
      ${point}${glint}${sign('compare',430,64,185)}${sign('result',644,244)}`;
  }
  function inspect({move,act,write,colour},s){
    const {arr,i,done,x,answer}=s, last=arr.length-1;
    // Rank, rather than raw magnitude, keeps a one-unit dip visible after a
    // huge jump. Equal values always share the exact same height.
    const values=[...new Set(arr)].sort((a,b)=>a-b);
    const rock=j=>220-values.indexOf(arr[j])*52/Math.max(1,values.length-1);
    const comparing=i>0&&i<=last&&(s.test||done&&answer===false);
    const drop=comparing&&arr[i]<arr[i-1];
    const pos=Math.max(0,Math.min(last,comparing?i:i-1));
    act(x(pos),rock(pos)-58,.305,drop?-58:24,drop?13:s.test?-6:0);
    move('prof',77,157,.66,drop?9:0);
    move('pip',636,132,.68,drop?-10:9);
    move('point',x(i),rock(i)-36,.98,0,!done&&!comparing&&i>0&&i<=last);
    move('glint',x(pos),rock(pos),1,0,done&&!drop);
    for(let j=0;j<6;j++){
      move('item'+j,x(j),rock(j),1,0,j<arr.length);
      const active=j===pos||comparing&&j===i-1;
      colour('item'+j,drop&&j===i?'#ff9880':active?'#ffe676':j<pos?'#adf2c7':'#e9e1c7');
      write('num'+j,arr[j]??'');
    }
    write('compare',comparing?arr[i-1]+(drop?' > ':' ≤ ')+arr[i]:done?'No drops':arr.length===1?'One stone':'Look ahead');
    write('result',done?(answer?'In order':'Drop found'):s.test?(drop?'A drop':arr[i]===arr[i-1]?'Equal':'A rise'):'Step '+(pos+1));
  }

  function studio(){
    const portrait=i=>`<rect x="-29" y="-38" width="58" height="76" rx="6" fill="#ffbf59" stroke="#713d37" stroke-width="3"/>
      <rect x="-24" y="-33" width="48" height="65" rx="4" fill="${colors[i]}" stroke="#fff4b4" stroke-width="2"/>
      ${repeat(2,j=>at(j?12:-12,-21,`<ellipse rx="5.5" ry="${i%2?9:6}" fill="${i%3===0?'#c18250':'#fff2ca'}" stroke="#693c37" stroke-width="2"/>`))}
      <ellipse cy="-10" rx="17" ry="13" fill="${i%3===0?'#e1ab72':'#fff4d1'}" stroke="#754839" stroke-width="2"/>
      <circle class="blink" cx="-6" cy="-11" r="2.5" fill="#492736"/>
      <circle class="blink" cx="6" cy="-11" r="2.5" fill="#492736"/>
      <path d="M-3-6Q0-3 3-6" fill="none" stroke="#513040" stroke-width="2"/>
      <rect x="-18" y="6" width="36" height="22" rx="6" fill="#fff4ce"/>${text('num'+i,24,20)}`;
    return `<rect width="720" height="280" fill="url(#array-sky)"/>
      ${repeat(20,i=>at(i*38,0,'<path d="M0 0V178" stroke="#b0ded1" opacity=".21" stroke-width="17"/>'))}
      <path d="M0 181H720V280H0Z" fill="#9c5541"/>
      <path d="M0 182H720M0 268H720" stroke="#e19a58" stroke-width="8"/>
      <rect x="153" y="86" width="426" height="94" rx="14" fill="#4a3852" stroke="#ffc276" stroke-width="5"/>
      ${repeat(6,i=>part('slot'+i,'<rect x="-28" y="-37" width="56" height="74" rx="5" fill="#866973" stroke="#e3a468" stroke-dasharray="4 5" stroke-width="2"/>'))}
      ${sign('temp',264,227,99)}
      <rect x="334" y="188" width="65" height="79" rx="7" fill="#644253" stroke="#ffd579" stroke-width="3" stroke-dasharray="5 3"/>
      ${part('copy',`<rect x="-25" y="-32" width="50" height="64" rx="8" stroke="#ffce6d" stroke-width="2" stroke-dasharray="5 3" fill="#45374f"/>
        ${text('copyValue',7,23,'#fff9df')}`)}
      ${repeat(6,i=>part('item'+i,portrait(i)))}
      ${repeat(2,i=>part(i?'right':'left',`<path d="M0 0V28" stroke="${i?'#8fd9ff':'#fff5a4'}" stroke-width="5" stroke-linecap="round"/>
        <circle r="13" fill="${i?'#8fd9ff':'#fff5a4'}" stroke="#3a3753" stroke-width="2"/>
        <text y="6" font-size="17" font-weight="900" text-anchor="middle" fill="#322742">${i?'R':'L'}</text>`))}
      ${shadow(84,244,68)}${shadow(645,211,52)}${prof()}${pip()}
      ${kit('<path d="M-57-35Q-86-69-31-74Q22-99 64-53L46-33Z" fill="#bd4e61"/><path d="M-6-79L-14-91" stroke-width="9"/>',
        '<path d="M0 12V-82" stroke="#ffca65" stroke-width="8"/><path d="M-8-72Q-17-88 2-115Q21-86 8-72Z" fill="#43b7af"/>')}
      ${glint}${sign('result',644,243)}`;
  }
  function swap({move,act,write},s){
    const {arr,done,phase,pipX,x,v:{left,right,temp}}=s, length=arr.length;
    const lift=phase==='lift', moveRight=phase==='move', placed=phase==='place';
    const held=lift||moveRight, l=left??0, r=right??(length-1);
    const finished=done?Math.floor(length/2):l+Number(placed);
    const source=lift?l:r;
    act(87,162,.63,lift?-31:moveRight?-9:placed?27:45);
    move('prof',645,160,.61,held?9:-4);
    move('pip',pipX,44,.54,held?-10:6);
    move('left',x(l)-10,95,.82,0,!done&&left!=null);
    move('right',x(r)+10,95,.82,0,!done&&right!=null);
    move('copy',x(source),133,1,0,held);
    write('copyValue',held?arr[source]:'');
    move('glint',placed?x(r):366,placed?133:227,1,0,lift||placed);
    for(let j=0;j<6;j++){
      // A frame follows its original identity even when equal labels swap.
      // The dashed number left on the wall is the value still in memory.
      const opposite=length-1-j, already=Math.min(j,opposite)<finished;
      const carrying=held&&j===l;
      const slot=moveRight&&j===r?l:already?opposite:j;
      move('slot'+j,x(j),133,1,0,j<length);
      move('item'+j,carrying?366:x(slot),carrying?227:133,carrying?.9:1,carrying?-4:0,j<length);
      write('num'+j,carrying?temp:arr[slot]??'');
    }
    write('temp',temp==null?'Temp':'Temp '+temp);
    write('result',done?'Reversed':lift?'Save left':moveRight?'Copy right':placed?'Put back':'Swap ends');
  }

  const scenes={sum:road,oddArray:stadium,sorted:crossing,flip:studio};
  const render={sum:collect,oddArray:score,sorted:inspect,flip:swap};
  function scene(id) {
    const [top,bottom]=id==='flip'?['#31646c','#639b92']:['#8ee1ef','#fff6d6'];
    return `<svg class="arrayScene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 280" width="100%" height="100%" aria-hidden="true">
      <defs><linearGradient id="array-sky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
      <style>
        .arrayScene [data-fx]{transform-box:view-box;transform-origin:0 0}
        .arrayScene[data-face="glad"] .kit .joy,.arrayScene[data-face="think"] .kit .hmm{opacity:1}
        .arrayScene[data-face="glad"] .kit .blink,.arrayScene[data-face="think"] .kit .smile{visibility:hidden}
        .arrayScene[data-face="glad"] .kit .head{transform:rotate(5deg) translateY(-4px)}
        .arrayScene[data-face="think"] .kit .head{transform:rotate(-6deg)}
        @media (prefers-reduced-motion:no-preference) {
          .arrayScene[data-motion="on"] [data-fx]{transition:transform .46s cubic-bezier(.22,.64,.22,1),opacity .26s ease,color .32s ease}
        }
        @media (prefers-reduced-motion:reduce) {
          .arrayScene *{animation:none!important;transition:none!important}
        }
      </style>
      ${scenes[id]()}
    </svg>`;
  }
  function update(root,id,frame,prior) {
    const svg=root.querySelector('.arrayScene');
    const get=key=>root.querySelector(`[data-fx="${key}"]`);
    const write=(key,value)=>{get(key).textContent=value;};
    const colour=(key,value)=>{get(key).style.color=value;};
    function move(key,x,y,scale=1,angle=0,visible=true) {
      const node=get(key);
      node.style.transform=`translate(${x}px,${y}px) rotate(${angle}deg) scale(${scale})`;
      node.style.opacity=visible?'1':'0';
    }
    function act(x,y,scale,hand,turn=0) {
      move('kit',x,y,scale,turn);
      move('hand',0,0,1,hand);
    }
    const {phase,vars:v,result:answer}=frame, arr=v.arr, i=v.i??0;
    const done=phase==='end', take=phase==='take', test=phase==='test';
    const active=v.i!=null&&i<arr.length&&!done;
    const x=j=>366+66*(j-(arr.length-1)/2);
    const pipX=Math.max(340,x(v.right??arr.length-1));
    const mood=done&&answer!==false?'glad':test||phase==='check'||answer===false?'think':'';
    svg.setAttribute('data-face',mood);
    svg.setAttribute('data-motion',prior?'on':'off');
    render[id]({move,act,write,colour},{phase,v,answer,arr,i,done,take,test,active,x,pipX});
  }
  return {scene,update};
})();
