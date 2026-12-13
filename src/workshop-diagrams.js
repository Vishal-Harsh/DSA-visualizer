'use strict';
const WorkshopDiagrams=(()=>{
  const w=typeof module!=='undefined'?require('./workshop.js'):Workshop;
  const safe=w.escape;
  const chip=(v,i,hot,label='')=>`<span class="workCell ${hot||''}">${label?'<em>'+safe(label)+'</em>':''}<b>${safe(v===null?'∅':typeof v==='boolean'?v?'T':'F':v)}</b><small>${safe(i)}</small></span>`;
  function row(f,key,values,r,range=false){
    const {vars:v}=f;
    const cells=values.map((value,i)=>{
      const hit=f.accesses.filter(a=>a.key===key&&a.row===r&&a.i===i).at(-1);
      const highlight=hit?.write?'write':hit?'read':'';
      const tags=r!==undefined?[]:['low','left','mid','high','right','i','j','best','end','top','front'].filter(k=>v[k]===i);
      const off=range&&(i<(v.low??0)||i>(v.high??Infinity));
      return chip(value,i,highlight||(off?'out':tags.length?'pointerCell':''),tags.join('/'));
    });
    if(range&&v.high===values.length)cells.push(chip('·',v.high,'outside','high'));
    return `<div class="workRow"><strong>${safe(key)}${r!==undefined?'['+r+']':''}</strong>${cells.join('')||'<span>Empty</span>'}</div>`;
  }
  function callTree(f){
    const nodes=f.calls.slice(Math.max(0,f.seen-16),f.seen);
    const width=nodes.length*76+12;
    const d=Math.min(...nodes.map(n=>n.depth));
    const height=(Math.max(...nodes.map(n=>n.depth))-d+1)*45;
    const loc=n=>[43+nodes.indexOf(n)*76,(n.depth-d)*45+22];
    return `<svg class="workCalls" role="img" aria-label="Calls made so far. The current call is highlighted." width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      ${nodes.map(n=>{
        const parent=nodes.find(a=>a.id===n.up);
        return parent?'<path d="M'+loc(parent).join(' ')+'L'+loc(n).join(' ')+'" stroke="currentColor" opacity=".55" stroke-width="2"/>':'';
      }).join('')}
      ${nodes.map(n=>`<g transform="translate(${loc(n).join(' ')})" class="${n.id===f.call?'calling':f.path.includes(n.id)?'waiting':''}"><rect x="-34" y="-14" width="68" height="28" rx="9"/><text y="5" text-anchor="middle" font-size="12" font-weight="800">${safe(n.label.length>9?n.label.slice(0,8)+'…':n.label)}</text></g>`).join('')}
    </svg>`;
  }
  function draw(lab,method,f){
    const v=f.vars,p=lab.problem,[m,q]=p.at;
    const arrays=Object.entries(v).filter(([k,x])=>Array.isArray(x)||typeof x==='string'&&x.length>1&&!(f.heap&&/^#\d+\(/.test(x)));
    let body=(typeof module!=='undefined'?require('./memory-shapes.js'):MemoryShapes).draw(p,f);
    if(f.heap)body+=(typeof module!=='undefined'?require('./node-map.js'):NodeMap).draw(f);
    if(f.seen>1||m===6)body+=callTree(f);
    if(m===8){
      body+=Object.entries(v).filter(([k,x])=>Number.isInteger(x)).map(([k,x])=>{
        const bits=(x>>>0).toString(2).padStart(4,'0');
        return `<div class="workRow"><strong>${safe(k)}</strong>${[...bits].map((b,i)=>chip(b,bits.length-1-i,b==='1'?'read':'')).join('')}</div>`;
      }).join('');
    }
    for(const [key,arr] of arrays){
      if(p.visuals?.[key]&&!p.bounds?.[key])continue;
      if(m===17&&key==='child')continue;
      const values=typeof arr==='string'?arr.split(''):arr;
      const nested=values.some(Array.isArray);
      if(nested){
        body+='<div class="workMatrix">'+values.map((r,i)=>row(f,key,r??[],i)).join('')+'</div>';
      }else body+=row(f,key,values,undefined,m===4&&q<=11&&key==='a');
    }
    if(!arrays.length||m===0||m===19||f.result!==undefined){
      const boxes=Object.entries(v).filter(([k,x])=>!Array.isArray(x)&&(typeof x!=='string'||x.length<2));
      if(boxes.length)body+='<div class="workRow workScalars">'+boxes.map(([k,x])=>chip(x,k,f.changes.includes(k)||k==='answer'?'write':'')).join('')+'</div>';
    }
    return `<div class="workPicture" tabindex="0" aria-label="Memory at this step">${body}</div>`;
  }
  function bridge(lab,method,f){
    const display=typeof Language!=='undefined'&&Language.python()?Language.value:w.display;
    const [,intro,noun,key]=lab.problem.story;
    const raw=f.vars[key],hit=f.accesses.find(a=>a.key===key&&!a.operation);
    const at=hit&&hit.i>=0&&Array.isArray(raw)?(hit.row>=0?'['+hit.row+']':'')+'['+hit.i+']':'';
    const current=at?(hit.row>=0?raw[hit.row]?.[hit.i]:raw[hit.i]):raw;
    const value=current===undefined?'':' = '+display(current);
    const step=f.action==='enter'?'':f.result!==undefined?' The final answer is '+safe(display(f.result))+'.':f.accesses.at(-1)?.key?' Follow the marked position in the diagram.':'';
    return `${f.action==='enter'?'':safe(intro)+' '}In the story this was <b>the ${safe(noun)}</b>, in the code it is <code>${safe(key+at+(value.length>90?value.slice(0,89)+'…':value))}</code>.${step}`;
  }
  return {draw,bridge};
})();
if(typeof module!=='undefined')module.exports=WorkshopDiagrams;
