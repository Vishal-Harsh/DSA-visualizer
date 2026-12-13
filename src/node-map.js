'use strict';
// Stable IDs keep equal-valued nodes distinct, even when detached or in cycles.
const NodeMap=(()=>{
  const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function paint(nodes,edges,points,hot,directed=true,heading='Nodes and links'){
    if(!nodes.length)return '';
    const width=Math.max(115,...points.map(p=>p[0]+47)),height=Math.max(...points.map(p=>p[1]+61));
    return `<svg class="workNetwork" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${heading}">
      <defs><marker id="node-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="currentColor"/></marker></defs>
      ${edges.map(([i,j,label,marked,side])=>{
        if(!points[i]||!points[j])return '';
        const [x1,y1]=points[i],[x2,y2]=points[j];
        const d=Math.hypot(x2-x1,y2-y1)||1,dx=(x2-x1)/d,dy=(y2-y1)/d;
        let x=(x1+x2)/2,y=(y1+y2)/2-5;
        let path=`M${x1+20*dx} ${y1+20*dy}L${x2-22*dx} ${y2-22*dy}`;
        if(side){
          const bend=side*(Math.abs(i-j)>1?47:21);
          path=`M${x1+dx*12} ${y1+side*16}Q${x} ${y1+bend} ${x2-dx*12} ${y2+side*18}`;
          y=y1+(bend+side*17)/2+(side>0?12:-3);
        }
        if(i===j)path=`M${x1-14} ${y1-14}c-31-48 59-48 28 0`;
        return `<path d="${path}" fill="none" stroke="${marked?'#ec9120':'currentColor'}" stroke-width="${marked?3:1.7}" ${directed?'marker-end="url(#node-tip)"':''}/><text x="${x}" y="${y}" class="networkLabel">${safe(label??'')}</text>`;
      }).join('')}
      ${nodes.map(({val,id,tag},i)=>{
        const [x,y]=points[i];
        return `<g class="${hot===i?'currentNode':''}" transform="translate(${x} ${y})">
          <circle r="19"/><text class="networkValue" y="5" font-size="${String(val).length>4?9:14}">${safe(val)}</text>
          <text class="networkLabel" y="${heading==='Linked nodes'?49:36}">${safe(tag||id)}</text></g>`;
      }).join('')}
    </svg>`;
  }
  function draw(f){
    const heap=f.heap,edges=[],tree=heap[0].tree,points=[],nodes=heap.map(n=>({...n,tag:'#'+n.id}));
    const sides=tree?['left','right']:['next','prev','child','random'];
    for(const n of nodes){
      const names=Object.entries(f.vars).filter(([,value])=>typeof value==='string'&&value.startsWith('#'+n.id+'(')).map(([name])=>name);
      if(names.length)n.tag+=' '+names.join('/');
      for(const key of sides){
        if(n[key]==null)continue;
        edges.push([n.id,n[key],tree?(key==='left'?'L':'R'):key,f.field?.id===n.id&&f.field.key===key,tree?0:key==='next'||key==='child'?-1:1]);
      }
    }
    if(tree){
      let column=0;
      const seen=new Set();
      function place(i,level){
        if(i==null||seen.has(i))return;
        seen.add(i);
        place(nodes[i].left,level+1);
        points[i]=[48+column++*64,28+81*level];
        place(nodes[i].right,level+1);
      }
      const children=new Set(edges.map(e=>e[1]));
      for(const node of nodes)if(!children.has(node.id))place(node.id,0);
      for(const node of nodes)place(node.id,0);
    }else for(const n of nodes)points.push([58+n.id*100,57]);
    return paint(nodes,edges,points,f.focus,true,tree?'Binary tree':'Linked nodes');
  }
  return {draw,paint};
})();
if(typeof module!=='undefined')module.exports=NodeMap;
