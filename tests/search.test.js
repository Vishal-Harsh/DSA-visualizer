const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const api = fs.existsSync('./src/search.js') ? require('../src/search.js') : {};
const examples = [
  [[-1,0,3,5,9,12],9,4], [[-1,0,3,5,9,12],2,-1],
  [[2,5,8,12,16,23,38,56,72],23,5], [[-9,-4,-1],-9,0],
  [[4],4,0], [[4],3,-1], [[4],9,-1], [[-2,4],4,1], [[1,9],2,-1],
  [[-99999,0,99999],99999,2], [[0,1,2],1,1], [[],12,-1]
];
test('searches return the correct zero-based position or -1, even at the ends',()=>{
  assert.equal(typeof api.trace,'function','the search engine must be available');
  for(const method of ['binary','linear','ordered']) {
    for(const [nums,x,want] of examples) {
      const steps = api.trace(method, nums, x);
      assert.equal(steps.at(-1).result,want);
      assert.ok(steps.every(s=>s.note && s.speech && api.lines[method][s.line-1]));
    }
  }
});
test('an ordered scan stops at the first larger value and never reads the rest',()=>{
  const steps=api.trace('ordered',[2,5,8,11,14],4);
  assert.deepEqual(steps.filter(s=>s.kind==='open').map(s=>s.i),[0,1]);
  assert.equal(steps.at(-1).i,1);
  assert.equal(steps.at(-1).result,-1);
});
test('binary search retains the only possible half and the final single cell',()=>{
  assert.ok(api.trace);
  const steps=api.trace('binary',[2,5,8,12,16,23,38,56,72],23);
  assert.deepEqual(steps.filter(s=>s.kind==='open').map(s=>[s.low,s.mid,s.high]),[[0,4,8],[5,6,8],[5,5,5]]);
  assert.deepEqual(steps.filter(s=>s.kind==='discard').map(s=>[s.low,s.high]),[[5,8],[5,5]]);
  assert.deepEqual(api.trace('binary',[1,2,4,4,4],4).at(-1).result,2);
  assert.equal(api.trace('linear',[1,2,4,4,4],4).at(-1).result,2);
});
test('custom input accepts signed numbers and zero but rejects malformed and out-of-range data',()=>{
  assert.ok(api.parse);
  assert.deepEqual(api.parse(' -8, 0, 42 ','-8'),{nums:[-8,0,42],target:-8});
  assert.deepEqual(api.parse('2 2 2','0'),{nums:[2,2,2],target:0});
  for (const [nums,target] of [['2,1','2'],['','1'],['1',''],['1,,3','2'],['2,','2'],['12','1.2'],['2e1','2'],['999999','8'],['2','-100000'],[Array(16).fill('2').join(','),'2']]) {
    assert.throws(()=>api.parse(nums,target));
  }
});
test('all approaches agree with a simple lookup for many sorted lists and never access a bad index',()=>{
  assert.ok(api.trace);
  for(let size=1;size<=15;size++){
    const nums=Array.from({length:size},(_,i)=>i*3-12);
    for(let target=-14;target<=35;target++) for(const mode of ['binary','linear','ordered']){
      const steps=api.trace(mode,nums,target);
      assert.equal(steps.at(-1).result,nums.indexOf(target));
      for(const s of steps.filter(s=>['open','match','compare'].includes(s.kind))){
        assert.ok((s.mid??s.i)>=0 && (s.mid??s.i)<size);
      }
    }
  }
});

// Run the exact Java presented to the learner. A second build records the
// values at each decision, assignment and return to check the animation.
function observedJava(source, binary){
  return source.split('\n').map((text,index)=>{
    const trimmed=text.trim();
    const values = binary ? 'low,high,'+(index+1>=5 && index+1<=11?'mid':'null') : 'i,null,null';
    const event = 'record('+(index+1)+','+values+')';
    if (/^int (low|mid|i) = /.test(trimmed)) return text.split('//')[0]+' '+event+';';
    if (/^(low =|high =|i\+\+|return )/.test(trimmed)){
      return trimmed.startsWith('return')?'{ '+event+'; '+trimmed.split('//')[0]+' }':'{ '+trimmed.split('//')[0]+' '+event+'; }';
    }
    if(/^(while|if) \(/.test(trimmed)) return text.replace('(', '('+event+' && ');
    if (trimmed==='class Solution {') return text+'\nstatic boolean record(int line,int a,Integer b,Integer c) {System.out.println(line+" "+a+" "+b+" "+c);return true;}';
    return text;
  }).join('\n');
}
for(const mode of ['binary','linear','ordered']) test(mode+' Java compiles and each observed step agrees with its diagram',()=>{
  assert.ok(api.lines?.[mode], 'missing Java method');
  fs.mkdirSync('.tools',{recursive:true});
  const dir=fs.mkdtempSync(path.resolve('.tools','java-'));
  const source=api.lines[mode].join('\n');
  const largeCase = 'int[] big=new int[100000]; for(int i=0;i<big.length;i++) big[i]=i-50000;'+
    'if(new Solution().search(big,49999)!=99999 || new Solution().search(big,50000)!=-1) throw new AssertionError();';
  const smallCases = examples.map(([nums,x])=>
    'System.out.println("out "+new Solution().search(new int[]{'+nums.join(',')+'},'+x+'));').join('\n');
  for (const observe of [false,true]) {
    const runner='class Runner { public static void main(String[] args) {\n'+smallCases+(observe?'':largeCase)+'\n}}';
    const file=path.join(dir,'Solution.java');
    fs.writeFileSync(file,(observe?observedJava(source,mode==='binary'):source)+'\n'+runner);
    execFileSync('javac',['-encoding','UTF-8',file],{cwd:dir});
    const got=execFileSync('java',['-cp',dir,'Runner'],{encoding:'utf8'}).trim().split(/\r?\n/);
    const expected=examples.flatMap(([nums,x,want])=>{
      const events=observe?api.trace(mode,nums,x).filter(s=>s.line!==10 || mode!=='binary').map(s=>
        [s.line,s.low??s.i,s.high??'null',s.mid??'null'].join(' ')):[];
      return [...events,'out '+want];
    });
    assert.deepEqual(got,expected);
  }
});
