const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const guides=[...require('../src/guides-a.js'),...require('../src/guides-b.js')];
test('each of the 20 topic guides has a working Java example with the stated values',()=>{
  assert.equal(guides.length,20);
  const expected=[];
  const classes=guides.map((guide,i)=>{
    for(const k of ['intro','analogy','spot','pattern','mistake','question','answer'])assert.ok(guide[k],i+' needs '+k);
    assert.ok(guide.steps.length>=3);
    const lines=guide.steps.map((step,index)=>{
      for(const k of ['code','watch','picture','value','note','cost'])assert.ok(step[k]!=null&&String(step[k]).length,i+':'+index+' needs '+k);
      expected.push(String(step.value));
      return step.code+'\nSystem.out.println(String.valueOf('+step.watch+'));';
    });
    return 'class Guide'+i+' {\n'+(guide.helper||'')+'\nstatic void run(){\n'+lines.join('\n')+'\n}\n}';
  });
  fs.mkdirSync('.tools',{recursive:true});
  const dir=fs.mkdtempSync(path.resolve('.tools','java-'));
  const file=path.join(dir,'Runner.java');
  fs.writeFileSync(file,'import java.util.*;\n'+classes.join('\n')+'\nclass Runner {public static void main(String[] args){\n'+guides.map((_,i)=>'Guide'+i+'.run();').join('\n')+'\n}}');
  execFileSync('javac',['-encoding','UTF-8',file],{cwd:dir});
  const got=execFileSync('java',['-cp',dir,'Runner'],{encoding:'utf8'}).trimEnd().split(/\r?\n/);
  assert.deepEqual(got,expected);
});
