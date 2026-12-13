// One frame drives the entire picture, including partially loaded boats and
// completed rows of lights. Rewinding never requires replaying earlier frames.
const FundamentalArt = (() => {
  const times = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
  const group = (key, markup) => `<g data-fx="${key}">${markup}</g>`;
  const at = (x,y,markup,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${markup}</g>`;
  const oval = (x,y,w,h) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#3f304e" opacity=".18"/>`;
  const sparkle = `<path class="spark" fill="#fffbae" stroke="#ffbb31" stroke-width="1.6" d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12"/>`;
  const label = (name, x,y, size=20, color='#fff9dd') =>
    `<text data-fx="${name}" x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="900" text-anchor="middle"/>`;
  const badge = (name,w,color='#22475a') => `<rect x="${-w/2}" y="-16" width="${w}" height="32" rx="13" stroke="#fff8d6" stroke-width="2.6" fill="${color}"/>${label(name,0,7)}`;
  const gradient = (id,top,bottom) => `<linearGradient id="fa-${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;

  function kit(accessory='') {
    const arms = [-1,1].map(d => at(48*d,73,
      group(d===-1?'L':'R',`<g transform="scale(${d} 1)" stroke="#76351f" stroke-width="3.8">
      <path d="M-5-10Q6-15 34-9V11Q-3 17-5 6" fill="#139e87"/>
      <path d="M30-8Q37-17 44-10Q59-12 58 1Q58 15 31 11Z" fill="url(#cream)"/></g>`))).join('');
    return group('kit',`<g class="kit">
      <g stroke="#743720" stroke-width="4">
        <path d="M27 94Q69 48 97 76Q101 123 42 108" fill="url(#fur)"/>
        <path d="M87 67Q96 69 97 76Q96 94 81 100L77 92L85 92L78 82Z" fill="url(#cream)" stroke="none"/>
        ${[-1,1].map(d=>`<g transform="scale(${d} 1)"><path d="M12 83V122H47V86Z" fill="#573e52"/><path d="M12 114Q59 105 54 128H12Z" fill="#ffecc9"/></g>`).join('')}
      </g>${Art.puppets.kit}${arms}${accessory}</g>`);
  }
  const prof = () => group('prof',`<g class="prof">${Art.puppets.prof}</g>`);
  const pip = () => group('pip',`<g class="pip">${Art.puppets.pip}</g>`);
  const sky = `<rect width="720" height="280" fill="url(#fa-sky)"/>
    <circle cx="495" cy="57" r="47" fill="#fffbd3" opacity=".5"/><circle cx="495" cy="57" r="35" fill="#fff4ac"/>
    ${[[28,88,1.5],[209,64,.67],[354,39,1],[547,87,.82],[668,60,.7]].map(([x,y,s])=>at(x,y,
      '<path d="M-56 0Q-62-15-38-17Q-36-37-14-29Q5-63 31-23Q53-23 51-10Q68-10 67 0Z" fill="#fffdf3" opacity=".85"/>',s)).join('')}
    <path d="M0 132Q72 63 200 144Q284 55 398 133Q493 73 590 133Q682 68 720 110V280H0Z" fill="#7cbdb2"/>
    <path d="M0 146Q124 95 301 155Q450 96 563 152Q640 113 720 118V280H0Z" fill="#acd882"/>`;

  const apple = `<path d="M0-6Q-11-12-11-1Q-10 11-1 8Q10 12 11-1Q11-11 0-6Z" fill="url(#fa-red)" stroke="#9c3b34" stroke-width="1.7"/>
    <path d="M0-6Q2-11 8-11Q7-5 0-6" fill="#57a334" stroke="#2e6f3f"/>
    <ellipse cx="-5" cy="-3" rx="2.4" ry="1.7" fill="#ffcf9a"/>`;
  function orchard() {
    const tree = `<path d="M-15 0L-10-97H10L18 0Z" fill="#91633d"/>
      <path d="M-59-70Q-105-84-65-119Q-82-154-36-157Q-10-207 29-160Q83-167 67-127Q111-97 62-66Q6-40-59-70" fill="#549e59"/>
      <path d="M-60-95Q-90-135-46-135Q-35-176-7-155Q21-190 52-147Q96-125 50-101Q16-124-3-103Q-39-118-60-95Z" fill="#96cb58"/>
      ${at(10,-98,apple)}${at(-38,-85,apple,.8)}${at(43,-132,apple)}`;
    const basket = key => group(key,`
      ${group(key+'glow',`<rect x="-62" y="-94" width="124" height="140" rx="21" fill="#fff59b" stroke="#fffbe5" stroke-width="5"/>
        ${at(-59,-86,sparkle,1.6)}${at(58,-36,sparkle)}${at(26,-99,sparkle,.85)}`)}
      <path d="M-55-72Q-55-82-47-82H47Q55-82 55-72L46 33H-46Z" fill="#ffe7a8" stroke="#965232" stroke-width="4"/>
      ${times(9,i=>at((i%3-1)*30,-15-Math.floor(i/3)*24,group(key+i,apple),1.17))}
      <g stroke="#955231" stroke-width="3"><path d="M-53-3H53L45 34H-45Z" fill="#dd8b43"/>
        <path d="M-48 11H48M-46 23H46M-37 8L-35 28M37 8L35 28" stroke="#ffca6d"/>
        <rect x="-58" y="-3" width="116" height="10" rx="4" fill="#fcc767"/></g>
      ${at(0,18,badge(key+'count',62))}`);
    return `${sky}${at(19,193,tree,1.18)}${at(694,177,tree,1.33)}
      <path d="M0 176Q309 139 720 173V280H0Z" fill="#93c454"/>
      <path d="M0 206Q249 164 720 192V280H0Z" fill="#f8da93"/>
      <path d="M0 260Q133 199 222 280M485 280Q655 214 720 245V280Z" fill="#b2d45e"/>
      ${times(13,i=>at((i*119)%675+20,262-i*9%21,'<path d="M-4 5L-8-4L0 1L5-8L5 4" fill="#77ae42"/><circle r="4.7" fill="#fff9df"/><circle r="2.1" fill="#ffc541"/>'))}
      ${oval(76,230,55,11)}${oval(360,240,76,10)}${oval(216,244,60,10)}${oval(504,244,60,10)}
      ${prof()}${kit()}${basket('a')}${basket('b')}${pip()}`;
  }
  function choose({move,face,write,show},p,{a,b,best}) {
    const test=p==='check', side=best==null?0:best===a?-1:1;
    move('prof',73,176,.70,test?-8:1);
    move('pip',test?574:632,test?107:146,.74,test?-15:7);
    move('kit',360+side*27,141,.78,test?5:side*3);
    face(p==='end'?'joy':test?'think':'',side===-1?2:-53,side===1?-2:53);
    for(const [i,key] of ['a','b'].entries()) {
      const d=i*2-1, up=d===side, value=i?b:a;
      move(key,360+d*(up?131:149),up?184:208,up?1.07:1,up?d*3:0);
      show(key+'glow',up);
      write(key+'count',key+' '+value);
      for(let j=0;j<9;j++) show(key+j,j<value);
    }
  }

  function juice() {
    const glass = `<path d="M-10-32L-12-44L-5-50" fill="none" stroke="#bc4170" stroke-width="4"/>
      <circle cx="12" cy="-33" r="10" fill="#fff5b2" stroke="#e97621" stroke-width="2"/>
      <path d="M5-33H19M12-40V-26M7-38L17-28M7-28L17-38" stroke="#ffa62c" stroke-width="2.7"/>
      <path d="M-15-34H15L11 0H-11Z" fill="#fff4d9" stroke="#99582e" stroke-width="2"/>
      <path d="M-12-28H12L9-2H-9Z" fill="url(#fa-orange)"/><path d="M-7-24L-6-12" stroke="#fff9d8" stroke-width="3"/>`;
    return `${sky}
      <path d="M0 0H26V251H0ZM694 0H720V251H694Z" fill="#ba6e4a"/>
      <path d="M0 0H720V51H0Z" fill="#733f34" opacity=".22"/>
      ${times(12,i=>at(i*60,0,`<path d="M0 0H60V38C58 64 2 64 0 38Z" fill="${i%2?'#ff9652':'#fff1cc'}"/><path d="M0 35H60" stroke="#9c4329" stroke-width="3" opacity=".14"/>`))}
      ${times(2,i=>at(i?673:51,175,`<path d="M0 5Q-48-45-38-67Q-11-57 0 5Q-7-73 9-83Q29-54 0 5Q23-55 44-50Q38-13 0 5" fill="#3d9b63"/>
        <path d="M-28 0H28L20 44H-20Z" fill="#cf7147"/><circle cx="-12" cy="-10" r="16" fill="#ffad37"/><circle cx="9" cy="-12" r="15" fill="#ff852c"/>`))}
      ${prof()}${kit()}
      <path d="M0 183H720V280H0Z" fill="#ffc577"/><path d="M0 259H720V280H0Z" fill="#ac5832"/>
      <path d="M0 189H720M0 255H720" stroke="#ffe0a6" stroke-width="6"/>
      ${oval(360,221,104,11)}
      ${group('order',`<path d="M-45-19H45V20L34 15L22 20L10 15L0 20L-10 15L-22 20L-34 15L-45 20Z" fill="#fff9e8" stroke="#8e6543" stroke-width="2"/>${label('cups',0,6,17,'#65392b')}`)}
      <g stroke="#21525a" stroke-width="4">
        <rect x="293" y="93" width="134" height="88" rx="16" fill="#70d6bf"/>
        <rect x="304" y="104" width="112" height="54" rx="10" fill="#194657"/>
        <path d="M293 169H427L446 200V218H274V200Z" fill="#3bada3"/>
        <rect x="274" y="200" width="172" height="19" rx="6" fill="#278581"/>
        <path d="M307 210H413" stroke-linecap="round"/>
      </g>
      ${label('screen',360,140,26,'#ddffac')}
      ${times(6,i=>at(303+i*23,185,`<rect x="-9" y="-9" width="18" height="15" fill="#185967" rx="4"/>
        ${group('key'+i,`<rect x="-9" y="-12" width="18" height="13" fill="${i<4?'#f8efcd':'#ffb74f'}" stroke="#21525a" stroke-width="1.5" rx="4"/>`)}`))}
      ${group('tray',`${oval(0,5,131,10)}<rect x="-125" y="-3" width="250" height="12" rx="6" fill="#f3895a" stroke="#9a4429" stroke-width="3"/>
        ${times(6,i=>group('cup'+i,glass))}`)}
      ${group('receipt',`<path d="M-51 0H51V49L41 44L30 49L20 44L10 49L0 44L-10 49L-20 44L-30 49L-41 44L-51 49Z" fill="#fff9e8" stroke="#976943" stroke-width="2"/>
        <circle cx="-24" cy="21" r="13" fill="#ffdb57" stroke="#d17828" stroke-width="2"/>
        <path d="M-27 15H-23V27" fill="none" stroke="#9a5520" stroke-width="3"/>
        ${label('due',16,30,24,'#65392b')}${at(56,14,sparkle)}`)}
      ${pip()}`;
  }
  function ring({move,face,write},p,{cups,cost,total}) {
    const typing=p==='load'||p==='process', ready=total!=null, taken=p==='end';
    move('prof',121,143,.73,typing?6:0);
    move('kit',typing?480:529,133,.73,typing?-6:4);
    face(taken?'joy':typing?'think':'',typing?0:-41,taken?-26:48);
    move('pip',ready?614:626,ready?110:143,.71,typing?-14:6);
    move('order',p==='start'?222:360,p==='start'?137:76,1,p==='start'?-8:0);
    write('cups',cups+(cups===1?' cup':' cups'));
    write('screen',ready?total:p==='start'?'0':cost==null?cups+' × 2':cost+' + 1');
    for(let i=0;i<6;i++) move('key'+i,0,typing&&i===(p==='load'?5:4)?5:0);
    move('tray',taken?570:149,241);
    for(let i=0;i<6;i++) move('cup'+i,(i-(cups-1)/2)*39,-3,1,0,i<cups);
    move('receipt',360,210,ready?1:0.01,0,ready);
    write('due',total??'');
  }

  function ferry() {
    const dock = `<g stroke="#83482e" stroke-width="3"><rect x="21" y="217" width="17" height="39" rx="4" fill="#bc7246"/>
      <rect x="134" y="217" width="17" height="39" rx="4" fill="#bc7246"/>
      <path d="M0 146H149L164 213H0" fill="#ffd28d"/>
      <path d="M0 166H153M0 190H159" stroke="#d18e63"/>
      <path d="M0 213H164V231H0" fill="#db8648"/></g>`;
    const chick = i => `<path d="M-6 0H-2M2 0H6" stroke="#bf5525" stroke-width="4" stroke-linecap="round"/>
      <path d="M-13-12Q-13-25-3-25L-4-29L1-26L4-29L5-25Q14-23 13-10Q13-2 1-2Q-14-2-13-12Z" fill="${['#ffdf5d','#fca994','#ffefc0','#aee4fc'][i%4]}" stroke="#794427" stroke-width="2"/>
      <circle cx="-5" cy="-15" r="1.9" fill="#382539"/><circle cx="5" cy="-15" r="1.9" fill="#382539"/>
      <path d="M-4-11L0-13L4-11L0-8Z" fill="#e76a2d"/>`;
    const cap=`<path d="M-42-43Q-72-88-31-84Q0-101 30-84Q73-89 42-43Z" fill="#fff5e7" stroke="#183b5e" stroke-width="4"/>
      <path d="M-42-55H42Q38-30 0-35Q-38-30-42-55" fill="#18415e"/><circle cx="0" cy="-66" r="10" fill="#ffc45b"/>`;
    return `${sky}<path d="M0 140Q260 137 720 141V280H0Z" fill="url(#fa-lake)"/>
      ${times(36,i=>at(19+(i*137)%687,154+(i*83)%122,`<path d="M-11 0H10" stroke="#ccfcf3" stroke-width="3" opacity=".48" stroke-linecap="round"/>`))}
      ${at(335,129,`<path d="M0 0V-62L37 0Z" fill="#ff9676"/><path d="M-5-6H-28L-5-48Z" fill="#fffef2"/>
        <path d="M-39 4H43L29 17H-26Z" fill="#557993"/>`,.75)}
      ${dock}<g transform="translate(720) scale(-1 1)">${dock}</g>
      ${prof()}${pip()}
      ${group('ferry',`
        ${oval(0,42,115,10)}
        <g stroke="#384456" stroke-width="3">
          <path d="M-99 10V-29H-42V10" fill="#53c0ae"/>
          <path d="M-30 0V-63M80 0V-63" stroke="#b26932" stroke-width="5"/>
          <path d="M-48-53L-33-73H82L99-53Z" fill="#c95342"/>
          ${times(5,i=>at(i*29-33,-53,`<path d="M-14 0H14Q14 18 0 15Q-14 18-14 0Z" fill="${i%2?'#fff9cb':'#ff8767'}" stroke-width="2"/>`))}
          ${times(4,i=>group('seat'+i,'<rect x="-13" y="-26" width="26" height="33" rx="6" fill="#fff4bf" stroke-width="2"/>'))}
        </g>
        ${kit(cap)}
        <g stroke="#273e5a" stroke-width="3">
          <path d="M-117 0H116Q104 42 72 42H-73Q-100 40-117 0" fill="#e96f4b"/>
          <path d="M-108 16H109L102 26H-102Z" fill="#fff9ed" stroke="none"/>
          <rect x="-121" y="-4" width="242" height="10" rx="4" fill="#ffa757"/>
          <circle cx="-69" cy="21" r="14" fill="#fff9ed"/><circle cx="-69" cy="21" r="7" fill="#dd6546"/>
          <circle cx="70" cy="21" r="10" fill="#5ebbd5"/>
        </g>${at(0,22,badge('trips',87))}`)}
      ${times(12,i=>group('passenger'+i,chick(i)))}
      ${group('wake',`<path d="M-46 0Q-32-11-18 0Q-3-11 10 0Q20-6 29 0" stroke="#e1ffff" stroke-width="5" fill="none"/>
        <circle cx="-31" cy="-17" r="4" fill="#e1ffff"/><circle cx="-48" cy="-8" r="3" fill="#e1ffff"/>`)}
      ${at(82,245,badge('wait',61))}${at(638,245,badge('land',61))}`;
  }
  function cross({move,write,face},p,v) {
    const {people,seats}=v, trips=v.trips??0, shortcut=!('left' in v);
    // The division shortcut groups full boats in one calculation.
    const moved=shortcut?Math.min(people,trips*seats):people-(v.left??people);
    const board=p==='board'&&!shortcut, sail=p==='sail';
    const landed=board?trips*seats:sail?Math.max(0,trips-1)*seats:moved;
    const right=sail||(people>0&&moved===people&&!board);
    const x=right?431:289, y=193;
    const seat=i=>(i-(seats-1)/2)*29+25;
    move('prof',306,69,.54,right?5:-6);
    move('pip',612,95,.65,sail?10:-8);
    move('ferry',x,y);
    move('kit',-76,-43,.355,sail?7:0);
    face(p==='end'?'joy':p==='check'?'think':'',sail?-16:-45,board?-14:42);
    for(let i=0;i<4;i++) move('seat'+i,seat(i),0,1,0,i<seats);
    for(let i=0;i<12;i++) {
      const aboard=i>=landed&&i<moved;
      const px=aboard?x+seat(i-landed):(i<landed?584:25)+(i%4)*36;
      const py=aboard?y-2:151+Math.floor(i/4)*30;
      move('passenger'+i,px,py,aboard?.91:1,0,i<people);
    }
    move('wake',x-103,y+38,1,0,sail);
    write('wait',!shortcut&&v.left==null?'–':people-moved);
    write('land',landed);
    write('trips',v.trips==null?'–':trips+(trips===1?' trip':' trips'));
  }

  function park() {
    return `${sky}
      ${at(133,119,`<g stroke="#9a6373" fill="none">
        <path d="M-33 89L0 0L33 89" stroke-width="7"/>
        <circle r="75" stroke-width="6"/><circle r="63" stroke-width="3"/>
        ${times(10,i=>`<g transform="rotate(${i*36})"><path d="M0 0V-75" stroke-width="3"/>
          <g transform="translate(0 -75) rotate(${-i*36})"><rect x="-13" y="-4" width="26" height="22" rx="8" fill="${['#f29072','#ffd96f','#95dbcd'][i%3]}" stroke-width="2"/>
          <path d="M-9 0H9V8H-9Z" fill="#fffae7" stroke="none"/></g></g>`)}
        <circle r="14" fill="#ffd463" stroke-width="3"/></g>`)}
      <g fill="none" stroke="#8c7790">
        ${times(10,i=>`<path d="M${474+i*28} 200V${143-76*Math.sin(i*.32)}" stroke-width="4"/>`)}
        <path d="M430 146C562 196 515-17 646 72Q686 105 732 107" stroke="#c96161" stroke-width="13"/>
        <path d="M430 146C562 196 515-17 646 72Q686 105 732 107" stroke="#fff0a6" stroke-width="5" stroke-dasharray="6 8"/>
      </g>
      <path d="M0 192Q160 171 355 195Q602 174 720 187V280H0Z" fill="#95c557"/>
      <path d="M70 280L312 182H488L717 280Z" fill="#fadd9d"/>
      ${oval(95,237,62,10)}${prof()}
      <path d="M420 248H444V40Q431 20 420 40Z" fill="#ffea9e" stroke="#905129" stroke-width="4"/>
      ${times(18,i=>`<path d="M421 ${248-(i+1)*11}h${(i+1)%5?9:17}" stroke="#985535" stroke-width="2.5"/>`)}
      <path d="M285 116H444" stroke="#ae4550" stroke-width="3" stroke-dasharray="8 5"/>
      ${at(465,116,'<rect x="-31" y="-14" width="62" height="28" rx="12" fill="#a63d4d"/><text y="7" font-size="19" text-anchor="middle" font-weight="900" fill="#fff8db">120</text>')}
      <path d="M412 248H451" stroke="#905129" stroke-width="8" stroke-linecap="round"/>
      <g stroke="#783d38" stroke-width="3.5">
        ${times(2,i=>at(509+165*i,225,`
          <rect x="-11" y="-77" width="22" height="79" rx="5" fill="#fff6d7"/>
          <path d="M-10-61L10-71V-58L-10-48ZM-10-35L10-45V-32L-10-22ZM-10-9L10-19V-6L-9 0Z" stroke="none" fill="#da5b52"/>
          <circle cy="-80" r="14" fill="#ffcd46"/>`))}
        ${at(665,170,group('gate',`<rect x="-145" y="-6" width="149" height="13" rx="6" fill="#fff2cf"/>
          ${times(5,i=>`<path d="M${-135+27*i}-4h12l-5 9h-12Z" fill="#e57965" stroke="none"/>`)}`))}
      </g>
      ${group('arrow',`<path d="M0 0H55L42-13M55 0L42 13" fill="none" stroke="#187457" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`)}
      ${group('shade',oval(0,0,67,10))}${kit()}
      ${group('height',`<path d="M0 0h109" fill="none" stroke="#17666b" stroke-width="2.5"/>${at(-1,0,badge('cm',94))}`)}
      ${pip()}`;
  }
  function measure({move,face,write},p,{h}) {
    const yes=p==='yes',no=p==='no', test=p==='check', done=yes||no;
    const x=yes?584:no?209:test?350:306, scale=h*1.1/217;
    move('kit',x,248-scale*128,scale);
    move('shade',x,248,scale);
    move('prof',73,183,.70,no?-8:0);
    move('pip',yes?481:578,yes?74:106,.57,done?9:-5);
    face(yes?'joy':test?'think':'',no?17:-42,yes?-34:48);
    move('gate',0,0,1,yes?88:0);
    move('height',311,248-h*1.1,1,0,test);
    move('arrow',yes?455:332,208,1,no?180:0,done);
    write('cm',h+' cm');
  }

  function lights() {
    const star='M0-13L4-5L13-4L7 3L8 11L0 7L-8 11L-7 3L-13-4L-4-5Z';
    const bright=`<circle r="23" fill="url(#fa-shine)"/><path d="${star}" fill="#ffe877" stroke="#ffb22f" stroke-width="2"/><path d="M0-9L2-3L-4-1Z" fill="#fffde9"/>`;
    return `<rect width="720" height="280" fill="url(#fa-night)"/>
      <path d="M457 17Q426 61 481 68A34 34 0 1 1 457 17" fill="#fff4bd"/>
      ${times(65,i=>at((i*159+103)%717,(i*49+7)%198,i%7?'<circle r="1.9" fill="#fff9df"/>':sparkle,.4+(i%5)*.15))}
      <path d="M0 204L71 114L182 217L317 117L384 204L510 119L558 163L661 105L720 144V280H0Z" fill="#4b467f"/>
      <path d="M0 226Q278 147 720 225V280H0Z" fill="#343063"/>
      ${times(18,i=>at(37*i,228,`<path d="M-19 0L-10-16L-16-16L-5-35H-10L0-58L10-35H6L15-16H10L19 0" fill="#292752"/>`,.5+i%5*.17))}
      <path d="M0 232Q153 197 301 238Q586 200 720 217V280H0Z" fill="#272349"/>
      <path d="M94 250Q316 218 633 246Q469 268 94 250" fill="#46417e"/>
      ${at(622,199,`<path d="M-14 0V55H14V0Z" stroke="#7b432d" stroke-width="4" fill="#c97843"/>
        <rect x="-50" y="-34" width="100" height="69" rx="19" fill="#884734" stroke="#ffc062" stroke-width="4"/>
        ${label('sum',0,19,34)}${at(0,-32,bright,1.35)}`)}
      ${oval(83,246,65,11)}${prof()}${pip()}
      ${times(6,i=>group('row'+i,`
        <rect x="-17" y="-15" width="${35*i+34}" height="30" rx="8" fill="#494989" stroke="#a69ff1" stroke-width="2"/>
        ${times(i+1,j=>at(j*35,0,`<path d="${star}" fill="#272551" stroke="#8981d6" stroke-width="1.7"/>${group('light'+i+j,bright)}`))}
        ${group('mirror'+i,times(6-i,j=>at(35*(i+j+1),0,group("ghost"+i+j,`<path d="${star}" fill="#95e6f3" stroke="#6baacf" stroke-width="2"/>`))))}`))}
      ${group('step',`<rect x="-46" y="-3" width="92" height="9" rx="4" fill="#a08aec" stroke="#e8d6ff" stroke-width="2"/>`)}
      ${kit()}${group('wand',`<path d="M0 0L35-20" stroke="#fff2bd" stroke-width="5" stroke-linecap="round"/>${at(35,-20,sparkle)}`)}
    `;
  }
  function lightRows({move,face,write},p,v,result) {
    const formula=!('row' in v), {n}=v, last=p==='end', sum=v.sum??result;
    const row=Math.max(1,Math.min(v.row??1,n)), y=231-32*(row-1);
    const adding=p==='add', level=p==='start'&&v.row==null?0:row;
    const x=level===0?216:313, fy=level===0?188:y-19;
    move('kit',x,fy,.47,adding?5:0);
    move('step',x,fy+60);
    move('prof',76,185,.77,adding?6:-3);
    move('pip',642,last?97:111,.74,last?12:-6);
    move('wand',x+46,fy+34,adding?1.15:.78,adding?6:-20,n>0);
    face(last?'joy':p==='check'?'think':'',adding?-45:-60,0);
    write('sum',sum??'–');
    for(let i=0;i<6;i++) {
      move('row'+i,formula?299:395,231-32*i,1,0,i<n);
      move('mirror'+i,last?35:0,last?-24:0,1,0,formula&&!last);
      for(let j=0;j<6-i;j++) {
        const ghost='ghost'+i+j;
        move(ghost,0,0,1,0,i+j<n);
      }
      for(let j=0;j<=i;j++) {
        const lit=formula||sum>=(i+1)*(i+2)/2;
        move('light'+i+j,0,0,lit?1:0,0,lit);
      }
    }
  }

  const scenes={myth:orchard,computer:juice,thinking:ferry,flow:park,solve:lights};
  const paint={myth:choose,computer:ring,thinking:cross,flow:measure,solve:lightRows};
  function scene(id) {
    return `<svg class="fundScene" viewBox="0 0 720 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        ${gradient('sky','#88d8eb','#fdf4cc')}${gradient('red','#ff9577','#dc3839')}
        ${gradient('orange','#ffcc4d','#f78c20')}${gradient('lake','#69daca','#4487cf')}
        ${gradient('night','#232659','#a787e8')}
        <radialGradient id="fa-shine"><stop stop-color="#ffdd63" stop-opacity=".93"/><stop offset="1" stop-color="#ffdf80" stop-opacity="0"/></radialGradient>
      </defs>
      <style>
        .fundScene [data-fx]{transform-box:view-box;transform-origin:0 0}
        .fundScene[data-mood="joy"] .kit .joy,.fundScene[data-mood="think"] .kit .hmm{opacity:1}
        .fundScene[data-mood="joy"] .kit .blink,.fundScene[data-mood="think"] .kit .smile{visibility:hidden}
        .fundScene[data-mood="think"] .kit .head{transform:rotate(-6deg)}
        .fundScene[data-mood="joy"] .kit .head{transform:translateY(-4px) rotate(4deg)}
        @media (prefers-reduced-motion:no-preference){
          .fundScene[data-motion="on"] [data-fx]{transition:transform .45s cubic-bezier(.22,.66,.26,1),opacity .3s ease}
        }
        @media (prefers-reduced-motion:reduce){
          .fundScene *{animation:none!important;transition:none!important}
        }
      </style>
      ${scenes[id]()}
    </svg>`;
  }
  function update(root,id,frame,previous) {
    const svg=root.querySelector('.fundScene');
    const get=key=>root.querySelector(`[data-fx="${key}"]`);
    const show=(key,visible)=>{get(key).style.opacity=visible?'1':'0';};
    const write=(key,value)=>{get(key).textContent=value;};
    function move(key,x,y,scale=1,angle=0,visible=true) {
      const el=get(key);
      el.style.transform=`translate(${x}px,${y}px) rotate(${angle}deg) scale(${scale})`;
      el.style.opacity=visible?'1':'0';
    }
    function face(mood,left,right) {
      svg.setAttribute('data-mood',mood);
      move('L',0,0,1,left);
      move('R',0,0,1,right);
    }
    svg.setAttribute('data-motion',previous?'on':'off');
    paint[id]({move,face,show,write},frame.phase,frame.vars,frame.result);
  }
  return {scene,update};
})();
