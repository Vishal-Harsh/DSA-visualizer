'use strict';

const DigitDiagrams = (() => {
  const stories = {
    digits:{item:'stamp',scene:'parcel label',key:'count',begin:'starting the stamp count at zero'},
    odd:{item:'ladybug',scene:'line of ladybugs',key:'count',begin:'starting with no odd numbers counted'},
    reverse:{item:'coach',scene:'numbered train',key:'rev',begin:'starting the new train with a value of zero'},
    palin:{item:'lantern',scene:'row of lanterns by the lake',key:'rev',begin:'starting the reflection at zero'},
    largest:{item:'surfboard',scene:'surfboards on the beach',key:'best',begin:'starting the beach record at zero'}
  };
  const safe = value => escapeHTML(String(value));
  const plural = (n,thing) => `${n} ${thing}${n===1?'':'s'}`;

  // A frame already contains the result of its Java line. At drop the
  // removed digit belongs to the previous position, even on reverse playback.
  function explain(id,frame){
    const {vars:v,digit:d,index,phase,line,result}=frame;
    const {key,item,scene,begin}=stories[id];
    switch(phase){
      case 'start':
        if(line===2)return ['Read from the right',`reading the ${scene}`];
        if(line===3)return [`left starts at ${v.left}`,`copying ${v.n} so Kit can keep the original number`];
        return [`${key} starts at ${v[key]}`,begin];
      case 'zero':
        return [`${v.n} == 0 → ${v.n===0}`,'checking for a parcel labelled with just one zero'];
      case 'check':
        return [`${v.left} > 0 → ${v.left>0}`,`checking whether another ${item} needs a turn`];
      case 'test':
        return [`${v.left} % 10 = ${d} · ${d%2?'odd':'even'}`,
          `checking the last ladybug’s number, ${d}, to see if it is odd`];
      case 'take':
        if(key==='count'){
          return [`${v.count-1} + 1 = ${v.count}`,
            id==='digits' ? `counting the stamp marked ${d}` : `counting the ladybug with the odd number ${d}`];
        }
        if(key==='rev'){
          const previous=Math.trunc(v.rev/10);
          const story=id==='reverse' ? `adding coach ${d} to the new train` : `adding lantern ${d} to the reflection`;
          return [`${previous} × 10 + ${d} = ${v.rev}`,
            v.rev===0 ? `${story} while its number stays zero` : story];
        }
        // The processed suffix holds all the surfboards seen before this one.
        const oldBest=Math.max(0,...String(v.n).slice(String(v.n).length-index).split('').map(Number));
        return [`max(${oldBest}, ${d}) = ${v.best}`,
          `comparing surfboard ${d} with the previous record of ${oldBest}`];
      case 'drop':
        return [`${v.left*10+d} ÷ 10 → ${v.left}`,`setting aside the ${item} marked ${d} on the right`];
      case 'end':
        if(id==='digits' && v.n===0)return ['0 has one digit','counting the single zero on the label'];
        if(id==='palin')return [`${v.n} == ${v.rev} → ${result}`,'checking whether the lanterns and their reflection read the same'];
        if(id==='reverse')return [v.n>0 && v.n%10===0 ? 'No zeros before the first digit' : `Reversed number · ${v.rev}`,
          `reading the new train’s number, ${v.rev}`];
        if(id==='largest')return [`Largest digit · ${v.best}`,`reporting the highest surfboard number, ${v.best}`];
        return [plural(v.count,id==='odd'?'odd digit':'digit'),
          `reporting ${plural(v.count,id==='odd'?'odd ladybug number':'stamp')}`];
    }
  }

  function draw(lab,method,frame){
    const {id}=lab;
    const {key}=stories[id];
    const {vars:v,index,phase,line,result}=frame;
    const original=String(v.n);
    const end=phase==='end', dropping=phase==='drop', taking=phase==='take';
    const cursor=original.length-1-index+Number(dropping);
    const [math]=explain(id,frame);
    const compare=end && id==='palin';
    const cells=Array.from(original,(digit,i)=>{
      const value=Number(digit);
      const passed=i>=original.length-index;
      const current=i===cursor;
      const processed=passed || (taking && current);
      const mark=(id==='odd' && processed && value%2===1) ||
        (id==='largest' && (processed || end) && value===v.best);
      const classes=['dgm-cell'];
      if(passed && !compare)classes.push('dgm-past');
      if(mark)classes.push('dgm-marked');
      if(current && phase==='check' && v.left>0)classes.push('dgm-next');
      if(current && (taking || phase==='test' || (phase==='zero' && v.n===0)))classes.push('dgm-active');
      if(current && dropping)classes.push('dgm-away');
      return `<span class="${classes.join(' ')}"><b>${digit}</b></span>`;
    }).join('');
    const zeroAnswer=end && id==='digits' && v.n===0;
    const title=zeroAnswer?'answer':key;
    const value=zeroAnswer?result:v[key];
    const active=taking || end || (phase==='start' && line===4);
    const label=`Original number ${v.n}. Left is ${v.left ?? 'not set yet'}. ${title} is ${value ?? 'not set yet'}. ${math}.`;
    return `<div class="dgm dgm-${id}" role="img" aria-label="${safe(label)}">
      <div class="dgm-input"><span>n = ${v.n}</span><span>left = ${v.left ?? '—'}</span></div>
      <div class="dgm-cells">${cells}</div>
      <span class="dgm-arrow">${compare ? result?'=':'≠' : '→'}</span>
      <div class="dgm-value${active?' dgm-changed':''}">${title}<b>${value ?? '—'}</b></div>
      <span class="dgm-math">${safe(math)}</span>
    </div>`;
  }

  function bridge(lab,method,frame){
    const [,story]=explain(lab.id,frame);
    const java=method.lines[frame.line-1].code.trim();
    return `In the story this was ${safe(story)}, in the code it is <code>${safe(java)}</code>.`;
  }
  return {draw,bridge};
})();
