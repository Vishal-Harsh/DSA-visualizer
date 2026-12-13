'use strict';
const MemoryShapes=(()=>{
  const map=typeof module!=='undefined'?require('./node-map.js'):NodeMap;
  const esc=(typeof module!=='undefined'?require('./workshop.js'):Workshop).escape;
  function visibleValues(p,v,key){
    const a=v[key];
    if(!Array.isArray(a))return [];
    const bounds=p.bounds?.[key];
    if(!bounds)return a;
    const [lo,hi]=bounds.map((x,i)=>typeof x==='number'?x:(v[x]??(i&&p.visuals?.[key]==='heap'?a.length:0)));
    return a.slice(Math.max(0,lo),Math.max(lo,hi));
  }
  function containers(p,f){
    const v=f.vars,types={...p.visuals};
    if(v.queue&&v.head!=null&&v.tail!=null)types.queue='queue';
    if(v.stack&&v.top!=null)types.stack='stack';
    return Object.entries(types).filter(([key])=>v[key]!=null).map(([key,type])=>{
      let a=visibleValues(p,v,key);
      if(!p.visuals?.[key]&&key==='queue')a=a.slice(v.head,v.tail);
      if(!p.visuals?.[key]&&key==='stack')a=a.slice(0,v.top+1);
      if(type==='heap')return heap(a,f);
      const stack=type==='stack';
      return `<div class="containerModel ${stack?'fromTop':'inLine'}">
        <strong>${esc(key)} · ${esc(type)}</strong>
        <div>${a.length?`<small>${stack?'top ↓':'front →'}</small>${(stack?[...a].reverse():a).map(x=>'<b>'+esc(Array.isArray(x)?x.join(', '):x)+'</b>').join('')}<small>${stack?'bottom':'← back'}</small>`:'<small>empty</small>'}</div>
      </div>`;
    }).join('');
  }
  function heap(a,f){
    if(!a.length)return '';
    const nodes=[],edges=[],points=[];
    const levels=Math.ceil(Math.log2(a.length+1)),width=Math.max(150,2**(levels-1)*72);
    a.forEach((val,i)=>{
      const level=Math.floor(Math.log2(i+1)),first=2**level;
      points.push([(i+1.5-first)*width/first,30+level*77]);
      nodes.push({val:Array.isArray(val)?val.join(','):val,id:i});
      if(i)edges.push([Math.floor((i-1)/2),i]);
    });
    return map.paint(nodes,edges,points,f.focus,false,'Heap in array order');
  }
  function graph(p,f){
    const v={...f.inputs,...f.vars},base=p.base||0;
    const isMatrix=/matrix/i.test(p.graph);
    const list=isMatrix?v.adj:v.edges;
    const n=isMatrix?list?.length:v.n;
    if(!n||!Array.isArray(list))return '';
    const directed=/^directed/.test(p.graph);
    const nodes=[],edges=[],points=[];
    const hot=v.house??v.u??v.node??v.start??v.source;
    const activeEdge=f.accesses.find(a=>a.key==='edges')?.row;
    const rx=Math.max(85,n*18),ry=Math.max(48,n*6.5);
    for(let i=0;i<n;i++){
      const id=base+i,t=(i/Math.max(n,1))*2*Math.PI-Math.PI/2+(n===2?Math.PI/2:0);
      const colour=v.colour?.[id],distance=v.dist?.[id];
      nodes.push({id,val:id,tag:colour!=null?'c '+colour:v.seen?.[id]?'seen':distance!=null&&!Array.isArray(distance)?'d '+distance:v.need?.[id]!=null?'in '+v.need[id]:' '});
      points.push([45+rx+rx*Math.cos(t),26+ry+ry*Math.sin(t)]);
    }
    list.forEach((row,i)=>{
      if(!Array.isArray(row))return;
      if(isMatrix){
        row.forEach((val,j)=>{if((directed?val>=0:val)&&i!==j&&(directed||i<j))edges.push([i,j,!directed&&val===1?'':val,i===hot&&j===v.v])});
      }else{
        const [a,b,w]=row;
        edges.push([p.reverse?b-base:a-base,p.reverse?a-base:b-base,w,i===activeEdge||v.u===a&&v.v===b]);
      }
    });
    return map.paint(nodes,edges,points,hot-base,directed,directed?'Directed graph':'Undirected graph');
  }
  function trie(f){
    const {child,end,pass}=f.vars;
    if(!Array.isArray(child)||!child[0])return '';
    const nodes=[],points=[],edges=[];
    let col=0;
    const seen=new Set();
    function walk(i,depth){
      if(seen.has(i)||nodes.length>=80||i<0||i>=child.length)return;
      seen.add(i);
      const index=nodes.length,starts=[];
      nodes.push({id:i,val:i,tag:end?.[i]?'end '+end[i]:pass?.[i]?'pass '+pass[i]:' '});
      (child[i]||[]).forEach((c,j)=>{
        if(!c||c===-1)return;
        const k=walk(c,depth+1);
        if(k===undefined)return;
        starts.push(points[k][0]);
        edges.push([index,k,child[i].length===2?j:String.fromCharCode(j+97),f.focus===i]);
      });
      points[index]=[starts.length?(starts[0]+starts.at(-1))/2:49+col++*77,26+depth*87];
      return index;
    }
    walk(0,0);
    return map.paint(nodes,edges,points,nodes.findIndex(n=>n.id===(f.vars.node??f.vars.cur??f.focus)),true,'Trie prefixes');
  }
  function draw(p,f){
    let body='';
    if(p.graph)body+=graph(p,f);
    if(p.at[0]===17)body+=trie(f);
    if(p.at[0]===14&&!p.visuals&&Array.isArray(f.vars.a))body+=heap(f.vars.a,f);
    body+=containers(p,f);
    return body;
  }
  return {draw,visibleValues};
})();
if(typeof module!=='undefined')module.exports=MemoryShapes;
