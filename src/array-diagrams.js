'use strict';

const ArrayDiagrams = (() => {
  const safe = value => escapeHTML(String(value));
  const scenes={sum:'coin purses on the cart route',oddArray:'numbered sports balls',sorted:'stepping stones',flip:'portraits in the gallery'};
  const step = (caption,story,read=[],write=[]) => ({caption,story,read,write});

  // Distinguish copying a value from changing a box. At "move" both
  // portraits show the same number, with the other number safe in temp.
  function swap({vars:{arr,left,right,temp},phase,line}){
    switch(phase){
      case 'start':
        return line===3 ? step('left = 0','marking the first portrait on the wall') :
          step(`right = ${right}`,'marking the last portrait on the wall');
      case 'check':
        return step(`left < right · ${left} < ${right} → ${left<right}`,'checking whether two portraits still need to trade places');
      case 'lift':
        return step(`Read [${left}] → temp = ${temp}`,`saving portrait ${temp} before replacing it`,[left]);
      case 'move':
        return step(`Read [${right}] → write [${left}] · temp = ${temp}`,
          `copying portrait ${arr[left]} from the right to the left while ${temp} stays safe`,[right],[left]);
      case 'place':
        return step(`Write ${arr[right]} from temp → [${right}]`,`putting the saved portrait ${arr[right]} on the right`,[],[right]);
      case 'left':
        return step(`left → ${left}`,'moving the left marker one frame to the right');
      case 'right':
        return step(`right → ${right}`,'moving the right marker one frame to the left');
      case 'end':
        return step(arr.length===1?'One portrait · no swap needed':'Reversed in the same boxes',
          arr.length===1?'leaving the only portrait in place':'finishing the wall with the portraits in reverse order');
    }
  }

  function describe(id,frame){
    const {phase,line,vars:{arr,i,sum,count},result}=frame;
    const n=arr.length, sorted=id==='sorted', odd=id==='oddArray';
    if(phase==='start' && line===2)
      return step(n===1?'1 box · index 0':`${n} boxes · indices 0 to ${n-1}`,`looking at the ${scenes[id]}`);
    if(id==='flip')return swap(frame);
    const item=odd?'ball':sorted?'stone':'purse';
    switch(phase){
      case 'start':
        if(sorted)return step(n===1?'i = 1 · no pair to check':'i = 1 · start with boxes 0 and 1',
          n===1?'finding no second stone to compare':'starting at the second stone so the first is its neighbour');
        if(line===3)return odd?step('count = 0','starting the scoreboard at zero'):step('sum = 0','starting with an empty cart');
        return step('i = 0',`marking the first ${item}`);
      case 'check':
        return step(`i < length · ${i} < ${n} → ${i<n}`,`checking whether another ${item} is in reach`);
      case 'test':
        if(sorted){
          const a=arr[i-1],b=arr[i];
          const change=a>b?'a drop':a===b?'equal heights':'a rise';
          return step(`Read ${a} → ${b} · ${change}`,`checking the step from ${a} to ${b} and seeing ${change}`,[i-1,i]);
        }
        return step(`Read [${i}] · ${arr[i]} % 2 = ${arr[i]%2} · ${arr[i]%2?'odd':'even'}`,
          `checking whether ball ${arr[i]} earns a point`,[i]);
      case 'take':
        if(odd)return step(`Score · ${count-1} + 1 = ${count}`,`scoring one point for odd ball ${arr[i]}`);
        return step(`Read [${i}] · ${sum-arr[i]} + ${arr[i]} = ${sum}`,
          `adding the ${arr[i]} ${arr[i]===1?'coin':'coins'} from purse ${i} to the cart`,[i]);
      case 'advance':
        return step(i===n?`i = ${i} · past the last box`:`i → ${i}`,
          i===n?`moving past the final ${item}`:`moving to the next ${item}`);
      case 'end':
        if(sorted)return result ?
          step('No drop · true',n===1?'finishing a one-stone path with no drop':'reaching the end without a downward step') :
          step(`Drop from ${arr[i-1]} to ${arr[i]} · false`,`stopping at the first drop, from ${arr[i-1]} to ${arr[i]}`);
        return odd ? step(`Final score · ${count}`,`reporting ${count} ${count===1?'point':'points'} for odd numbers`) :
          step(`Cart total · ${sum}`,`reporting ${sum} ${sum===1?'coin':'coins'} in the cart`);
    }
  }

  function draw(lab,method,frame){
    const {id}=lab;
    const {vars:{arr,i,left,right},phase,result}=frame;
    const {caption,read,write}=describe(id,frame);
    const flip=id==='flip', pair=id==='sorted', failed=pair && phase==='end' && result===false;
    const cells=arr.map((v,j)=>{
      const labels=[];
      if(flip && phase!=='end'){
        if(j===left)labels.push('left');
        if(j===right)labels.push('right');
      }else if(!flip && i!=null && i<arr.length){
        if(pair && j===i-1)labels.push('i−1');
        if(j===i)labels.push('i');
      }
      const styles=['adg-cell'];
      if(labels.length)styles.push('adg-point');
      if(labels[0]==='right')styles.push('adg-right');
      if(read.includes(j))styles.push('adg-read');
      if(write.includes(j))styles.push('adg-write');
      if(failed && labels.length)styles.push('adg-fail');
      const marker=labels.length===2?'L+R':labels.join('');
      return `<div class="${styles.join(' ')}"><span>${marker}</span><b>${safe(v)}</b><small>${j}</small></div>`;
    }).join('');
    const pointers=flip ? `left is ${left ?? 'unset'}, right is ${right ?? 'unset'}` : `i is ${i ?? 'unset'}`;
    const summary=arr.map((v,j)=>`index ${j} holds ${v}`).join(', ');
    return `<div class="adg adg-${id}" role="img" aria-label="${safe(summary+'. '+pointers+'. '+caption)}">
      <div class="adg-row" style="--adg-length:${arr.length}">${cells}</div>
      <div class="adg-caption">${safe(caption)}</div>
    </div>`;
  }

  function bridge(lab,method,frame){
    const {story}=describe(lab.id,frame);
    const java=method.lines[frame.line-1].code.trim();
    return `In the story this was ${safe(story)}, in the code it is <code>${safe(java)}</code>.`;
  }
  return {draw,bridge};
})();
