const Art=(()=>{
  const both=fn=>[-1,1].map(side=>`<g transform="scale(${side} 1)">${fn(side)}</g>`).join('');
  const star=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="spark" d="M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10" fill="#fff8a4" stroke="#ffe675"/></g>`;
  const eyes=(x,y,s=1)=>both(()=>`
    <g transform="translate(${x} ${y}) scale(${s})" stroke="none">
      <g class="blink"><ellipse rx="8" ry="11" fill="#342130"/><ellipse cy="4" rx="5.5" ry="5" fill="#783e37"/><circle cy="-1" r="6.2" fill="#291c27"/><circle cx="-2" cy="-5" r="3.2" fill="white"/><circle cx="3.4" cy="4" r="1.5" fill="white"/></g>
      <path class="joy" d="M-8 2Q0 -12 8 2" stroke="#422531" stroke-width="4" fill="none"/>
    </g>`);
  const blush=(x,y,r)=>both(()=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.5}" fill="#fb8978" stroke="none" opacity=".75"/>`);
  const kit=`<g stroke="#743720" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-58 66Q0 21 58 66L68 98H-68Z" fill="#129984"/>
    <path d="M-64 60Q0 83 64 60L60 76Q0 97 -60 76Z" fill="#0e746a"/>
    <g class="head">
      ${both(()=>`<path d="M22 -48Q55 -95 68 -88Q78 -83 67 -19Z" fill="url(#fur)"/>
        <path d="M39 -46Q55 -73 62 -74Q67 -65 59 -32Z" fill="#663027" stroke-width="3"/>
        <path d="M43 -43L57 -61L59 -51L64 -53L56 -35Z" stroke="none" fill="#ffb899"/>`)}
      <path d="M-77 1Q-76 -44 -28 -55L-31 -64Q-20 -64 -12 -59Q-11 -66 -16 -71Q2 -72 12 -58Q70 -56 77 0L84 10L77 12L83 21Q60 65 0 64Q-57 65 -83 21L-77 12L-84 9Z" fill="url(#fur)"/>
      <path d="M-68 -14Q-58 -43 -33 -44" fill="none" stroke="#ffd07c" stroke-width="5" opacity=".7"/>
      <path d="M-80 20Q-67 -5 -40 2Q-27 3 -19 16Q0 1 19 16Q26 5 40 2Q66 -5 80 20Q59 62 0 62Q-56 62 -80 20" fill="url(#cream)" stroke="none"/>
      ${both(()=>`<path class="brow" d="M23 -17Q29 -22 35 -17" stroke="#8b4226" fill="none" stroke-width="4"/><path d="M45 -22l5 -5M52 -15l5 -5" stroke="#f88937" stroke-width="4"/>`)}
      ${blush(52,21,11)}${eyes(32,7,1.17)}
      <path d="M-8 18Q-8 13 0 14Q13 13 6 21Q0 28 -8 18" stroke-width="2" fill="#422431"/>
      <path class="smile" d="M-16 30Q-6 38 0 27Q7 38 16 30" stroke="#572422" stroke-width="3" fill="none"/>
      <ellipse class="hmm" cx="0" cy="34" rx="4" ry="5" stroke-width="2" fill="#764036"/>
    </g></g>`;
  const prof=`<g stroke="#563023" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-44 19Q-73 85 0 76Q73 85 44 19" fill="#a95b39"/>
    <path d="M-34 29Q-41 76 0 75Q41 76 34 29Z" fill="#ffe49f" stroke="none"/>
    <path d="M-22 53l6 5 5 -6M-6 60l6 5 6 -5M11 52l5 6 6 -5" fill="none" stroke="#df9b51"/>
    <path d="M-49 24Q-71 47 -56 64Q-31 66 -34 36Z" fill="#92482e"/>
    <path d="M-42 30Q0 55 42 30L40 43Q0 62 -40 43Z" fill="#178c7d"/>
    <path d="M-1 45Q-34 25 -25 55Q-23 65 0 49Q26 64 26 51Q31 29 -1 45Z" fill="#40bba1"/><circle cy="47" r="6" fill="#178c7d"/>
    <g class="head">
      <path d="M-52 -6Q-65 -28 -58 -44L-36 -35Q-2 -53 38 -35L57 -44Q63 -28 53 -6Q69 45 0 42Q-69 45 -52 -6Z" fill="#ac603a"/>
      <path d="M0 -13C-27 -55 -72 -5 -42 24Q0 55 42 24C72 -6 27 -55 0 -13" fill="url(#cream)" stroke="none"/>
      ${blush(38,19,9)}
      ${both(()=>`<circle cx="23.5" cy="0" r="21.5" fill="#fffdf2" stroke="#34202a" stroke-width="4.5"/><path d="M45 -4L54 -10" stroke="#34202a" stroke-width="4"/>`)}
      ${eyes(21,-1,.84)}
      <path d="M-7 15Q0 5 7 15L0 24Z" fill="#ffb324" stroke-width="2"/>
      <g transform="rotate(-8)"><path d="M-30 -34V-51H28V-34Q0 -43 -30 -34Z" fill="#164957"/>
      <path d="M-53 -48L-1 -65L54 -48L-1 -34Z" fill="#1b5860"/>
      <path d="M0 -50L-45 -46V-27" stroke="#fbc354" fill="none" stroke-width="3"/>
      <path d="M-45 -31L-52 -19Q-46 -15 -40 -18Z" fill="#ffbd39" stroke-width="2"/></g>
    </g>
    <g class="wing">
      <path d="M54 44L106 -14" fill="none" stroke="#54291a" stroke-width="5"/><path d="M54 44L106 -14" fill="none" stroke="#dc9054" stroke-width="2"/><circle cx="106" cy="-14" r="5" fill="#ffcc51" stroke-width="2"/>
      <path d="M38 30Q88 5 66 37Q47 64 35 52Q28 45 38 30" fill="#a15534"/>
    </g></g>`;

  const pip=`<g stroke="#1b5a47" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round">
    ${both(()=>`<g class="flap"><path d="M29 0Q42 -21 56 -15Q68 -8 46 3Q58 16 34 15" fill="#fbffdc"/></g><ellipse cx="17" cy="31" rx="9" ry="10" fill="#3abc84"/>`)}
    <path d="M0 -26Q-7 -50 16 -55" fill="none"/>
    <path d="M0 -37Q-26 -33 -29 -55Q-7 -59 0 -37Z" fill="#7eca47"/><path d="M2 -40Q7 -68 34 -62Q29 -38 2 -40Z" fill="#a4df54"/>
    <path d="M0 -34Q38 -35 39 3Q38 36 0 36Q-39 36 -39 3Q-38 -35 0 -34Z" fill="url(#mint)"/>
    <path d="M-25 -16Q-18 -25 -6 -26" stroke="#beffdb" stroke-width="4" fill="none"/>
    <ellipse cy="24" rx="19" ry="10" stroke="none" fill="#d7f6a3"/>
    ${blush(24,10,6)}${eyes(15,2,.61)}
    <path class="smile" d="M-5 9Q0 17 5 9" stroke="#203e35" fill="none"/><ellipse class="hmm" cy="10" rx="3" ry="4" fill="#263c31" stroke="none"/>
    ${both(()=>`<path d="M30 18Q47 7 41 21Q36 30 30 26" fill="#59da9f" stroke-width="2.8"/>`)}
  </g>`;
  const colors=['#af5138','#437e72','#efb45c','#5a8387','#d47641','#a84637','#638763','#edbb68','#527573','#b46844'];
  function shelves(){
    let books='';
    for(let row=0;row<4;row++) {
      const y=row*72+42;
      for(let k=0,x=-9;x<215;k++){
        const w=10+((k*19+row*8)%15),h=36+((k*23+row*7)%25);
        books+=`<g transform="translate(${x} ${y}) rotate(${k%6===1? -9:0})">
        <rect y="-${h}" width="${w}" height="${h}" rx="2" fill="${colors[(k+row*3)%10]}" stroke="#774735" stroke-width="1.3"/>
        <path d="M1 -${h-6}h${w-2}M1 -6h${w-2}M1 -10h${w-2}" stroke="#ffc873" opacity=".8" stroke-width="1.7"/>
        <rect x="3" y="-${h-11}" rx="1" width="${w-6}" height="${h/4}" fill="#ffdf95" opacity="${k%3?'.4':'.08'}"/></g>`;
        x+=w+2;
      }
      books+=`<path d="M-10 ${y}h240v11h-240z" fill="#af643a"/><path d="M-10 ${y+1}h240" stroke="#efaf64" stroke-width="4"/>`;
    }
    return `<rect width="230" height="237" fill="#693623"/>${books}
      <rect x="199" y="-12" width="34" height="248" fill="#9c5030"/><path d="M205 -5V236M225 -5V240" stroke="#d88944" stroke-width="6"/>
      <path d="M211 -5V228" stroke="#ea9952" stroke-width="2"/>`;
  }
  const vine=(x,y,n,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0q-20 ${n*6} 4 ${n*13}" stroke="#456838" fill="none" stroke-width="3"/>
    ${Array.from({length:n},(_,i)=>`<g transform="translate(${-9*Math.sin(i*3/n)} ${i*13}) scale(${i%2?1:-1} 1)"><path d="M0 1Q-18 -8 -23 15Q-3 19 0 1" fill="${['#428453','#739b3d','#97b64b'][i%3]}" stroke="#416a3d" stroke-width="1.3"/><path d="M0 1L-14 10" stroke="#b6ce6a" fill="none"/></g>`).join('')}</g>`;
  const background=`
    <rect width="720" height="280" fill="#ffda88"/>
    <g>${shelves()}</g><g transform="translate(720 0) scale(-1 1)">${shelves()}</g>
    <path d="M223 224V100A137 137 0 0 1 497 100V224" fill="url(#sky)" stroke="#8c4b27" stroke-width="18"/>
    <path d="M226 209V104A134 134 0 0 1 494 104V209" fill="none" stroke="#ffc873" stroke-width="8"/>
    <g fill="#fffce1"><path d="M231 86Q239 44 268 63Q285 18 323 51Q344 46 349 86Z"/><path d="M375 105Q387 89 414 91Q431 53 453 77Q479 54 490 88V105Z"/></g>
    <path d="M229 145Q287 58 358 150Q427 58 491 144V219H229" fill="#cbd978"/>
    <path d="M227 144Q235 111 260 129Q288 104 308 147Q361 94 394 160Q461 90 491 129V219H227" fill="#90b562"/>
    <path d="M230 182V88Q250 57 264 92Q294 68 293 120Q257 145 230 137M492 105Q442 82 435 132L490 163" fill="#719956"/>
    <path d="M310 -4V223M410 -4V222M226 49H494M226 140H494" stroke="#cc823f" stroke-width="11"/>
    <path d="M313 -4V223M413 -4V222M226 52H494M226 143H494" stroke="#ffca6a" stroke-width="4"/>
    <path d="M207 191H513V205H207Z" fill="#c47941"/><path d="M208 192H513" stroke="#ffca6f" stroke-width="6"/>
    <rect width="720" height="230" fill="url(#light)"/>
    ${vine(24,-16,10,1.12)}${vine(57,-12,7,1.1)}${vine(184,-10,6,.85)}${vine(689,-4,11,1.12)}${vine(653,-10,5,1.2)}${vine(495,-18,7,.94)}
    <path d="M565 -4V37" stroke="#593423" stroke-width="4"/><circle cx="565" cy="49" r="69" fill="url(#glow)"/>
    <path d="M538 61L554 35V27H576V35L592 61Z" fill="#146656" stroke="#58332a" stroke-width="3"/>
    <ellipse cx="565" cy="61" rx="27" ry="5" fill="#ffdb65" stroke="#8f4b2c" stroke-width="2"/><path d="M554 61Q565 87 576 61Z" fill="#fffecc"/>
    <path d="M0 213H720V280H0Z" fill="url(#desk)"/><path d="M0 214H720" stroke="#ffe395" stroke-width="5"/>
    <path d="M0 239H720M0 268H720M89 238L70 270M542 214L564 239" fill="none" stroke="#a85d34" stroke-width="2.2" opacity=".65"/>
    <path d="M117 257q39 -5 86 0M50 231h164M456 261q70 -6 118 0M520 247h155M35 273h153" fill="none" stroke="#f5b564" stroke-width="2.5" stroke-linecap="round"/>
    <g transform="translate(651 217)" stroke="#71391f" stroke-width="3">
      ${[0,1,2].map(i=>`<g transform="translate(${-i*7} ${-i*19}) rotate(${i===1?5:0})"><rect x="-53" width="130" height="20" rx="6" fill="${['#248478','#c25837','#dca443'][i]}"/><path d="M-35 4h104v12h-104Z" fill="#ffdf9e" stroke-width="1.5"/><path d="M-32 10h82" stroke="#d39551" stroke-width="1.5"/></g>`).join('')}
      <g transform="translate(-10 -39)">
      ${[-50,-24,8,45].map((a,i)=>`<path transform="rotate(${a})" d="M0 -20Q-24 -46 0 -76Q23 -53 0 -20" fill="${i%2?'#91bc4a':'#40955b'}" stroke="#366639"/>`).join('')}
      <path d="M-24 -32H24L17 0H-17Z" fill="#be5a3a"/><rect x="-28" y="-37" width="56" height="10" rx="4" fill="#ef8c4f"/>
      </g></g>
    <g transform="translate(36 200) rotate(-6)" stroke="#653925" stroke-width="3">
      <path d="M-4 -10L-21 -70M7 -4L15 -61M10 -4L32 -50" stroke-width="8"/><path d="M-4 -10L-21 -70M7 -4L15 -61M10 -4L32 -50" stroke="#ffc64e" stroke-width="4"/>
      <path d="M-27 -19H26L19 36H-20Z" fill="#31847b"/><ellipse cy="-18" rx="26" ry="6" fill="#105d51"/><path d="M-13 -3V22" stroke="#7ec89a" stroke-width="5"/>
    </g>
    ${star(252,99,1)}${star(484,58,.9)}${star(81,114,.8)}${star(591,128,.75)}
    <ellipse cx="161" cy="229" rx="74" ry="8" fill="#7d372d" opacity=".37"/><ellipse cx="362" cy="255" rx="148" ry="14" fill="#7d372d" opacity=".4"/>
    <ellipse cx="542" cy="226" rx="38" ry="7" fill="#753620" opacity=".24"/>`;

  const pageShape='M0 205 Q36 181 99 192L119 239Q52 230 0 252Z';
  const wavingPaw=`<g class="wave">
    <path d="M64 188Q93 187 106 144" fill="none" stroke="#743720" stroke-width="26"/>
    <path d="M64 188Q93 187 106 144" fill="none" stroke="#fa832f" stroke-width="20"/>
    <path d="M88 140Q83 127 92 125Q89 114 99 114Q106 103 114 116Q126 112 125 126Q137 128 127 144Q117 158 102 153Q92 152 88 140Z" fill="#fff3cf" stroke="#743720" stroke-width="3"/>
    <g stroke="none" fill="#f69476">
      <ellipse cx="96" cy="132" rx="3.5" ry="4.5"/><ellipse cx="105" cy="122" rx="4" ry="5"/>
      <ellipse cx="117" cy="124" rx="4" ry="5"/><ellipse cx="124" cy="134" rx="3" ry="4"/>
      <path d="M100 141Q109 123 119 140Q121 147 111 145Q98 149 100 141"/>
    </g>
  </g>`;
  const book=(welcome=false)=>`<g stroke-linejoin="round" stroke="#67341e" stroke-width="3.6">
    ${both(side=>`<path d="M0 217L108 196L131 247Q133 254 122 254Q50 248 0 265Z" fill="#176756"/>
      <path d="M0 213L103 195L123 247Q50 242 0 259Z" fill="#efc77f" stroke-width="2.4"/>
      <path d="M0 256Q50 239 121 244" stroke="#c18444" stroke-width="1.8" fill="none"/>
      <path d="${pageShape}" fill="url(#paper)" stroke-width="2.7"/>
      <path d="M15 242Q44 230 92 234" stroke="#e8ba73" fill="none" stroke-width="1.7"/>
      <path d="M77 238l12 27 5 -9 12 4 -11 -23" fill="${side===-1?'#458cf0':'#9463d9'}" stroke-width="1.6"/>
    `)}
    <path d="M0 208V250" stroke="#cf934a" stroke-width="3"/>
    <g fill="#734423" stroke="none" text-anchor="middle" font-weight="1000">
      ${welcome?`<text x="-54" y="224" font-size="24" transform="rotate(5 -54 224)">A2Z</text>
        <text x="54" y="224" font-size="24" transform="rotate(-5 54 224)">DSA</text>`:`<g font-size="10" letter-spacing="1.4" fill="#9d5a32">
        <text x="-55" y="205" transform="rotate(5 -55 205)">FIND</text>
        <text x="55" y="205" transform="rotate(-5 55 205)">PAGE</text>
      </g>
      <text x="-55" y="226" id="bookTarget" font-size="21" transform="rotate(5 -55 226)">23</text>
      <text x="55" y="226" id="pageNo" font-size="25" transform="rotate(-5 55 226)">?</text>`}
    </g>
    <path class="flip" d="${pageShape}" fill="url(#paper)" stroke-width="2"/>
    ${both(side=>`<g class="paw ${side===1?'rightPaw':'leftPaw'}"><path d="M68 191Q64 170 84 170Q106 170 104 188Q104 197 94 195Q87 199 81 196Q67 198 68 191" fill="url(#fur)" stroke-width="3"/><path d="M81 196l-1 -8M94 195l-1 -7" stroke-width="2.3" stroke-linecap="round"/></g>`)}
  </g>`;
  const gradient=(id,start,end)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${start}"/><stop offset="1" stop-color="${end}"/></linearGradient>`;
  const definitions=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    ${gradient('mint','#97f4ba','#23c790')}${gradient('fur','#ffb343','#fa6528')}${gradient('cream','#fffdf0','#ffe7b9')}${gradient('paper','#ffffed','#ffeab4')}${gradient('sky','#73d8ef','#ffffb8')}${gradient('desk','#f7b256','#c8753f')}
    <radialGradient id="light"><stop stop-color="#ffffca" stop-opacity=".6"/><stop offset="1" stop-color="#ffdd94" stop-opacity=".06"/></radialGradient>
    <radialGradient id="glow"><stop stop-color="#fff17a"/><stop offset="1" stop-color="#ffdb53" stop-opacity="0"/></radialGradient>
  </defs></svg>`;
  const library=welcome=>`<svg viewBox="0 0 720 280" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">
    ${background}
    <g transform="translate(159 154)"><g class="prof">${prof}</g></g>
    <g transform="translate(360 112)"><g class="kit">${kit}</g></g>
    <g transform="translate(540 155)"><g class="pip">${pip}</g></g>
    <g transform="translate(360 0)">${welcome?wavingPaw:''}${book(welcome)}</g>
    ${welcome?'':'<g id="pages"></g>'}
    <g class="party">${[[270,61,1.3],[456,96,1.7],[280,182,1],[463,177,1],[226,181,1.1],[592,185,.9]].map(x=>star(...x)).join('')}</g>
  </svg>`;
  function avatar(who) {
    return `<svg aria-hidden="true" viewBox="-82 -86 164 164"><g transform="${who==='pip'?'scale(1.25) translate(0 7)':'translate(0 8)'}">${{prof,kit,pip}[who]}</g></svg>`;
  }
  function update(s,nums,target,prior,reverse){
    const art=document.getElementById('art');
    const page=s.mid??(['open','found','larger','past'].includes(s.kind)?s.i:null);
    const number=document.getElementById('pageNo');
    number.textContent=page!=null?nums[page]:s.kind==='miss'?'×':'?';
    const label=document.getElementById('bookTarget');
    label.textContent=target;
    for(const t of [label,number]) t.setAttribute('font-size',t.textContent.length>4?16:24);
    const actor=s.actor;
    const kind=s.kind;
    const toss=kind==='discard';
    art.className=[kind,actor+'Talk',toss?(s.line===11?'throwRight':'throwLeft'):'',reverse?'reverse':''].join(' ');
    document.getElementById('scene').dataset.actor=actor;
    const pages=document.getElementById('pages');
    if(pages.children.length!==nums.length || kind==='start'){
      pages.innerHTML=nums.map((x,i)=>`<g class="slip"><rect x="-26" y="-14" width="52" height="28" rx="4" fill="#fff2bc" stroke="#935637" stroke-width="2"/><text y="5" text-anchor="middle" font-size="${String(x).length>4?11:15}" font-weight="900" fill="#734423">${x}</text></g>`).join('');
      pages.getBoundingClientRect();
    }
    [...pages.children].forEach((node,i)=>{
      const left=i<(s.low??s.i),right=i>(s.high??nums.length-1)||kind==='past'&&i>=s.i;
      const d=left?-1:1, rank=left?i:nums.length-i-1;
      const pile=left||right;
      node.style.transform=pile?`translate(${360+d*(215-rank*3)}px,${247-rank*3}px) rotate(${d*6}deg)`:'translate(360px,221px) scale(.3)';
      node.style.opacity=pile?'1':'0';
      node.style.transitionDelay=toss&&pile?Math.min(150,rank*20)+'ms':'0s';
    });
    if(prior && kind==='open' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      art.querySelector('.flip').animate([
        {transform:'scaleX(1)',opacity:1},{transform:'scaleX(0) skewY(-18deg) translateY(-45px)',opacity:1},
        {transform:'scaleX(-1)',opacity:.95},{transform:'scaleX(-1)',opacity:0}
      ],{duration:480,direction:reverse?'reverse':'normal'});
    }
  }
  return {scene:library(false),welcome:library(true),definitions,avatar,update,puppets:{kit,prof,pip}};
})();
