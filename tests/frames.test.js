const test=require('node:test');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const fs=require('node:fs');
const vm=require('node:vm');
const {labs}=require('../src/labs.js');
const patterns=require('../src/patterns.js');
const scripts=['art','fundamental-art','digit-art','digit-diagrams','array-art','array-diagrams','path-art','pattern-art','diagrams','path-diagrams','pattern-diagrams'];
const visual=vm.runInNewContext(scripts.map(name=>fs.readFileSync('src/'+name+'.js','utf8')).join('\n')+
  '\n;({base:[FundamentalArt,Diagrams],path:[PathArt,PathDiagrams],pattern:[PatternArt,PatternDiagrams],digits:[DigitArt,DigitDiagrams],arrays:[ArrayArt,ArrayDiagrams]})',
  {escapeHTML:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')});

// Keep only the attributes changed by the animation. The browser suite checks layout.
function model(markup){
  const nodes=new Map();
  const svg={setAttribute(k,v){if(k!=='data-motion'&&k!=='data-animate')this[k]=v}};
  for(const [key] of markup.matchAll(/data-(?:pa|pattern|fx)="[^"]+"/g))nodes.set('['+key+']',{style:{}});
  assert.ok(nodes.size>0);
  return {querySelector(key){
    if(key.startsWith('.'))return svg;
    if(!nodes.has(key))throw Error('Missing drawing '+key);
    return nodes.get(key);
  },snapshot(){
    const state=JSON.stringify([svg,...nodes.values()]);
    if(/NaN|undefined|Infinity/.test(state))throw Error('Invalid object position');
    return createHash('sha256').update(state).digest('hex');
  }};
}
for(const lab of [...labs,...patterns,...require('../src/array-labs.js').labs])test(lab.id+' restores the same picture when rewound',()=>{
  const [art,diagrams]=visual[lab.collection||'base'];
  const markup=art.scene(lab.id);
  const inputs=lab.collection==='arrays'?[...lab.examples.map(e=>e.values),{arr:[99,1,22,45,56,99]}]:lab.fields.reduce((rows,[key,,min,max])=>rows.flatMap(row=>
    Array.from({length:max-min+1},(_,index)=>({...row,[key]:min+index}))),[{}]);
  const selected=lab.collection==='digits'?inputs.filter(d=>d.n<11||d.n%137===0||[99,100,101,1000,1111,1221,1200,4999,5000].includes(d.n)):inputs;
  for(const m of lab.methods)for(const data of selected){
    const picture=model(markup),frames=m.trace(data);
    const states=frames.map((frame,i)=>{
      art.update(picture,lab.id,frame,frames[i-1]);
      const body=diagrams.draw(lab,m,frame);
      const message=diagrams.bridge(lab,m,frame);
      assert.match(message,/In the story this was .+, in the code it is/);
      assert.ok(body.length>50);
      assert.doesNotMatch(body+message,/undefined|NaN|Infinity|\bnull\b/);
      return picture.snapshot();
    });
    for(let i=frames.length-2;i>=0;i--){
      art.update(picture,lab.id,frames[i],frames[i+1]);
      assert.equal(picture.snapshot(),states[i],JSON.stringify({id:lab.id,m:m.id,data,step:i+1}));
    }
  }
});
