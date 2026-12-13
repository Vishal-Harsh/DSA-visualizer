'use strict';

// Every picture can be rebuilt from one frame, including when moving backwards.
const PathDiagrams = (() => {
  const safe = x => escapeHTML(String(x)).replaceAll('"','&quot;');
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const count = (n,word) => `${n} ${word}${n===1?'':'s'}`;
  const colors = ['#dc5366','var(--blue)','#eaa01b','var(--green)','var(--purple)'];
  function panel(picture,caption,values){
    const label = [caption,...values.map(([key,v])=>`${key} is ${v ?? 'not set yet'}`)].join('. ');
    const boxes = values.map(([key,v,on]) =>
      `<div class="pathdg-value${on?' pathdg-active':''}"><span>${safe(key)}</span><b>${safe(v ?? '—')}</b></div>`).join('');
    return `<div class="pathdg" role="img" aria-label="${safe(label)}">
      <div class="pathdg-picture"><svg viewBox="0 0 220 48" aria-hidden="true">${picture}</svg>
      <span>${safe(caption)}</span></div>${boxes}</div>`;
  }

  function pennants({line,vars:{n,ways,i}}){
    const inserting = line===6, slots = (line===5 || inserting) && i<=n ? i : 0;
    const placed = line===2 ? n : Math.min(n, (i ?? 1) - 1 + Number(inserting));
    const rope = '<path d="M4 17H216" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>';
    // Before multiplying, the gaps between the existing flags include both ends.
    const flags = repeat(placed,j => {
      const isNew = inserting && j===placed-1;
      const x = 110 + 40*(j-(placed-1)/2);
      return `<g transform="translate(${x} 18)">
        <path class="${isNew?'pathdg-drop':''}" fill="${colors[j]}" d="M-14 0H14L0 27Z"/>
        <circle cy="8" r="3.2" fill="var(--surface)"/>
      </g>`;
    });
    const arrows = repeat(slots,j => {
      const x = 110 + 40*(j-(slots-1)/2) - (inserting && j<slots-1 ? 20 : 0);
      return `<path transform="translate(${x} 1)" d="M-2 0h4v6h4l-6 7-6-7h4Z" fill="var(--green)"/>`;
    });
    const label = line===2 ? count(n,'flag') : line===3 ? 'One empty order' :
      line===4 || line===7 ? `Next check · i = ${i}` :
      line===5 ? slots ? count(slots,'possible slot') : `${i} > ${n} · stop` :
      inserting ? `${ways/i} × ${count(i,'slot')} = ${ways}` : count(ways,'order');
    return panel(rope+flags+arrows,label,[['i',i,[4,5,7].includes(line)],['ways',ways,[3,6,9].includes(line)]]);
  }

  function socks({line,result,vars:{n,spare}}){
    const grouped = line>=3;
    const rope = '<path d="M4 7H216" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
    const items = repeat(n,j => {
      const finalSock = grouped && spare===1 && j===n-1;
      const color = finalSock ? 'var(--amber)' : grouped ? 'var(--green)' : 'var(--sub)';
      const x = 110 + (j-(n-1)/2)*23 + (grouped ? (j%2?-2:2) : 0);
      return `<g transform="translate(${x} 7)" fill="${color}">
        <path d="M-4 0H6V21Q6 27 0 27H-6Q-13 27-10 21L-4 17Z"/>
        <path d="M-4 5H6M-4 9H6" stroke="var(--surface)" stroke-width="2"/>
        ${grouped && j%2===0 ? `<path d="M-11 31v5h${finalSock?21:38}v-5" fill="none" stroke="${color}" stroke-width="2.5"/>` : ''}
      </g>`;
    });
    const caption = grouped ? `${count(Math.floor(n/2),'pair')} · ${spare} spare` : count(n,'sock');
    return panel(rope+items,caption,[['spare',spare,line===3],['even?',result,line===4]]);
  }

  function workshop({line,vars:{body,arms,pieces}}){
    const bin = (n,x,shape,color) => `<g transform="translate(${x} 0)" fill="${color}">
      <rect x="1" y="4" width="90" height="40" rx="9" fill="var(--soft)" stroke="var(--border)" stroke-width="2"/>
      ${repeat(n,j => `<g transform="translate(${46+(j-(n-1)/2)*21} 24)">${shape}</g>`)}
    </g>`;
    const blocks = bin(body,2,'<rect x="-9" y="-11" width="18" height="22" rx="4"/><circle cy="-4" r="3" fill="var(--surface)"/><path d="M-5 5H5" stroke="var(--surface)" stroke-width="2"/>','var(--blue)');
    const armsBin = bin(arms,126,'<path d="M-3-6H3V3L8 7V13L3 9H-3L-8 13V7L-3 3Z"/><circle cy="-8" r="6"/>','var(--amber)');
    const plus = '<path d="M103 24H117M110 17V31" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
    const caption = line===2 ? `body = ${body} · arms = ${arms}` : `${body} + ${arms} = ${count(pieces,'piece')}`;
    return panel(blocks+plus+armsBin,caption,[['pieces',pieces,line>=3]]);
  }

  function tray({line,vars:{seeds,more,total}}){
    const rack = '<rect x="1" y="13" width="218" height="33" rx="8" fill="var(--soft)" stroke="var(--border)" stroke-width="2"/>';
    const cells = repeat(9,j=>{
      const planted = j<(total ?? 0);
      const fresh = j>=seeds;
      const sprout = `<path class="${(line===3&&!fresh)||(line===4&&fresh)?'pathdg-drop':''}"
          fill="${fresh?'var(--blue)':'var(--green)'}" d="M-1 29V17Q-10 16-10 7Q-2 7 0 14Q1 3 10 3Q10 14 1 16V29Z"/>`;
      return `<g transform="translate(${14+24*j} 0)">
        <circle cy="29" r="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>
        ${planted ? sprout : ''}
      </g>`;
    });
    const label = line===2 ? `seeds = ${seeds} · more = ${more}` : line===3 ? `${seeds} planted · ${more} to add` : `${seeds} + ${more} = ${total}`;
    return panel(rack+cells,label,[['total',total,line>=3]]);
  }

  function cookies({line,vars:{cookies,friends,each,extra}}){
    const dough = (x,y) => `<g transform="translate(${x} ${y})"><circle r="6.6" fill="#f7c16b" stroke="#946137"/>
      <path d="M-2-2h.1M2 1h.1M-2 3h.1" stroke="#714124" stroke-linecap="round" stroke-width="2.5"/></g>`;
    const plate = (x,w,n,rest) => {
      const columns = Math.max(1,Math.ceil(n/2));
      const rows = n>1 ? 2 : 1;
      return `<g transform="translate(${x} 0)">
        <rect x="2" y="3" width="${w-4}" height="42" rx="10" fill="var(--soft)" stroke-width="2"
          stroke="${rest?(extra==null?'var(--sub)':'var(--amber)'):'var(--green)'}" ${rest?'stroke-dasharray="4 3"':''}/>
        ${repeat(n,j=>dough(w/2+15*(j%columns-(columns-1)/2),rows===1?24:j<columns?16:32))}
      </g>`;
    };
    // All cookies remain visible while Java has computed each but not extra.
    const unshared = each==null ? 0 : cookies - friends*each;
    const width = unshared ? 170 : 220;
    const picture = line===2 ? plate(0,220,cookies,false) :
      repeat(friends,j=>plate(j*width/friends,width/friends,each,false)) + (unshared ? plate(170,50,unshared,true) : '');
    const caption = line===2 ? `${count(cookies,'cookie')} · ${count(friends,'friend')}` :
      line===3 ? `${cookies} ÷ ${friends} → ${each} each` : `${each} each · ${extra} left over`;
    return panel(picture,caption,[['each',each,line===3],['extra',extra,line>=4]]);
  }

  const pictures = {debug:pennants,path:socks,cpp:workshop,java:tray,python:cookies};
  function draw(lab,method,frame){
    return pictures[lab.id](frame);
  }
  function bridge(lab,method,{line,vars:v}){
    const stories = {
      debug:()=>({
        2:[`collecting ${count(v.n,'flag')}`,'solve(n)'],
        3:['counting the empty line as one order','ways = 1'],
        4:['starting with flag number one','i = 1'],
        5:[`checking whether there is a flag number ${v.i}`,'i <= n'],
        6:[`giving every previous order ${count(v.i,'possible slot')} for the new flag`,'ways *= i'],
        7:[`moving the counter to ${v.i}`,'i++'],
        9:[`reporting ${count(v.ways,'possible order')}`,'return ways']
      }),
      path:()=>({
        2:[`hanging ${count(v.n,'sock')}`,'solve(n)'],
        3:['counting socks left after making pairs','spare = n % 2'],
        4:['checking that every sock has a partner','return spare == 0']
      }),
      cpp:()=>({
        2:['reading the labels on both parts bins','solve(body, arms)'],
        3:['counting body and arm parts together','pieces = body + arms'],
        4:[`reporting ${count(v.pieces,'part')} in the kit`,'return pieces']
      }),
      java:()=>({
        2:['checking both seed packets','solve(seeds, more)'],
        3:['starting the tray with the first packet','total = seeds'],
        4:[`adding ${count(v.more,'seed')} from the second packet`,'total += more'],
        5:[`counting ${count(v.total,'seed')} in the tray`,'return total']
      }),
      python:()=>({
        2:['counting the cookies and friends','solve(cookies, friends)'],
        3:['giving every friend the same number of whole cookies','each = cookies / friends'],
        4:['checking which cookies are left after sharing','extra = cookies % friends'],
        5:[`reporting ${count(v.extra,'cookie')} left over`,'return extra']
      })
    };
    const [story,code] = stories[lab.id]()[line];
    return `In the story this was ${safe(story)}, in the code it is <code>${safe(code)}</code>.`;
  }
  return {draw,bridge};
})();
