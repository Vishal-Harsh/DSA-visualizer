'use strict';

const Notebook = (() => {
  const temporary = new Map();
  const key = id => 'algogrove.notebook.v1.'+id;
  const text = value => typeof value==='string' ? value : '';
  const blank = () => ({action:'',values:''});
  const warning = 'Notes are only in this tab. Copy them before closing or refreshing.';

  function read(id){
    if(temporary.has(id))return {draft:temporary.get(id),available:false};
    let data, available=true;
    try { data=JSON.parse(localStorage.getItem(key(id))); }
    catch { available=false; }
    const steps = Array.isArray(data?.steps) && data.steps.length ?
      data.steps.map(s => ({action:text(s?.action),values:text(s?.values)})) : [blank()];
    const pos = Number.isInteger(data?.pos) && data.pos>=0 && data.pos<steps.length ? data.pos : 0;
    const draft = {restate:text(data?.restate),plan:text(data?.plan),check:text(data?.check),
      notes:text(data?.notes),steps,pos};
    return {draft,available};
  }

  function write(id,draft){
    try {
      localStorage.setItem(key(id),JSON.stringify(draft));
      temporary.delete(id);
      return true;
    } catch {
      temporary.set(id,draft);
      return false;
    }
  }

  function sourceURL(value){
    try {
      const url = new URL(value);
      if(url.protocol==='https:' || url.protocol==='http:')return url.href;
    } catch {}
    return '';
  }

  function prompts(learning){
    const questions = [
      ['Restate','1. Say it your way',learning ?
        'How would you explain the idea to a friend?' : 'What do you get as input? What answer do you need?'],
      ['Plan','2. Make a plan',learning ?
        'Where could you use this idea? Pick a small example.' : 'How could you solve a tiny example by hand?'],
      ['Check','3. Test a limit',learning ?
        'Try an unusual example, called an edge case. Does the idea still work?' :
        'Try an edge case, such as the smallest allowed input. What answer do you expect?']
    ];
    return questions.map(([name,title,question]) => `<div>
      <label for="nb${name}">${title}</label>
      <p id="nb${name}Help">${question}</p>
      <textarea id="nb${name}" rows="2" data-note="${name.toLowerCase()}" aria-describedby="nb${name}Help"></textarea>
    </div>`).join('');
  }

  function layout(item,url){
    const learning = item.kind==='learning';
    return `<header class="nb-top">
      <div><span>Independent study · ${escapeHTML(text(item.level))}</span>
        <h2 id="nbTitle">${escapeHTML(text(item.title))}</h2></div>
      <button id="nbClose" class="close" type="button" aria-label="Close notebook" autofocus>${icon('x')}</button>
    </header>
    <div class="nb-body">
      <div class="nb-start">
        <span aria-hidden="true">${Art.avatar('kit')}</span>
        <p id="nbIntro">${item.playable?'Try solving the example before replaying the lesson.':'This entry has no animation yet.'} ${url ? 'The original opens online and may ask you to sign in.' : 'The original link is unavailable.'} ${location.hash!=='#guide/'+(item.module+1)?`<a href="#guide/${item.module+1}" id="nbGuide">Explore this topic ${icon('arrow')}</a>`:''}</p>
        ${url ? `<a id="nbSource" class="btn" target="_blank" rel="noopener noreferrer">Original ${learning?'lesson':'question'} ${icon('external')}</a>` : ''}
      </div>
      <section aria-label="Your thinking" class="nb-prompts">${prompts(learning)}</section>
      <section aria-labelledby="nbDry">
        <h3 id="nbDry">My dry run</h3>
        <p>Follow your plan by hand. Write one step per row. Use Previous and Next to review what you wrote.</p>
        <div class="nb-controls">
          <span id="nbPosition" role="status"></span>
          <div>
            <button class="btn" id="nbPrev">${icon('prev')} Previous</button>
            <button class="btn" id="nbNext">Next ${icon('next')}</button>
            <button class="btn" id="nbAdd">Add step</button>
          </div>
        </div>
        <div class="nb-scroll" tabindex="0" role="region" aria-label="My steps">
          <table id="nbTrace" aria-labelledby="nbDry">
            <thead><tr><th scope="col">Step</th><th scope="col">What I do</th><th scope="col">Values now</th></tr></thead>
            <tbody></tbody>
          </table>
        </div>
        <button id="nbRemove" hidden>Remove empty step</button>
      </section>
      <details><summary>More notes</summary>
        <textarea id="nbNotes" data-note="notes" rows="3" aria-label="More notes"></textarea>
      </details>
    </div>
    <footer class="nb-bottom">
      <span id="nbStatus" role="status"></span>
      <button id="nbSave" class="btn"></button>
      <button id="nbDone" class="btn green"></button>
    </footer>`;
  }

  function open(item){
    const dialog = document.getElementById('notebook');
    const find = selector => dialog.querySelector(selector);
    const url = sourceURL(item.url);
    const {draft,available} = read(item.id);
    dialog.setAttribute('aria-labelledby','nbTitle');
    dialog.setAttribute('aria-describedby','nbIntro');
    dialog.innerHTML = layout(item,url);
    if(url)find('#nbSource').href=url;
    if(find('#nbGuide'))find('#nbGuide').onclick=()=>dialog.close();
    // Treat all pasted material, including sample HTML or Java, as literal text.
    dialog.querySelectorAll('[data-note]').forEach(el=>el.value=draft[el.dataset.note]);
    find('details').open=!!draft.notes;
    const body=find('#nbTrace tbody'), scroll=find('.nb-scroll'), status=find('#nbStatus');

    function storageNotice(ok,message){
      const next=ok?message:warning;
      if(status.textContent!==next)status.textContent=next;
      status.classList.toggle('nb-warning',!ok);
    }
    function save(){
      storageNotice(write(item.id,draft),'Notes saved in this browser.');
    }
    function marks(){
      for(const [name,id,on,off,symbol] of [
        ['done','#nbDone','Completed','Mark as done','checkCircle'],
        ['save','#nbSave','Saved','Revise later','bookmark']
      ]){
        const active=marked(name,item);
        const button=find(id);
        button.setAttribute('aria-pressed',String(active));
        button.innerHTML=icon(symbol)+(active?on:off);
      }
    }
    function emptyStep(){
      const {action,values} = draft.steps[draft.pos];
      find('#nbRemove').hidden=draft.steps.length===1 || !!action || !!values;
    }
    function drawRows(){
      body.innerHTML=draft.steps.map((_,i)=>`<tr data-nb-row="${i}">
        <th scope="row"><button aria-label="Review step ${i+1}">${i+1}</button></th>
        <td><textarea rows="2" data-cell="action" aria-label="Step ${i+1}, what I do"></textarea></td>
        <td><textarea rows="2" data-cell="values" aria-label="Step ${i+1}, values now"></textarea></td>
      </tr>`).join('');
      draft.steps.forEach((step,i)=>{
        body.rows[i].querySelectorAll('textarea').forEach(el=>el.value=step[el.dataset.cell]);
      });
    }
    function select(pos){
      const old=body.querySelector('[aria-current]');
      if(old)old.removeAttribute('aria-current');
      draft.pos=Math.max(0,Math.min(pos,draft.steps.length-1));
      const row=body.rows[draft.pos];
      row.setAttribute('aria-current','step');
      find('#nbPosition').textContent=`Step ${draft.pos+1} of ${draft.steps.length}`;
      find('#nbPrev').disabled=draft.pos===0;
      find('#nbNext').disabled=draft.pos===draft.steps.length-1;
      emptyStep();
      const bounds=row.getBoundingClientRect();
      const top=find('#nbTrace thead').getBoundingClientRect().bottom;
      const bottom=scroll.getBoundingClientRect().bottom;
      if(bounds.top<top)scroll.scrollTop+=bounds.top-top;
      else if(bounds.bottom>bottom)scroll.scrollTop+=bounds.bottom-bottom;
    }

    body.addEventListener('focusin',event=>{
      const row=event.target.closest('tr');
      if(row && Number(row.dataset.nbRow)!==draft.pos)select(Number(row.dataset.nbRow));
    });
    dialog.oninput=event=>{
      const el=event.target;
      if(el.dataset.note)draft[el.dataset.note]=el.value;
      else if(el.dataset.cell){
        const pos=Number(el.closest('tr').dataset.nbRow);
        draft.steps[pos][el.dataset.cell]=el.value;
        if(pos!==draft.pos)select(pos);
        emptyStep();
      } else return;
      save();
    };
    dialog.onclick=event=>{
      const button=event.target.closest('button');
      if(!button)return;
      switch(button.id){
        case 'nbClose': dialog.close();return;
        case 'nbDone':
        case 'nbSave':
          toggleMark(button.id==='nbDone'?'done':'save',item);
          marks();
          return;
        case 'nbAdd':
          draft.steps.push(blank());
          drawRows();
          select(draft.steps.length-1);
          body.rows[draft.pos].querySelector('textarea').focus();
          break;
        case 'nbRemove':
          if(button.hidden)return;
          draft.steps.splice(draft.pos,1);
          drawRows();
          select(draft.pos);
          body.rows[draft.pos].querySelector('textarea').focus();
          break;
        case 'nbPrev': select(draft.pos-1);break;
        case 'nbNext': select(draft.pos+1);break;
        default: {
          const row=button.closest('tr');
          if(!row)return;
          select(Number(row.dataset.nbRow));
        }
      }
      save();
    };
    storageNotice(available,'Notes stay in this browser.');
    drawRows();
    marks();
    if(!dialog.open)dialog.showModal();
    select(draft.pos);
  }
  return {open};
})();
