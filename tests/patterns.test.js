const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const patterns=require('../src/patterns.js');
const seq=n=>Array.from({length:n},(_,i)=>i+1);
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const expected={
  p1:n=>seq(n).map(()=>'*'.repeat(n)),
  p2:n=>seq(n).map(i=>'*'.repeat(i)),
  p3:n=>seq(n).map(i=>seq(i).join('')),
  p4:n=>seq(n).map(i=>String(i).repeat(i)),
  p5:n=>seq(n).reverse().map(i=>'*'.repeat(i)),
  p6:n=>seq(n).reverse().map(i=>seq(i).join('')),
  p7:n=>seq(n).map(i=>' '.repeat(n-i)+'*'.repeat(2*i-1)),
  p8:n=>expected.p7(n).reverse(),
  p9:n=>[...expected.p7(n),...expected.p8(n)],
  p10:n=>[...expected.p2(n),...expected.p5(n).slice(1)],
  p11:n=>seq(n).map(i=>seq(i).map(j=>Number((i%2)===(j%2))).join(' ')),
  p12:n=>seq(n).map(i=>seq(i).join('')+' '.repeat(2*(n-i))+seq(i).reverse().join('')),
  p13:n=>{let t=0;return seq(n).map(i=>seq(i).map(()=>++t).join(' '))},
  p14:n=>seq(n).map(i=>letters.slice(0,i)),
  p15:n=>expected.p14(n).reverse(),
  p16:n=>seq(n).map(i=>letters[i-1].repeat(i)),
  p17:n=>seq(n).map(i=>' '.repeat(n-i)+letters.slice(0,i)+letters.slice(0,i-1).split('').reverse().join('')),
  p18:n=>seq(n).map(i=>letters.slice(n-i,n).split('').join(' ')),
  p19:n=>[...seq(n).reverse(),...seq(n)].map(i=>'*'.repeat(i)+' '.repeat(2*(n-i))+'*'.repeat(i)),
  p20:n=>[...seq(n),...seq(n-1).reverse()].map(i=>'*'.repeat(i)+' '.repeat(2*(n-i))+'*'.repeat(i)),
  p21:n=>seq(n).map(i=>i===1||i===n?'*'.repeat(n):'*'+' '.repeat(n-2)+'*'),
  p22:n=>seq(2*n-1).map(i=>seq(2*n-1).map(j=>n-Math.min(i-1,j-1,2*n-1-i,2*n-1-j)).join(' ')),
  p23:n=>seq(n).map(i=>(i%2?'RB':'BR').repeat(n).slice(0,n)),
  p24:n=>seq(n).map(i=>{const row=Array(n).fill(' ');row[i-1]=row[n-i]='*';return row.join('')})
};
test('pattern lessons link to the source and explain every output example',()=>{
  assert.deepEqual(patterns.map(l=>l.id),Object.keys(expected));
  for(const lab of patterns){
    assert.ok(lab.task);
    if(['p23','p24'].includes(lab.id)){
      assert.ok(lab.restricted&&lab.guided);
      assert.equal(lab.url,'https://takeuforward.org/learning/dsa/'+(lab.id==='p23'?'easy-and-medium':'hard')+'?tab=solution');
    }else assert.equal(lab.url,'https://takeuforward.org/practice/dsa/pattern-'+lab.id.slice(1));
    assert.ok(lab.examples.length>=3);
    for(const ex of lab.examples)assert.equal(ex.output,expected[lab.id](ex.values.n).join('\n'));
    for(const k of ['think','patterns','mistakes','words','exam','viva','quiz','pseudo','bridge'])assert.ok(lab.notes[k].length);
    assert.equal(lab.notes.quiz.length,3);
    for(const [q,options,answer,why] of lab.notes.quiz)assert.ok(q&&options[answer]&&why&&new Set(options).size===3);
  }
});
test('Java prints the right output through n = 100 and every small trace matches Java after every instruction',()=>{
  const programs=[],calls=[],want=[];
  for(const lab of patterns){
    const m=lab.methods[0],name=m.lines[0].code.split(' ')[1];
    assert.ok(m.lines.every(l=>l.why&&l.code));
    programs.push(m.lines.map(l=>l.code).join('\n'));
    const observed=m.lines.map(({code},i)=>{
      const line=i+1;
      const event='Runner.event('+line+',n,'+(line>2?'row':'null')+','+(line>=5&&line<=11?'col':'null')+')';
      if(line===1)return code.replace(name,'Inspect'+name);
      if([4,6].includes(line))return code.replace('(', '('+event+' && (').replace(/\) \{$/, ')) {');
      if(line===13)return event+'; '+code;
      if([9,12,14].includes(line))return code;
      return code.split('//')[0]+' '+event+';';
    }).join('\n');
    programs.push(observed);
    assert.equal(lab.maximum,(/^p1[4-8]$/.test(lab.id)?26:100));
    for(const n of [1,2,3,4,5,10,lab.maximum]){
      calls.push('new '+name+'().pattern('+n+');');
      want.push(...expected[lab.id](n));
      if(n>5)continue;
      calls.push('new Inspect'+name+'().pattern('+n+');');
      const frames=m.trace({n});
      let printed='';
      for(const [idx,f] of frames.entries()){
        assert.equal(f.result!==undefined,idx===frames.length-1);
        assert.ok(f.phase&&f.speech&&f.note&&m.lines[f.line-1].code);
        if(f.phase==='print')printed+=f.write??f.symbol;
        if(f.tokens)assert.deepEqual(f.tokens.map(row=>row.join(lab.spaced?' ':'')),f.grid);
        if(f.phase==='newline')printed+='\n';
        assert.equal(f.grid.join('\n'),printed.replace(/\n$/,''));
        const {row,col}=f.vars;
        const marker='@'+[f.line,n,row??'-',col??'-'].join(',');
        want.push((f.phase==='print'?f.write??f.symbol:'')+(f.phase==='newline'?'\n':'')+marker.trimEnd());
      }
      assert.equal(printed,expected[lab.id](n).join('\n')+'\n');
      assert.equal(frames.at(-1).result,printed.slice(0,-1));
    }
  }
  fs.mkdirSync('.tools',{recursive:true});
  const dir=fs.mkdtempSync(path.resolve('.tools','java-'));
  const file=path.join(dir,'Runner.java');
  fs.writeFileSync(file,programs.join('\n')+`
    class Runner {
      static boolean event(int line,int n,Integer row,Integer col){
        System.out.println("@"+line+","+n+","+(row==null?"-":row)+","+(col==null?"-":col));return true;
      }
      public static void main(String[] args){
        ${calls.join('\n')}
      }
    }`);
  execFileSync('javac',['-encoding','UTF-8',file],{cwd:dir});
  const actual=execFileSync('java',['-cp',dir,'Runner'],{encoding:'utf8',maxBuffer:12e6}).replace(/\r/g,'');
  const goal=want.join('\n')+'\n';
  if(actual!==goal){
    const i=Array.from(goal).findIndex((ch,j)=>ch!==actual[j]);
    assert.fail('First Java mismatch at '+i+' expected '+JSON.stringify(goal.slice(i-20,i+50))+' got '+JSON.stringify(actual.slice(i-20,i+50)));
  }
});
