'use strict';
const Workshop=(()=>{
  const java=typeof module!=='undefined'?require('./java-steps.js'):JavaSteps;
  const escape=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const display=v=>Array.isArray(v)?'['+v.map(display).join(', ')+']':typeof v==='string'?JSON.stringify(v):String(v);
  const clip=(x,n=52)=>x.length>n?x.slice(0,n-1)+'…':x;
  const short=x=>clip(display(x),24);
  function inputType(x,type){
    if(type==='Tree'){
      if(!Array.isArray(x)||x.length>32||x[0]===null)return false;
      let slots=1;
      for(const v of x){
        if(!slots--)return false;
        if(v!==null){
          if(!inputType(v,'int'))return false;
          slots+=2;
        }
      }
      return true;
    }
    if(type==='Node')return Array.isArray(x)&&x.length<=32&&x.every(v=>inputType(v,'int'));
    if(type.endsWith('[]'))return Array.isArray(x)&&x.length<=64&&x.every(v=>inputType(v,type.slice(0,-2)));
    if(type==='String'||type==='char')return typeof x==='string'&&(type==='char'?x.length===1:x.length<=100);
    if(type==='boolean')return typeof x==='boolean';
    return (type==='double'?Number.isFinite(x):Number.isSafeInteger(x))&&Math.abs(x)<=1000000;
  }
  function fields(lab){
    const {params,limits}=lab.problem;
    return '<p>'+escape(limits)+'</p>'+params.map(([key,type])=>{
      const tip=type==='Tree'?'Use level order, like [3,null,7]. Type null for a missing child.':type==='int[]'||type==='Node'?'Enter numbers separated by commas.':type.endsWith('[]')?'Keep the brackets as in this example.':type==='String'||type==='char'?'Type the text without quotation marks.':type==='double'?'Use a number.':'Use a whole number.';
      return `<label for="lab-${key}">${key} · ${type}</label><input autocomplete="off" maxlength="1200" id="lab-${key}" aria-describedby="hint-${key}"><p id="hint-${key}">${tip}</p>`;
    }).join('');
  }
  function parse(lab,values){
    const {params,limits,valid}=lab.problem;
    const args=params.map(([key,t])=>{
      const s=values[key];
      let x;
      try{
        if(t==='String'||t==='char')x=s;
        else if((t==='int[]'||t==='Node')&&!s.includes('[')){
          x=s.trim()?s.trim().split(/\s*,\s*|\s+/).map(v=>/^[+-]?\d+$/.test(v)?Number(v):NaN):[];
        }else x=JSON.parse(t==='Tree'?s.replace(/\bNone\b/g,'null'):s);
      }catch{}
      if(!inputType(x,t))throw Error('Check '+key+'. '+limits);
      if(t==='Tree'&&lab.problem.bst){
        const slots=[[-Infinity,Infinity]];
        for(const value of x){
          const [low,high]=slots.shift();
          if(value==null)continue;
          if(value<=low||value>=high)throw Error('Keep smaller values on the left and larger values on the right of every ancestor. Each key must be different.');
          slots.push([low,value],[value,high]);
        }
      }
      return x;
    });
    let ok=false;
    try{ok=valid(args)}catch{}
    if(!ok)throw Error(limits);
    return Object.fromEntries(params.map(([k],i)=>[k,args[i]]));
  }
  function explain(code){
    const [raw,why]=code.trim().split('//'),s=raw.trim().replace(/;$/,'');
    if(why?.trim())return why.trim();
    if(s.startsWith('static class '))return 'Define the fields each node will keep in memory.';
    if(s.startsWith('Node(int')||s.startsWith('Tree(int'))return 'Give a new node its number. Its links start empty.';
    if(s.startsWith('Node ')&&!s.includes('='))return 'Each name here can hold the address of a linked node.';
    if(s.startsWith('Tree ')&&!s.includes('='))return 'These two links lead to the left and right children.';
    if(s==='int val')return 'Store this node’s number.';
    if(s==='int book')return 'Reserve a whole number to hold the selected book.';
    if(s.startsWith('import'))return 'Make the standard Java collection and array tools available.';
    if(s.startsWith('class '))return 'Keep the solution methods together in a class.';
    if(s.startsWith('static '))return 'Start '+s.split('(')[0].split(' ').at(-1)+'. The names inside the brackets hold its inputs.';
    if(s.startsWith('return'))return s==='return'?'Give control back to the calling line.':'Send '+s.slice(7)+' back as the answer to this call.';
    if(s.startsWith('||'))return 'Also try this choice if the earlier test failed. One success is enough.';
    if(s.startsWith('&&'))return 'Check this extra requirement only if the earlier test passed.';
    if(s.includes('else if'))return 'Only test this condition if the earlier choices failed.';
    if(s.includes('else'))return 'Use this path when the earlier test fails.';
    if(s.startsWith('if'))return 'Check '+s.slice(s.indexOf('(')+1,s.lastIndexOf(')'))+'. Follow this branch only if the check passes.';
    if(s.startsWith('while'))return 'Check '+s.slice(s.indexOf('(')+1,s.lastIndexOf(')'))+' before each trip through the loop.';
    if(s.startsWith('for')){
      const [init,test,next]=s.slice(s.indexOf('(')+1,s.lastIndexOf(')')).split(';').map(x=>x.trim());
      return next?'Start with '+init.replace(/^int /,'')+'. Repeat while '+test+'. After each round, do '+next+'.':'Take one entry at a time, in order.';
    }
    if(s==='break')return 'Leave the nearest loop now.';
    if(s==='continue')return 'Skip the remaining work in this round and start the next check.';
    if(s==='}')return 'Close this block of instructions.';
    if(s==='')return 'Separate the two parts of the solution.';
    if(/(\+\+|--)/.test(s)&&!s.includes('='))return (s.includes('++')?'Increase ':'Decrease ')+s.replace(/(\+\+|--)/,'')+' by one.';
    if(s.startsWith('Arrays.fill'))return 'Write the same starting value into each selected array slot.';
    if(/\.push\(/.test(s)&&!s.includes('='))return 'Put this value on top of '+s.split('.')[0]+'.';
    if(/\.add\(/.test(s)&&!s.includes('='))return 'Add this item to '+s.split('.')[0]+' so we can use it later.';
    if(/\.put\(/.test(s)&&!s.includes('='))return 'Save the second value under the first key in '+s.split('.')[0]+'.';
    if(/\.append\(/.test(s)&&!s.includes('='))return 'Extend '+s.split('.')[0]+' with the next character or piece of text.';
    const assignment=s.match(/^(.+?)\s*([+\-*/%&|^]?)=(?!=)\s*(.+)$/);
    if(assignment){
      const [,left,op,right]=assignment,name=left.trim().split(' ').at(-1);
      const action={'+':'add','-':'subtract','*':'multiply','/':'divide','%':'take the remainder with','^':'toggle the bits selected by','|':'set bits from','&':'keep bits selected by'};
      if(op)return 'Update '+name+'. Use its old value and '+action[op]+' '+right+'.';
      if(right.startsWith('new '))return 'Make room for '+name+' using '+right.slice(4)+'.';
      if(right.endsWith('.next'))return 'Follow one forward link and keep the address in '+name+'.';
      if(right.endsWith('.prev'))return 'Follow the backward link and keep the address in '+name+'.';
      if(right.endsWith('.length'))return 'Count the available slots in '+right.slice(0,-7)+' and save the count in '+name+'.';
      if(right.startsWith('Math.min('))return 'Keep the smaller of the two candidates in '+name+'.';
      if(right.startsWith('Math.max('))return 'Keep the larger of the two candidates in '+name+'.';
      if(right==='null')return 'Clear '+name+' so it points to nothing.';
      if(right.endsWith('.pop()'))return 'Remove the top item from '+right.split('.')[0]+' and keep it in '+name+'.';
      if(right.endsWith('.peek()'))return 'Look at the next available item without taking it out. Remember it in '+name+'.';
      return 'Work out '+right+' and store it in '+name+'.';
    }
    if(s.startsWith('Arrays.sort'))return 'Arrange the values in increasing order.';
    if(s.includes('('))return 'Run '+s.slice(0,s.indexOf('('))+' with the values inside the brackets.';
    return 'Continue the expression on this line.';
  }
  function relation({a,b,op,jump}){
    const real=jump?op:({'=':'≠','≠':'=','≥':'<','≤':'>','>':'≤','<':'≥'})[op];
    return short(a)+' '+real+' '+short(b);
  }
  function trace(p,lines,values){
    const steps=java.run(p.vm,p.params.map(([name])=>values[name]));
    const last=new Map(),parents=new Map();
    const calls=[];
    return steps.map((f,i)=>{
      const first=f.action==='enter',final=f.result!==undefined,leave=f.action==='return',v=f.vars;
      f.inputs=values;
      f.previousLine=steps[i-1]?.line;
      if(first){
        const header=lines.findIndex(l=>l.code.includes('static ')&&l.code.includes(' '+f.method+'('));
        if(header!==-1)f.line=header+1;
        calls.push({name:f.method,id:f.call,depth:f.depth,up:f.path.at(-2),label:clip(Object.values(v).filter(x=>!Array.isArray(x)).map(short).join(', ')||f.method,16)});
      }
      const prior=last.get(f.call)||{};
      f.changes=Object.keys(v).filter(k=>JSON.stringify(prior[k])!==JSON.stringify(v[k]));
      last.set(f.call,v);parents.set(f.call,f);
      f.calls=calls;f.seen=calls.length;
      const line=lines[f.line-1],changed=f.changes.map(k=>k+' = '+short(v[k])).join(', ');
      const hit=f.accesses.at(-1);
      const where=hit?.key&&!hit.operation?hit.key+(hit.row>=0?'['+hit.row+']':'')+'['+hit.i+']':'';
      const main=p.story[3];
      const info=f.path.slice().reverse().map(id=>parents.get(id)?.vars[main]).find(x=>x!==undefined);
      f.subject=info??values[main]??Object.values(values)[0];
      const mark=hit?.i??['mid','i','j','k','pos','left','start','index','row','top','front'].map(k=>v[k]).find(x=>Number.isInteger(x));
      f.focus=mark??(Number.isInteger(info)?info:0);
      if(f.heap){
        const ref=f.changes.find(k=>typeof v[k]==='string'&&v[k].startsWith('#'));
        f.focus=f.field?.id??(ref?parseInt(v[ref].slice(1)):0);
        f.subject=f.heap.map(n=>n.val);
      }
      const next=steps[i+1]?.line;
      const compared=f.test?relation(f.test):'';
      f.phase=final?'finish':first?'start':leave?'return':hit?.write?'move':f.test?'check':f.action;
      if(final)f.note='Return '+clip(display(f.result),130)+' as the answer.';
      else if(first)f.note=i?'Enter '+f.method+' with '+clip(changed,85)+'.':p.story[1];
      else if(leave)f.note='Finish '+f.method+(f.back===null?'':' and send back '+short(f.back))+'.';
      else if(f.action==='call')f.note='Pause here while '+steps[i+1].method+' works on a smaller task.';
      else if(f.field?.write)f.note='Set '+f.field.key+' on node #'+f.field.id+' to '+(f.field.value??'null')+'.';
      else if(hit?.operation){
        const key=short(hit.mapKey),box=hit.key||'the table';
        const explain=hit.operation==='remove'?'Remove the entry for '+key+' from '+box:hit.write?'Record '+key+' in '+box:'Look up '+key+' in '+box;
        f.note=explain+(hit.write||!changed?'':' and set '+clip(changed,64))+'.';
      }
      else if(hit?.write&&where)f.note='Write '+short((hit.row>=0?v[hit.key][hit.row]:v[hit.key])?.[hit.i])+' into '+where+'.';
      else if(compared)f.note=(changed?clip(changed,52)+'. ':'')+compared+', so continue at line '+next+'.';
      else if(changed)f.note=(where?'Read '+where+' and set ':'Set ')+clip(changed,108)+'.';
      else if(f.child)f.note='The call to '+f.child+' is done. Continue here.';
      else if(line.code.trim()==='}'&&next<f.line)f.note='This round is over. Go back to line '+next+'.';
      else f.note=line.why;
      f.actor=i===0||leave?'kit':f.test?'pip':changed?'prof':'kit';
      f.speech=i===0?p.story[0]:final?'We got '+clip(display(f.result),28)+'!':first?'Can we split the work?':leave?'Back to the waiting call!':
        f.action==='call'?'Let’s ask a helper.':f.test?clip(compared,35)+'. Check the path!':
        hit?.write?'Put it in spot '+hit.i+'.':changed?clip(changed,43):next<f.line?'Ready for another round?':'What happens next?';
      if(f.field?.write)f.speech='Change '+f.field.key+' on #'+f.field.id+'.';
      if(hit?.operation&&!final)f.speech=hit.operation==='remove'?'Can we drop this key?':hit.write?'Remember '+short(hit.mapKey)+'.':hit.i>=0?'That key is here!':'That key is missing.';
      if(!first&&!leave&&!f.field?.write&&!hit?.operation){
        const noun=p.story[2];
        if(f.action==='call'){f.actor='kit';f.speech='What will '+steps[i+1].method+' give back?'}
        else if(hit?.write){f.actor='prof';f.speech='Update spot '+hit.i+' in '+(hit.key||'the row')+'.'}
        else if(f.test&&hit?.key===main){f.actor='kit';f.speech='Does this '+noun+' fit?'}
        else if(f.test&&line.code.includes('while'))f.speech='Can we make another pass?';
        else if(f.test&&line.code.includes('for'))f.speech='Check the stopping point.';
        else if(f.depth&&f.child){f.actor='prof';f.speech='Back from '+f.child+'.'}
        else if(f.changes.includes('mid'))f.speech='Look in the middle at '+v.mid+'.';
        else if(f.changes.includes('low')&&v.low>0)f.speech='Start at '+v.low+' now.';
        else if(f.changes.includes('left'))f.speech='Left is now '+short(v.left)+'.';
        else if(f.changes.length===1&&line.code.includes('//')&&line.why.length<43)f.speech=line.why;
      }
      if(leave)f.vars={...v,[final?'answer':'returned']:final?f.result:f.back};
      return f;
    });
  }
  function quiz(p){
    const [q,a,b,c,why]=p.quiz;
    const [args,out,tip]=p.tests.at(-1);
    const answer=display(out);
    const choices=[answer,...p.tests.map(t=>display(t[1]))];
    if(typeof out==='number')choices.push(display(out+1),display(out-1));
    else if(typeof out==='boolean')choices.push(String(!out));
    else if(Array.isArray(out))choices.push(display([...out].reverse()),display(out.slice(0,-1)),display([]));
    choices.push('No value is returned','The method keeps running','An error occurs');
    const time=p.time.match(/(?:O|Θ)\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/)?.[0]||p.time;
    const questions=[[q,[a,b,c],why],['What does solve('+args.map(display).join(', ')+') return?',[...new Set(choices)].slice(0,3),tip],
      ['Which time estimate is explained first for this solution?',[time,...['O(1)','O(n)','O(n²)','O(2ⁿ)','O(log n)','O(n³)','O(n!)'].filter(t=>!p.time.includes(t)&&t!==time)].slice(0,3),p.time]];
    return questions.map(([prompt,answers,reason],i)=>{
      const right=(p.at[1]+i)%3;
      answers.splice(right,0,answers.shift());
      return [prompt,answers,right,reason];
    });
  }
  function make(p){
    const {row,task,plan,term,story,time,space,trap}=p;
    const lines=p.code.split('\n').map(code=>({code,why:explain(code)}));
    const id='lab-'+p.at.join('-');
    const method={id:'solve',name:p.method||'Java steps',time,space,idea:plan.join(' '),lines,trace:values=>trace(p,lines,values)};
    const examples=p.tests.map(([args,out,why],i)=>{
      const values=Object.fromEntries(p.params.map(([name],j)=>[name,args[j]]));
      return {input:Object.entries(values).map(([k,v])=>k+' = '+display(v)).join(', '),output:display(out),why,values,label:i?'Try case '+(i+1):'Example'};
    });
    const words=[term];
    const glossary=[
      ['Index',/\.length|\[i\]/,'A position number. Java starts counting positions at 0.'],
      ['Array',/\[\]/,'A row of slots. Each slot stores one value.'],
      ['Loop',/\b(for|while) \(/,'A part of a program that runs again while its test is true.'],
      ['Remainder',/%/,'What is left after whole-number division. For example, 7 % 3 gives 1.'],
      ['Null',/\bnull\b/,'An empty reference. It does not lead to an object.'],
      ['Map',/\b(?:HashMap|Map)</,'A lookup table. Use a key, such as a name, to find a saved value.'],
      ['Stack',/Stack</,'The last item you put in is the first you can take out.'],
      ['Queue',/\bQueue</,'The first item to arrive is served first.'],
      ['Call',/\bstatic\b/,'Ask a method to run with the values you supply. A return sends its result back.']
    ];
    for(const [word,check,meaning] of glossary)if(check.test(p.code)&&!term[0].toLowerCase().includes(word.toLowerCase()))words.push([word,meaning]);
    const notes={intro:task,analogy:story[1],think:plan,words,bridge:[[story[2],story[3]],[story[0],'solve('+p.params.map(t=>t[0]).join(', ')+')']],
      patterns:[p.pattern||plan[0],p.approaches.at(-1)||plan.at(-1)],mistakes:[trap],pseudo:plan,
      viva:[['What does '+term[0]+' mean here?',term[1]],['What can go wrong?',trap],['Why does this method use this much memory?',space]],
      exam:plan.join(' ')+' Time is '+time+' Extra space is '+space,quiz:quiz(p)};
    return {...row,id,href:'#learn/'+id,task,guided:row.kind==='learning',restricted:!!p.restricted,fields:p.params,
      tags:term[0]+' '+story[0],collection:'workshop',problem:p,notes,examples,methods:[method],diagram:p.diagram||(['Number board','Sorting tray','Array','Lookup table','Search range','Letters','Call tree','Linked nodes','Bits','Choices','Window','Stack or queue','Tree','Search tree','Heap','Graph','DP table','Trie','Letters','Numbers'][row.module])};
  }
  return {make,display,escape,parse,fields};
})();
if(typeof module!=='undefined')module.exports=Workshop;
