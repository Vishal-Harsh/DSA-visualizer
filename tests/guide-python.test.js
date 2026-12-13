'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const guides=[...require('../src/guides-a.js'), ...require('../src/guides-b.js')];
const GuidePython=require('../src/guide-python.js');

test('the 20 standalone Python guide examples print the watched value at every step',()=>{
  assert.equal(guides.length,20);
  const originals=structuredClone(guides);
  const programs=guides.map((guide,topic)=>{
    const py=GuidePython.make(topic,guide);
    assert.equal(py.steps.length,guide.steps.length);
    assert.doesNotMatch(JSON.stringify(py),/\b(?:Java|Integer(?! division)|ArrayList|String|Arrays|getOrDefault|charAt)\b/);
    const source=GuidePython.source(py);
    for(const [index,frame] of py.steps.entries()){
      const label='Topic '+(topic+1)+', step '+(index+1);
      for(const k of ['code','watch','picture','value','note','cost'])assert.ok(frame[k]?.length,label+' needs '+k);
      assert.ok(source.includes(frame.code+'\nprint('+frame.watch+')'),label+' is missing from the full example');
      assert.equal(frame.value.toLowerCase().replaceAll("'",''),guide.steps[index].value.toLowerCase(),label+' disagrees with the Java example');
    }
    return source;
  });
  const out=execFileSync('python',['-I','-X','utf8','-c',[
    'import sys, json, io, contextlib',
    'for i, source in enumerate(json.load(sys.stdin), start=1):',
    '    with contextlib.redirect_stdout(io.StringIO()) as output:',
    '        exec(compile(source, f"guide-{i}.py", "exec"), {})',
    '    print(json.dumps(output.getvalue().splitlines()))'
  ].join('\n')],{encoding:'utf8',input:JSON.stringify(programs),timeout:10000});
  const results=out.trimEnd().split(/\r?\n/).map(v=>JSON.parse(v));
  assert.equal(results.length,20);
  results.forEach((values,i)=>{
    assert.deepEqual(values,GuidePython.make(i,guides[i]).steps.map(s=>s.value),'Output of guide '+(i+1));
  });
  assert.deepEqual(guides,originals,'Picking Python should leave all Java examples intact');
});

test('switching inside a topic keeps the selected step and expanded full example',()=>{
  let python=false,details,buttons,focused;
  const nodes={};
  const $=key=>nodes[key]??={focus:()=>{focused=key}};
  const $$=key=>key==='#guide details'?details:buttons;
  // The controller replaces its HTML when the chosen language changes.
  Object.defineProperty($('#guide'),'innerHTML',{set(html){
    details=Array.from(html.matchAll(/<details\b/g),()=>({open:false}));
    buttons=Array.from(html.matchAll(/data-line-index="/g),()=>({
      setAttribute(){this.active=true},removeAttribute(){this.active=false}
    }));
  }});
  const controller=vm.runInNewContext(fs.readFileSync('src/guides.js','utf8')+'\nTopicGuides',{
    GuidesA:guides,GuidesB:[],GuidePython,$,$$,modules:guides.map((_,i)=>['Topic '+i]),
    sheet:[],lessonLink:()=>'',escapeHTML:String,icon:()=>'',Art:{avatar:()=>''},
    Language:{python:()=>python,name:()=>python?'Python':'Java',switcher:()=>'',codeSyntax:String},
    window:{matchMedia:()=>({matches:true})},document:{activeElement:{closest:()=>true}}
  });
  guides.forEach((guide,i)=>{
    const py=GuidePython.make(i,guide);
    controller.show(i);
    buttons[1].onclick();
    details[1].open=true;
    python=true;
    controller.refreshLanguage();
    assert.equal(buttons.findIndex(b=>b.active),1);
    assert.ok(details[1].open);
    assert.match(focused,/guideExample .*python/);
    assert.equal($('#guideWatch').textContent,py.steps[1].watch);
    $('#guideNext').onclick();
    assert.equal($('#guideValue').textContent,py.steps[2].value);
    python=false;
    controller.refreshLanguage();
    assert.equal(buttons.findIndex(b=>b.active),2);
    assert.equal($('#guideWatch').textContent,guide.steps[2].watch);
    $('#guidePrev').onclick();
    assert.equal($('#guideValue').textContent,guide.steps[1].value);
  });
});
