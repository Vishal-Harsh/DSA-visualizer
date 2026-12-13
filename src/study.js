'use strict';

const Study = (() => {
  // Keep the learner's attempts across tab changes, independently for each lesson.
  const attempts = new Map();
  let active;
  const safe = value => escapeHTML(String(value)).replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  const card = (title, body, wide = false) => `<article class="card prose study${wide ? ' wide' : ''}">
    <h2>${safe(title)}</h2>${body}</article>`;
  const list = (items, tag = 'ul') => `<${tag}>${items.map(text => `<li>${safe(text)}</li>`).join('')}</${tag}>`;
  const coach = (who, text) => `<div class="study-coach"><span aria-hidden="true">${Art.avatar(who)}</span><p>${safe(text)}</p></div>`;
  const go = (view, name) => `<button class="btn" data-go="${view}">${name} ${icon('arrow')}</button>`;
  const replay = (index, text) => `<button class="link study-jump" data-step="${index}" aria-label="Watch step ${index+1}">${icon('play')} ${text}</button>`;
  const value = x => {
    if(Language.python()&&(x===null||x instanceof Map||x instanceof Set||x?.deque))return safe(Language.value(x));
    if (x == null) return '<span class="study-empty">—</span>';
    if (Array.isArray(x)) return `[${x.map(value).join(', ')}]`;
    if (typeof x==='boolean' && Language.python()) return x?'True':'False';
    return safe(x === '' ? '""' : x);
  };

  function approaches({lab, method}) {
    const alternatives=lab.problem?.approaches||[];
    return alternatives.map((description,i)=>`<section class="study-method"><h3>${i===0?'First idea':'Improve the idea'}</h3><p>${safe(description)}</p></section>`).join('')+lab.methods.map(m => `<section class="study-method">
      <h3>${safe(m.name)}${m.id === method.id ? ' <small>Selected</small>' : ''}</h3>
      <p>${safe(m.idea)}</p>
      <p><b>Time</b> · ${safe(m.time)}<br><b>Space</b> · ${safe(m.space)}</p>
      <button class="btn" data-run="${safe(m.id)}">${icon('play')} Watch ${safe(m.name)}</button>
    </section>`).join('');
  }

  function explain(state) {
    const {lab, method, frames} = state;
    const concept = lab.guided;
    const first = new Map();
    frames.forEach(({line,group}, i) => {
      const [start,end]=group||[line,line];
      for(let n=start;n<=end;n++)if(!first.has(n))first.set(n,i);
    });
    const source = /^https?:\/\//i.test(lab.url) ?
      `<a class="link" href="${safe(lab.url)}" target="_blank" rel="noopener noreferrer">${concept ? (lab.restricted?'Original topic · Sign-in required':'Original topic') : 'Original question'} ${icon('external')}</a>` : '';
    return card('What do we need to do?', `<p>${safe(lab.task)}</p>${source}
      ${concept ? `<p>This original ${Language.name()} activity helps you practise the topic linked on the sheet.</p>` : ''}
      <h3>How to think about it${baseMethod(lab)}</h3>${list(lab.notes.think, 'ol')}`)
      + card('Examples and edge cases', `<p>An edge case is an unusual input that can reveal a mistake.</p>
        ${lab.examples.map(e => `<div class="study-example">
          <div><b>Input</b> <code>${safe(e.input)}</code></div>
          <div><b>Output</b> <code class="printed">${safe(e.output)}</code></div>
          <p>${safe(e.why)}</p>${lab.collection==='workshop'?`<button class="link" data-trycase="${lab.examples.indexOf(e)}">${icon('play')} Watch this example</button>`:''}</div>`).join('')}`)
      + card(lab.methods.length > 1 || lab.problem?.approaches?.length ? 'Compare the approaches' : 'How it works',
        `<p>Time tells us how the work grows as the input gets bigger. Space tells us how much extra memory we need.</p>
         <div class="study-split">${approaches(state)}</div>`, true)
      + card(`${Language.name()} · ${method.name}`, `${Language.switcher()}<pre class="study-source"><code>${method.lines.map(l => safe(l.code)).join('\n')}</code></pre>
        ${coach('kit', 'Which line will run next? Try predicting it before you press Next step.')}
        ${go('watch', 'Back to the animation')}`)
      + card('Line by line', `<p>Use the play buttons to see the first time each line runs with your input.</p>
        <ol class="lineGuide">${method.lines.map(({code, why}, i) => `<li>
          <code>${safe(code)}</code><p>${safe(why)}</p>
          ${first.has(i+1) ? replay(first.get(i+1), `Step ${first.get(i+1)+1}`) : ''}</li>`).join('')}</ol>`);
  }

  function dry({method, frames, pos}) {
    const keys = [...new Set(frames.flatMap(frame => Object.keys(frame.vars)))];
    return card(`Dry run · ${method.name}`, `${Language.switcher()}<p>${frames[0].grid?'In the Output column, ↵ marks the step that starts a new line. ':''}A dry run means following the code by hand. Each row shows one step. A dash means there is no value yet. Choose a step to watch it.</p>
      <div class="scrollTable study-trace" tabindex="0" role="region" aria-label="Dry run for your input">
      <table><thead><tr><th scope="col">Step</th><th scope="col">Line</th>
        ${keys.map(k => `<th scope="col">${safe(k)}</th>`).join('')}<th scope="col">Output</th><th scope="col">What happened?</th>
      </tr></thead><tbody>${frames.map((f, i) => `<tr${i === pos ? ' class="here" aria-current="step"' : ''}>
        <th scope="row">${replay(i, i+1)}</th><td>${safe(f.line)}</td>
        ${keys.map(k => `<td>${value(f.vars[k])}</td>`).join('')}
        <td>${f.grid?('<code class="printed">'+(f.grid.length?safe(f.grid.join('\n'))+(f.phase==='newline'?'↵':''):'—')+'</code>'):value(f.result)}</td><td>${safe(f.note)}</td></tr>`).join('')}</tbody></table></div>
      <div class="study-row">${go('watch', 'Back to the animation')} ${go('quiz', 'Try the quiz')}</div>`, true);
  }

  function memory({method, frames, pos}) {
    const frame = frames[pos];
    const boxes = Object.entries(frame.vars).map(([name, x]) => `<div>
      <dt>${safe(name)}</dt><dd>${Array.isArray(x) && x.length ? x.map((item,i) =>
        `<span><small>[${i}]</small>${value(item)}</span>`).join('') : `<span>${value(x)}</span>`}</dd>
    </div>`).join('');
    return `<p>Each box holds a value. A dash means the variable has no value yet.</p>
      <b>${safe(method.name)} · Step ${pos+1} of ${frames.length}</b>
      <dl class="study-boxes">${boxes}</dl>
      <code>${safe(method.lines[frame.line-1].code)}</code>
      <p>${safe(frame.note)}</p>${replay(pos, 'Watch this step')}`;
  }

  // The plan follows the first method even when the learner compares alternatives.
  const baseMethod = lab => lab.methods.length > 1 ? ` · ${safe(lab.methods[0].name)}` : '';

  function topic(state) {
    const {notes,methods} = state.lab;
    const bridgeTitle = 'From story to '+Language.name()+(methods.length > 1 ? ' · '+methods[0].name : '');
    return card('The big idea', `${Language.switcher()}<p>${safe(notes.intro)}</p>${coach('prof', notes.analogy)}
      <h3>Words to know</h3><dl>${notes.words.map(([term, meaning]) =>
        `<dt>${safe(term)}</dt><dd>${safe(meaning)}</dd>`).join('')}</dl>`)
      + card('Inside memory', memory(state))
      + card('When to use it', `${list(notes.patterns)}<h3>Watch out for</h3>${list(notes.mistakes)}`)
      + card(bridgeTitle, `<dl>${notes.bridge.map(([story, code]) =>
        `<dt>${safe(story)}</dt><dd>${icon('arrow')} <code>${safe(code)}</code></dd>`).join('')}</dl>${go('explain','See the '+Language.name()+' code')}`)
      + (notes.pseudo.length > 1 ? card('Put the steps in order', `<p>Pseudocode is a plan written in everyday words. Pick the first instruction, then keep going in order.</p>
        <div id="study-order">${order(state)}</div>`, true) : '');
  }

  function shuffled(size) {
    const indices = Array.from({length:size}, (_, i) => i);
    for (let i=size-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [indices[i],indices[j]] = [indices[j],indices[i]];
    }
    if (size > 1 && indices.every((v,i) => v === i)) indices.push(indices.shift());
    return indices;
  }

  function order({lab, attempt}) {
    const {pseudo} = lab.notes;
    const {next, choices, hint, retry} = attempt;
    const done = next === pseudo.length;
    const prompt = done ? 'You built the full plan. Now trace it in '+Language.name()+'.' :
      hint ? `Look for the instruction that starts with “${pseudo[next].split(/\s+/).slice(0,3).join(' ')}…”` :
      retry ? 'That step comes later. What do you need to know before you can do it?' : `What comes at step ${next+1}?`;
    return `<div class="study-split"><div><b>Your plan${baseMethod(lab)} · ${next} of ${pseudo.length}</b>
      <ol>${pseudo.slice(0,next).map(step => `<li>${safe(step)}</li>`).join('')}${done ? '' : '<li>…</li>'}</ol>
      </div><div>${coach(done ? 'prof' : 'pip', prompt)}
      ${done ? `<button class="btn" data-run="${safe(lab.methods[0].id)}">${icon('play')} Watch the steps</button>` : choices.filter(i => i >= next).map(i =>
        `<button class="btn study-pick" data-study="pick" data-index="${i}">${safe(pseudo[i])}</button>`).join('')}
      </div></div><div class="study-row">
        ${done ? '' : `<button class="btn" data-study="hint">${icon('bulb')} Hint</button>`}
        <button class="btn" data-study="restart">${icon('reset')} Start over</button>
      </div>`;
  }

  function exam({lab}) {
    return card('A short exam answer', `${Language.switcher()}<p>${safe(lab.notes.exam)}</p>
        <details><summary>Show the steps in words${baseMethod(lab)}</summary>${list(lab.notes.pseudo, 'ol')}</details>
        ${go('explain', 'Review the solution')}`)
      + card('Practise out loud', `${coach('kit', 'Try saying your answer before opening each question.')}
        ${lab.notes.viva.map(([q,a]) => `<details><summary>${safe(q)}</summary><p>${safe(a)}</p></details>`).join('')}
        ${go('quiz', 'Try the quiz')}`);
  }

  function quiz({lab, attempt}) {
    const {quiz:questions} = lab.notes;
    const {answers} = attempt;
    const score = questions.filter((q,i) => answers[i] === q[2]).length;
    const finished = questions.every((_,i) => answers[i] != null);
    return `<div class="study-row"><p role="status"><b>${score} of ${questions.length} correct</b> · ${finished ?
      score === questions.length ? 'You got them all!' : 'Read the reasons, then give it another go.' : 'Choose one answer per question.'}</p>
      <button class="btn" data-study="reset">${icon('reset')} Reset quiz</button></div>
      ${questions.map(([q, choices, correct, why], i) => {
        const picked = answers[i], locked = picked != null;
        const feedback = picked === correct ? 'Well done!' : `The answer is “${choices[correct]}”.`;
        return `<section class="question"><h3 id="study-q-${i}">${i+1}. ${safe(q)}</h3>
          <div role="group" aria-labelledby="study-q-${i}">${choices.map((option,j) => {
            const mark = !locked ? '' : j === correct ? 'yes' : j === picked ? 'no' : '';
            return `<button class="btn ${mark}" data-study="answer" data-index="${i}" data-choice="${j}" ${locked ? 'disabled' : ''}>
              ${mark ? icon(mark === 'yes' ? 'check' : 'x') : ''}${safe(option)}</button>`;
          }).join('')}</div>
          ${locked ? `<p class="feedback" tabindex="-1" data-reason="${i}"><b>${safe(feedback)}</b> ${safe(why)}</p>` : ''}
        </section>`;
      }).join('')}
      ${finished ? `<div class="study-row">${go('exam','Practise exam answers')}<button class="btn" data-study="reset">Try again</button></div>` : ''}`;
  }

  function render(view, lab, method, frames, pos) {
    if (!attempts.has(lab.id)) attempts.set(lab.id, {answers:[], next:0, choices:shuffled(lab.notes.pseudo.length)});
    // Keep the original data and frame numbers for replay. Only the displayed
    // language changes, so quiz choices and progress survive a switch.
    const lesson = Language.python() ? PythonStudy.lesson(lab) : lab;
    let shown = frames;
    if (Language.python() && (view==='explain'||view==='dry'||view==='topic')) {
      shown = frames.map((f,i)=>view==='topic' && i!==pos ? f : Language.frame(lab,method,f));
    }
    active = {lab:lesson, method:lesson.methods.find(m=>m.id===method.id), frames:shown, pos, attempt:attempts.get(lab.id)};
    if (view === 'quiz') return card('Quick quiz', `${Language.switcher()}<div id="study-quiz">${quiz(active)}</div>`, true);
    return ({explain, dry, topic, exam})[view](active);
  }

  function click(button) {
    const {study, index, choice} = button.dataset;
    if (!study || !active) return;
    const {attempt, lab} = active;
    const i = Number(index);
    if (study === 'answer' || study === 'reset') {
      if (study === 'reset') attempt.answers = [];
      else if (attempt.answers[i] == null) attempt.answers[i] = Number(choice);
      const box = $('#reading #study-quiz');
      box.innerHTML = quiz(active);
      box.querySelector(study === 'reset' ? '[data-study="answer"]' : `[data-reason="${i}"]`).focus();
      return;
    }

    if (study === 'restart') {
      attempt.next = 0;
      attempt.choices = shuffled(lab.notes.pseudo.length);
    }
    attempt.hint = study === 'hint';
    attempt.retry = study === 'pick' && i !== attempt.next;
    if (study === 'pick' && !attempt.retry) attempt.next++;
    const box = $('#reading #study-order');
    box.innerHTML = order(active);
    const prompt = box.querySelector('.study-coach p');
    prompt.tabIndex = -1;
    prompt.focus();
  }

  return {render, click};
})();
