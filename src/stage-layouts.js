'use strict';
// Coordinates are derived from the same immutable state as the code and table.
// Props keep their position identities so going backwards undoes each action.
const StageLayouts=(()=>{
  const shapes=typeof module!=='undefined'?require('./memory-shapes.js'):MemoryShapes;
  const sequences=typeof module!=='undefined'?require('./sequence-stage.js'):SequenceStage;
  const digits=typeof module!=='undefined'?require('./digit-stage.js'):DigitStage;
  const search=typeof module!=='undefined'?require('./search-stage.js'):SearchStage;
  const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
  function arrange(lab,f){
    const special=sequences.arrange(lab,f)||digits.arrange(lab,f)||search.arrange(lab,f);
    if(special)return special;
    const p=lab.problem,[m,q]=p.at,v=f.vars,done=f.result!==undefined,links=[],objects=[];
    const item=(value,x,y,held=false,scale=.8,atEdge=false,place=objects.length)=>objects.push({value,x,y,held,scale,atEdge,place});
    const finish=layout=>({layout,objects,links,done,prop:p.story[4]});
    if(p.graph){
      const n=f.inputs.n??f.inputs.adj?.length;
      if(n>0&&n<=12){
        const base=p.base||0;
        const focus=v.house??v.u??v.node??v.start??v.source??base;
        for(let i=0;i<n;i++){
          const t=i/n*2*Math.PI-Math.PI/2+(n===2?Math.PI/2:0);
          const x=401+211*Math.cos(t),y=174+69*Math.sin(t);
          item(i+base,x,y,focus===i+base,.76,!!v.seen?.[i+base]&&focus!==i+base);
        }
        if(f.inputs.edges)for(const [from,to] of f.inputs.edges)links.push([from-base,to-base]);
        else if(f.inputs.adj)f.inputs.adj.forEach((a,i)=>a.forEach((weight,j)=>{
          if(i!==j&&(p.graph==='directedMatrix'?weight>=0:weight&&i<j))links.push([i,j]);
        }));
        return finish('route');
      }
    }
    if(f.heap?.length&&f.heap[0].tree){
      const nodes=f.heap.slice(0,12),parent=new Set(),limit=nodes.length;
      nodes.forEach(n=>[n.left,n.right].forEach(k=>{if(k!=null&&k<limit){parent.add(k);links.push([n.id,k])}}));
      const seen=new Set(),position=[];
      let col=0,max=0;
      function visit(i,d){
        if(i==null||!nodes[i]||seen.has(i))return;
        seen.add(i);max=Math.max(d,max);
        visit(nodes[i].left,d+1);
        position[i]=[col++,d];
        visit(nodes[i].right,d+1);
      }
      nodes.forEach(n=>{if(!parent.has(n.id))visit(n.id,0)});
      nodes.forEach(n=>visit(n.id,0));
      nodes.forEach((n,i)=>{
        const [c,d]=position[i];
        item(n.val,394+(c-(limit-1)/2)*Math.min(89,545/limit),max===0?195:104+137*d/max,f.focus===i,.68);
      });
      return finish('branches');
    }
    if(f.heap&&(m===7||m===11||m===14)){
      const nodes=f.heap,limit=Math.min(nodes.length,10);
      const start=clamp(f.focus-4,0,nodes.length-limit);
      const pos=nodes.slice(start,start+limit);
      const gap=Math.min(78,555/limit);
      const follows=new Set(nodes.flatMap(n=>[n.next,n.child]).filter(id=>id!=null));
      for(let i=0;i<limit;i++){
        const n=pos[i],active=n.id===f.focus;
        const loose=!follows.has(n.id)&&n.id!==0&&!n.next&&nodes.length>1;
        const lift=loose?53:active?22:0;
        item(n.val,385+(i-(limit-1)/2)*gap,229-lift,active,Math.min(.94,gap/70),false,n.id);
        if(n.next!==undefined)links.push([i,n.next-start]);
        if(n.child!==undefined)links.push([i,n.child-start]);
        if(n.random!==undefined)links.push([i,n.random-start,true]);
      }
      if(m===7&&done&&Array.isArray(f.result)&&!f.result.some(Array.isArray)&&![0,1,14,43].includes(q)){
        objects.length=0;links.length=0;
        const output=f.result.slice(0,10);
        output.forEach((val,i)=>{
          item(val,385+(i-(output.length-1)/2)*gap,228,false,Math.min(.96,gap/70));
          if(i)links.push([i-1,i]);
        });
      }
      return finish('coupling');
    }
    if(p.visuals&&[6,11,14].includes(m)){
      const keys=Object.keys(p.visuals);
      const k=keys.find(key=>f.changes.includes(key)&&v[key]!=null)??keys.find(key=>Array.isArray(v[key]))??keys[0];
      const mode=p.visuals[k],all=shapes.visibleValues(p,v,k);
      const vals=all.slice(mode==='stack'?-7:0,mode==='stack'?undefined:10);
      const active=f.accesses.find(a=>a.key===k)?.i??f.focus;
      if(mode==='stack'){
        vals.forEach((x,i)=>item(x,394,241-22*i-(i===vals.length-1?11:0),i===vals.length-1,.84));
        return finish('stack');
      }
      if(mode==='heap'){
        vals.forEach((x,i)=>{
          const d=Math.floor(Math.log2(i+1)),size=2**d;
          item(x,138+517*(i+1.5-size)/size,99+48*d,i===active,.68);
          if(i)links.push([Math.floor((i-1)/2),i]);
        });
        return finish('heaptree');
      }
      const gap=Math.min(64,432/(vals.length||1));
      vals.forEach((x,i)=>item(x,208+i*gap,226-(i===0?19:0),i===0,Math.min(.9,gap/62)));
      return finish('line');
    }
    const matrix=v.board??v.grid??([2,15,16].includes(m)&&Array.isArray(v.a?.[0])?v.a:null);
    if(matrix&&matrix.length&&matrix.every(row=>Array.isArray(row))&&matrix.flat().length<=20){
      const h=matrix.length,w=Math.max(...matrix.map(row=>row.length));
      const r=f.accesses.find(a=>a.row!==undefined)?.row??v.row??v.r??v.i??0;
      const c=f.accesses.at(-1)?.i??v.col??v.c??v.j??0;
      const dy=Math.min(56,158/h),dx=Math.min(83,486/w);
      matrix.forEach((row,y)=>row.forEach((value,x)=>{
        const top=175+(y-(h-1)/2)*dy;
        item(value==='\0'?'':value,410+(x-(w-1)/2)*dx,top,r===y&&c===x,Math.min(.8,dy/61,dx/64),value==='.'||m===6&&q===18&&!value);
      }));
      return finish('grid');
    }
    if(m===16&&!Array.isArray(f.subject)&&['stair','tile','letter'].includes(p.story[4])&&Number.isInteger(f.inputs.n)){
      const n=clamp(f.inputs.n,1,10);
      for(let i=0;i<n;i++)item(i+1,200+i*47,235-i*11,(v.i??v.col)===i+1,.71);
      return finish('climb');
    }
    return null;
  }
  return {arrange};
})();
if(typeof module!=='undefined')module.exports=StageLayouts;
