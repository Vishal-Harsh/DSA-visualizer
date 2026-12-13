// Five small stage sets for the second group of Path lessons. The signs,
// moving props and puppets are all derived from the active Java trace.
const PathArt = (() => {
  const repeat = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const prop = (name,svg)=>`<g data-pa="${name}">${svg}</g>`;
  const place = (x,y,svg,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${svg}</g>`;
  const shadow = (x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${Math.min(12,r/5)}" fill="#30203f" opacity=".19"/>`;
  const prism = (id,top,bottom)=>`<linearGradient id="pa-${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;
  const sign = (name,x,y,w=100,k=19)=>place(x,y,`<rect x="${-w/2}" y="-18" width="${w}" height="36" rx="14" fill="#293a52" stroke="#fff5c3" stroke-width="3"/>
      <text data-pa="${name}" font-size="${k}" y="7" font-weight="900" text-anchor="middle" fill="#fff7d7"/>`);
  const glint = `<path class="spark" d="M0-11Q2-1 10 0Q2 1 0 11Q-2 1-10 0Q-2-1 0-11" fill="#fffbaf" stroke="#ffcd59" stroke-width="2"/>`;
  const shine = `${place(-34,-24,glint)}${place(23,-35,glint,.65)}${place(29,29,glint,.82)}`;
  const pip = ()=>prop('pip',`<g class="pip">${Art.puppets.pip}</g>`);
  const prof = ()=>prop('prof',`<g transform="scale(-1 1)"><g class="prof">${Art.puppets.prof}</g></g>`);
  function kit(hat='') {
    return prop('kit',`<g class="kit">
      <g stroke="#723821" stroke-width="4">
        <path d="M-30 92Q-75 105-84 47Q-125 57-96 95Q-84 117-39 113Z" fill="url(#fur)"/>
        <path d="M-84 47Q-103 48-106 72L-97 69L-95 78L-85 69L-80 76Z" fill="url(#cream)" stroke="none"/>
        ${repeat(2,i=>place(i?34:-34,109,'<rect x="-21" y="-18" width="42" height="27" rx="9" fill="#3b5066"/><rect x="-23" width="46" height="18" rx="8" fill="url(#cream)"/>'))}
      </g>${Art.puppets.kit}
      <path d="M-48 77Q-30 65-29 84Q-34 103-61 96Q-75 87-60 77Z" stroke="#743720" stroke-width="4" fill="url(#cream)"/>
      ${place(48,74,prop('hand',`<g stroke="#743720" stroke-width="4">
        <path d="M-4-11L37-13L39 12L-2 13Q-16 10-4-11" fill="#159e89"/>
        <path d="M33-9Q39-20 47-12Q65-16 65 1Q65 16 34 11Z" fill="url(#cream)"/>
      </g>`))}
      ${hat}
    </g>`);
  }

  const meadow=`<rect width="720" height="280" fill="url(#pa-day)"/>
    <circle cx="426" cy="52" r="33" fill="#fff6ba"/>
    ${repeat(4,i=>place(79+i*189,52+i%2*26,'<path d="M-55 0Q-65-17-35-14Q-15-57 7-26Q32-34 37-13Q67-15 58 0" fill="#fff9f4" opacity=".87"/>'))}
    <path d="M0 123Q120 54 252 145Q340 75 440 133Q603 61 720 116V280H0Z" fill="#75b5a5"/>
    <path d="M0 134Q170 93 360 152Q566 105 720 138V280H0Z" fill="#abd46d"/>
    <path d="M0 176Q141 125 280 176Q471 123 720 164V280H0Z" fill="#80bc69"/>
    <path d="M0 227Q318 158 720 223V280H0Z" fill="#bede78"/>
    ${repeat(24,i=>place(i*178%724,242+((i*41)%33),'<path d="M-6 5L-10-2L0 1L7-9L6 4" fill="#7cae45"/><circle r="5" fill="#ffffe0"/><circle r="2" fill="#ffc449"/>',.67+i%3*.22))}`;
  const post = `<rect x="-9" y="-32" width="18" height="181" rx="7" fill="#ad653a" stroke="#734338" stroke-width="3"/>
    <path d="M-4-28V134" stroke="#d48947" stroke-width="5" stroke-linecap="round"/>
    <circle cy="-38" r="13" fill="#ffcb56" stroke="#8f5331" stroke-width="3"/>`;
  const colours=['#ee6075','#4d8de3','#ffbf34','#2ab399','#a57de2'];

  function pennants() {
    return `<rect width="720" height="280" fill="url(#pa-dusk)"/>
      <circle cx="370" cy="50" r="35" fill="#fff4b4"/>
      ${repeat(22,i=>place(20+i*113%680,8+i*53%136,glint,.25+i%4*.1))}
      ${repeat(8,i=>place(i*106,191,`<path d="M-58 0V-48L0-${75+i%3*15}L59-48V0" fill="#906290"/>
        ${repeat(5,j=>`<rect x="${j*21-49}" y="-39" width="12" height="16" rx="4" fill="${(i+j)%3?'#ffcf84':'#734e77'}"/>`)}`))}
      <path d="M0 178Q324 150 720 182V280H0Z" fill="#63446e"/>
      <path d="M0 219Q314 179 720 210V280H0Z" fill="#ba7899"/>
      ${place(187,106,post)}${place(563,106,post)}
      <path d="M187 105H563" fill="none" stroke="#704135" stroke-width="5"/>
      ${repeat(13,i=>place(195+i*30,105,'<circle r="4.4" fill="#fff3ad"/>'))}
      <rect x="193" y="191" width="363" height="76" rx="18" fill="#744570" stroke="#ffc078" stroke-width="3"/>
      <path d="M205 202H544" stroke="#d99984" stroke-width="4"/>
      ${shadow(111,246,62)}${shadow(643,204,48)}${prof()}${kit()}
      ${repeat(5,i=>prop('slot'+i,`<circle r="14" fill="#fffbd3" stroke="#4e4b7b" stroke-width="3" stroke-dasharray="4 3"/>
        <text y="6" fill="#4e365f" font-size="18" font-weight="900" text-anchor="middle">${i+1}</text>`))}
      ${repeat(5,i=>prop('flag'+i,`
        <path d="M-26 0H26V54L0 40L-26 54Z" fill="${colours[i]}" stroke="#573957" stroke-width="3"/>
        <path d="M-26 8H26M-20 7V-5M20 7V-5" stroke="#fff0be" stroke-width="4" stroke-linecap="round"/>
        <circle cy="24" r="13" fill="#fff7d9"/>
        <text y="30" text-anchor="middle" font-size="17" font-weight="900" fill="#543958">${'ABCDE'[i]}</text>`))}
      ${prop('glint',shine)}${pip()}${sign('ways',640,241,128)}`;
  }
  function arrange({move,act,write},p,{n,i,ways}) {
    const placing=p==='multiply',test=p==='check'&&i<=n;
    const count=p==='end'?n:placing?i:(i??1)-1;
    const slot=idx=>375+(idx-((i??1)-1)/2)*72;
    const chosen=375-(count-1)*36;
    act(test?136:107,161,.67,test?25:placing?-55:52,p==='end'?'happy':test?'think':'');
    move('prof',645,159,.6,placing?-8:2);
    move('pip',test?slot(i-1):placing?Math.max(324,chosen):490,58,.55,test?9:-7);
    for(let j=0;j<5;j++) {
      move('slot'+j,slot(j),131,.81,0,test&&j<i);
      const hung=j<count,holding=test&&j===count;
      const x=hung?chosen+(count-j-1)*72:holding?220:375+(j-(n-1)/2)*65;
      move('flag'+j,x,hung?105:holding?209:202,hung?1:.9,holding?-12:0,j<n);
    }
    move('glint',chosen,127,.96,0,placing);
    write('ways',ways==null?'–':ways+(ways===1?' way':' ways'));
  }

  function laundry() {
    const sock = ()=>`<path d="M-9 0H13V40Q14 54 0 54H-15Q-26 51-22 41Q-19 35-9 33Z"
      stroke="#573f48" stroke-width="2.5" fill="#ee6075"/>
      <path d="M-8 12H12M-8 19H12" stroke="#fff8d8" stroke-width="4"/>
      <path d="M-10 35Q-21 35-21 46Q-20 53-12 53Z" fill="#fff2c4"/>
      <rect x="-12" y="-4" width="28" height="10" rx="3" fill="#fff9d7" stroke="#543c45" stroke-width="2.5"/>
      <rect x="-2" y="-13" width="7" height="17" rx="3" fill="#f8b261" stroke="#985737" stroke-width="2"/>`;
    return `${meadow}
      <path d="M0 148H720M0 172H720" stroke="#e6bd89" stroke-width="10"/>
      ${repeat(17,i=>place(12+i*45,188,'<path d="M-8 0V-56L0-64L8-56V0" fill="#fff1c4"/>'))}
      ${place(172,113,post,.87)}${place(661,113,post,.87)}
      <path d="M173 111H662" stroke="#764949" stroke-width="4"/>
      ${shadow(92,239,72)}${shadow(646,261,46)}
      ${repeat(4,i=>prop('pair'+i,`<rect x="-46" y="-20" width="92" height="99" rx="16" fill="#fffbde" fill-opacity=".84" stroke="#457d69" stroke-width="2.5"/>
        <path d="M-9 67L-3 73L9 61" fill="none" stroke="#277a60" stroke-width="5" stroke-linecap="round"/>`))}
      ${kit()}${prof()}
      ${prop('halo',`<circle r="39" fill="#ffefac" stroke="#e58f38" stroke-width="3"/>${shine}`)}
      ${repeat(9,i=>prop('sock'+i,sock(i)))}
      ${sign('pairs',408,230,242)}${pip()}`;
  }
  function pair({move,act,write},p,{n,spare}) {
    const grouped=p!=='start', end=p==='end', odd=grouped&&spare===1;
    const pairs=(n-(spare??0))/2;
    const offset=odd?440:417;
    const midpoint=i=>offset+101*(i-(pairs-1)/2);
    act(end&&odd?123:94,155,.66,odd&&end?6:grouped?-42:46,end&&!odd?'happy':odd?'think':'');
    move('prof',659,222,.50,odd?-6:0);
    move('pip',odd?338:518,58,.56,odd?-10:6);
    for(let i=0;i<4;i++) move('pair'+i,midpoint(i),111,1,0,grouped&&i<pairs);
    const sx=end?202:offset-pairs*50.5-42,sy=end?190:111;
    move('halo',sx,sy+22,1,0,odd);
    for(let i=0;i<9;i++) {
      const lone=odd&&i===n-1;
      const x=!grouped?418+49*(i-(n-1)/2):lone?sx:midpoint(Math.floor(i/2))+(i%2?23:-18);
      move('sock'+i,x,lone?sy:111,1,lone&&end?12:0,i<n);
    }
    write('pairs',grouped?pairs+(pairs===1?' pair':' pairs')+'  ·  '+spare+' spare':n+(n===1?' sock':' socks'));
  }

  function workshop() {
    const bolt = `<circle r="4" fill="#f7eac7" stroke="#3b4f6a" stroke-width="1.6"/><path d="M-2 2L2-2" stroke="#3b4f6a" stroke-width="1.6"/>`;
    const goggles=`<g stroke="#75402a" stroke-width="4" fill="#834730"><path d="M-68-39Q-8-75 68-39L66-28Q-7-58-66-28Z"/>
      ${repeat(2,i=>place(i?22:-22,-48,`<circle r="20" fill="#ffc259"/><circle r="13" fill="#83dfed"/><path d="M-6-2L-1-7" stroke="white" stroke-linecap="round"/>`))}</g>`;
    return `<rect width="720" height="280" fill="url(#pa-shop)"/>
      ${repeat(10,i=>place(i*81,29,`<path d="M0-36V194" stroke="#234553" stroke-width="8"/>
        ${repeat(4,j=>place(0,j*54,bolt))}`))}
      <path d="M0 120H43V81H688V123H720" fill="none" stroke="#966149" stroke-width="12"/>
      <path d="M0 118H41V79H686V121H720" fill="none" stroke="#e3a067" stroke-width="6"/>
      ${repeat(2,i=>place(i?526:344,41,`<path d="M0-55V-10" stroke="#382c46" stroke-width="6"/>
        <path d="M-13 2L-103 186H103L13 2" fill="#ffe7a1" opacity=".13"/><circle cy="2" r="14" fill="#fff7ad"/>
        <path d="M-31 4Q-29-23 0-23Q29-23 31 4Z" fill="#ffb850" stroke="#77442e" stroke-width="3"/>`))}
      ${prof()}${kit(goggles)}
      <path d="M0 205H720V280H0Z" fill="#45617a"/>
      <path d="M0 246H720V280H0Z" fill="#243f56"/>
      ${repeat(14,i=>place(10+i*54,265,'<circle r="18" fill="#597692" stroke="#1d3552" stroke-width="4"/>'+bolt))}
      ${prop('stage',shadow(0,0,99))}
      ${place(187,228,`${prop('lever','<path d="M0 0V-52" stroke="#d7e5ed" stroke-width="8"/><circle cy="-53" r="14" fill="#ee6756" stroke="#9c4138" stroke-width="4"/>')}
        <path d="M-20 7Q0-26 20 7Z" fill="#ffb550" stroke="#623636" stroke-width="3"/>`)}
      ${repeat(4,i=>prop('arm'+i,`<g transform="scale(${i%2?1:-1} 1)" stroke="#343852" stroke-width="3">
        <rect x="-3" y="-11" width="53" height="22" rx="7" fill="#ffbc5a"/>
        <circle r="9" fill="#ecd59e"/><path d="M44 0L57-13L72-7L68 0L56-3L52 1L56 7L68 5L71 12L55 17Z" fill="#ff9161"/>
        ${place(20,0,`<text y="5.5" text-anchor="middle" font-weight="900" fill="#57322d" stroke="none" font-size="15" transform="scale(${i%2?1:-1} 1)">A${i+1}</text>`)}</g>`))}
      ${repeat(4,i=>prop('block'+i,`<rect x="-43" y="-16" width="86" height="32" rx="8" fill="url(#pa-metal)" stroke="#25354e" stroke-width="3"/>
        ${place(-33,-6,bolt)}${place(-33,6,bolt)}
        <text x="-16" y="6" font-size="16" font-weight="900" text-anchor="middle" fill="#164454">B${i+1}</text>
        <rect x="1" y="-10" width="35" height="20" rx="6" fill="#283654"/>
        <path d="M8-2H29M8 3H29" stroke="#8896ae" stroke-width="2"/>`))}
      ${prop('eyes',`<rect x="1" y="-10" width="35" height="20" rx="6" fill="#283654"/>
        <path d="M12-3V3M25-3V3" stroke="#96ffdc" stroke-linecap="round" stroke-width="5"/>`)}
      ${prop('spark',shine)}${pip()}${sign('parts',634,228,135)}`;
  }
  function build({move,act,write},p,{body,arms,pieces}) {
    const made=p!=='start',done=p==='end',x=done?423:374;
    const top=208-(body-1)*33;
    act(made?153:110,138,.68,made?-12:1,done?'happy':made?'':'think');
    move('prof',633,154,.63,done?7:-7);
    move('lever',0,0,1,made?44:-12);
    move('pip',made?472:400,made?73:92,.58,made?12:-8);
    move('stage',x,225,1,0,made);
    for(let i=0;i<4;i++) {
      move('block'+i,made?x:294,made?208-i*33:208-i*37,1,0,i<body);
      const level=(i<2?0:1);
      const attach=body===1?top+(level?7:-7):top+level*33;
      const angle=(i%2?1:-1)*(level?9:done?-36:-13);
      move('arm'+i,made?x+(i%2?40:-40):i%2?454:435,made?attach:135+level*60,1,made?angle:0,i<arms);
    }
    move('eyes',x,top,1,0,made);
    move('spark',x+6,top-14,.88,0,done);
    write('parts',pieces==null?'–':pieces+(pieces===1?' part':' parts'));
  }

  function greenhouse() {
    const packet=`<path d="M-33-54H33V54H-33Z" fill="#fff2cf" stroke="#895734" stroke-width="3"/>
      <path d="M-32-53H32V-40H-32Z" fill="#ff9c6a"/>
      <path d="M-29-45H29" stroke="#ad634a" stroke-width="2" stroke-dasharray="5 4"/>`;
    const sprout=`<path d="M0-1Q0-13 4-25" fill="none" stroke="#357239" stroke-width="4"/>
      <path d="M1-7Q-17-5-24-22Q-3-26 1-7" fill="#7ade60" stroke="#285e34" stroke-width="2.5"/>
      <path d="M2-14Q1-33 23-33Q24-16 2-14" fill="#c4ed58" stroke="#285e34" stroke-width="2.5"/>`;
    return `${meadow}
      <g stroke="#417873" stroke-width="9" opacity=".57">
        <path d="M0 73H720M0 159H720M0 101L250-3M720 101L470-3M202 73L284-3M514 73L432-3"/>
        ${repeat(5,i=>place(i*166+28,72,'<path d="M0 0V140"/>'))}
      </g>
      <path d="M268 0H323L176 208H121ZM341 0H363L216 208H194Z" fill="#fffcda" opacity=".26"/>
      ${prof()}${kit()}
      <rect y="189" width="720" height="91" fill="#e19d57"/>
      <path d="M0 193H720M0 239H720" stroke="#ffc881" stroke-width="6"/>
      ${shadow(379,250,132)}
      <rect x="260" y="99" width="238" height="156" rx="21" fill="#964732" stroke="#6a402d" stroke-width="4"/>
      <rect x="260" y="91" width="238" height="151" rx="21" fill="#e88651" stroke="#6a402d" stroke-width="4"/>
      ${repeat(9,i=>place(305+i%3*74,120+44*Math.floor(i/3),
        '<ellipse rx="30" ry="18" fill="#6e402a" stroke="#ffd396" stroke-width="3"/><ellipse cy="-4" rx="14" ry="9" fill="#452e2c"/>'))}
      ${place(193,191,packet)}${place(552,191,packet)}
      ${repeat(9,i=>prop('seed'+i,`<path d="M-10 4Q-11-5 9-10Q16 1 4 8Q-6 12-10 4" fill="${i<6?'#ffca5a':'#ff9069'}" stroke="#773922" stroke-width="2"/>
        <path d="M-4 1L4-5" stroke="#fff1ca" stroke-width="2.5" stroke-linecap="round"/>`))}
      ${repeat(9,i=>prop('leaf'+i,sprout))}
      ${pip()}${sign('seeds',652,229,117)}`;
  }
  function plant({move,act,write},p,{seeds,more,total}) {
    const filled=p!=='start', extra=p==='plant'||p==='end',grown=p==='end';
    act(filled?120:87,136,.66,filled?-57:8,grown?'happy':filled?'':'think');
    move('prof',648,152,.66,extra?6:-5);
    move('pip',extra?510:405,57,.58,extra?-12:8);
    for(let i=0;i<9;i++) {
      const initial=i<6, idx=initial?i:seeds+i-6, visible=initial?i<seeds:i-6<more;
      const planted=initial?filled:extra;
      const x=305+idx%3*74, y=120+44*Math.floor(idx/3);
      const sx=initial?178+i%2*29:552, sy=175+(initial?Math.floor(i/2):i-6)*26;
      move('seed'+i,planted?x:sx,planted?y:sy,1,planted?0:i%2?-20:16,visible);
      move('leaf'+i,x,y-3,grown?1:.05,0,visible&&grown);
    }
    write('seeds',total==null?'–':total+(total===1?' seed':' seeds'));
  }

  function picnic() {
    const animals=['#fac285','#d7d5fc','#ffc8cc','#a4dbc9'];
    function friend(i) {
      const ear=`<ellipse cy="${i===1?-28:-18}" rx="11" ry="${i===1?23:12}" stroke-width="2.5" stroke="#73454e" fill="${animals[i]}"/>`;
      return `${place(-17,0,ear)}${place(17,0,ear)}
        <ellipse rx="33" ry="28" fill="${animals[i]}" stroke="#73454e" stroke-width="3"/>
        ${repeat(2,j=>place(j?11:-11,-2,`<ellipse class="blink" rx="3.6" ry="5" fill="#3f2840"/>
          <circle cx="-1" cy="-2" r="1.5" fill="white"/>
          <ellipse cx="${j?9:-9}" cy="10" rx="6" ry="3" fill="#e98177"/>`))}
        <path d="M-4 8Q0 13 4 8" fill="none" stroke="#3b2e38" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    const cookie=`<circle r="13" fill="url(#pa-biscuit)" stroke="#803f27" stroke-width="2.2"/>
      <path d="M-9-4Q-5-11 2-9" stroke="#ffe9a6" stroke-width="2" fill="none"/>
      <circle cx="-5" cy="-2" r="2.3" fill="#763935"/><circle cx="4" cy="-5" r="2.6" fill="#75392b"/>
      <circle cx="4" cy="5" r="2.7" fill="#78372c"/><circle cx="-6" cy="6" r="1.8" fill="#874333"/>`;
    return `${meadow}
      ${repeat(2,i=>place(i?697:26,45,`<rect x="-21" y="0" width="42" height="114" fill="#8d623f"/>
        <circle cy="-21" r="82" fill="#489663"/><circle cx="${i?-56:56}" cy="-57" r="73" fill="#7cc461"/>`))}
      ${repeat(4,i=>prop('guest'+i,friend(i)))}
      <path d="M0 145H720V280H0Z" fill="#ee9f85"/>
      ${repeat(13,i=>`<path d="M${i*60} 145V280" stroke="#ffefcd" opacity=".34" stroke-width="30"/>`)}
      <path d="M0 155H720M0 212H720M0 270H720" stroke="#fff7e3" stroke-width="27" opacity=".48"/>
      ${repeat(4,i=>prop('plate'+i,`<rect x="-45" y="-36" width="90" height="72" rx="23" fill="#fff8df" stroke="#366971" stroke-width="3"/>
        <rect x="-38" y="-31" width="76" height="62" rx="18" fill="#def5ec" stroke="#8fcfc5" stroke-width="2"/>`))}
      <rect x="153" y="226" width="410" height="44" rx="21" fill="#874b34" stroke="#ffc668" stroke-width="4"/>
      ${prop('outline',`<rect x="155" y="228" width="406" height="40" rx="19" fill="#e88f48" stroke="#fff6a8" stroke-width="4"/>
        ${place(167,230,glint)}${place(551,259,glint)}`)}
      ${repeat(12,i=>prop('cookie'+i,cookie))}
      ${prof()}${kit()}${pip()}
      ${sign('share',78,244,121)}${sign('extra',637,245,122)}`;
  }
  function divide({move,act,write},p,{cookies,friends,each,extra}) {
    const done=p==='end', shown=extra!=null, served=(each??0)*friends;
    act(p==='share'?85:75,148,.63,p==='share'?-19:45,done?'happy':shown?'think':'');
    move('prof',645,shown?119:144,.62,shown?-9:6);
    move('pip',shown?616:524,shown?196:53,.56,shown?10:-8);
    const spacing=404/friends;
    const seat=i=>358+spacing*(i-(friends-1)/2);
    for(let i=0;i<4;i++) {
      move('guest'+i,seat(i),done?109:120,1,done?(i%2?9:-9):0,i<friends);
      move('plate'+i,seat(i),184,1,0,i<friends,Math.min(2.8,(spacing-10)/90));
    }
    for(let i=0;i<12;i++) {
      const shared=i<served, pos=Math.floor(i/friends);
      const columns=Math.min(6,Math.max(1,Math.ceil(each/2)));
      const lower=pos>=columns, width=lower?each-columns:columns;
      const x=shared?seat(i%friends)+31*(pos%columns-(width-1)/2):358+32*(i-served-(cookies-served-1)/2);
      const y=shared?each===1?184:lower?199:169:248;
      move('cookie'+i,x,y,1,shared?27*i:0,i<cookies);
    }
    move('outline',0,0,1,0,shown);
    write('share',each==null?'–':each+' each');
    write('extra',shown?extra+' left':'–');
  }

  const scenes={debug:pennants,path:laundry,cpp:workshop,java:greenhouse,python:picnic};
  const render={debug:arrange,path:pair,cpp:build,java:plant,python:divide};
  function scene(id) {
    return `<svg class="pathScene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 280" width="100%" height="100%" aria-hidden="true">
      <defs>
        ${prism('day','#82d9ec','#fffbd1')}${prism('dusk','#957dca','#ffb396')}
        ${prism('shop','#1f3c59','#649691')}${prism('metal','#a0ffdb','#38baac')}
        ${prism('biscuit','#ffdc83','#de8b42')}
      </defs>
      <style>
        .pathScene [data-pa]{transform-box:view-box;transform-origin:0 0}
        .pathScene[data-face="happy"] .kit .joy,.pathScene[data-face="think"] .kit .hmm{opacity:1}
        .pathScene[data-face="happy"] .kit .blink,.pathScene[data-face="think"] .kit .smile{visibility:hidden}
        .pathScene[data-face="think"] .kit .head{transform:rotate(-6deg)}
        .pathScene[data-face="happy"] .kit .head{transform:translateY(-4px) rotate(4deg)}
        @media (prefers-reduced-motion:no-preference) {
          .pathScene[data-animate="yes"] [data-pa]{transition:transform .47s cubic-bezier(.22,.67,.24,1),opacity .28s ease}
        }
        @media (prefers-reduced-motion:reduce) {
          .pathScene *{animation:none!important;transition:none!important}
        }
      </style>
      ${scenes[id]()}
    </svg>`;
  }
  function update(root,id,frame,previous) {
    const svg=root.querySelector('.pathScene');
    const get=key=>root.querySelector(`[data-pa="${key}"]`);
    function move(key,x,y,scale=1,angle=0,visible=true,stretch=1) {
      const node=get(key);
      node.style.transform=`translate(${x}px,${y}px) rotate(${angle}deg) scale(${scale*stretch},${scale})`;
      node.style.opacity=visible?'1':'0';
    }
    function act(x,y,scale,hand,face) {
      move('kit',x,y,scale);
      move('hand',0,0,1,hand);
      svg.setAttribute('data-face',face);
    }
    const write=(key,value)=>{get(key).textContent=value;};
    svg.setAttribute('data-animate',previous?'yes':'no');
    render[id]({move,act,write},frame.phase,frame.vars);
  }
  return {scene,update};
})();
