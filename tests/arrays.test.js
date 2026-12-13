const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const {labs,parse}=require('../src/array-labs.js');
const answers={
  sum:a=>a.reduce((n,x)=>n+x,0),
  oddArray:a=>a.filter(x=>x%2).length,
  sorted:a=>a.every((x,i)=>!i||x>=a[i-1]),
  flip:a=>[...a].reverse()
};
const format=v=>Array.isArray(v)?'['+v.join(', ')+']':String(v);
test('arrays validate every field and keep the original example intact',()=>{
  assert.deepEqual(labs.map(l=>l.id),Object.keys(answers));
  for(const lab of labs){
    for(const bad of ['','1,,2','1,2,','1 2 x','1.2','100','1 2 3 4 5 6 7',...(lab.id==='sorted'?['-100']:['0','-1'])])
      assert.throws(()=>parse(lab,bad));
    assert.deepEqual(parse(lab,'5, 5, 8'),{arr:[5,5,8]});
    assert.equal(lab.notes.quiz.length,3);
    for(const ex of lab.examples){
      const input=ex.values.arr.slice();
      assert.equal(format(answers[lab.id](input)),ex.output);
      lab.methods[0].trace(ex.values);
      assert.deepEqual(ex.values.arr,input);
    }
  }
});
test('compiled array solutions agree with each variable, array write and return shown to students',()=>{
  const programs=[],calls=[],want=[];
  for(const lab of labs){
    const m=lab.methods[0],name=m.lines[0].code.split(' ')[1];
    const flip=lab.id==='flip',sorted=lab.id==='sorted',watch=lab.id==='sum'?'sum':'count';
    programs.push(m.lines.map(l=>l.code).join('\n'));
    programs.push(m.lines.map(({code},index)=>{
      const line=index+1,body=code.split('//')[0].trimEnd();
      if(line===1)return body.replace(name,'Observed'+name);
      if(body.trim()==='}')return body;
      const vars=flip?[line>=3?'left':'null',line>=4?'right':'null',line>=6&&line<=10?'temp':'null']:
        sorted?[line>=3?'i':'(Integer)null']:[line>=3?watch:'null',line>=4?'i':'null'];
      const mark='Runner.step('+line+',arr,'+vars.join(',')+')';
      if(/^\s*(while|if) \(/.test(body))return body.replace('(', '('+mark+' && (').replace(/\) \{$/, ')) {');
      if(body.trim().startsWith('return '))return mark+'; '+body;
      return body+' '+mark+';';
    }).join('\n'));
    const cases=[[1],[2,1],[1,2],[2,2],[99,1,1,2,3,4],[1,3,2,9,9],[2,4,6],[9,9,9,9,9],...lab.examples.map(e=>e.values.arr)];
    if(sorted)cases.push([-99,-10,-10,0,1],[-1,-4],[0]);
    for(const arr of cases){
      const frames=m.trace({arr});
      const out=answers[lab.id](arr);
      const run=name+'.solve(a)';
      const show=s=>flip?'Arrays.toString('+s+')':s;
      calls.push('{int[] a={'+arr.join(',')+'}; System.out.println("out "+'+show(run)+');'+
        (flip?'System.out.println(Arrays.toString(a));':'')+
        'a=new int[]{'+arr.join(',')+'};System.out.println("out "+'+show('Observed'+run)+');}');
      want.push('out '+format(out));
      if(flip)want.push(format(out));
      assert.deepEqual(frames.at(-1).result,out);
      for(const f of frames){
        assert.ok(m.lines[f.line-1].why&&f.note&&f.speech&&f.phase);
        want.push([f.line,...Object.values(f.vars).map(format)].join('|'));
      }
      want.push('out '+format(out));
    }
    const length=sorted?1000000:flip?10000:100000;
    const large=sorted?'true':flip?'100000':lab.id==='sum'?'1000000000':'0';
    calls.push('{int[] a=new int['+length+'];Arrays.fill(a,'+(sorted?1000000000:flip?100000:10000)+'); if('+name+'.solve(a)'+(flip?'[0]':'')+'!='+large+')throw new AssertionError();}');
  }
  fs.mkdirSync('.tools',{recursive:true});
  const dir=fs.mkdtempSync(path.resolve('.tools','java-'));
  const file=path.join(dir,'Runner.java');
  fs.writeFileSync(file,'import java.util.*;\n'+programs.join('\n')+`
    class Runner {
      static boolean step(int line,int[] a,Integer... nums){
        System.out.print(line+"|"+Arrays.toString(a));for(Integer n:nums)System.out.print("|"+n);System.out.println();return true;
      }
      public static void main(String[] args){${calls.join('\n')}}
    }`);
  execFileSync('javac',['-encoding','UTF-8',file],{cwd:dir});
  const actual=execFileSync('java',['-cp',dir,'Runner'],{encoding:'utf8'}).trim().split(/\r?\n/);
  assert.equal(actual.length,want.length);
  actual.forEach((s,i)=>assert.equal(s,want[i],'Event '+i));
});
