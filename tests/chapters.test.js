'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {compile,reference,embed}=require('../compiler/chapters.js');
const Workshop=require('../src/workshop.js');
const Diagrams=require('../src/workshop-diagrams.js');
const Story=require('../src/story-world.js');
const vm=require('node:vm');
const problems=compile();
const labs=vm.runInNewContext(embed(problems)+'\nChapters;', {Workshop});
const expected=reference(problems);
const equals=(a,b)=>{
  if(Array.isArray(a)&&Array.isArray(b))return a.length===b.length&&a.every((v,i)=>equals(v,b[i]));
  if(typeof a==='number'&&typeof b==='number')return Math.abs(a-b)<0.000001;
  return a===b;
};
test('compiled exercises match registered positions and have distinct stories',()=>{
  const catalog=require('../src/catalog.js'),data=require('../src/sheet.js');
  const previous=[...require('../src/labs.js').labs,...require('../src/patterns.js'),...require('../src/array-labs.js').labs,
    {id:'search',href:'#lesson',module:4,url:'https://takeuforward.org/practice/dsa/search-x-in-sorted-array'}];
  const sheet=catalog(data,[...previous,...labs]);
  assert.equal(labs.length,451);
  assert.equal(sheet.filter(x=>x.playable).length,495);
  assert.equal(new Set(sheet.map(l=>l.href)).size,495);
  assert.equal(new Set(sheet.map(l=>l.id)).size,495);
  assert.equal(new Set(labs.map(l=>l.url+'|'+l.module)).size,problems.length);
  assert.equal(new Set(labs.map(l=>l.problem.story[1])).size,problems.length);
  assert.equal(expected.length,problems.flatMap(p=>p.tests).length);
});
let offset=0;
labs.forEach((l,i)=>{
  const p=problems[i],results=expected.slice(offset,offset+=p.tests.length);
  test(l.id+' '+l.title,()=>{
    const method=l.methods[0];
    assert.equal(l.notes.quiz.length,3);
    for(const [q,choices,correct,why] of l.notes.quiz){
      assert.ok(q&&why&&choices[correct]);
      assert.equal(new Set(choices).size,3,choices.join(' / '));
    }
    assert.ok(p.time&&p.space&&p.task&&p.trap&&p.term[1]&&p.plan.length>=2);
    assert.ok(method.lines.every(x=>x.why.length>0));
    assert.ok(method.lines.some(x=>x.code.includes('//')));
    assert.ok(p.code.includes(p.story[3]),l.id+' the story needs a Java variable');
    for(const [j,[args,want,why]] of p.tests.entries()){
      const inputs=Object.fromEntries(p.params.map(([k,type],i)=>[k,type==='String'||type==='char'?args[i]:JSON.stringify(args[i])]));
      const values=Workshop.parse(l,inputs);
      assert.ok(why);
      assert.ok(equals(want,results[j]),'Java disagrees with expected output '+JSON.stringify({args,want,java:results[j]}));
      const frames=method.trace(values);
      assert.ok(frames.length>=2);
      assert.equal(frames[0].action,'enter');
      for(const [k,f] of frames.entries()){
        assert.ok(method.lines[f.line-1]?.code,l.id+' line '+f.line);
        assert.ok(f.note&&f.speech&&f.actor&&f.vars&&f.phase);
        assert.doesNotMatch(f.note+f.speech,/\b(?:undefined|NaN)\b/);
        const picture=Story.moving(l,f);
        assert.ok(picture.objects.length<=20);
        assert.ok(picture.objects.every(o=>[o.x,o.y,o.scale].every(Number.isFinite)),l.id+' invalid stage geometry '+k);
        if(l.id==='lab-11-1'){
          const plates=picture.objects.map(o=>o.value);
          assert.ok(equals(plates,(f.vars.rack||[]).slice(0,f.vars.size??0)),'Only occupied stack slots are plates');
        }
        const markup=Diagrams.draw(l,method,f);
        assert.ok(markup.includes('workPicture')&&!markup.includes('NaN'),l.id+' invalid memory drawing '+k);
        assert.ok(Diagrams.bridge(l,method,f).includes('in the code it is'));
        if(k<frames.length-1)assert.equal(f.result,undefined);
      }
      const got=frames.at(-1).result;
      assert.ok(equals(got,results[j]),'Browser differs from Java '+JSON.stringify({args,got,java:results[j]}));
      assert.ok(equals(args,p.params.map(([k])=>values[k])),'Animation changed the input');
    }
  });
});
