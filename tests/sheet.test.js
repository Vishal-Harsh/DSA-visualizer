const test=require('node:test'),assert=require('node:assert/strict');
const data=require('../src/sheet.js');
const buildSheet=require('../src/catalog.js');
const {labs}=require('../src/labs.js');
const patterns=require('../src/patterns.js');
const search={id:'search',module:4,url:'https://takeuforward.org/practice/dsa/search-x-in-sorted-array',level:'Easy'};
const playable=[...labs,...patterns,...require('../src/array-labs.js').labs,search];
const sheet=buildSheet(data,playable);
test('all 495 entries are mapped to the right module with distinct progress and valid source paths',()=>{
  assert.deepEqual(data.map((_,i)=>sheet.filter(x=>x.module===i).length),
    [83,7,32,6,32,7,22,49,14,14,13,31,32,15,20,46,53,7,9,3]);
  assert.equal(sheet.length,495);
  assert.equal(new Set(sheet.map(l=>l.ref)).size,495);
  assert.equal(new Set(sheet.map(l=>l.url)).size,494);
  assert.equal(sheet.filter(l=>l.kind==='practice').length,453);
  assert.equal(sheet.filter(l=>l.kind==='learning').length,42);
  assert.equal(sheet.filter(l=>l.title==='Basic Hashing').length,2);
  for(const x of sheet){
    assert.equal(new URL(x.url).origin,'https://takeuforward.org');
    assert.ok(x.title&&x.group&&['Concept','Easy','Medium','Hard'].includes(x.level));
    assert.ok(!/["<>\s]/.test(x.url));
  }
});
test('every playable lesson is matched exactly once and keeps its source and difficulty',()=>{
  assert.equal(sheet.filter(l=>l.playable).length,playable.length);
  for(const l of playable){
    const row=sheet.find(x=>x.id===l.id);
    assert.ok(row?.playable,l.id);
    assert.equal(row.url,l.url);
    assert.equal(row.module,l.module);
    assert.equal(row.level,l.level);
  }
});
