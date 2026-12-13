'use strict';

const TopicGuides=(()=>{
  const all=[...GuidesA,...GuidesB];
  let index=0,pos=0,timer=null,guide=all[0];
  function stop(){
    if(timer)clearTimeout(timer);
    timer=null;
    if($('#guidePlay'))$('#guidePlay').innerHTML=(pos===guide.steps.length-1?icon('reset')+'Replay':icon('play')+'Play');
  }
  function draw(at){
    const {steps}=guide;
    pos=Math.max(0,Math.min(steps.length-1,at));
    const frame=steps[pos];
    $('#guideMemory').textContent=frame.picture;
    $('#guideWatch').textContent=frame.watch;
    $('#guideValue').textContent=frame.value;
    $('#guideNote').textContent=frame.note;
    $('#guideCost').textContent=frame.cost;
    $$('#guide [data-line-index]').forEach((button,i)=>{
      if(i===pos)button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    });
    $('#guideCount').textContent='Step '+(pos+1)+' of '+steps.length;
    $('#guidePrev').disabled=!pos;
    $('#guideNext').disabled=pos===steps.length-1;
    if(!timer || pos===steps.length-1)stop();
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      $('#guideMemory').animate([{transform:'translateY(4px)',opacity:.58},{transform:'translateY(0)',opacity:1}],{duration:260});
  }
  function schedule(){
    timer=setTimeout(()=>{draw(pos+1);if(timer)schedule()},3200);
  }
  function show(topic,at=0){
    stop();
    index=topic;
    guide=Language.python()?GuidePython.make(topic,all[topic]):all[topic];
    const title=modules[topic][0];
    const items=sheet.filter(l=>l.module===topic);
    const first=items.find(l=>l.playable&&!marked('done',l))||items.find(l=>!marked('done',l))||items[0];
    const safe=v=>escapeHTML(String(v));
    const source=Language.python()?GuidePython.source(guide):'import java.util.*;\nclass Example {\n'+(guide.helper?guide.helper+'\n':'')+
      '  public static void main(String[] args) {\n'+guide.steps.map(s=>'    '+s.code+'\n    System.out.println(String.valueOf('+s.watch+'));').join('\n')+'\n  }\n}';
    const highlight=code=>code.split('\n').map(line=>Language.codeSyntax(line)).join('\n');
    $('#guide').innerHTML=`
      <div class="crumb"><a href="#home">All topics</a>${icon('right')} Topic ${topic+1} of 20</div>
      <h1>${title}</h1>
      <p class="guideSummary">${safe(guide.intro)}</p>
      <div class="guideLesson">
        <div class="card guidePicture">
          <div class="guideStory">${Art.avatar('prof')}<p>${safe(guide.analogy)}</p></div>
          <h2>${icon('array')} Memory sketch</h2>
          <pre id="guideMemory"></pre>
          <p id="guideNote" role="status"></p>
        </div>
        <div class="card guideJava">
          <div class="guideLanguage">${Language.switcher()}<h2>Choose a step</h2></div>
          <div class="guideLines">${guide.steps.map((s,i)=>`<button data-line-index="${i}"><span>${i+1}</span><code>${highlight(s.code)}</code></button>`).join('')}</div>
          <div class="guideWatch"><small>Value after this step</small><code id="guideWatch"></code><b id="guideValue"></b></div>
        </div>
        <div class="card guideControls">
          <button id="guidePrev" aria-label="Previous step">${icon('prev')}</button>
          <button class="btn green" id="guidePlay"></button>
          <button id="guideNext" aria-label="Next step">${icon('next')}</button>
          <span id="guideCount"></span>
          <p id="guideCost"></p>
        </div>
        <article class="card prose">
          <h2>When to use it</h2><p>${safe(guide.spot)}</p>
          <h3>Pattern to remember</h3><p>${safe(guide.pattern)}</p>
          <div class="guideStory">${Art.avatar('pip')}<p>${safe(guide.mistake)}</p></div>
        </article>
        <article class="card prose">
          <h2>Try explaining it</h2>
          <div class="guideStory">${Art.avatar('kit')}<p>${safe(guide.question)}</p></div>
          <details><summary>Check your answer</summary><p>${safe(guide.answer)}</p></details>
          <details class="guideExample"><summary>Full ${Language.name()} example</summary>
            <div class="guideLanguage">${Language.switcher()}</div>
            <pre class="study-source">${safe(source)}</pre>
          </details>
        </article>
      </div>
      <article class="card guidePractice"><h2>Practise this topic</h2>${lessonLink(first)}</article>
      <div class="guideNav"><a href="#home">${icon('grid')} Learning path</a>
      ${index<19?`<a href="#guide/${index+2}">Next · ${modules[index+1][0]} ${icon('arrow')}</a>`:''}</div>`;
    $('#guidePrev').onclick=()=>{stop();draw(pos-1)};
    $('#guideNext').onclick=()=>{stop();draw(pos+1)};
    $('#guidePlay').onclick=()=>{
      if(timer)return stop();
      if(pos===guide.steps.length-1)draw(0);
      $('#guidePlay').innerHTML=icon('pause')+'Pause';
      schedule();
    };
    $$('#guide [data-line-index]').forEach((button,i)=>button.onclick=()=>{stop();draw(i)});
    draw(at);
  }
  function refreshLanguage(){
    if($('#guide').hidden)return;
    const open=$$('#guide details').map(detail=>detail.open);
    const area=document.activeElement?.closest('#guide .guideExample')?'.guideExample':'.guideJava';
    show(index,pos);
    $$('#guide details').forEach((detail,i)=>detail.open=open[i]);
    $('#guide '+area+' [data-language="'+Language.name().toLowerCase()+'"]')?.focus({preventScroll:true});
  }
  return {show,stop,refreshLanguage};
})();
