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
$('#art').innerHTML=Art.scene;
$('#welcomeArt').innerHTML=Art.welcome;
$('#cover').innerHTML=Art.scene.replace(/ id="[^"]*"/g,'');
$('#crew').innerHTML=Art.avatar('kit');
const cast={prof:['Professor Acorn','Teacher','I explain why each step works.'],kit:['Kit','Student','I ask questions and turn the pages.'],pip:['Pip','Helper','I watch out for easy mistakes.']};
$('#cast').innerHTML=Object.entries(cast).map(([k,[name,role,words]])=>`<div>${Art.avatar(k)}<div><strong>${name} · ${role}</strong><p>${words}</p></div></div>`).join('');
const presets=[{nums:[2,5,8,12,16,23,38,56,72],target:23},{nums:[-1,0,3,5,9,12],target:2},{nums:[4],target:4}];
let {nums,target}=presets[0],method='binary',steps=[],pos=0,timer=0,playing=false,view='watch',prior=null,toastTimer;
let prefs={done:false,save:false,dark:false};
try { Object.assign(prefs,JSON.parse(localStorage.getItem('algogrove.v1')||'{}')); } catch { $('#storageWarning').hidden=false }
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
  $('#done').innerHTML=icon('checkCircle')+(prefs.done?'Completed':'Mark as done');
  $('#save').innerHTML=icon('bookmark')+(prefs.save?'Saved':'Revise later');
  for(const key of ['done','save']) $('#'+key).setAttribute('aria-pressed',String(prefs[key]));
  $('#total').textContent=$('progress').value=Number(prefs.done);
  $('#badge').hidden=!prefs.save;
}
for (const [id,key] of [['theme','dark'],['done','done'],['save','save']]){
  $('#'+id).onclick=()=>{prefs[key]=!prefs[key];storePrefs()};
}
$('#crew').onclick=()=>{stop();$('#about').showModal()};
$$('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const escapeHTML=str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function syntax(src) {
  const [body,comment]=src.split('//');
  return escapeHTML(body).replace(/\b(class|public|int|while|if|else|return|Solution|search|target|low|mid|high|i|\d+)\b/g,token=>{
    const key=['class','public','int'].includes(token)?'type':['if','while','else','return'].includes(token)?'keyword':/^\d+$/.test(token)?'number':token;
    return `<span class="${key}">${token}</span>`;
  })+(comment?`<span class="comment">//${comment}</span>`:'');
}
function rebuild(){
  stop();
  steps=Search.trace(method,nums,target);
  $('#goal').textContent=target;
  $('#scrub').max=steps.length-1;
  $('#code').innerHTML=Search.lines[method].map((l,i)=>`<div class="line" data-line="${i+1}"><span class="ln">${i+1}</span><code>${syntax(l)}</code></div>`).join('');
  const size=Math.max(...nums.map(n=>String(n).length));
  $('#cells').style.setProperty('--count',nums.length);
  $('#cells').style.setProperty('--digits',size);
  $('#cells').style.setProperty('--min',Math.max(32,11+size*9)+'px');
  $('#cells').innerHTML=nums.map((n,i)=>`<div class="cell" data-index="${i}"><div class="pointer"></div><div class="box">${n}</div><span>${i}</span></div>`).join('');
  prior=null;
  showStep(0);
}
function showStep(index){
  const reverse=index<pos;
  pos=Math.max(0,Math.min(steps.length-1,index));
  const s=steps[pos],bin=method==='binary',finished=s.result!==undefined;
  $('#speaker').textContent=cast[s.actor][0];
  $('#bubble').textContent=s.speech;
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
  $$('.line').forEach(node=>{
    const active=Number(node.dataset.line)===s.line;
    node.classList.toggle('current',active);
    if(active) node.setAttribute('aria-current','step'); else node.removeAttribute('aria-current');
  });
  const code=$('#code'),line=$('.line.current');
  if(code.scrollHeight>code.clientHeight)code.scrollTop=line.offsetTop-(code.clientHeight-line.offsetHeight)/2;
  $('#message').textContent=s.note;
  $('#caption').classList.toggle('success',s.kind==='found');
  const values=bin?{low:s.low,mid:s.mid,high:s.high,target}:{i:s.i,'nums.length':nums.length,target};
  $('#live').innerHTML=Object.entries(values).map(([key,v])=>`<div class="var"><span class="${key}">${key}</span> <b>${v??'—'}</b></div>`).join('');
  $('#counter').innerHTML=`Step <b>${pos+1}</b> of ${steps.length}`;
  $('#scrub').value=pos;
  $('#scrub').style.setProperty('--filled',pos/(steps.length-1)*100+'%');
  $('#prev').disabled=!pos;$('#next').disabled=finished;
  $('#bridge').innerHTML=`${Art.avatar(s.actor)}<div><h3>From story to code</h3><p>${Lesson.bridge(s,method,nums,target)}</p></div><button data-go="explain">Explanation ${icon('right')}</button>`;
  prior=s;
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
$('#method').onchange=e=>{method=e.target.value;rebuild()};
$('#copy').onclick=async()=>{
  const java=Search.lines[method].join('\n');
  try { await navigator.clipboard.writeText(java);notify('Java code copied') }
  catch {
    const area=document.createElement('textarea');area.value=java;document.body.append(area);area.select();
    if(document.execCommand('copy')){area.remove();notify('Java code copied')}
    else{area.remove();window.prompt('Select and copy the Java code',java)}
  }
};
function setForm(data){
  $('#numbers').value=data.nums.join(', ');$('#target').value=data.target;$('#error').textContent='';
}
$('#edit').onclick=()=>{stop();setForm({nums,target});$('#editor').showModal()};
$$('[data-preset]').forEach(b=>b.onclick=()=>setForm(presets[Number(b.dataset.preset)]));
$('#custom').onsubmit=e=>{
  e.preventDefault();
  let entry;
  try{entry=Search.parse($('#numbers').value,$('#target').value)}
  catch(err){$('#error').textContent=err.message;return}
  nums=entry.nums;target=entry.target;$('#editor').close();rebuild();
};

const modules=[
  ['Beginner problems',83],['Sorting',7],['Arrays',32],['Hashing',6],['Binary search',32],
  ['Strings · Basic and medium',7],['Recursion',22],['Linked lists',49],['Bit manipulation',14],['Greedy algorithms',14],
  ['Sliding window and two pointers',13],['Stacks and queues',31],['Binary trees',32],['Binary search trees',15],['Heaps',20],
  ['Graphs',46],['Dynamic programming',53],['Tries',7],['Strings · Advanced algorithms',9],['Maths',3]
];
function lessonLink(){
  return `<a href="#lesson" class="lessonLink"><span class="easy">Easy</span><strong>Search X in a sorted array</strong>${prefs.done?icon('checkCircle'):''}${icon('right')}</a>`;
}
function list(){
  const query=$('#search').value.trim().toLowerCase();
  const level=$('#level').value;
  $('#modules').innerHTML=modules.map(([name,count],i)=>{
    const available=i===4;
    const tags=name+(available?' search x in a sorted array linear search fundamentals java easy':'');
    if(!tags.toLowerCase().includes(query) || (level && (!available||level!=='Easy'))) return '';
    return `<article class="module card ${available?'available':''}">
      <div class="moduleTitle"><span>${String(i+1).padStart(2,'0')}</span><h3>${name}</h3>
      <small>${count} items</small>${available?'<a href="#topic">Topic guide</a>':'<small>Planned</small>'}</div>
      ${available?lessonLink():''}</article>`;
  }).join('')||'<div class="empty card">No lessons match these filters. Try “binary search” with All levels.</div>';
}
$('#search').oninput=list;$('#level').onchange=list;
function choose(name){
  stop();view=name;
  $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  $('#watch').hidden=view!=='watch';$('#reading').hidden=view==='watch';
  if(view!=='watch') $('#reading').innerHTML=Lesson.render(view,{steps,nums,target,method,pos});
}
const titles={welcome:'Welcome',home:'Learning path',lesson:'Binary search in Java',revision:'Revision'};
function route(event){
  const name=location.hash.slice(1);
  const section=name==='topic'?'lesson':Object.hasOwn(titles,name)?name:'welcome';
  stop();
  document.body.dataset.page=section;
  document.title='AlgoGrove · '+titles[section];
  $('#welcome').hidden=section!=='welcome';
  for(const id of ['lesson','home','revision']){
    $('#'+id).hidden=id!==section;
    const link=$('nav a[href="#'+id+'"]');
    if(id===section)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  if(section==='home')list();
  if(section==='lesson')choose(name==='topic'?'topic':'watch');
  if(section==='revision'){
    $('#revision').innerHTML=`<h1>Revision</h1><p>Lessons you’ve saved on this device.</p><div class="card empty">${prefs.save?lessonLink():Art.avatar('pip')+'<h2>No saved lessons yet</h2><p>Use “Revise later” inside a lesson to keep it here.</p><a class="btn green" href="#lesson">Open lesson</a>'}</div>`;
  }
  if(event){
    const heading=$('#'+section+' h1');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
  }
  window.scrollTo(0,0);
}
window.onhashchange=route;
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(!b)return;
  const data=b.dataset;
  if(b.hash==='#lesson' && location.hash==='#lesson'){choose('watch');window.scrollTo(0,0)}
  if(data.view || data.go || data.run || data.step!=null){
    if(data.run){$('#method').value=method=data.run;rebuild()}
    choose(data.view||data.go||'watch');
    if(data.step!=null)jump(Number(data.step));
    if(!data.view) $('.tabs').scrollIntoView({block:'start'});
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
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.addEventListener('resize',()=>{if(!$('#lesson').hidden&&view==='watch')showStep(pos)});
syncPrefs();rebuild();route();
