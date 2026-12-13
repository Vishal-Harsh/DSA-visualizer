const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const {labs,parse}=require('../src/labs.js');

const answers={
  myth:({a,b})=>Math.max(a,b),
  computer:({cups})=>2*cups+1,
  thinking:({people,seats})=>Math.ceil(people/seats),
  flow:({h})=>h>=120,
  solve:({n})=>n*(n+1)/2,
  debug:({n})=>[1,1,2,6,24,120][n],
  path:({n})=>(n&1)===0,
  cpp:({body,arms})=>body+arms,
  java:({seeds,more})=>seeds+more,
  python:({cookies,friends})=>cookies-Math.floor(cookies/friends)*friends,
  digits:({n})=>String(n).length,
  odd:({n})=>[...String(n)].filter(ch=>'13579'.includes(ch)).length,
  reverse:({n})=>Number([...String(n)].reverse().join('')),
  palin:({n})=>String(n)===[...String(n)].reverse().join(''),
  largest:({n})=>Math.max(...String(n).split('').map(Number))
};
function cases(lab){
  return lab.fields.reduce((rows,[key,,min,max])=>rows.flatMap(row=>
    Array.from({length:max-min+1},(_,i)=>({...row,[key]:min+i}))),[{}]);
}
test('custom input never silently rounds or treats an empty field as zero',()=>{
  for(const lab of labs){
    const start=lab.examples[0].values;
    assert.deepEqual(parse(lab,start),start);
    if(lab.collection==='digits')assert.throws(()=>parse(lab,{n:'0012'}));
    for(const [key,,min,max] of lab.fields)
      for(const bad of [min-1,max+1,'1.5','1e1','',null,'0x1','1 apples'])
        assert.throws(()=>parse(lab,{...start,[key]:bad}));
  }
});
test('each story has complete examples, teaching notes, three quiz questions and a clear source',()=>{
  assert.deepEqual(labs.map(l=>l.id),Object.keys(answers));
  for(const lab of labs){
    assert.ok(lab.url.startsWith('https://takeuforward.org/') && lab.task && lab.examples.length>=3);
    for(const ex of lab.examples)assert.equal(String(answers[lab.id](parse(lab,ex.values))),ex.output);
    for(const key of ['think','patterns','mistakes','words','exam','viva','quiz','pseudo','bridge'])
      assert.ok(lab.notes[key].length,lab.id+' needs '+key);
    assert.equal(lab.notes.quiz.length,3);
    for(const [q,choices,right,why] of lab.notes.quiz)assert.ok(q&&choices[right]&&why&&new Set(choices).size===3);
    for(const m of lab.methods)assert.ok(m.time&&m.space&&m.idea&&m.lines.every(l=>l.code&&l.why));
  }
});

// Run a second instrumented copy of each displayed method. Observe values after
// assignments and just before every condition (including a loop's final false test).
function instrument(method,inputs,vars){
  const ready=new Set(inputs);
  return method.lines.map(({code},i)=>{
    const s=code.split('//')[0].trimEnd();
    if(i===0)return s.replace('class ','class Trace');
    if(s.trim()==='}')return s;
    const decl=s.match(/^\s*(?:int|boolean|long) (\w+) =/);
    if(decl)ready.add(decl[1]);
    const mark='Runner.step('+(i+1)+','+vars.map(k=>ready.has(k)?k:'null').join(',')+')';
    if(/^\s*(if|while) \(/.test(s))return s.replace('(', '('+mark+' && (').replace(/\) \{$/,')) {');
    if(s.trim().startsWith('return '))return mark+'; '+s;
    return s+' '+mark+';';
  }).join('\n');
}
test('compile exact Java and compare every variable, line and output on every allowed input',()=>{
  const programs=[],calls=[],expected=[];
  for(const lab of labs)for(const m of lab.methods){
    const inputs=lab.fields.map(f=>f[0]);
    const vars=Object.keys(m.trace(lab.examples[0].values)[0].vars);
    const source=m.lines.map(l=>l.code).join('\n');
    const className=source.match(/class (\w+)/)[1];
    programs.push(source,instrument(m,inputs,vars));
    const numeric=lab.collection==='digits';
    if(numeric)calls.push('for(int n=0;n<=5000;n++){log.append("out ").append('+className+'.solve(n)).append("\\n");log.append("out "+Trace'+className+'.solve(n)+"\\n");}');
    for(const data of cases(lab)){
      const frames=m.trace(data), want=answers[lab.id](data);
      const call=className+'.solve('+inputs.map(k=>data[k]).join(',')+')';
      assert.equal(frames.at(-1).result,want,call);
      if(!numeric)calls.push('log.append("out "+'+call+'+"\\n");log.append("out "+Trace'+call+'+"\\n");');
      expected.push('out '+want);
      for(const [i,f] of frames.entries()){
        assert.equal(f.result!==undefined,i===frames.length-1);
        assert.ok(f.note&&f.speech&&f.phase&&['prof','kit','pip'].includes(f.actor)&&m.lines[f.line-1]);
        assert.deepEqual(Object.keys(f.vars),vars);
        expected.push([f.line,...vars.map(k=>String(f.vars[k]))].join(' '));
      }
      expected.push('out '+want);
    }
  }
  fs.mkdirSync('.tools',{recursive:true});
  const dir=fs.mkdtempSync(path.resolve('.tools','java-'));
  const file=path.join(dir,'Runner.java');
  fs.writeFileSync(file,programs.join('\n')+'\nclass Runner { static StringBuilder log=new StringBuilder();static boolean step(int line,Object... values){log.append(line);for(Object v:values)log.append(" ").append(v);log.append("\\n");return true;} public static void main(String[] args){\n'+calls.join('\n')+'\nSystem.out.print(log);}}');
  execFileSync('javac',['-encoding','UTF-8',file],{cwd:dir});
  const got=execFileSync('java',['-cp',dir,'Runner'],{encoding:'utf8',maxBuffer:40e6}).trim().split(/\r?\n/);
  assert.equal(got.length,expected.length);
  got.forEach((line,i)=>assert.equal(line,expected[i],'Java output at event '+i));
});
