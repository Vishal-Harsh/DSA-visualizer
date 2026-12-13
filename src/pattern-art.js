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

  function track(){
    const flag=`<path d="M0 0V-74" stroke="#4d3950" stroke-width="5"/>
      <rect y="-73" width="60" height="36" fill="#fff6d6"/>
      ${repeat(3,r=>repeat(5,c=>(r+c)%2?'':`<rect x="${12*c}" y="${12*r-73}" width="12" height="12" fill="#34415a"/>`))}`;
    return `${sky}<circle cx="231" cy="45" r="37" fill="#fffbc9"/>
      <path d="M0 118Q44 23 151 105Q251 67 368 136Q630 45 720 109V280H0Z" fill="#70bc8b"/>
      <path d="M0 137H720V280H0Z" fill="#83cb56"/>
      ${repeat(3,i=>at(i*88,120,`<path d="M0-14H83V17H0" fill="#e3d8a1" stroke="#855a44" stroke-width="3"/>
        <path d="M-4-32H87L75-15H4Z" fill="${i%2?'#ffcc5e':'#47bcb6'}" stroke="#785644" stroke-width="3"/>`))}
      ${at(598,141,flag)}${at(187,170,flag,.86)}
      <path d="M-24 173Q99 147 256 200L617 200L744 173V280H0Z" fill="#66ad55"/>
      <rect x="298" y="8" width="277" height="252" rx="26" fill="#a74646" stroke="#7d3836" stroke-width="5"/>
      <rect x="311" y="19" width="251" height="230" rx="20" fill="#d96250" stroke="#fff4c6" stroke-width="4"/>
      ${repeat(2,i=>at(i?567:302,38,`<path d="M0 0V191" stroke="#f8de9b" stroke-width="5" stroke-dasharray="11 8"/>`))}
      ${repeat(4,i=>at(36+i*64,266,'<path d="M0-26L25-13L0 0" fill="none" stroke="#b5e07e" stroke-width="7"/>'))}`;
  }

  function desert(){
    const palm=`<path d="M-13 0Q3-56-11-120L6-124L14 0Z" fill="#a66042"/>
      ${repeat(6,j=>at(0,-12-j*18,'<path d="M-8 0H9" stroke="#e69b58" stroke-width="5"/>'))}
      <path d="M0-117Q-42-120-66-78Q-52-143-11-131Q-35-147-82-136Q-37-179-4-141Q-29-192 21-184Q-1-156 2-141Q41-180 74-143Q43-149 13-129Q61-132 62-83Q37-123 0-117" fill="#26806b" stroke="#286053" stroke-width="3"/>
      <circle cy="-120" r="10" fill="#87533e"/>`;
    return `${sky}<circle cx="501" cy="58" r="52" fill="#fff4bf" opacity=".45"/>
      <circle cx="501" cy="58" r="38" fill="#fff7c8"/>
      <path d="M0 149L128 48L290 161L487 77L720 139V280H0Z" fill="#e9a15f"/>
      <path d="M128 48L164 148L290 161M487 77L514 158L720 139" fill="#d0835d"/>
      <path d="M0 127Q151 102 359 168Q558 100 720 130V280H0Z" fill="#ffe19c"/>
      <path d="M0 159Q126 134 342 194Q531 140 720 170V280H0Z" fill="#f2b86b"/>
      ${at(53,195,palm,.88)}${at(692,201,palm,.91)}
      <path d="M0 215Q285 165 720 202V280H0Z" fill="#ffd88b"/>
      ${repeat(34,j=>at(11+j*103%701,210+j*61%70,'<ellipse rx="4.5" ry="1.8" fill="#cb8649" opacity=".53"/>'))}`;
  }

  function vines(){
    const leaf=`<path d="M0 0Q-24-4-22-26L-11-21L-5-33L0-26L10-36L14-21L25-22Q23-4 0 0" fill="#88c541" stroke="#41773f" stroke-width="2.5"/>
      <path d="M0-2L6-24M0-8L-10-16M2-11L14-16" stroke="#4c9136" stroke-width="2" fill="none"/>`;
    return `${sky}
      <path d="M0 130Q140 28 374 139Q554 53 720 104V280H0Z" fill="#a7d277"/>
      <path d="M0 160Q172 123 350 172Q632 92 720 146V280H0Z" fill="#7eb467"/>
      <path d="M0 179Q148 144 456 213Q618 159 720 170V280H0Z" fill="#c8de73"/>
      ${repeat(2,j=>at(j?567:305,19,`<rect x="-8" width="16" height="238" rx="5" fill="#b27542" stroke="#844737" stroke-width="3"/>
        <path d="M4 224Q-27 201-2 170Q25 140 0 110Q-27 83 0 51Q19 21 0 0" fill="none" stroke="#477b38" stroke-width="5"/>
        ${repeat(4,i=>at(i%2?3:-4,49+49*i,`<g transform="rotate(${(i%2?56:-56)})">${leaf}</g>`,.69))}`))}
      <path d="M40-15Q287 32 427 24Q533 8 745 55" fill="none" stroke="#508040" stroke-width="13"/>
      ${repeat(16,i=>at(44+i*47,2+i*2.3,`<g transform="rotate(${i%2?139:205})">${leaf}</g>`,.58+(i%3)*.19))}
      <path d="M0 245Q380 212 720 232V280H0Z" fill="#e4cf86"/>`;
  }

  function jewellery(){
    return `${sky}
      ${repeat(54,i=>at(11+i*79%703,3+i*51%247,gleam,.22+i%4*.11))}
      <path d="M0 224Q259 164 720 213V280H0Z" fill="#372c5c"/>
      <path d="M0 240Q274 196 720 239V280H0Z" fill="#5a4989"/>
      <rect x="301" y="9" width="272" height="249" rx="41" fill="#3a3263" stroke="#c57a44" stroke-width="7"/>
      <rect x="308" y="15" width="258" height="234" rx="36" fill="#252553" stroke="#ffdc8b" stroke-width="4"/>
      <path d="M437 21L559 133L437 244L314 133Z" fill="#363067" stroke="#695096" stroke-width="3"/>
      ${repeat(4,i=>at(i%2?538:335,i>1?220:44,`<g transform="rotate(45)"><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#854a5b" stroke="#f7bd70" stroke-width="3"/>${gleam}</g>`))}
      <path d="M386 252H488L505 269H369Z" fill="#e8ac60" stroke="#865048" stroke-width="3"/>`;
  }

  function peaks(){
    const mountain=`<path d="M-178 183L-99 95L-78 87L0 0L102 101L188 184Z" fill="#6892bc"/>
      <path d="M0 0L27 92L40 149L188 184Z" fill="#456b96"/>
      <path d="M-78 87L0 0L92 91L38 65L18 84L-5 52L-23 73L-40 63Z" fill="#f2f8fc"/>`;
    return `${sky}${at(91,9,mountain,1.08)}${at(657,2,mountain,.86)}
      <path d="M0 134Q90 95 218 151Q368 73 720 134V280H0Z" fill="#508f90"/>
      <path d="M0 205Q175 170 339 82Q452 31 629 113L720 131V280H0Z" fill="#8ab981"/>
      <path d="M0 223Q160 178 325 210Q536 214 720 133V280H0Z" fill="#c3d784"/>
      <path d="M0 225L122 245L303 228L510 267L720 215V280H0Z" fill="#e8f7fc"/>
      ${repeat(4,i=>at(20+i*199,240+i%2*10,'<path d="M-22 0L-12-15L4-18L19 0Z" fill="#7e9db8"/><path d="M-13-14L4-20L11-9L-10-8Z" fill="#efffea"/>'))}`;
  }

  function laboratory(){
    const tube = color=>`<path d="M-13-61V-22L-34 10Q-39 22-24 22H24Q39 22 34 10L13-22V-61Z" fill="#dcfff8" stroke="#355974" stroke-width="4"/>
      <path d="M-14-10L-30 13Q-31 18-23 18H23Q30 18 30 13L15-10Z" fill="${color}"/>
      <path d="M-18-61H18" stroke="#89e4dc" stroke-width="7"/>
      ${repeat(3,i=>at(i%2?5:-6,-34-i*23,`<circle r="4.5" fill="${color}" stroke="#ebffed" stroke-width="1.5"/>`))}`;
    return `${sky}
      ${repeat(9,i=>at(i*88,0,'<path d="M0 0V203" stroke="#618594" stroke-width="3"/>'))}
      <path d="M0 123H720" stroke="#365368" stroke-width="15"/>
      ${at(23,93,tube('#42d59a'),.88)}${at(176,91,tube('#fb9171'))}${at(669,95,tube('#c382f8'))}
      <rect y="189" width="720" height="91" fill="#456683"/>
      <path d="M0 195H720M0 259H720" stroke="#83c6c7" stroke-width="5"/>
      <rect x="294" y="8" width="284" height="253" rx="27" fill="#63bcb3" stroke="#20465f" stroke-width="6"/>
      <rect x="307" y="20" width="259" height="229" rx="16" fill="#142e4b" stroke="#b7ece0" stroke-width="3"/>
      ${repeat(2,i=>repeat(6,j=>at(i?574:299,32+j*41,'<circle r="3.5" fill="#bcffee"/>')))}`;
  }
  function river(){
    const wheel=`<g stroke="#8d5134" fill="none"><circle r="42" stroke-width="9"/>
      ${repeat(8,i=>`<path transform="rotate(${i*45})" d="M0 0V-40H-9H9" stroke-width="5"/>`)}
      <circle r="11" fill="#d48f49" stroke-width="3"/></g>`;
    return `${sky}<circle cx="412" cy="49" r="33" fill="#fff6b4"/>
      <path d="M0 109Q130 43 246 94Q390 30 526 97Q654 43 720 100V280H0Z" fill="#67b09a"/>
      <path d="M0 162Q200 72 418 99Q624 64 720 139V280H0Z" fill="#99cd68"/>
      <path d="M437 79Q597 72 720 156V280H0V221Q268 187 437 79Z" fill="#6acdd4"/>
      ${repeat(32,i=>at(150+i*131%570,133+i*23%144,'<path d="M-14 0Q-7-6 0 0Q7-6 14 0" fill="none" stroke="#c2f8ec" stroke-width="3" opacity=".73"/>'))}
      <path d="M0 264Q143 202 320 221L425 280H0ZM720 191Q602 182 496 280H720Z" fill="#afd569"/>
      ${at(95,123,wheel,.98)}${at(696,107,wheel,.83)}`;
  }
  function carnival(){
    const tent=`<path d="M-66 0V-72L0-159L66-72V0Z" fill="#fff4ca" stroke="#ad4750" stroke-width="3"/>
      <path d="M-42 0V-72L0-159L-14-72V0ZM42 0V-72L0-159L14-72V0Z" fill="#df4461"/>
      <path d="M0-156V-189L39-175Z" fill="#ffbb38" stroke="#9c3f3c" stroke-width="3"/>
      <path d="M-68-72H68" stroke="#f6b842" stroke-width="9"/>`;
    return `${sky}${at(64,177,tent)}${at(654,180,tent,.76)}
      <path d="M0 170Q221 123 445 186Q611 136 720 160V280H0Z" fill="#72bd89"/>
      <path d="M0 219Q296 159 720 211V280H0Z" fill="#fecb88"/>
      <rect x="296" y="10" width="285" height="252" rx="14" fill="#734360" stroke="#913848" stroke-width="5"/>
      <rect x="308" y="19" width="259" height="230" rx="12" fill="#c64e61" stroke="#ffc24b" stroke-width="5"/>
      ${repeat(2,i=>repeat(12,j=>at(310+j*23,17+i*235,'<circle r="5.2" fill="#fff3a5"/>')))}
      ${repeat(2,i=>at(i?570:302,32,'<path d="M0 0V200" stroke="#fff5c7" stroke-width="7" stroke-dasharray="13 9"/>'))}`;
  }
  function beadShop(){
    return `${sky}${repeat(6,i=>at(38+i*137,0,`<path d="M0 0V112" stroke="#f6cd75" stroke-width="3"/>
      ${repeat(5,j=>at(0,20+j*21,`<circle r="8" fill="${['#d07ac0','#75d3dd','#ffe798'][(i+j)%3]}" stroke="#8b4a6d" stroke-width="2"/>`))}`))}
      <path d="M0 186Q207 142 720 177V280H0Z" fill="#543a68"/>
      <path d="M0 236Q223 206 720 240V280H0Z" fill="#814875"/>
      <path d="M0 0Q192 65 332 0M564 0Q639 58 720 0" fill="none" stroke="#c48388" stroke-width="22"/>
      <rect x="296" y="10" width="282" height="247" rx="62" fill="#6f3a65" stroke="#ffcf87" stroke-width="6"/>
      <rect x="304" y="18" width="266" height="231" rx="54" fill="#3f2c53" stroke="#c28d7f" stroke-width="2"/>
      ${repeat(2,i=>at(437,i?252:16,gleam,1.25))}`;
  }
  function bookshop(){
    const books=['#ca5451','#5baeb8','#db9953','#85a455','#b25f85'];
    return `${sky}
      ${repeat(3,r=>at(0,68+r*67,`${repeat(32,c=>at(c*23,0,`<rect x="1" y="-${43+c*7%19}" width="21" height="61" rx="3" fill="${books[(r+c)%5]}" stroke="#774442" stroke-width="2"/>
        <path d="M4-30H20M4-23H20" stroke="#fbd38d" stroke-width="2"/>`))}
        <path d="M0 2H720" stroke="#8b5342" stroke-width="12"/>`))}
      <rect y="201" width="720" height="79" fill="#e19e64"/>
      <path d="M0 211H720M0 265H720" stroke="#efbd73" stroke-width="7"/>
      <rect x="294" y="7" width="286" height="254" rx="6" fill="#955135" stroke="#5e3642" stroke-width="4"/>
      <rect x="310" y="22" width="254" height="225" rx="4" fill="#563649" stroke="#e99e62" stroke-width="4"/>
      <rect x="285" y="5" width="303" height="16" rx="5" fill="#f7b568" stroke="#743935" stroke-width="4"/>`;
  }

  function school(){
    return `${sky}<path d="M0 136Q163 96 247 144Q596 86 720 123V280H0Z" fill="#9acd67"/>
      <path d="M0 163H218V83H0" fill="#f3c168"/>
      <path d="M-21 86L86 25L243 86Z" fill="#ce525c" stroke="#823339" stroke-width="4"/>
      ${repeat(4,i=>at(17+i*51,98,'<rect width="30" height="38" rx="7" fill="#568ba1" stroke="#fff6df" stroke-width="4"/><path d="M15 0V38M0 21H30" stroke="#fff6df" stroke-width="3"/>'))}
      <path d="M0 222Q121 153 354 226Q560 169 720 216V280H0Z" fill="#ecd08c"/>
      ${repeat(18,i=>at(i*42,14+Math.cos(i*.61)*11,`<path d="M0 0H42L20 30Z" fill="${['#ff8266','#eff681','#4abaa2'][i%3]}"/>`))}
      ${repeat(2,i=>at(i?544:324,187,'<path d="M0 0V77" stroke="#774323" stroke-width="16"/>'))}
      <rect x="299" y="12" width="276" height="231" rx="22" fill="#f5ac68" stroke="#8a482e" stroke-width="5"/>
      <rect x="310" y="23" width="254" height="210" rx="12" fill="#266965" stroke="#ffdf95" stroke-width="3"/>
      ${repeat(3,i=>at(345+i*63,241,`<rect width="47" height="8" rx="3" fill="${['#fff4d7','#ffabce','#83d5e2'][i]}"/>`))}`;
  }

  function choir(){
    const pipes=repeat(6,i=>at(i*29,200,`<rect x="-11" y="-${184-i*17}" width="22" height="200" rx="10" fill="#ffc468" stroke="#703d48" stroke-width="3"/>
      <path d="M-5-${177-i*17}V-9" stroke="#ffe99b" stroke-width="3"/><ellipse cy="-${169-i*17}" rx="6" ry="8" fill="#9e553d"/>`));
    return `${sky}${at(6,0,pipes)}${at(574,0,pipes)}
      <rect y="179" width="720" height="101" fill="#603555"/>
      ${repeat(24,i=>at(i*30,242,`<rect width="28" height="38" rx="3" fill="#fff2d8"/>
        ${i%7===2||i%7===6?'':'<rect x="20" width="16" height="23" rx="2" fill="#302544"/>'}`))}
      <path d="M293 248Q336 203 358 135H517Q554 229 578 248Z" fill="#9e5f49"/>
      <rect x="295" y="16" width="284" height="229" rx="23" fill="#4b2b55" stroke="#d38752" stroke-width="5"/>
      <rect x="303" y="24" width="268" height="214" rx="16" fill="#fff0d0" stroke="#ffca75" stroke-width="3"/>`;
  }

  function garden(){
    const posy=`<path d="M0 46V4M0 42L-15 35M0 28L10 21" stroke="#277348" stroke-width="5"/>
      ${repeat(6,i=>`<ellipse transform="rotate(${i*60})" cy="-9" rx="6" ry="9" fill="#ffd158"/>`)}
      <circle r="7" fill="#924f37"/>`;
    return `${sky}
      <path d="M0 101Q94 51 206 109Q400 36 543 111Q685 34 720 78V280H0Z" fill="#59a975"/>
      <path d="M0 165Q246 106 536 169Q660 136 720 160V280H0Z" fill="#a9d66f"/>
      ${repeat(17,i=>at(9+i*44,78+i*13%43,posy,.6+i%4*.21))}
      <path d="M0 194Q95 136 338 207L720 181V280H0Z" fill="#e9cc87"/>
      <path d="M0 242Q355 196 720 239V280H0Z" fill="#89be63"/>
      <rect x="304" y="13" width="266" height="244" rx="23" fill="#8fba61" stroke="#417a44" stroke-width="5"/>
      ${repeat(9,i=>at(24+i*88,242+i%2*8,posy,.58))}`;
  }

  function puppets(){
    const side=`<path d="M0 0H145Q116 56 38 110Q114 169 147 280H0Z" fill="#bd2955"/>
      <path d="M74 0Q76 41 15 92Q53 21 44 0M30 130Q79 186 77 280H26Z" fill="#e85b6a"/>
      <path d="M0 98L66 111" stroke="#ffcc57" stroke-width="10"/>`;
    return `${sky}<rect y="192" width="720" height="88" fill="#7b435a"/>
      ${side}<g transform="translate(720) scale(-1 1)">${side}</g>
      <rect x="294" y="6" width="286" height="247" rx="16" fill="#b57743" stroke="#59264c" stroke-width="5"/>
      <rect x="307" y="19" width="260" height="219" rx="9" fill="#271f48" stroke="#ffcf5e" stroke-width="4"/>
      ${repeat(2,i=>at(i?562:312,0,`<path d="M0 22V232" stroke="#9e3550" stroke-width="8"/>
        ${repeat(8,j=>at(i?11:-11,32+j*27,'<circle r="4.4" fill="#fff1a5"/>'))}`))}
      <path d="M286 248H587L571 271H301Z" fill="#a13056" stroke="#f7b14e" stroke-width="3"/>
      <path d="M321 180Q385 89 457 190Q483 153 553 172L553 230H321Z" fill="#383269"/>
      <path d="M406 58Q398 90 429 96A22 22 0 1 1 406 58" fill="#ada1d8"/>`;
  }

  function meadow(){
    return `${sky}
      <path d="M0 152Q163 72 306 154Q509 88 720 132V280H0Z" fill="#87bf81"/>
      <path d="M0 167Q326 105 720 196V280H0Z" fill="#b8da70"/>
      ${repeat(19,i=>at(i*42,244+i*17%34,`<path d="M-11 0Q-18-17-8-25Q0-28 0-12Q14-27 17-17L6 0" fill="#5aa355"/>
        <path d="M0-10V-32" stroke="#437d39" stroke-width="4"/>
        <path d="M-12-49L-4-41L0-50L5-42L13-48Q13-19 0-24Q-14-24-12-49" fill="${['#e36385','#ffa84e','#a66aca'][i%3]}"/>`,.5+i%4*.16))}
      <circle cx="437" cy="134" r="131" fill="#fff6ce" stroke="#dcb66d" stroke-width="5"/>
      <circle cx="437" cy="134" r="121" fill="none" stroke="#e5a978" stroke-width="3" stroke-dasharray="4 7"/>
      ${at(437,134,`${repeat(2,i=>`<g transform="scale(${i?1:-1} 1)">
        <path d="M0-11Q111-187 121-61Q121-16 90 0Q131 82 88 103Q49 124 0 13Z" fill="#f5b9ae" stroke="#cc7b83" stroke-width="3"/>
        <path d="M0-12Q31-62 54-67M0 13Q54 82 90 89M0 0L90 0" fill="none" stroke="#e18f8c" stroke-width="3"/>
        <path d="M0-4Q10-56 36-61" fill="none" stroke="#744767" stroke-width="3"/>
        <circle cx="36" cy="-61" r="5" fill="#744767"/></g>`)}
        <ellipse ry="41" rx="6" fill="#744767"/>`)}`;
  }

  function gallery(){
    const painting=`<rect x="-64" y="-55" width="128" height="110" rx="4" fill="#f6c568" stroke="#7e4638" stroke-width="7"/>
      <rect x="-55" y="-46" width="110" height="92" fill="#ffe5bb"/>
      <circle cx="-12" cy="-17" r="22" fill="#f99266"/>
      <path d="M-55 15L-28-9L-4 7L19-20L55 21V46H-55Z" fill="#418b83"/>`;
    return `${sky}
      ${repeat(14,i=>at(16+i*53,0,'<path d="M0 0V226" stroke="#9ad7bc" opacity=".22" stroke-width="5"/>'))}
      ${at(67,70,painting,.76)}${at(211,77,painting,.68)}${at(667,76,painting,.77)}
      <rect y="176" width="720" height="104" fill="#b3704d"/>
      <path d="M0 179H720M0 207H720M0 262H720" stroke="#8e533e" stroke-width="6"/>
      <path d="M0 172H720" stroke="#ffe295" stroke-width="8"/>
      <path d="M218 280L312 196H569L669 280" fill="#893c4b" stroke="#eda956" stroke-width="5"/>
      <path d="M431-5L303 204H571L444-5" fill="#fff6c3" opacity=".21"/>
      <path d="M355 76L437 11L517 76" stroke="#774437" stroke-width="4" fill="none"/>
      <circle cx="437" cy="11" r="7" fill="#fbd87a"/>`;
  }
  const landscape=`<rect x="-107" y="-107" width="214" height="214" rx="6" fill="#b87931" stroke="#713f2d" stroke-width="5"/>
    <rect x="-99" y="-99" width="198" height="198" fill="#ffdda1" stroke="#ffed96" stroke-width="6"/>
    <rect x="-73" y="-73" width="146" height="146" fill="#de8778"/>
    <circle cx="-12" cy="-11" r="26" fill="#ffec90"/>
    <path d="M-73 11L-49-17L-9 19L44-27L73-9V73H-73Z" fill="#755377"/>
    <path d="M-73 10H73V73H-73Z" fill="#5aabbb"/>
    <path d="M-69 20H4M16 47H68M-42 39H-6" stroke="#9fe6d5" stroke-width="5" stroke-linecap="round"/>
    <path d="M13 11V-19L30 11ZM8 10V-7L-4 10Z" fill="#fff5d9"/>
    <path d="M-9 16H34L26 25H0Z" fill="#763e45"/>`;

  function plaza(){
    const fountain=`<path d="M0 35V-39M-46-5Q-40-63 0-35Q40-63 46-5" stroke="#8ceafa" stroke-width="6" fill="none"/>
      <path d="M-48-10H48Q40 11 10 15V47H-10V15Q-45 8-48-10Z" fill="#ffe8be" stroke="#95614c" stroke-width="3"/>
      <path d="M-60 38H60L47 61H-47Z" fill="#e6955b" stroke="#995c3d" stroke-width="3"/>`;
    return `${sky}
      <path d="M0 100Q203 27 440 142Q599 64 720 93V280H0Z" fill="#68b78a"/>
      <rect y="146" width="720" height="134" fill="#efca91"/>
      ${repeat(8,i=>at(15+i*108,145,'<path d="M0 0L-48 135" stroke="#dca96d" stroke-width="4"/>'))}
      <path d="M0 188H720M0 231H720" stroke="#dca96d" stroke-width="4"/>
      ${at(73,112,fountain,.89)}${at(661,114,fountain,.83)}
      <rect x="302" y="3" width="270" height="264" rx="51" fill="#f5c582" stroke="#995742" stroke-width="5"/>
      <rect x="312" y="12" width="250" height="245" rx="46" fill="#3697ac" stroke="#fff2c9" stroke-width="5"/>
      ${repeat(4,i=>at(437,134,`<circle r="${32+i*28}" fill="none" stroke="#a8f4ea" stroke-width="3.5" opacity=".65" stroke-dasharray="25 9"/>`))}
      ${repeat(4,i=>at(i%2?536:337,i>1?231:38,'<path d="M0 0L-6 14Q-7 28 3 24Q13 21 0 0" fill="#c6fbff" stroke="#328ead" stroke-width="2"/>'))}`;
  }

  function sewing(){
    const reel=i=>`<rect x="-21" y="-33" width="42" height="65" fill="${['#e97487','#f7cb72','#659ada'][i%3]}" stroke="#63334e" stroke-width="3"/>
      <path d="M-26-32H26M-26 32H26" stroke-linecap="round" stroke-width="10" stroke="#965732"/>
      ${repeat(6,j=>at(0,j*8-19,'<path d="M-20 0L20-5" stroke="#fff8ec" stroke-width="2" opacity=".6"/>'))}`;
    return `${sky}
      ${repeat(8,i=>at(i*108,0,'<path d="M0 0V184" stroke="#ffccbf" opacity=".47" stroke-width="54"/>'))}
      ${repeat(12,i=>at(26+i*62,88,reel(i),.9))}
      <path d="M0 122H720" stroke="#975049" stroke-width="12"/>
      <rect y="181" width="720" height="99" fill="#efb679"/>
      <path d="M0 187H720M0 266H720" stroke="#b56a48" stroke-width="6"/>
      <path d="M305 18Q439 4 564 18V246Q444 268 305 246Z" fill="#fff1cc" stroke="#9a5756" stroke-width="5"/>
      <rect x="315" y="25" width="244" height="217" rx="9" fill="#ebd59d" stroke="#9a5756" stroke-dasharray="4 5" stroke-width="2"/>
      ${repeat(4,i=>at(i%2?562:311,i>1?244:23,'<circle r="10" fill="#e5876d" stroke="#ad5549" stroke-width="2"/><circle cx="-3" r="2" fill="#913e49"/><circle cx="3" r="2" fill="#913e49"/>'))}`;
  }

  function observatory(){
    return `${sky}
      <path d="M0 0Q150 62 344 29Q500 73 720 24V89Q593 137 419 99Q184 36 0 107Z" fill="#5acaca" opacity=".20"/>
      <path d="M0 68Q93 23 278 75Q507 125 720 48" stroke="#b7f1d1" opacity=".19" fill="none" stroke-width="10"/>
      <path d="M588 21Q574 55 603 63A26 26 0 1 1 588 21" fill="#ffeba0"/>
      <path d="M0 224L82 108L226 222L336 151L471 233L628 117L720 191V280H0Z" fill="#3b467e"/>
      <path d="M50 149L82 108L129 153L94 143L82 153L72 136ZM582 151L628 117L676 158L643 143L632 157L610 140Z" fill="#7c94c8"/>
      <rect y="203" width="720" height="77" fill="#355d94"/>
      ${repeat(28,i=>at(32+i*97%661,214+i*47%65,'<path d="M-15 0H15" stroke="#72b0d0" opacity=".55" stroke-width="2.5" stroke-linecap="round"/>'))}
      <path d="M0 192L175 191L315 280H0ZM720 162L645 191L541 280H720Z" fill="#242c53"/>
      ${repeat(4,i=>at(i%2?712-i*9:i*11,202,'<path d="M-11 0L-5-23L-11-23L0-62L11-23L5-23L11 0" fill="#191d44"/>',1+i%2*.57))}`;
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
    },
    p6:{
      backdrop:track, sky:['#8cdfef','#ffeeb3'], accent:'#fbe557', numbered:true,
      hat:'<path d="M-61-41Q-2-65 61-41V-18Q0-42-61-18Z" fill="#ef4e4f"/><path d="M-59-28Q0-51 59-28" fill="none" stroke="#fff6d4" stroke-width="6"/>',
      rail:'<path d="M-118 17H118" stroke="#ffeab9" stroke-width="2.6" stroke-dasharray="10 4"/>',
      stamp:name=>`<path d="M-13-15H19L13 13H-19Z" fill="#fff2bd" stroke="#932f39" stroke-width="2.5"/>
        <path d="M-13-11H18M-17 10H13" stroke="#ffce6d" stroke-width="2"/>${number(name,6)}`
    },
    p7:{
      backdrop:desert, sky:['#74ced7','#ffebb6'], accent:'#ffbd4c', capacity:[5,9], pitch:[44,35],
      hat:'<path d="M-55-32Q-58-86 1-86Q59-86 55-32Z" fill="#ebbc6e"/><path d="M-56-55H56V-33H-56Z" fill="#aa6341"/><path d="M-79-34Q0-58 79-34Q69-19 2-24Q-62-19-79-34" fill="#ffdd91"/>',
      under:'<ellipse rx="125" ry="9" fill="#8f4934" opacity=".38"/>',
      stamp:()=>`<rect x="-21" y="-16" width="42" height="32" rx="3" fill="#e69837" stroke="#7f452e" stroke-width="2.5"/>
        <path d="M-19-14H19V10H-19Z" fill="#ffd65b"/><path d="M-17 8V-11H15" fill="none" stroke="#fff8ad" stroke-width="3"/>
        ${at(0,-1,star,.91)}`
    },
    p8:{
      backdrop:vines, sky:['#7edfe8','#fff6c5'], accent:'#a687fb', capacity:[5,9], pitch:[36,34],
      hat:`<path d="M-78-41L-49-51Q-49-80-6-79Q38-85 50-54L81-45L62-30Q0-44-64-29Z" fill="#efc36e"/>
        <path d="M-48-53Q0-67 52-52" fill="none" stroke="#6e9438" stroke-width="10"/>
        <path d="M27-61Q38-98 60-80Q52-59 27-61" fill="#92c651"/>`,
      over:`<path d="M0 3Q-22-24 10-40" stroke="#775237" stroke-width="8" fill="none"/>
        <path d="M0-5Q-43-3-57-30Q-22-42 0-5M-5-12Q29-47 49-20Q26-3-5-12" fill="#55a952" stroke="#326b3e" stroke-width="3"/>`,
      stamp:()=>`<circle r="16" fill="#723cb5" stroke="#482365" stroke-width="2.5"/>
        <ellipse cx="-2" cy="-4" rx="12" ry="10" fill="#ad77e5"/>
        <ellipse cx="-6" cy="-7" rx="5" ry="3" fill="#f6ccff"/><circle cx="6" cy="6" r="3.5" fill="#8d58d5"/>`
    },
    p9:{
      backdrop:jewellery, sky:['#3f326b','#bd759b'], accent:'#5be6f4', capacity:[10,9], pitch:[42,38],
      hat:`<path d="M-44-44L-51-75L-29-65L-2-95L22-65L48-77L41-43Q0-54-44-44Z" fill="#ffcb51"/>
        <path d="M-15-65L0-81L14-65L0-54Z" fill="#5fdef7"/>`,
      stamp:()=>`<path d="M-19-4L-11-15H11L19-4L0 16Z" fill="#54c9f4" stroke="#d2faff" stroke-width="2.2"/>
        <path d="M-18-4H-7L0 14ZM18-4H7L0 14Z" fill="#5375e2"/>
        <path d="M-8-4L0-14L8-4L0 14Z" fill="#a2fffa"/><path d="M-11-12H-2L-8-5H-15Z" fill="white"/>`
    },
    p10:{
      backdrop:peaks, sky:['#89cee9','#e4effe'], accent:'#497b50', capacity:[9,5], pitch:[42,38],
      hat:'<path d="M-55-36Q-56-86 0-86Q58-83 55-36" fill="#c5444d"/><circle cy="-87" r="15" fill="#ffefbf"/><path d="M-59-52Q-8-69 58-51V-32Q0-47-59-32Z" fill="#ffcf77"/>',
      stamp:()=>`<path d="M-4 11V17H4V11" fill="#945130" stroke="#613722" stroke-width="2"/>
        <path d="M-16 12L-9 3L-14 3L-6-6H-9L0-17L10-6H7L13 3H9L16 12Z" fill="#278053" stroke="#154f3e" stroke-width="2"/>
        <path d="M0-14L6-7L0-9L-6-6ZM-10 4L-2 7L8 4L4 9H-5Z" fill="#dcffdc"/>`
    },
    p11:{
      backdrop:laboratory, sky:['#447a99','#c6f1ea'], accent:'#ffd858', numbered:true,
      hat:`<path d="M-67-36Q-8-69 67-36" fill="none" stroke-width="10"/>
        ${repeat(2,i=>at(i?23:-23,-50,'<circle r="22" fill="#24a8b3"/><circle r="15" fill="#bcf1ff"/><path d="M-8 0L0-8" stroke="white"/>'))}`,
      rail:'<path d="M-120 0H120" stroke="#468d9b" stroke-width="3"/><circle cx="-122" r="4" fill="#b0ffff"/><circle cx="122" r="4" fill="#b0ffff"/>',
      tone:symbol=>symbol==='1'?'#ffdc49':'#96acbd',
      stamp:name=>`<circle r="19" fill="currentColor" opacity=".28"/>
        <rect x="-8" y="9" width="16" height="9" rx="3" fill="#7695a6" stroke="#192535" stroke-width="2"/>
        <circle cy="-2" r="14.5" fill="currentColor" stroke="#e9f4f8" stroke-width="1.7"/>
        <path d="M-10-6Q-8-12-2-12" stroke="#ffffed" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        ${number(name,5)}`
    },
    p12:{
      backdrop:river, sky:['#8bdaf2','#ffffda'], accent:'#ffce68', numbered:true,
      capacity:[5,10],pitch:[24,34],gripWidth:.57,
      hat:'<path d="M-57-39Q-70-84-21-77Q0-92 22-77Q73-86 57-39Z" fill="#fff7d2"/><path d="M-56-51H56Q40-23 0-31Q-42-23-56-51Z" fill="#2a6b8c"/><circle cy="-64" r="8" fill="#ffcc4b"/>',
      tone:(_,n,c)=>c<n?'#fd9565':'#47c5d9',
      under:'<rect x="-122" y="-2" width="244" height="8" rx="3" fill="#87594c" stroke="#64443e" stroke-width="2"/>',
      stamp:name=>`<rect x="-11" y="-16" width="22" height="32" rx="3" fill="currentColor" stroke="#663a42" stroke-width="2"/>
        <rect x="-8" y="-10" width="16" height="21" rx="5" fill="#fff6d4"/>
        <path d="M-8-13H8M-8 13H8" stroke="#fff5ce" stroke-width="2"/>${number(name,7)}`
    },
    p13:{
      backdrop:carnival, sky:['#71dbe8','#ffe7b1'], accent:'#ffc950', numbered:true,
      hat:`<path d="M-45-32L-55-96H55L45-32Z" fill="#673968"/><path d="M-47-53H47V-34H-47Z" fill="#f45364"/>
        <rect x="-66" y="-43" width="132" height="12" rx="6" fill="#803868"/>${at(0,-67,star,1.35)}`,
      stamp:name=>`<path d="M-20-14H20V-5Q12 0 20 5V14H-20V5Q-12 0-20-5Z" fill="#ffdf7d" stroke="#72373d" stroke-width="2"/>
        <rect x="-14" y="-11" width="28" height="22" rx="3" fill="#fff5c6" stroke="#dc8741" stroke-dasharray="3 3"/>
        ${number(name,7)}`
    },
    p14:{
      backdrop:beadShop, sky:['#a371b4','#eaa98b'], accent:'#edabec', numbered:true,
      hat:`<path d="M-56-33Q0-65 59-33" stroke="#fff4ac" fill="none" stroke-width="8"/>
        ${repeat(5,i=>at(i*20-40,-49+(i-2)**2*2,'<circle r="10" fill="#ed89b4"/>'))}${at(0,-52,star,1.24)}`,
      rail:'<path d="M-121-9Q-106 0-93 0H93Q106 0 121-9" stroke="#f2bd68" fill="none" stroke-width="3"/><circle cx="-119" cy="-8" r="5" fill="#ffec87"/><circle cx="119" cy="-8" r="5" fill="#ffec87"/>',
      tone:(_,n,c)=>['#fd97b1','#70ddd5','#b693f7','#f9bc5c','#82c2fc'][c],
      stamp:name=>`<circle r="17" fill="currentColor" stroke="#432449" stroke-width="2"/>
        <circle r="11.5" fill="#fff6e6"/><path d="M-13-6L-7-12" stroke="#fff7e6" stroke-linecap="round" stroke-width="3"/>
        ${number(name,7)}`
    },
    p15:{
      backdrop:bookshop, sky:['#ffe0aa','#8d4842'], accent:'#97eeb5', numbered:true,
      hat:`<path d="M-56-44Q-59-87 5-80Q53-94 67-57L42-41Z" fill="#368577"/>
        <path d="M-58-45Q0-65 59-45V-34Q0-52-58-34Z" fill="#215b61"/>
        <circle cy="-81" r="10" fill="#fed380"/>`,
      rail:'<rect x="-126" y="15" width="252" height="5" rx="1" fill="#f7c578" stroke="#a4603b" stroke-width="1.4"/>',
      tone:(_,n,c)=>['#ea6d6a','#6897e3','#36be96','#cf74bc','#ffb95f'][c],
      stamp:name=>`<rect x="-15" y="-16" width="30" height="32" rx="3" fill="currentColor" stroke="#432449" stroke-width="2"/>
        <path d="M-10-14V14M-7-13H12M-7 13H12" stroke="#ffe69d" stroke-width="1.7"/>
        <rect x="-7" y="-10" width="19" height="21" rx="3" fill="#ffeec9"/>${at(2,0,number(name,7))}`
    },
    p16:{
      backdrop:school, sky:['#7cd4ec','#ffffc5'], accent:'#ffd65f', numbered:true,
      hat:`<path d="M-45-58H45V-36Q0-44-45-36Z" fill="#285e67"/>
        <path d="M-75-61L1-84L75-61L0-41Z" fill="#226673"/>
        <path d="M0-64L-62-57V-26" fill="none" stroke="#fdca51"/><circle cx="-62" cy="-25" r="6" fill="#ffe482"/>`,
      tone:(_,n,c,r)=>['#fc7869','#8dbaff','#ffc045','#d680f1','#51d4c8'][r],
      stamp:name=>`<path d="M-9 2L-17 17L-7 14L-2 18L3 2L8 18L12 14L19 17L10 3Z" fill="currentColor" stroke="#632b32" stroke-width="1.8"/>
        <circle cy="-3" r="15" fill="currentColor" stroke="#fef2be" stroke-width="2"/>
        <circle cy="-3" r="11.5" fill="#fff3ce"/>${number(name,4)}`
    },
    p17:{
      backdrop:choir, sky:['#77569a','#bd8475'], accent:'#fff3ca', numbered:true,
      capacity:[5,9],pitch:[26,38],gripWidth:.63,
      hat:'<path d="M-52-43Q-68-81-6-80Q26-93 55-54L53-41Z" fill="#25365e"/><path d="M-56-50Q0-65 55-48V-36Q0-50-56-36Z" fill="#f9ca58"/>',
      rail:repeat(5,i=>`<path d="M-122 ${i*4-8}H122" stroke="#ae7a76" stroke-width="1.2"/>`),
      tone:symbol=>({A:'#d8565f',B:'#378eaa',C:'#8f6fc7',D:'#36ae8a',E:'#e99b55'}[symbol]??'#5c85b6'),
      stamp:name=>`<circle cy="-11" r="7.5" fill="#ffcb97" stroke="#56373d" stroke-width="1.5"/>
        <path d="M-7-13Q-4-24 7-13Q2-15-1-13Q-6-10-7-13" fill="#61363e"/>
        <circle cx="-3" cy="-12" r="1.1" fill="#442634"/><circle cx="3" cy="-12" r="1.1" fill="#442634"/>
        <ellipse cy="-8" rx="1.6" ry="2.1" fill="#933447"/>
        <rect x="-11" y="-5" width="22" height="23" rx="6" fill="currentColor" stroke="#4d3658" stroke-width="1.8"/>
        <rect x="-8" y="-3" width="16" height="19" rx="4" fill="#fff5cf"/>
        ${at(0,7,number(name,6),.91)}`
    },
    p18:{
      backdrop:garden, sky:['#8fdef5','#fffacc'], accent:'#7bc751', numbered:true,
      hat:`<path d="M-60-38Q-64-78 0-78Q55-78 60-38" fill="#d8ac54"/>
        <path d="M-76-36Q0-66 76-36L56-26Q0-40-56-26Z" fill="#ffdb7f"/>
        ${at(-33,-58,'<path d="M0 0Q-33-5-17-18Q-4-26 0-4Q4-29 16-14Q27 0 0 0" fill="#f294be"/><circle r="7" fill="#ffc44f"/>')}`,
      rail:'<rect x="-120" y="12" width="240" height="7" rx="4" fill="#895733"/><path d="M-113 13H113" stroke="#c58146" stroke-width="2" stroke-dasharray="10 6"/>',
      stamp:name=>`<path d="M-3 5V17H3V5Z" fill="#dda151" stroke="#683921" stroke-width="2"/>
        <path d="M-19-15H12L20-3L12 8H-19Z" stroke="#763d2a" stroke-width="2" fill="#ffe0a1"/>
        <circle cx="-14" cy="-3" r="1.7" fill="#91592a"/>
        <path d="M-4 15Q-15 16-16 9Q-8 7-4 15M5 15Q6 6 14 9Q14 16 5 15" fill="#388041"/>
        ${number(name,3)}`
    },
    p19:{
      backdrop:puppets, sky:['#31294a','#805892'], accent:'#efb957', capacity:[10,10], pitch:[42,36],
      hat:'<path d="M-54-39Q-52-68-78-73Q-30-91-14-61Q17-108 49-75Q22-72 21-53Q46-77 72-60Q53-59 54-34Z" fill="#cf4359"/><circle cx="-76" cy="-74" r="10" fill="#ffd35d"/><circle cx="69" cy="-62" r="10" fill="#ffd35d"/>',
      tone:(_,n,c)=>Math.min(c,2*n-c-1)%2?'#ad2455':'#ed4667',
      stamp:()=>`<rect x="-21" y="-18" width="42" height="36" rx="4" fill="currentColor"/>
        <path d="M-19-18V18M18-18V18" stroke="#7f2549" stroke-width="3"/>
        <path d="M-14-18V18" stroke="#ff8392" stroke-width="2.8"/>
        ${at(1,0,star,1.22)}`
    },
    p20:{
      backdrop:meadow, sky:['#85deea','#fff3cc'], accent:'#e67b96', capacity:[9,10], pitch:[42,39],
      hat:`${repeat(2,i=>`<g transform="scale(${i?1:-1} 1)"><path d="M8-47Q15-98 35-95" fill="none"/>
        <circle cx="34" cy="-93" r="10" fill="#db5c9b"/></g>`)}
        <path d="M-60-35Q0-62 60-35" fill="none" stroke="#984276" stroke-width="9"/>`,
      tone:(_,n,c,r)=>['#e96893','#a487ee','#53cadd','#ff9a55','#50cb96'][(Math.min(c,2*n-c-1)+Math.min(r,2*n-r-2))%5],
      stamp:()=>`<ellipse rx="18" ry="17" fill="currentColor" stroke="#513255" stroke-width="3"/>
        ${at(0,0,star,1.22)}`
    },
    p21:{
      backdrop:gallery, sky:['#246674','#68c29a'], accent:'#ffdd6d', pitch:[39,39],
      canvas:landscape,
      hat:`<path d="M-55-35Q-91-78-15-76Q35-94 63-58L52-35Q-4-56-55-35Z" fill="#ba3b5a"/>
        <path d="M-23-72L-32-89" stroke="#733a34" stroke-width="8"/>
        <path d="M-57-46Q-4-66 53-47V-34Q0-48-57-34Z" fill="#7d2952"/>`,
      stamp:()=>`<rect x="-19" y="-19" width="38" height="38" rx="2" fill="#d39636" stroke="#995529" stroke-width="2.5"/>
        <path d="M-15 16V-16H16" stroke="#ffe987" stroke-width="3" fill="none"/>
        <rect x="-13" y="-13" width="26" height="26" rx="5" fill="#864455"/>
        ${at(0,0,star,1.13)}`
    },
    p22:{
      backdrop:plaza, sky:['#72d3f0','#e8fff0'], accent:'#59ddd9', capacity:[9,9], pitch:[33,33], numbered:true,
      hat:'<path d="M-61-40L-43-72Q0-89 43-72L61-40Z" fill="#39adbb"/><path d="M-67-36Q-4-63 67-36" fill="none" stroke="#ffd99a" stroke-width="12"/><path d="M0-82V-107L11-90L34-95L21-77Z" fill="#fff5a2"/>',
      tone:symbol=>['','#59ddd9','#f4bd4e','#ed8873','#80b5f8','#b398df'][Number(symbol)],
      stamp:name=>`<rect x="-16" y="-16" width="32" height="32" rx="3" fill="currentColor" stroke="#4b3957" stroke-width="1.6"/>
        <path d="M-15-15L15 15M-15 15L15-15" stroke="#fff8d3" stroke-width="1.8"/>
        <circle r="12" fill="#fff8db" stroke="#8f6779" stroke-width="1.1"/>
        ${at(0,0,number(name,7),1.1)}`
    },
    p23:{
      backdrop:sewing, sky:['#b57695','#f1c8a6'], accent:'#d15169', pitch:[39,39], numbered:true,
      hat:`<path d="M-61-36Q0-55 61-36" stroke="#3466a4" stroke-width="10" fill="none"/>
        ${at(27,-56,'<path d="M0 0Q-46-38-36-2Q-31 21 0 3Q31 24 35-4Q38-36 0 0Z" fill="#ef636b"/><circle r="9" fill="#ffe0a3"/>')}`,
      tone:symbol=>symbol==='R'?'#c9273e':'#2757b0',
      stamp:name=>`<rect x="-19" y="-19" width="38" height="38" rx="4" fill="currentColor" stroke="#512950" stroke-width="1.5"/>
        <rect x="-15" y="-15" width="30" height="30" rx="3" stroke="#fff4bd" stroke-width="1.6" stroke-dasharray="4 2" fill="none"/>
        <text data-pattern="${name}" y="8" text-anchor="middle" font-size="22" font-weight="900" fill="#fffaf1"/>`
    },
    p24:{
      backdrop:observatory, sky:['#132345','#5e74a4'], accent:'#ffda68', pitch:[40,40], wires:true,
      hat:`<path d="M-48-45Q0-161 41-76Q14-85 46-46Z" fill="#3b498e"/>
        <path d="M-69-38Q0-62 69-38L55-27Q0-45-55-27Z" fill="#7460aa"/>${at(1,-65,star,1.14)}`,
      stamp:()=>`<circle r="20" opacity=".23" fill="#ffe677"/><circle r="15" fill="#ffb248" opacity=".37"/>
        ${at(0,0,star,1.52)}<circle class="spark" r="5" fill="#fff"/>`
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
    const tool=markup=>t.gripWidth?`<g transform="scale(${t.gripWidth} 1)">${markup}</g>`:markup;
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
      ${t.canvas?part('canvas',t.canvas):''}
      ${t.wires?repeat(rows-1,r=>repeat(2,side=>part('wire'+r+'-'+side,
        '<path d="M0 0H100" stroke="#ffdf87" stroke-width="2.3" stroke-linecap="round"/>'))):''}
      ${t.over?part('over',t.over):''}
      ${t.under?part('under',t.under):''}
      ${part('stripe','<rect x="-117" y="-19" width="234" height="38" rx="10" fill="#fff68e" opacity=".23"/>')}
      ${t.rail?repeat(rows,r=>part('rail'+r,t.rail)):''}
      ${part('target',tool('<rect x="-20" y="-17" width="40" height="34" rx="7" fill="#ffffca" fill-opacity=".43" stroke="#fffaba" stroke-width="3.3" stroke-dasharray="5 4"/>'))}
      ${oval(76,211,53)}${part('prof',`<g class="prof">${Art.puppets.prof}</g>`)}
      ${part('shade',oval(0,0,61))}
      ${part('stick',`<rect x="0" y="-4" width="100" height="8" rx="3" fill="#472e3c"/>
        <rect x="0" y="-2" width="100" height="4" fill="${t.accent}"/>`)}
      ${builder(t)}
      ${part('grip',tool(`<path d="M0-14C-34-14-34 14 0 14" stroke="#4b2c35" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="M0-14C-34-14-34 14 0 14" stroke="#ffc956" stroke-width="4" stroke-linecap="round" fill="none"/>`))}
      ${repeat(rows,r=>repeat(cols,c=>part('obj'+r+'-'+c,t.stamp('label'+r+'-'+c))))}
      ${part('flash',tool(`${at(-18,-15,gleam,.86)}${at(17,9,gleam,.6)}`))}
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
    // Packed pieces such as bricks must touch even on a wide, short board.
    const maxX=Math.min(62,232/width), maxY=Math.min(50,204/height);
    const [pitchX,pitchY]=theme.pitch??[44,38];
    const scale=Math.min(maxX/pitchX,maxY/pitchY);
    const dx=theme.pitch?pitchX*scale:maxX, dy=theme.pitch?pitchY*scale:maxY;
    const centerX=c=>437+dx*(c-(width-1)/2);
    const centerY=r=>134+dy*(r-(height-1)/2);
    const y=activeRow?centerY(row-1):134;
    const x=inBounds?centerX(col-1):437;

    svg.setAttribute('data-motion',prior?'on':'off');
    svg.setAttribute('data-face',end?'glad':check?'think':'');
    get('row').textContent=end?height+(height===1?' row':' rows'):row==null?'n = '+n:'Row '+row;
    get('col').textContent=end?'Done':p==='newline'?'New line':col==null||p==='nextRow'?'–':'Col '+col;
    move('stripe',437,y,1,0,activeRow,dy/38);
    if(theme.canvas) move('canvas',437,134,dx*width/200,0,true,dy*height/200);
    if(theme.wires) {
      // Both diagonal strings meet at a single lamp in an odd-sized grid.
      // Connect only cells whose stars have already been printed.
      const lit=(r,c)=>(frame.tokens?.[r]??grid[r])?.[c]==='*';
      for(let r=0;r<rows-1;r++) {
        for(let side=0;side<2;side++) {
          const step=side?-1:1, c=side?width-1-r:r;
          const visible=lit(r,c)&&lit(r+1,c+step);
          move('wire'+r+'-'+side,centerX(c),centerY(r),visible?Math.hypot(dx,dy)/100:0,
            Math.atan2(dy,step*dx)*180/Math.PI,visible,1);
        }
      }
    }
    if(theme.over) move('over',437,centerY(0)-dy/2);
    if(theme.under) move('under',437,centerY(height-1)+dy/2,dx*width/238,0,true,1);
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
      // Each token occupies a single position, even for tickets numbered 10+.
      const printed=frame.tokens?.[r]??Array.from(grid[r]??'');
      for(let c=0;c<cols;c++) {
        const key=r+'-'+c, symbol=printed[c];
        const visible=!!symbol&&symbol!==' ';
        // Keep unprinted pieces at the grip, ready to move on the next write.
        // Blank characters still occupy their printed column.
        move('obj'+key,visible?centerX(c):carryX,visible?centerY(r):carryY,
          visible?scale:.58,visible?0:-13,visible);
        if(theme.numbered) get('label'+key).textContent=symbol??'';
        if(theme.tone) get('obj'+key).style.color=visible?theme.tone(symbol,n,c,r):'';
      }
    }
  }
  return {scene,update};
})();
