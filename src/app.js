'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const paths={
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  book:'M12 6Q8 3 2 5v15q5 -2 10 1 5 -3 10 -1V5q-6 -2 -10 1v15',
  bookmark:'M5 5Q5 3 7 3H17Q19 3 19 5V21L12 16L5 21Z',
  moon:'M20.8 14.2A9 9 0 0 1 9.8 3a9.1 9.1 0 1 0 11 11.2Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5 -1.5m13 -13L20 4',
  right:'M9 6l6 6 -6 6',down:'M6 9l6 6 6 -6',external:'M10 5H5Q3 5 3 7V19Q3 21 5 21H17Q19 21 19 19V14M14 3h7v7m0 -7L10 14',
  checkCircle:'M22 12a10 10 0 1 1 -20 0 10 10 0 1 1 20 0M7.5 12l3 3 6 -6',
  playCircle:'M22 12a10 10 0 1 1 -20 0 10 10 0 1 1 20 0M10 8l6 4 -6 4Z',
  bulb:'M9 18c0 -4 -4 -4 -4 -10a7 7 0 0 1 14 0c0 5 -4 6 -4 10Z M10 21h4M12 18v-6l-2 -2m2 2 2 -2',
  table:'M3 4h18v16H3zM3 9h18M3 14.5h18M10 9v11',
  note:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4',
  quiz:'M22 12a10 10 0 1 1 -20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1M12 17h.01',
  skip:'M5 6l6 6 -6 6M13 6l6 6 -6 6',array:'M2 6h20v12H2ZM9 6v12m6 -12v12',
  target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17.5 12a5.5 5.5 0 1 1 -11 0 5.5 5.5 0 1 1 11 0M12 11v2',
  edit:'M4 15L16 3Q17 2 18 3L21 6L7 20L2.5 21.5Z M13 6l5 5M13 21h8',
  java:'M3 11h14v5q0 4 -5 4H8q-5 0 -5 -4z M17 12h2q5 0 2 4l-4 1 M6 7q-2 -2 0 -4M10 7q-2 -2 0 -5M14 7q-2 -2 0 -4',
  copy:'M9 9h12v12H9zM15 6V3H3v12h3',
  reset:'M3 4V10H9M3 10A9 9 0 1 1 5 18',prev:'M5 5v14M19 5L9 12l10 7Z',
  play:'M6 4L20 12L6 20Z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',next:'M19 5v14M5 5l10 7 -10 7Z',
  speed:'M3 18a10 10 0 1 1 18 0M12 14l4 -6M12 13a1.5 1.5 0 1 0 .1 0',
  arrow:'M3 12h18M14 5l7 7 -7 7',x:'M5 5l14 14M19 5L5 19',search:'M18 10a8 8 0 1 1 -16 0 8 8 0 0 1 16 0M16 16l6 6',
  check:'M4 13l5 5L20 6'
};
const icon=name=>`<svg aria-hidden="true" class="ico ${name}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${paths[name]}"/></svg>`;
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
document.body.insertAdjacentHTML('afterbegin',Art.definitions);
const searchOptions=$('#method').innerHTML;
$('#welcomeArt').innerHTML=Art.welcome;
$('#cover').innerHTML=Art.scene.replace(/ id="[^"]*"/g,'');
$('#crew').innerHTML=Art.avatar('kit');
const cast={prof:['Professor Acorn','Teacher','I explain why each step works.'],kit:['Kit','Student','I ask questions and try each idea.'],pip:['Pip','Helper','I watch out for easy mistakes.']};
$('#cast').innerHTML=Object.entries(cast).map(([k,[name,role,words]])=>`<div>${Art.avatar(k)}<div><strong>${name} · ${role}</strong><p>${words}</p></div></div>`).join('');
const presets=[{nums:[2,5,8,12,16,23,38,56,72],target:23},{nums:[-1,0,3,5,9,12],target:2},{nums:[4],target:4}];
let {nums,target}=presets[0],method='binary',steps=[],pos=0,timer=0,playing=false,view='watch',prior=null,toastTimer;
const searchSource={
  id:'search',href:'#lesson',level:'Easy',group:'Fundamentals',module:4,
  title:$('.titleGroup h1').textContent,url:$('.titleGroup .source').href,task:$('.lessonTop p').textContent,
  tags:'linear search ordered scan page book array binary search'
};
const sheet=buildSheet(SheetData,[...CourseLabs.labs,...Patterns,...ArrayLabs.labs,searchSource,...Chapters]);
const library=sheet.filter(l=>l.playable),searchLesson=library.find(l=>l.id==='search'),savedRuns=new Map();
let current=searchLesson,lab=null,values={},prefs={done:[],save:[],dark:false};
const visuals={workshop:{art:StoryWorld,diagrams:WorkshopDiagrams},fundamentals:{art:FundamentalArt,diagrams:Diagrams},path:{art:PathArt,diagrams:PathDiagrams},pattern:{art:PatternArt,diagrams:PatternDiagrams},digits:{art:DigitArt,diagrams:DigitDiagrams},arrays:{art:ArrayArt,diagrams:ArrayDiagrams}};
const visual=()=>visuals[lab.collection||'fundamentals'];
const selectedMethod=()=>lab.methods.find(m=>m.id===method);
const originalMethod=()=>lab?selectedMethod():{id:method};
const displayedMethod=()=>Language.method(lab,originalMethod());
const sourceLines=()=>!lab&&!Language.python()?Search.lines[method]:displayedMethod().lines.map(l=>l.code);
$('#pathLanguage').innerHTML=$('#playerLanguage').innerHTML=Language.switcher();
try { Object.assign(prefs,JSON.parse(localStorage.getItem('algogrove.v1')||'{}')); } catch { $('#storageWarning').hidden=false }
// Older copies used a single boolean for the original search lesson.
for(const key of ['save','done']){
  const old=prefs[key];
  prefs[key]=sheet.filter(l=>Array.isArray(old)?old.includes(l.ref)||old.includes(l.id):old===true&&l===searchLesson).map(l=>l.ref);
}
const marked=(key,item=current)=>prefs[key].includes(item.ref);
const nextUp=()=>library.find(l=>l.id===prefs.last&&!marked('done',l))||library.find(l=>!marked('done',l))||library[0];
function notify(text){
  clearTimeout(toastTimer);$('#toast').textContent=text;
  toastTimer=setTimeout(()=>$('#toast').textContent='',2400);
}
function storePrefs(){
  try{localStorage.setItem('algogrove.v1',JSON.stringify(prefs))}catch{$('#storageWarning').hidden=false}
  syncPrefs();
}
function syncPrefs(){
  document.documentElement.dataset.theme=prefs.dark?'dark':'light';
  $('#theme').innerHTML=icon(prefs.dark?'sun':'moon');
  $('#theme').ariaLabel=$('#theme').title=prefs.dark?'Light mode':'Dark mode';
  $('#done').innerHTML=icon('checkCircle')+(marked('done')?'Completed':'Mark as done');
  $('#save').innerHTML=icon('bookmark')+(marked('save')?'Saved':'Revise later');
  for(const key of ['done','save']) $('#'+key).setAttribute('aria-pressed',String(marked(key)));
  $('#total').textContent=$('progress').value=prefs.done.length;
  $('#badge').hidden=!prefs.save.length;
  $('#badge').textContent=prefs.save.length;
  $('#openLesson').href=(library.find(l=>l.id===prefs.last)||nextUp()).href;
}
$('#theme').onclick=()=>{prefs.dark=!prefs.dark;storePrefs()};
function toggleMark(key,item){
  prefs[key]=marked(key,item)?prefs[key].filter(id=>id!==item.ref):[...prefs[key],item.ref];
  storePrefs();
  if(marked(key,item))notify(key==='done'?'Nice work! This item is complete.':'Saved for revision');
}
for(const key of ['done','save'])$('#'+key).onclick=()=>toggleMark(key,current);
$('#crew').onclick=()=>{stop();TopicGuides.stop();$('#about').showModal()};
$$('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const escapeHTML=str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function syntax(src) {
  const [body,comment]=src.split('//');
  return escapeHTML(body).replace(/\b(class|public|static|int|boolean|true|false|while|if|else|return|Solution|solve|search|target|low|mid|high|i|\d+)\b/g,token=>{
    const key=['class','public','static','int','boolean'].includes(token)?'type':['if','while','else','return'].includes(token)?'keyword':/^\d+$/.test(token)?'number':token;
    return `<span class="${key}">${token}</span>`;
  })+(comment?`<span class="comment">//${escapeHTML(comment)}</span>`:'');
}
function renderSource(){
  const language=Language.name();
  $('.codePanel').setAttribute('aria-label',language+' code');
  $('#copy').setAttribute('aria-label',$('#copy').title='Copy '+language+' code');
  $('.lessonTop p').innerHTML=(current.guided?'<strong>'+language+' practice · </strong>':'')+escapeHTML(lab?PythonStudy.task(lab):current.task);
  if(lab)Array.from($('#method').options).forEach((o,i)=>o.textContent=Language.text(lab.methods[i].name,lab));
  $('#code').innerHTML=sourceLines().map((l,i)=>`<div class="line" data-line="${i+1}"><span class="ln">${i+1}</span><code>${Language.codeSyntax(l)}</code></div>`).join('');
  $('#code').scrollLeft=0;
}
function changeLanguage(button){
  const to=button.dataset.language;
  if(to===Language.name().toLowerCase())return;
  const reading=!!button.closest('#reading'),top=button.getBoundingClientRect().top;
  const index=reading?$$('#reading [data-language="'+to+'"]').indexOf(button):0;
  Language.set(to);
  $$('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===to)));
  if(!$('#guide').hidden)TopicGuides.refreshLanguage();
  if(!$('#home').hidden)pathHeader();
  if(steps.length){
    renderSource();
    if(!$('#lesson').hidden){
      if(view==='watch')showStep(pos);
      else{
        const open=$$('#reading details').map(d=>d.open);
        choose(view);
        $$('#reading details').forEach((d,i)=>d.open=!!open[i]);
        const next=$$('#reading [data-language="'+to+'"]')[index];
        if(next){
          next.focus({preventScroll:true});
          window.scrollBy(0,next.getBoundingClientRect().top-top);
        }
      }
    }
  }
}
function rebuild(prepared){
  stop();
  steps=prepared??(lab?selectedMethod().trace(values):Search.trace(method,nums,target));
  $('#goal').textContent=target;
  $('#scrub').max=steps.length-1;
  renderSource();
  if(!lab)buildArray();
  prior=null;
  showStep(0);
}
function buildArray(){
  const size=Math.max(...nums.map(n=>String(n).length));
  $('#cells').style.setProperty('--count',nums.length);
  $('#cells').style.setProperty('--digits',size);
  $('#cells').style.setProperty('--min',Math.max(32,11+size*9)+'px');
  $('#cells').innerHTML=nums.map((n,i)=>`<div class="cell" data-index="${i}"><div class="pointer"></div><div class="box">${n}</div><span>${i}</span></div>`).join('');
}
function showStep(index){
  const reverse=index<pos;
  pos=Math.max(0,Math.min(steps.length-1,index));
  const s=steps[pos],bin=method==='binary',finished=s.result!==undefined;
  $('#speaker').textContent=cast[s.actor][0];
  const shown=Language.frame(lab,originalMethod(),s);
  $('#bubble').textContent=shown.speech;
  if(lab){
    const active=selectedMethod();
    $('#scene').dataset.actor=s.actor;
    visual().art.update($('#art'),lab.id,s,prior);
    $('#labDiagram').innerHTML=visual().diagrams.draw(lab,active,s);
    if(Language.python()&&lab.problem){
      const {names}=lab.problem.python;
      if(Object.keys(names).length)for(const label of $$('#labDiagram .workRow strong,#labDiagram .workScalars small')){
        label.textContent=label.textContent.replace(/^\w+/,k=>Object.hasOwn(names,k)?names[k]:k);
      }
    }
    if(lab.collection==='workshop'){
      const picture=$('.workPicture'), activeCell=picture.querySelector('.currentNode,.containerModel')||picture.querySelector('.write,.read')||picture.querySelector('.calling,.pointerCell');
      if(activeCell){
        const frame=picture.getBoundingClientRect(),cell=activeCell.getBoundingClientRect();
        picture.scrollLeft+=cell.x-frame.x+(cell.width-frame.width)/2;
        picture.scrollTop+=cell.y-frame.y+(cell.height-frame.height)/2;
      }
    }
  }else updateArray(s,bin,reverse);
  highlight(shown,bin,finished,s);
}
function updateArray(s,bin,reverse){
  Art.update(s,nums,target,prior,reverse);
  const low=s.low??s.i,high=s.high??nums.length-1;
  $$('.cell').forEach((node,i)=>{
    const out=i<low||i>high||s.kind==='past';
    const middle=i===s.mid;
    const labels=(bin?['low','mid','high']:['i']).filter(k=>s[k]===i);
    node.className='cell'+(out?' out':'')+(middle?' middle':'')+(s.result===i?' found':'')+labels.map(k=>' at-'+k).join('');
    node.firstChild.innerHTML=labels.map(k=>`<span class="${k}">${labels.length>1?(k==='high'?'H':k[0].toUpperCase()):k}</span>`).join('');
    node.setAttribute('aria-label',`Index ${i}, value ${nums[i]} ${labels.join(', ')} ${out?'ruled out':''}`);
    node.title=labels.join(', ')||'Index '+i;
  });
  const focus=$('.cell.found')||$('.middle')||$('.at-i')||$('.at-low');
  const row=$('#cells');
  if(focus&&row.scrollWidth>row.clientWidth){
    row.scrollLeft=focus.offsetLeft+focus.offsetWidth/2-row.clientWidth/2;
  }
}
function highlight(s,bin,finished,original){
  $$('#code .line').forEach(node=>{
    const active=Number(node.dataset.line)===s.line;
    node.classList.toggle('current',active);
    node.classList.toggle('related',!!s.group&&!active&&+node.dataset.line>=s.group[0]&&+node.dataset.line<=s.group[1]);
    if(active) node.setAttribute('aria-current','step'); else node.removeAttribute('aria-current');
  });
  const code=$('#code'),line=$('#code .line.current');
  if(code.scrollHeight>code.clientHeight)code.scrollTop=line.offsetTop-(code.clientHeight-line.offsetHeight)/2;
  $('#message').textContent=s.note;
  $('#why').hidden=false;
  $('#whyLine').textContent=lab?'Line '+s.line+' · '+displayedMethod().lines[s.line-1].why:Lesson.why(method,original.line);
  $('#caption').classList.toggle('success',lab?finished:s.kind==='found');
  const values=lab?s.vars:bin?{low:s.low,mid:s.mid,high:s.high,target}:{i:s.i,[Language.python()?'len(nums)':'nums.length']:nums.length,target};
  $('#live').innerHTML=Object.entries(values).map(([key,v])=>{
    const label=Language.value(v);
    return `<div class="var${Array.isArray(v)||label.length>14?' fullArray':''}${s.changes?.includes(key)||key==='answer'?' fresh':''}"><span class="${key}">${key}</span> <b>${escapeHTML(label)}</b></div>`;
  }).join('');
  if(lab?.collection==='workshop'){
    const live=$('#live'),changed=live.querySelector('.fresh:last-child')||live.querySelector('.fresh');
    if(changed)live.scrollTop+=changed.getBoundingClientRect().y-live.getBoundingClientRect().y;
  }
  $('#counter').innerHTML=`Step <b>${pos+1}</b> of ${steps.length}`;
  $('#scrub').value=pos;
  $('#scrub').style.setProperty('--filled',pos/(steps.length-1)*100+'%');
  $('#prev').disabled=!pos;$('#next').disabled=finished;
  $('#stepJumps').hidden=lab?.collection!=='workshop'||steps.length<12;
  if(!$('#stepJumps').hidden){
    for(const b of $$('#stepJumps button')){
      const which=b.dataset.jump;
      const matches=f=>which==='call'?f.action==='call':which==='write'?f.field?.write||f.accesses.some(a=>a.write):!!f.test;
      const dest=which==='end'?steps.length-1:steps.findIndex((f,i)=>i>pos&&matches(f));
      b.hidden=which!=='end'&&dest<0&&!steps.some(matches);
      b.disabled=dest<=pos;
      b.dataset.step=dest;
    }
  }
  if(lab?.collection==='pattern'){
    for(const b of $$('#printJumps button')){
      const dest=steps.findIndex((f,i)=>i>pos&&f.phase===b.dataset.phase);
      b.disabled=dest===-1;
      b.dataset.step=String(dest);
    }
  }
  let bridge=lab?visual().diagrams.bridge(lab,selectedMethod(),original):Lesson.bridge(original,method,nums,target);
  if(Language.python()&&lab){
    const line=displayedMethod().lines[s.line-1].code.trim();
    if(lab.collection!=='workshop')bridge=bridge.replace(/<code>[\s\S]*?<\/code>/,()=>'<code>'+escapeHTML(line)+'</code>');
    else bridge=bridge.replace(/<code>(\w+)/,(_,key)=>'<code>'+(lab.problem.python.names[key]||key));
  }
  $('#bridge').innerHTML=`${Art.avatar(s.actor)}<div><h3>From story to code</h3><p>${bridge}</p></div><button data-go="explain">Explanation ${icon('right')}</button>`;
  prior=original;
  if(finished)stop();else playLabel();
}
function playLabel(){
  $('#play').innerHTML=icon(playing?'pause':'play')+(playing?'Pause':pos===steps.length-1?'Replay':'Play');
}
function stop(){
  clearTimeout(timer);playing=false;playLabel();
}
function schedule(){
  clearTimeout(timer);
  timer=setTimeout(()=>{
    if(!playing)return;
    showStep(pos+1);
    if(playing)schedule();
  },2200/Number($('#speed').value));
}
function keepPlayerVisible(){
  const studio=$('.studio'), rect=studio.getBoundingClientRect();
  if(rect.height+12<innerHeight && (rect.top<0 || rect.bottom>innerHeight)){
    studio.scrollIntoView({block:'center'});
  }
}
function jump(to){stop();showStep(to);keepPlayerVisible()}
$('#play').onclick=()=>{
  if(playing)return stop();
  if(pos===steps.length-1) showStep(0);
  keepPlayerVisible();playing=true;playLabel();schedule();
};
$('#speed').onchange=()=>{if(playing)schedule()};
$('#prev').onclick=()=>jump(pos-1);
$('#next').onclick=()=>jump(pos+1);
$('#reset').onclick=()=>jump(0);
$('#scrub').oninput=e=>jump(Number(e.target.value));
$('#skip').onclick=()=>{
  const skip=$('.stage').classList.toggle('skipped');
  $('#skip').innerHTML=skip?icon('book')+'Show story':'Skip story'+icon('skip');
};
$('#why').onclick=()=>{
  stop();
  const open=$('#whyLine').hidden;
  $('#whyLine').hidden=!open;
  $('#why').setAttribute('aria-expanded',String(open));
  $('#why').textContent=open?'Hide':'Why?';
};
$('#method').onchange=e=>{method=e.target.value;rebuild()};
$('#copy').onclick=async()=>{
  const code=sourceLines().join('\n'),language=Language.name(),message=language+' code copied';
  try { await navigator.clipboard.writeText(code);notify(message) }
  catch {
    const area=document.createElement('textarea');area.value=code;document.body.append(area);area.select();
    if(document.execCommand('copy')){area.remove();notify(message)}
    else{area.remove();window.prompt('Select and copy the '+language+' code',code)}
  }
};
function setForm(data){
  $('#numbers').value=data.nums.join(', ');$('#target').value=data.target;$('#error').textContent='';
}
function labForm(data){
  if(lab.collection==='workshop'){
    for(const [k,t] of lab.fields)$('#lab-'+k).value=t==='String'||t==='char'?data[k]:JSON.stringify(data[k]);
  }else if(lab.collection==='arrays')$('#lab-arr').value=data.arr.join(', ');
  else for(const [key] of lab.fields)$('#lab-'+key).value=data[key];
  $('#error').textContent='';
}
$('#edit').onclick=()=>{
  stop();
  $('#searchFields').hidden=!!lab;
  $('#labFields').hidden=!lab;
  if(lab){
    const input=lab.collection==='workshop'?Workshop.fields(lab):lab.collection==='arrays'?
      `<label for="lab-arr">Array values</label><input id="lab-arr" autocomplete="off" maxlength="64">
       <p>Enter 1 to 6 whole numbers from ${lab.id==='sorted'?'−99':'1'} to 99. Separate them with a space or comma. These limits keep the picture readable.</p>`:
      (lab.collection==='pattern'?'<p>This exercise allows n up to '+lab.maximum+'. Try 1 to 5 here so every printed position fits on the screen.</p>':'')+lab.fields.map(([key,label,min,max])=>
      `<label for="lab-${key}">${label} · ${key}</label><input inputmode="numeric" id="lab-${key}" maxlength="8" autocomplete="off" aria-describedby="range-${key}"><p id="range-${key}">Use a whole number from ${min} to ${max}.</p>`
    ).join('');
    $('#labFields').innerHTML=input+'<div class="presets">'+lab.examples.map(({label},i)=>`<button type="button" data-example="${i}">${label}</button>`).join('')+'</div>';
    if(Language.python()&&lab.problem){
      for(const [key,type] of lab.fields){
        const types={String:'str',char:'str',double:'float',boolean:'bool',long:'int'};
        const typeName=t=>t.endsWith('[]')?'list['+typeName(t.slice(0,-2))+']':types[t]||t;
        $('#labFields label[for="lab-'+key+'"]').textContent=(lab.problem.python.names[key]||key)+' · '+typeName(type);
        if(type==='Tree')$('#hint-'+key).textContent='Use level order, like [3, None, 7]. Both None and null mean a missing child.';
      }
    }
    $$('[data-example]').forEach(b=>b.onclick=()=>labForm(lab.examples[Number(b.dataset.example)].values));
    labForm(values);
  }else setForm({nums,target});
  $('#editor').showModal();
};
$$('[data-preset]').forEach(b=>b.onclick=()=>setForm(presets[Number(b.dataset.preset)]));
$('#custom').onsubmit=e=>{
  e.preventDefault();
  let prepared;
  try{
    if(lab?.collection==='workshop'){
      const next=Workshop.parse(lab,Object.fromEntries(lab.fields.map(([k])=>[k,$('#lab-'+k).value])));
      prepared=selectedMethod().trace(next);
      values=next;
    }else if(lab?.collection==='arrays')values=ArrayLabs.parse(lab,$('#lab-arr').value);
    else if(lab)values=CourseLabs.parse(lab,Object.fromEntries(lab.fields.map(([k])=>[k,$('#lab-'+k).value])));
    else ({nums,target}=Search.parse($('#numbers').value,$('#target').value));
  }catch(err){$('#error').textContent=err.message;return}
  $('#editor').close();rebuild(prepared);
};

const modules=[
  ['Beginner problems',83],['Sorting',7],['Arrays',32],['Hashing',6],['Binary search',32],
  ['Strings · Basic and medium',7],['Recursion',22],['Linked lists',49],['Bit manipulation',14],['Greedy algorithms',14],
  ['Sliding window and two pointers',13],['Stacks and queues',31],['Binary trees',32],['Binary search trees',15],['Heaps',20],
  ['Graphs',46],['Dynamic programming',53],['Tries',7],['Strings · Advanced algorithms',9],['Maths',3]
];
function lessonLink(item){
  const done=marked('done',item);
  const marks=(marked('save',item)?'<span role="img" aria-label="Saved">'+icon('bookmark')+'</span>':'')+
    (done?'<span role="img" aria-label="Completed">'+icon('checkCircle')+'</span>':'');
  const content=`<span class="easy" data-difficulty="${item.level}">${item.level}</span><strong>${escapeHTML(item.title)}</strong>${marks}`;
  return `<a href="${item.href}" class="lessonLink ${done?'complete':''}">${content}<span class="rowType" aria-hidden="true">${icon('playCircle')}<span>Play</span></span></a>`;
}
function pathHeader(){
  const next=nextUp();
  const allDone=library.every(l=>marked('done',l));
  $('#coverage').textContent=library.length;
  $('#pathMessage').textContent=allDone?'You finished every playable lesson. Try a different input and predict the answer before you press Play.':
    prefs.last?'Watch Kit, step through the '+Language.name()+' code, then try to solve it with your own input.':'Start with Kit’s apple baskets. Learn how a computer makes a choice, then change the numbers and try it yourself.';
  $('#startLesson').href=next.href;
  $('#startLesson').innerHTML=icon('play')+(allDone?'Revisit':prefs.last===next.id?'Continue':'Start')+' · '+next.title;
}
let mode='all';
function list(keepOpen=false){
  const opened=new Set(keepOpen===true?$$('#modules details[open]').map(d=>d.dataset.key):[]);
  const query=$('#search').value.trim().toLowerCase();
  const level=$('#level').value,filtering=!!query||!!level||mode==='animated';
  let found=0;
  const html=modules.map(([name,count],i)=>{
    const topic=sheet.filter(item=>item.module===i);
    const shown=topic.filter(item=>{
      if(mode==='todo'&&marked('done',item))return false;
      if(level&&item.level!==level)return false;
      return [name,item.group,item.title,item.tags,item.slug.replaceAll('-',' '),item.level].join(' ').toLowerCase().includes(query);
    });
    if(!shown.length)return '';
    found+=shown.length;
    const groups=Array.from(new Set(shown.map(item=>item.group))).map(groupName=>{
      const subset=shown.filter(item=>item.group===groupName);
      const items=['Concept','Easy','Medium','Hard'].map(d=>subset.filter(l=>l.level===d).map(lessonLink).join('')).join('');
      const key='g'+i+'-'+encodeURIComponent(groupName);
      const open=keepOpen===true?opened.has(key):filtering||subset.some(l=>l===nextUp()||l.id===prefs.last||l===searchLesson);
      return `<details class="pathGroup" data-key="${key}" ${open?'open':''}>
        <summary>${icon('right')} ${escapeHTML(groupName)} <small>${subset.filter(l=>marked('done',l)).length} / ${subset.length} done</small></summary>
        ${items}</details>`;
    }).join('');
    const complete=topic.filter(l=>marked('done',l)).length;
    const ready=shown.filter(item=>item.playable).length;
    const open=keepOpen===true?opened.has('m'+i):filtering||ready>0;
    return `<article class="module card ${ready?'available':''}">
      <details class="moduleBody" data-key="m${i}" ${open?'open':''}>
      <summary class="moduleTitle"><span>${String(i+1).padStart(2,'0')}</span><h3>${name}</h3>
      ${ready?`<small class="playCount">${ready} animated</small>`:''}<small>${complete} / ${count} done</small>${icon('down')}</summary>
      <a href="#guide/${i+1}" class="quickStart">${icon('book')} Explore ${escapeHTML(name)} ${icon('right')}</a>
      ${groups}</details></article>`;
  }).join('');
  $('#matches').textContent=found+' of 495 items';
  $('#modules').innerHTML=html||'<div class="empty card">No matches. <button class="link" data-mode="clear">Clear filters</button></div>';
}
function changeMode(next){
  if(next==='clear'){$('#search').value='';$('#level').value='';next='all'}
  mode=next;
  $$('.catalogTools button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  list();
}
function openLesson(item){
  if(steps.length && item===current)return;
  if(steps.length)savedRuns.set(current.id,{method,values,pos});
  if(!$('#whyLine').hidden)$('#why').click();
  current=item;
  lab=item===searchLesson?null:item;
  const run=savedRuns.get(item.id);
  method=run?.method??(lab?lab.methods[0].id:'binary');
  values=run?.values??lab?.examples[0].values;
  prefs.last=item.id;
  storePrefs();
  $('#lesson').classList.toggle('activity',!!lab);
  $('#lesson').classList.toggle('workshop',lab?.collection==='workshop');
  $('.crumb').innerHTML=`<a href="#home">All topics</a>${icon('right')}<button data-go="topic">${modules[item.module][0]}</button>${icon('right')}<span>${item.group}</span>`;
  $('.titleGroup h1').textContent=item.title;
  $('.titleGroup .easy').textContent=item.level;
  const source=$('.titleGroup .source');
  source.href=item.url;
  source.ariaLabel=source.title=item.guided?(item.restricted?'Original topic on takeUforward · Sign-in required':'Original topic on takeUforward'):'Original question on takeUforward';
  $('#diagramName').textContent=lab?lab.diagram:'Array';
  $('#cells').hidden=$('.goal').hidden=!!lab;
  $('#labDiagram').hidden=!lab;
  $('#method').innerHTML=lab?lab.methods.map(m=>`<option value="${m.id}">${m.name}</option>`).join(''):searchOptions;
  $('#method').value=method;
  $('#method').disabled=$('#method').options.length<2;
  $('#lesson').classList.toggle('printing',item.collection==='pattern');
  $('#printJumps').hidden=item.collection!=='pattern';
  $('#scene').dataset.story=item.id;
  $('#art').className='';
  $('#art').innerHTML=lab?visual().art.scene(item.id):Art.scene;
  if($('.stage').classList.contains('skipped'))$('#skip').click();
  $('#code').scrollLeft=0;
  const next=library[library.indexOf(item)+1];
  $('#lessonFooter').innerHTML=`<a href="#home">${icon('grid')} All topics</a><button class="link" data-notebook="${encodeURIComponent(item.ref)}">${icon('note')} My notebook</button>${next?`<a href="${next.href}">Next lesson · ${next.title} ${icon('arrow')}</a>`:'<a href="#revision">Your revision list '+icon('bookmark')+'</a>'}`;
  rebuild();
  if(run?.pos)showStep(run.pos);
}
$('#search').oninput=list;$('#level').onchange=list;
function choose(name){
  stop();view=name;
  $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  $('#watch').hidden=view!=='watch';$('#reading').hidden=view==='watch';
  if(view!=='watch') $('#reading').innerHTML=lab?Study.render(view,lab,selectedMethod(),steps,pos):Lesson.render(view,{steps,nums,target,method,pos});
}
const titles={welcome:'Welcome',home:'Learning path',lesson:'Binary search in Java',revision:'Revision'};
function route(event){
  const name=location.hash.slice(1);
  const item=library.find(l=>l.href===location.hash)||(name==='topic'?searchLesson:null);
  const guide=/^guide\/(?:[1-9]|1\d|20)$/.test(name)?Number(name.split('/')[1])-1:-1;
  const section=guide!==-1?'guide':item?'lesson':Object.hasOwn(titles,name)?name:'welcome';
  TopicGuides.stop();
  stop();
  document.body.dataset.page=section;
  document.title='AlgoGrove · '+(guide!==-1?modules[guide][0]:item?.title||titles[section]);
  $('#guide').hidden=guide===-1;
  if(guide!==-1)TopicGuides.show(guide);
  if($('#notebook').open)$('#notebook').close();
  $('#welcome').hidden=section!=='welcome';
  for(const id of ['lesson','home','revision']){
    $('#'+id).hidden=id!==section;
    const link=id==='lesson'?$('#openLesson'):$('nav a[href="#'+id+'"]');
    if(id===section||id==='home'&&guide!==-1)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  if(section==='home'){pathHeader();list()}
  if(section==='lesson'){
    openLesson(item);
    choose(name==='topic'?'topic':'watch');
    if(view==='watch')showStep(pos);
  }
  if(section==='revision')revision();
  if(event){
    const heading=$('#'+section+' h1');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
  }
  window.scrollTo(0,0);
}
function revision(){
  const saved=sheet.filter(l=>marked('save',l));
  $('#revision').innerHTML=`<h1>Revision</h1><p>Items you’ve saved on this device.</p><div class="card empty">${saved.length?saved.map(lessonLink).join(''):Art.avatar('pip')+'<h2>No saved lessons yet</h2><p>Use “Revise later” inside a lesson or notebook to keep it here.</p><a class="btn green" href="'+nextUp().href+'">Open lesson</a>'}</div>`;
}
$('#notebook').addEventListener('close',()=>{
  const ref=$('#notebook').dataset.opened;
  if(!$('#home').hidden)list(true);else if(!$('#revision').hidden)revision();
  if(!$('#guide').hidden){
    const item=sheet.find(l=>l.ref===decodeURIComponent(ref));
    if(item&&$('#guide .lessonLink')?.dataset.notebook===ref)$('#guide .lessonLink').outerHTML=lessonLink(item);
    return;
  }
  const b=$$(document.body.dataset.page==='home'?'#modules [data-notebook]':'#revision [data-notebook]').find(btn=>btn.dataset.notebook===ref);
  if(b && $('#lesson').hidden)b.focus({preventScroll:true});
});
window.onhashchange=route;
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(!b)return;
  const data=b.dataset;
  if(data.language){changeLanguage(b);return}
  if(data.mode){changeMode(data.mode);return}
  if(data.notebook){
    $('#notebook').dataset.opened=data.notebook;
    stop();TopicGuides.stop();
    const item=sheet.find(row=>row.ref===decodeURIComponent(data.notebook));
    Notebook.open({...item,id:item.ref});
    return;
  }
  if(data.study&&lab){Study.click(b);return}
  if(data.trycase!==undefined&&lab){
    values=lab.examples[Number(data.trycase)].values;
    choose('watch');rebuild();
    $('.tabs').scrollIntoView({block:'start'});
    $('#play').focus({preventScroll:true});
    return;
  }
  if(b.hash===current.href && location.hash===current.href){choose('watch');window.scrollTo(0,0)}
  if(data.view || data.go || data.run || data.step!=null){
    if(data.phase||data.jump){jump(Number(data.step));return}
    if(data.run){$('#method').value=method=data.run;rebuild()}
    choose(data.view||data.go||'watch');
    if(data.step!=null)jump(Number(data.step));
    if(!data.view){
      $('.tabs [aria-pressed="true"]').focus({preventScroll:true});
      $('.tabs').scrollIntoView({block:'start'});
    }
    if(data.view && innerWidth<741) b.scrollIntoView({inline:'nearest',block:'nearest'});
    if(view==='watch')showStep(pos);
  }
  if(data.answer!=null)Lesson.answer(b);
  if(data.retry!=null){Lesson.resetQuiz();choose('quiz')}
});
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||$('#lesson').hidden||view!=='watch'||$('dialog[open]')||e.target.closest('input,select,button,a'))return;
  if(['ArrowRight','ArrowLeft',' '].includes(e.key)){
    e.preventDefault();
    if(e.key===' ')$('#play').click();
    else jump(pos+(e.key==='ArrowRight'?1:-1));
  }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();TopicGuides.stop()}});
window.addEventListener('resize',()=>{if(!$('#lesson').hidden&&view==='watch')showStep(pos)});
syncPrefs();route();
