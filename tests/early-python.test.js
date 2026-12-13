'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const EarlyPython=require('../src/early-python.js');
const Search=require('../src/search.js');
const labs=[...require('../src/labs.js').labs,...require('../src/array-labs.js').labs,...require('../src/patterns.js')];

// CPython reports an incoming line before executing it. Save that line's
// values at the next event, when the assignment or print has taken effect.
const runPython=String.raw`
import contextlib, io, json, sys

def check(case):
    ns = {}
    exec(compile(case['code'], case['name'], 'exec'), ns)
    fn = ns[case['entry']]
    for args, steps, result in case['runs']:
        pending = None
        log = []
        def trace(frame, event, arg):
            nonlocal pending
            if frame.f_code is not fn.__code__:
                return
            if pending is not None:
                state = {k: v.copy() if isinstance(v, list) else v for k,v in frame.f_locals.items()}
                log.append([pending, state])
            pending = frame.f_lineno if event == 'line' else None
            return trace

        stream = io.StringIO()
        with contextlib.redirect_stdout(stream):
            sys.settrace(trace)
            try:
                value = fn(**args)
            finally:
                sys.settrace(None)
        if case['entry'] == 'pattern':
            assert stream.getvalue().endswith('\n')
            value = stream.getvalue()[:-1]
        if case['name'] == 'flip/scan':
            assert value is args['arr']
        assert type(value) == type(result) and value == result, (case['name'], args, value, result)
        lines = [line for line, _ in log]
        want = [line for line, _ in steps]
        assert lines == want, (case['name'], args, lines, want)
        for (line, state), (_, expected) in zip(log, steps):
            for k, v in expected.items():
                if v is not None:
                    assert state[k] == v, (case['name'], args, line, k, state, expected)

for case in json.load(sys.stdin):
    check(case)
`;
test('Python functions match the 44 original lessons, including every highlighted statement and active variable',()=>{
  const programs=[];
  function prepare(lab,id,originalSize,entry){
    const {lines,map}=EarlyPython.get(lab,id);
    const name=(lab?.id||'search')+'/'+id;
    assert.equal(map.length,originalSize+1,name);
    assert.equal(map[0],null);
    for(let i=1;i<=originalSize;i++)assert.ok(lines[map[i]-1]?.code.trim(),name+' unmapped line '+i);
    for(const line of lines)assert.ok(line.why && !/\bJava\b|Math\.|\(char\)/.test(line.why),line.why);
    const code=lines.map(l=>l.code).join('\n');
    const runs=[];
    programs.push({name,code,entry,runs});
    return (args,frames)=>{
      // A declaration and the else label mark control flow in the player
      // but have no executable instruction in Python's line event stream.
      const steps=frames.filter(f=>f.line!==2 && f.kind!=='else').map(f=>{
        const {i,mid,low,high}=f;
        return [map[f.line],f.vars||{i,mid,low,high}];
      });
      runs.push([args,steps,frames.at(-1).result]);
    };
  }
  assert.equal(labs.length,43);
  for(const lab of labs)for(const method of lab.methods){
    const record=prepare(lab,method.id,method.lines.length,lab.collection==='pattern'?'pattern':'solve');
    const inputs=lab.examples.map(e=>e.values);
    if(lab.collection==='pattern')inputs.push({n:2},{n:4});
    if(lab.collection==='digits')inputs.push({n:0},{n:5000},{n:909},{n:1000});
    if(lab.collection==='arrays')inputs.push({arr:[99,1,2,5,2,1]},{arr:[1]});
    for(const args of inputs)record(args,method.trace(args));
  }
  for(const [id,lines] of Object.entries(Search.lines)){
    const record=prepare(null,id,lines.length,'search');
    for(const nums of [[0],[2,2,2],[-4,-1,0,3,6,9],[1,2,3,4,5,6,7]]){
      for(const target of [-10,-1,0,1,2,3,4,6,7,8,9,12])record({nums,target},Search.trace(id,nums,target));
    }
  }
  assert.equal(programs.length,48);
  execFileSync('python',['-X','utf8','-c',runPython],{input:JSON.stringify(programs),timeout:20000});
});
