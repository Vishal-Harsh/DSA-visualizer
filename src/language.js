'use strict';
const Language=(()=>{
  const key='algogrove.language';
  let current='java';
  try{if(localStorage.getItem(key)==='python')current='python'}catch{}
  const python=()=>current==='python';
  const name=()=>python()?'Python':'Java';
  function set(value){
    if(!['java','python'].includes(value))return;
    current=value;
    try{localStorage.setItem(key,value)}catch{}
  }
  function switcher(){
    return '<div class="languageSwitch" role="group" aria-label="Code language">'+['Java','Python'].map(label=>
      '<button type="button" data-language="'+label.toLowerCase()+'" aria-pressed="'+(name()===label)+'">'+label+'</button>'
    ).join('')+'</div>';
  }
  // Tokenize before escaping. A # inside quotes belongs to the string,
  // and // is floor division in Python.
  function codeSyntax(line){
    if(!python())return syntax(line);
    const token=/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#.*$|\b(?:def|class|import|from|as|in|is|not|and|or|if|elif|else|for|while|return|break|continue|del|pass|True|False|None|range|len|str|int|chr|ord|float|list|set|bool|enumerate|low|mid|high|i|target|solve|search|pattern|\d+)\b/g;
    let at=0,html='';
    for(const hit of line.matchAll(token)){
      const t=hit[0];
      const cls=t[0]==='#'?'comment':/^["']/.test(t)?'literal':/^(low|mid|high|i|target)$/.test(t)?t:
        /^(True|False|None|\d+)$/.test(t)?'number':/^(solve|pattern|search|range|len|str|int|chr|ord|float|list|set|bool|enumerate)$/.test(t)?'pyCall':'keyword';
      html+=escapeHTML(line.slice(at,hit.index))+'<span class="'+cls+'">'+escapeHTML(t)+'</span>';
      at=hit.index+t.length;
    }
    return html+escapeHTML(line.slice(at));
  }
  const plain=(text,fn)=>text.split(/("(?:\\.|[^"\\])*")/).map((part,i)=>i%2?part:fn(part)).join('');
  function text(s,lab){
    if(!python()||typeof s!=='string')return s;
    return plain(s,x=>x.replace(/\bJava\b/g,'Python').replace(/\btrue\b/g,'True').replace(/\bfalse\b/g,'False')
      .replace(/\bnull\b/g,'None').replace(/\b(\w+)\.length\b(?:\(\))?/g,'len($1)')
      .replace(/\bMath\.(min|max|abs)\(/g,'$1(').replace(/\b(\w+)(?= = )/g,w=>lab?.problem?.python?.names?.[w]||w));
  }
  function explain(line){
    const [raw,comment]=line.trim().split('  # ',2);
    const code=raw.trim(),words=code.split(' ');
    if(comment)return comment;
    if(!code)return 'This space separates parts of the solution.';
    if(/^#/.test(code))return code.slice(1).trim();
    if(code.startsWith('def ')){
      const fn=words[1].split('(')[0];
      if(fn==='__init__')return 'Set up a new object with the supplied value.';
      return 'Define '+fn+'. The names in parentheses receive the inputs. The indented lines belong to this function.';
    }
    if(code.startsWith('class '))return 'Describe the information held by each '+words[1].slice(0,-1)+' object.';
    if(code.startsWith('from '))return 'Load '+code.split('import ')[1]+' from the built-in '+words[1]+' module.';
    if(code.startsWith('return'))return code==='return'?'Finish this call and go back to the caller.':'End this call and give back '+code.slice(7)+'.';
    if(code.startsWith('if '))return 'Check '+code.slice(3,-1)+'. Run the indented lines only if this is true.';
    if(code.startsWith('elif '))return 'If the earlier checks failed, test '+code.slice(5,-1)+' now.';
    if(code==='else:')return 'Take this path when the earlier checks fail.';
    if(code.startsWith('while '))return 'Repeat while '+code.slice(6,-1)+' is true. Check again before each round.';
    if(code.startsWith('for '))return 'Take each value from '+code.slice(code.indexOf(' in ')+4,-1)+' in turn and call it '+words[1]+'.'+(code.includes('range(')?' A range stops just before its end value.':'');
    if(code==='continue')return 'Skip the rest of this round. Start the next loop check.';
    if(code==='break')return 'Leave the nearest loop now.';
    if(code.startsWith('del '))return 'Remove the selected part of '+words[1].split('[')[0]+'.';
    if(code.startsWith('heappush('))return 'Add an item to the heap, keeping the smallest item at the front.';
    const assign=code.match(/^(.+?) ([-+*%&|^]|\/\/|>>|<<)?= (.+)$/);
    if(assign){
      const [,target,op,right]=assign;
      if(op)return 'Update '+target+' to its old value '+op+' '+right+'.'+(op==='//'? ' This division rounds down.':'');
      if(right==='{}')return 'Start an empty dictionary called '+target+'. Each key will lead to a saved value.';
      if(right==='[]')return 'Start an empty list called '+target+'.';
      if(right==='None')return 'Set '+target+' to None, meaning there is no object here yet.';
      if(right.startsWith('[')&&right.includes('for _ in'))return 'Build '+target+' one row at a time so that changing one row cannot change another.';
      if(right.includes(' // '))return 'Work out '+right+' and save it in '+target+'. The // division rounds down.';
      if(right.startsWith('len('))return 'Count the items with len and use that count to set '+target+'.';
      if(right.includes('.get('))return 'Look up the key in the dictionary and save the result in '+target+'.';
      if(right.includes('heappop('))return 'Remove the smallest value from the heap and use it to set '+target+'.';
      if(right.includes('.popleft()'))return 'Remove the front item of the queue and store it in '+target+'.';
      if(right.includes('.pop()'))return 'Take the last item from the list and save it in '+target+'.';
      return 'Work out '+right+' and store it in '+target+'.';
    }
    if(code.includes('.append('))return 'Add this item to the end of '+code.split('.')[0]+'.';
    if(code.includes('.extend('))return 'Add each character to the end of '+code.split('.')[0]+'.';
    if(code.includes('.add('))return 'Add this item to the set. A set keeps only one copy.';
    if(code.includes('.sort('))return 'Put the items of '+code.split('.')[0]+' in increasing order.';
    if(code.includes('.reverse('))return 'Reverse the items in the list.';
    return 'Call '+code.split('(')[0]+' with the values in parentheses.';
  }
  const cache=new WeakMap(),searchCache=new Map();
  function method(lab,m){
    if(!python())return m;
    const memo=lab?cache:searchCache,key=lab?m:m.id;
    if(!memo.has(key)){
      const data=lab?.problem?.python||EarlyPython.get(lab,m.id);
      const lines=data.lines||data.source.split('\n').map(code=>({code,why:explain(code)}));
      const kinds={};
      for(const fn of Object.values(lab?.problem?.vm.methods||{})){
        for(const [,,variable,type] of fn.locals){
          const kind=type.match(/^Ljava\/(?:util|lang)\/(HashMap|HashSet|StringBuilder|ArrayDeque|Queue|Deque);$/)?.[1];
          if(kind)(kinds[fn.name]??={})[variable]=kind;
        }
      }
      memo.set(key,{...m,name:text(m.name,lab),lines,map:data.map,groups:data.groups||{},names:data.names||{},kinds});
    }
    return memo.get(key);
  }
  function frame(lab,m,f){
    if(!python())return f;
    const py=method(lab,m),names=py.names;
    let line=py.map[f.line],group=py.groups[line];
    const renamed=k=>Object.hasOwn(names,k)?names[k]:k;
    const adjust=s=>text(s,lab)?.replace(/\bline (\d+)\b/g,(_,n)=>'line '+(py.map[n]||n));
    let note=adjust(f.note),speech=adjust(f.speech);
    const original=m.lines?.[f.line-1]?.why;
    if(original&&f.note===original)note=py.lines[line-1].why;
    let vars=f.vars;
    const kinds=py.kinds[f.method];
    if(vars&&(Object.keys(names).length||kinds)){
      vars=Object.fromEntries(Object.entries(vars).map(([k,v])=>{
        const type=kinds?.[k],label=renamed(k);
        if(type&&v!=null){
          const original=value(v);
          if(type==='HashMap')v=new Map(v);
          if(type==='HashSet')v=new Set(v.map(entry=>entry[0]));
          if(type==='StringBuilder')v=Array.from(v);
          if(['Queue','Deque','ArrayDeque'].includes(type))v={deque:v};
          const old=label+' = '+original,next=label+' = '+value(v);
          note=note?.replace(old,()=>next);
          speech=speech?.replace(old,()=>next);
        }
        return [label,v];
      }));
    }
    const loop=lab?.problem?.python?.loops?.[f.line];
    if(loop&&f.action==='step'){
      if(!f.test)line=loop.skips[f.previousLine]??(line+loop.offset);
      else if(f.previousLine!==f.line&&f.changes.some(k=>renamed(k)===loop.name))group=[line-1,line];
    }
    return {...f,line,note,speech,vars,changes:f.changes?.map(renamed),group};
  }
  function value(v){
    if(v instanceof Map)return '{'+Array.from(v,([k,x])=>value(k)+': '+value(x)).join(', ')+'}';
    if(v instanceof Set)return v.size?'{'+Array.from(v,value).join(', ')+'}':'set()';
    if(v?.deque)return 'deque('+value(v.deque)+')';
    if(Array.isArray(v))return '['+v.map(value).join(', ')+']';
    if(typeof v==='string')return JSON.stringify(v);
    if(python()&&(typeof v==='boolean'||v===null))return v===null?'None':v?'True':'False';
    return String(v??'—');
  }
  return {name,python,set,switcher,codeSyntax,method,frame,text,value};
})();
if(typeof module!=='undefined')module.exports=Language;
