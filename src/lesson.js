const Lesson=(()=>{
  const binary=[
    'A class groups related Java code. The practice site expects a class called Solution.',
    'The site can call this public method, a named set of instructions. It takes an array of whole numbers (int[] nums) and the number to find (int target). It gives back one whole number (int).',
    'Set low to the first index, 0. The number of boxes is nums.length, so the last index is one less. Both ends are included.',
    'While means repeat as long as this test is true. The sign <= means less than or equal to. When both ends meet, you still have one box to check.',
    'Find the distance from low to high. Divide it by two and add the result to low. Java drops the fractional part here. Starting with the distance avoids adding two large indices together.',
    'Read the value at mid. The two equals signs ask whether it equals the target.',
    'When the values match, return the position mid. Return also ends the method.',
    'If the middle value is smaller than the target, the whole left side is too small.',
    'Keep only positions to the right. The +1 skips the middle box we already checked.',
    'Else runs when the last test is false. The values were unequal, so the middle value must be too big.',
    'Keep only positions to the left. The −1 skips the middle box.',
    'The loop body ends. Go back to line 4. Each pass gets a fresh mid.',
    'The loop stopped because low passed high. Return −1 to report that the target is missing.',
    'Close the search method.','Close the Solution class.'
  ];
  const linear=[binary[0],binary[1],
    'Create a whole-number counter named i. Begin at position 0.',
    'Repeat while i is smaller than the number of boxes. An index equal to the length is already past the end.',
    'Compare the current value with the target. The symbol == asks whether the two values are equal.',
    'If they match, stop and give back the index i.',
    'The ++ adds one to i, moving to the next box.',
    'Go back to the test on line 4.',
    'There are no more boxes. Return −1 to report no match.',binary[13],binary[14]];
  const ordered=[...linear.slice(0,6),
    'Ask whether the current number is already too big. Every later number is at least as big.',
    'Stop with −1 right here. We cannot find the target farther to the right.',
    ...linear.slice(6)];
  const methodNames={linear:'Linear search',ordered:'Ordered scan',binary:'Binary search'};
  // The animation uses one set of steps. Only the displayed source and
  // line numbers change, so a link from either language replays the same step.
  const python=()=>typeof Language!=='undefined'&&Language.python();
  const name=()=>typeof Language==='undefined'?'Java':Language.name();
  const switcher=()=>typeof Language==='undefined'?'':Language.switcher();
  const lengthCode=()=>python()?'len(nums)':'nums.length';
  function listing(mode){
    if(python())return EarlyPython.get(null,mode);
    const explanations={binary,linear,ordered}[mode];
    return {lines:Search.lines[mode].map((code,i)=>({code,why:explanations[i]}))};
  }
  const number=(source,line)=>source.map?source.map[line]:line;
  const at=(source,line)=>source.lines[number(source,line)-1];
  function why(mode,line){
    const source=listing(mode);
    return 'Line '+number(source,line)+' · '+at(source,line).why;
  }
  const button=(label,to)=>`<button class="btn" data-go="${to}">${label} ${icon('arrow')}</button>`;
  const run=(bin,text)=>`<button class="btn green" data-run="${bin?'binary':'linear'}">${icon('play')}${text}</button>`;
  const box=(title,body,extra='')=>`<article class="card prose ${extra}"><h2>${title}</h2>${body}</article>`;
  const examples=()=>box('What should I return?',`${switcher()}
    <p>Imagine an album of numbered pages. Some pages have been removed. The remaining pages are in order. Find the <b>position</b> of the page labelled X. The first position is 0.</p>
    <p><b>Sample input</b> <code>nums = [-1, 0, 3, 5, 9, 12]</code> and <code>target = 9</code>.</p>
    <p><b>Output</b> <code>4</code>. The labels at indices 0, 1, 2, 3 and 4 are −1, 0, 3, 5 and 9.</p>
    <p>Use 1 to 100,000 integers in increasing order. Each value and the target must be greater than −100,000 and less than 100,000. The animation shows up to 15 values. The ${python()?'Python function':'Java method'} accepts the full range.</p>
    <a href="https://takeuforward.org/practice/dsa/search-x-in-sorted-array" target="_blank" rel="noopener">Open the original question ${icon('external')}</a>`);
  const edges=()=>box('Check the tricky cases',`<p>An edge case is a small or unusual input that can expose mistakes.</p>
    <table><thead><tr><th>Numbers</th><th>Target</th><th>Return</th><th>Reason</th></tr></thead>
    <tbody><tr><td>[4]</td><td>4</td><td>0</td><td>Only box matches.</td></tr>
    <tr><td>[4]</td><td>3</td><td>−1</td><td>Smaller than the first.</td></tr>
    <tr><td>[−8, 0, 6]</td><td>−8</td><td>0</td><td>First box matches.</td></tr>
    <tr><td>[1, 6]</td><td>6</td><td>1</td><td>Last box matches.</td></tr>
    <tr><td>[1, 3, 9]</td><td>5</td><td>−1</td><td>Falls in a gap.</td></tr>
    <tr><td>[1, 3, 9]</td><td>10</td><td>−1</td><td>Past the last box.</td></tr></tbody></table>
    <p>In the player you can also try repeated values. For <code>[2, 2, 2]</code> and target 2, binary search returns 1. Linear search returns 0. Both positions contain 2.</p>`);
  function methods(){
    return box('1. Linear search · Brute force',`<p>Brute force means trying candidates directly. Start at the first box. If its number matches, return its position. Otherwise move one box right. Return −1 after the final miss.</p>
      <p>In the sample, read −1, 0, 3, 5 and 9. That takes five checks. This method works even if the numbers are out of order.</p>
      <p><b>Time O(n)</b> · For n boxes, a missing target takes n checks. <b>Extra space O(1)</b> · Only the counter i grows in value. The number of counters stays fixed.</p>${run(false,'Try linear search')}`)+
    box('2. Ordered scan · Stop early',`<p>Can we use the order to save work? Go one box at a time. If the current value matches, return its index. If it is bigger than the target, stop and return −1. Every later value is also too big.</p>
      <p>Try finding 2 in [−1, 0, 3, 5, 9, 12]. We check −1, 0 and 3. We can stop at 3. The plain scan checks all six values.</p>
      <p><b>Time O(n)</b> · This saves checks on some misses. When the target is larger than every number we still read all n boxes. <b>Extra space O(1)</b> · We still use just one counter.</p>
      <button class="btn green" data-run="ordered">${icon('play')}Try the ordered scan</button>`)+
    box('3. Binary search · Optimal for this task',`<p>Can we skip boxes even before reaching the target? Look in the middle first. A sorted array lets one check rule out many boxes. Take the original sample.</p>
      <ol><li>Start with indices 0 to 5. Halfway is 2.5, so use index 2. Its value is 3.</li>
      <li>3 is less than 9. The values at indices 0 and 1 are even smaller. Keep only indices 3 to 5.</li>
      <li>The new middle is 4. Its value is 9. Return 4. This took two checks.</li></ol>
      <p><b>Time O(log₂ n)</b> · Each miss leaves at most half the boxes. With 8 boxes you may check 8 → 4 → 2 → 1 remaining boxes in four passes. <b>Extra space O(1)</b> · Only low, high and mid are needed.</p>
      <p>Choosing the middle keeps the two sides as balanced as possible. Even if the answer is on the larger side, at most half the boxes remain.</p>${run(true,'Try binary search')}`,'wide');
  }
  function lineGuide(mode){
    const {lines}=listing(mode);
    return box(name()+', one line at a time',`<p>You selected <b>${methodNames[mode]}</b> in the visualizer. Switch methods there to read another version.</p>
      <pre class="study-source"><code>${escapeHTML(lines.map(l=>l.code).join('\n'))}</code></pre>
      ${python()?'<p>Keep the spaces at the start of each line. They tell Python which instructions belong inside the function, loop and checks.</p>':''}
      <ol class="lineGuide">${lines.map(({code,why})=>`<li><code>${escapeHTML(code.trim())}</code><p>${escapeHTML(why)}</p></li>`).join('')}</ol>
      ${button('Back to the visualizer','watch')}`,'wide');
  }
  function topic({nums,target}){
    const source=listing('binary'),trace=Search.trace('binary',nums,target);
    return box('Binary search in plain English',`${switcher()}<p>Search means looking for a value. Binary means two. Look at the middle of an ordered list. If you miss, choose one of the two sides. Repeat until you find the value or run out of places to look.</p>
    <p>Think of a book with numbered pages. If page 60 is open and you want page 23, every page from 60 onward is too late. Turn left.</p>
    <h3>Words you’ll see</h3><dl>${python()?'<dt>List</dt><dd>A row of items. Our list contains whole numbers.</dd>':'<dt>Array</dt><dd>A row of boxes holding values of one type.</dd>'}<dt>Index</dt><dd>The position of a box. In ${name()}, counting starts at 0.</dd><dt>Sorted</dt><dd>Here the numbers go from small to large. They never decrease.</dd><dt>Target</dt><dd>The value you want to find.</dd><dt>Variable</dt><dd>A name for a stored value that your code can use or change.</dd><dt>Algorithm</dt><dd>A list of steps for solving a problem.</dd></dl>`)+
    box('A picture of memory',`<p>${python()?'The name <code>nums</code> points to a Python list. Each box points to an integer, which is a whole number.':'Here is a simple model of how Java keeps track of an array. The name <code>nums</code> points to the entire row. Each box stores an integer, which is a whole number.'}</p>
      <div class="memory"><code>nums →</code>${[2,5,8,12,16].map((x,i)=>`<span><b>${x}</b>${i}</span>`).join('')}</div>
      <p>The small numbers under the row are indices. <code>nums[2]</code> reads 8. <code>${lengthCode()}</code> gives 5, so the last index is 4.</p>
      <p><code>low = 0</code>, <code>mid = 2</code> and <code>high = 4</code> are three separate numbers. Moving them leaves the numbers in the row untouched.</p>
      <h3>When to use it</h3><p>Look for a sorted list and a request to find a value or a boundary, such as the first value at least as large as the target. You need to reach a middle position quickly. For a single lookup in an unsorted list, a simple scan is often easier.</p>`)+
    box('See each operation',`<p>Open a step in your current binary search. Use Previous and Next to watch the change. Each operation costs <b>O(1)</b>, a fixed amount of work, because it uses a fixed number of calculations or reads.</p>
      <div class="operations">${[[3,'Set both ends'],[4,'Check the range'],[5,'Find the middle'],[6,'Read and compare'],[8,'Choose a side'],[9,'Move right'],[11,'Move left'],[7,'Return a match'],[13,'Report a miss']].map(([line,title])=>{
        const step=trace.findIndex(s=>s.line===line);
        return `<div><strong>${title}</strong><code>${escapeHTML(at(source,line).code.trim())}</code>${step<0?'<small>Unused on this input</small>':`<button class="link" data-run="binary" data-step="${step}">Show step ${step+1} ${icon('right')}</button>`}</div>`;
      }).join('')}</div>
      <p>Try the Example preset for both directions and Missing target for the final −1.</p>`,'wide')+
    box('How we measure work',`<p><b>Time complexity</b> describes how much work an algorithm needs as the input grows. <b>Space complexity</b> describes how much storage it needs. Here we count extra storage beyond the input.</p>
      <p><b>Big O</b> gives an upper limit on how quickly a cost grows. With n values, O(1) means a fixed amount, O(n) grows in proportion to n, and O(log n) grows like the number of times you can halve n before reaching 1.</p>
      <p>For binary search, doubling the number of boxes adds at most one more check to the worst case.</p>`)+
    box('Patterns to recognise',`<p><b>Exact match.</b> Stop when you see the target.</p><p><b>First or last match.</b> Remember the match, then keep looking toward the requested end.</p>
      <p><b>First possible answer.</b> When every “no” comes before every “yes”, test the middle to find where “yes” begins.</p>
      ${button('Mistakes and exam questions','exam')}`);
  }

  const exam=()=>box('An answer you can write in an exam',`${switcher()}<p>Binary search finds a target in a sorted ${python()?'list':'array'}. Set low to 0 and high to n − 1. While low ≤ high, calculate <code>mid = low + (high - low) ${python()?'//':'/'} 2</code> using whole-number division. If nums[mid] equals the target, return mid. If it is smaller, set low = mid + 1. Otherwise set high = mid − 1. Return −1 after the loop.</p>
    <p>Sorted order guarantees that the discarded positions cannot contain the target. Each miss removes at least half of the remaining positions. Worst-case time is O(log n) and extra space is O(1). A match at the first middle position takes O(1) time.</p>
    <h3>Why does it stop?</h3><p>Every miss removes at least the middle box. Eventually we find a match or the two ends cross.</p>${button('Practise with the quiz','quiz')}`)+
    box('Pip’s mistake checklist',`<ul><li><b>Check the order.</b> On [8, 2, 5], looking for 8 would discard the left side and miss the answer.</li>
      <li><b>Count from zero.</b> A row of length 3 ends at index 2. Index 3 cannot be read.</li>
      <li><b>Keep the equals sign.</b> With one box, low and high are equal. A strict &lt; test would skip it.</li>
      <li><b>Move past mid.</b> Setting low to mid can leave the same two boxes forever. Add 1 when moving right. Subtract 1 from mid when moving left.</li>
      <li><b>Return a position.</b> If 9 is in box 4, return 4.</li></ul>`)+
    box('Interview and exam questions',`<p>Try answering aloud, then open each answer.</p>
      ${[python()?['Why do we divide by 2 using //?','A list index must be a whole number. With low = 0 and high = 5, the distance is 5. The calculation 5 // 2 gives 2, so mid is 2. Ordinary division gives 2.5, which cannot be used as a list index.']:
          ['Why calculate mid with high − low?','Adding two large positions can exceed the largest Java int. The difference fits, and adding half that distance to low never passes high.'],
        ['Why is the method safe when a half is removed?','When the middle is too small, every earlier value is also too small. When it is too large, every later value is also too large. A possible match stays inside the remaining range.'],
        ['If a value repeats, will I always find the first one?','No. This code stops at the first match it sees. To find the leftmost one, save a matching index and continue looking to its left.'],
        ['How many middle boxes might I inspect with 16 values?','At most five. The number of positions left can go from 16 to 8 to 4 to 2 to 1. After checking the last box, none remain.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`,'wide');
  const dry=({steps,nums,target,method,pos})=>{
    const keys=method==='binary'?['low','mid','high']:['i'],source=listing(method);
    return box('Dry run · '+methodNames[method],`${switcher()}<p>A dry run is a record of what the code does, one step per row. Select a step to see it happen. A dash means the value is not used at that step. The Read column shows the number taken from the row for a comparison.</p>
      <p>These inputs stay the same in every row. <code>nums = [${nums.join(', ')}]</code> · <code>target = ${target}</code> · <code>${lengthCode()} = ${nums.length}</code></p>
      <div class="scrollTable"><table><thead><tr><th>Step</th><th>Line</th>${keys.map(x=>'<th>'+x+'</th>').join('')}<th>Target</th><th>Read</th><th>Return</th><th>What happened</th></tr></thead><tbody id="dryRows">
      ${steps.map((s,i)=>`<tr class="${pos===i?'here':''}"><td><button class="link" data-step="${i}" aria-label="Watch step ${i+1}">${i+1} ${icon('play')}</button></td><td>${number(source,s.line)}</td>
        ${keys.map(k=>'<td>'+(s[k]??'—')+'</td>').join('')}<td>${target}</td><td>${(method==='binary'?['match','compare']:['open','larger']).includes(s.kind)?nums[s.mid??s.i]:'—'}</td>
        <td>${s.result??'—'}</td><td>${s.note}</td></tr>`).join('')}</tbody></table></div>`,'wide');
  };
  const questions=[
    ['The numbers are [3, 7, 11, 15, 19]. What does search(nums, 15) return?',['15','3','4'],1,'We count 0, 1, 2, 3. The number 15 sits at index 3.'],
    ['The middle value is 12 at index 4. We want 17. What changes?',['low becomes 5','high becomes 3','low stays 4'],0,'Every number through index 4 is too small. The first possible position is 5.'],
    ['One box remains and low equals high. What should happen?',['Return −1 now','Stop and return low','Check that last box'],2,'The last box might contain the target. That is why the loop uses ≤.']
  ];
  let answers={};
  function quiz(){
    const count=Object.keys(answers).length;
    const result=questions.filter((q,i)=>q[2]===answers[i]).length;
    return box('Quick quiz',`${switcher()}<p>${count===3?`You got <b>${result} out of 3</b> right. ${result===3?'You can explain both the check and the move!':'Read the hints, then try the questions again.'}`:'Choose one answer for each question. You’ll see why it works.'}</p>
      ${questions.map(([q,options,key,why],i)=>`<div class="question"><h3>${i+1}. ${q}</h3><div>${options.map((text,j)=>`<button data-question="${i}" data-answer="${j}" class="btn ${answers[i]===j?j===key?'yes':'no':''}" ${i in answers?'disabled':''}>${text}</button>`).join('')}</div>
      ${i in answers?`<p class="feedback"><b>${answers[i]===key?'Correct!':'The answer is “'+options[key]+'”.'}</b> ${why}</p>`:''}</div>`).join('')}
      <button class="btn" data-retry>${icon('reset')}Try again</button> ${button('Review the solution','explain')}`,'wide');
  }
  function bridge(s,method,nums,target){
    const bin=method==='binary';
    let pair=['Kit’s album of numbered pages','the sorted '+(python()?'list':'array')+' <code>nums</code>'];
    if(s.kind==='check')pair=bin?['checking whether the bookmarks have crossed','the test <code>low &lt;= high</code>']:['checking for one more page','<code>i &lt; '+lengthCode()+'</code>'];
    if(s.kind==='open')pair=bin?['opening the middle page','computing the middle position <code>mid</code>']:['reading page '+nums[s.i],'reading <code>nums[i]</code>'];
    if(['match','compare','else'].includes(s.kind))pair=['comparing page '+nums[s.mid]+' with the request for '+target,'comparing <code>nums[mid]</code> with <code>target</code>'];
    if(s.kind==='larger')pair=['checking whether Kit has turned too far','the test <code>nums[i] &gt; target</code>'];
    if(s.kind==='past')pair=['putting aside all the larger pages','stopping early with <code>return -1</code>'];
    if(s.kind==='discard')pair=[bin?'setting aside every page on the wrong side':'turning one page','the update <code>'+escapeHTML(at(listing(method),s.line).code.split(/[;#]/)[0].trim())+'</code>'];
    if(s.kind==='found')pair=['Kit finding page '+target,'returning its position, <b>'+s.result+'</b>'];
    if(s.kind==='miss')pair=['running out of pages','<code>return -1</code>'];
    return `In the story this was ${pair[0]}, in the code it is ${pair[1]}.`;
  }
  function render(view,state){
    if(view==='explain')return examples()+edges()+methods()+lineGuide(state.method);
    if(view==='dry')return dry(state);
    if(view==='topic')return topic(state);
    if(view==='exam')return exam();
    return quiz();
  }
  function answer(b){
    answers[b.dataset.question]=Number(b.dataset.answer);
    $('#reading').innerHTML=quiz();
    const next=$('.question button:not(:disabled)')||$('[data-retry]');
    next.focus({preventScroll:true});
  }
  return {bridge,render,why,answer,resetQuiz:()=>{answers={}}};
})();
