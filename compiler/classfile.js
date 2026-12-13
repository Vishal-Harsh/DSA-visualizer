'use strict';
// Only at build time: unpack compiler output, including the very same line and
// local variable tables a debugger uses. No bytecode is accepted from visitors.
function unpack(data){
  let pos=0;
  const u1=()=>data[pos++],u2=()=>data.readUInt16BE((pos+=2)-2),u4=()=>data.readUInt32BE((pos+=4)-4);
  const bytes=n=>data.subarray(pos,pos+=n);
  if(u4()!==0xcafebabe)throw Error('Invalid class file');
  pos+=4;
  const cp=Array(u2());
  for(let i=1;i<cp.length;i++){
    const tag=u1();
    switch(tag){
      case 1: cp[i]=bytes(u2()).toString('utf8');break;
      case 3: cp[i]=bytes(4).readInt32BE();break;
      case 4: cp[i]=bytes(4).readFloatBE();break;
      case 5: cp[i++]=String(bytes(8).readBigInt64BE())+'L';break;
      case 6: cp[i++]=bytes(8).readDoubleBE();break;
      case 7:case 8:case 16:cp[i]=[u2()];break;
      case 9:case 10:case 11:case 12:case 18:cp[i]=[u2(),u2()];break;
      case 15:cp[i]=[u1(),u2()];break;
      default:throw Error('Unsupported constant '+tag);
    }
  }
  const methods={},refs={};
  for(let i=1;i<cp.length;i++){
    const c=cp[i];
    if(!Array.isArray(c))continue;
    if(c.length===1)refs[i]=cp[c[0]];
    else if(Array.isArray(cp[c[0]])&&Array.isArray(cp[c[1]])){
      const [name,type]=cp[c[1]];
      refs[i]=[cp[cp[c[0]][0]],cp[name],cp[type]];
    }
  }
  pos+=2;
  const owner=refs[u2()];pos+=2;
  bytes(2*u2());
  function attributes(visit){
    for(let n=u2();n--;){
      const name=cp[u2()],size=u4(),end=pos+size;
      visit(name);pos=end;
    }
  }
  for(let n=u2();n--;){pos+=6;attributes(()=>{})}
  for(let n=u2();n--;){
    const flags=u2(),name=cp[u2()],desc=cp[u2()];
    attributes(key=>{
      if(key!=='Code'||name==='<init>')return;
      if(!(flags&8))throw Error('Use static methods for '+name);
      pos+=4;
      const body=bytes(u4());
      const locals=[],lines={};
      if(u2())throw Error('Exception handlers unsupported');
      attributes(table=>{
        if(table==='LineNumberTable'){
          for(let n=u2();n--;){const pc=u2();lines[pc]=u2()}
        }
        if(table==='LocalVariableTable'){
          for(let n=u2();n--;){
            const start=u2(),end=start+u2();
            locals.push([start,end,cp[u2()],cp[u2()],u2()]);
          }
        }
      });
      methods[name+desc]={name,desc,body:body.toString('base64'),lines,locals};
    });
  }
  const constants={};
  cp.forEach((c,i)=>{
    if(i in refs)constants[i]=refs[i];
    else if(typeof c==='number'||(typeof c==='string'&&/^-?\d+L$/.test(c)))constants[i]=c;
  });
  return {owner,methods,constants};
}
module.exports=unpack;
