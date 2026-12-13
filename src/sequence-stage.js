'use strict';
// Story props use the immutable Java snapshot, including a method's live locals.
// Keeping the original index in place lets a second actor point at a boundary.
const SequenceStage=(()=>{
  function arrange(lab,f){
    const p=lab.problem,[m,q]=p.at;
    if(![1,2,3,9,10].includes(m))return null;
    const v=f.vars,input=f.inputs,done=f.result!==undefined,objects=[],links=[];
    const finish=layout=>({layout,objects,links,done,prop:p.story[4]});
    const take=(value,x,y,held=false,scale=.83,atEdge=false,place=objects.length)=>{
      if(objects.length<20)objects.push({value,x,y,held:held&&!done,scale,atEdge,place});
    };
    const xAt=(i,n,step=78)=>398+(i-(n-1)/2)*Math.min(step,545/Math.max(1,n));
    const sz=(n,base=.92)=>Math.min(base,7.6/Math.max(1,n));
    const hit=key=>f.accesses.filter(a=>a.key===key).at(-1)?.i;
    const line=(a,fn)=>{
      if(!a||!a.length)return;
      const n=a.length;
      [...a].slice(0,20).forEach((x,i)=>{
        const {lift=0,held=false,dim=false,shift=0,scale=1}=fn(x,i);
        take(x,xAt(i,n)+shift,231-lift,held,sz(n)*scale,dim,i);
      });
    };
    const a=v.a??input.a;
    if(m===1&&Array.isArray(a)){
      const n=a.length,pos=hit('a')??v.j??v.i??v.gap??0;
      const heights=[...new Set(a)].sort((x,y)=>x-y);
      const rangeStart=v.left??(q===0?v.i:0)??0;
      const rangeEnd=v.right??v.end??(v.count!=null?v.count-1:n-1);
      const active=v.card??v.stem;
      const saved=active??(typeof v.spare==='number'?v.spare:undefined);
      line(a,(x,i)=>{
        let lift=heights.indexOf(x)*Math.min(8,44/n),shift=0;
        if(q===0&&i===v.best)lift+=34; // The marked minimum.
        if((q===1||q===5)&&i===v.i+1)lift+=16;
        if((q===2||q===6)&&i===v.gap&&active!=null)lift=-13;
        if(q===3&&v.mid!=null)shift=i<=v.mid?-13:13;
        if(q===4&&v.pivot!=null){
          if(i===v.right)lift+=38;
          else if(i<v.gap)lift+=19;
        }
        const held=i===pos;
        return {lift:lift+(held?18:0),shift,held,dim:!done&&(i<rangeStart||i>rangeEnd)};
      });
      if(saved!=null&&!done){
        const spot=v.gap??v.i??pos;
        take(saved,xAt(Math.min(n-1,spot),n),95,true,.78,false,-1);
      }
      if(q===3&&Array.isArray(v.spare)&&Number.isInteger(v.k)&&!done){
        const copied=v.k+(f.accesses.some(s=>s.key==='spare'&&s.write)?1:0);
        for(let i=rangeStart;i<Math.min(copied,rangeEnd+1);i++){
          take(v.spare[i],xAt(i,n),98,i===copied-1,sz(n,.67),false,-1);
        }
      }
      return finish('bar');
    }
    if(m===2&&q===20){
      // Prices stay on their original shelves. Recorded shelves rise into
      // Pip's ledger and the two actual answer indices meet over the purse.
      const seen=new Set((v.seen||[]).map(pair=>pair[1]));
      const pair=done?f.result:v.partner!=null?[v.partner,v.i]:[];
      const current=v.i;
      a.forEach((price,i)=>{
        const picked=pair.indexOf(i);
        const held=current===i||picked!==-1;
        const x=picked!==-1?351+picked*94:xAt(i,a.length);
        const y=picked!==-1?126:held?171:seen.has(i)?206:238;
        take(price,x,y,held,sz(a.length),pair.length>0&&picked===-1,i);
      });
      if(pair.length===2)links.push(pair);
      if(v.need!=null&&!pair.length)take('?' + v.need,580,100,false,.8,false,-1);
      take('Σ'+input.target,192,132,false,.84,false,-2);
      return finish('market');
    }
    if(m===2&&[0,1,2,3,4,5,6,7,11,12,13,23,24,30].includes(q)&&Array.isArray(a)){
      const pos=hit('a')??v.read??v.i??v.mid??v.write;
      const heights=[...new Set(a)].sort((x,y)=>x-y);
      line(a,(x,i)=>{
        let lift=0,dim=false,held=i===pos;
        if(q===0){
          dim=done?i!==f.result:i<v.i;
          if(done&&i===f.result)lift=54;
        }
        if([1,2,12].includes(q)){
          lift=heights.indexOf(x)*Math.min(9,54/a.length);
          if(q===1&&x===v.best||q===2&&x===v.first)lift+=33;
          if(q===2&&v.found&&x===v.second)lift+=14;
          if(q===12)dim=i>v.i&&!v.seen?.slice(0,v.used).includes(x);
        }
        if(q===3){
          dim=x===0;
          if(i<=v.i&&i>v.i-v.run)lift=32;
        }
        if(q===4)dim=!done&&i===v.i-1&&a[i]===a[i+1];
        if(q===5&&v.left!=null){
          held=i===v.left||i===v.right;
          dim=i<v.left||i>v.right;
        }
        if(q===6){dim=x===0;lift=i<v.write&&x!==0?30:0}
        if(q===7){dim=done?i>=f.result:i>=v.k&&i<v.i;lift=i<v.k?22:0}
        if(q===11&&i<=v.i){dim=x!==v.candidate;lift=dim?0:26}
        if(q===13){dim=i<v.i;lift=x>0?28:0}
        if(q===23){lift=i<v.low?44:i<v.mid?22:0;dim=i>v.high&&!done}
        if(q===24||q===30){lift=i<=v.i?Math.min(58,Math.abs(x)*5):0;dim=i>v.i}
        return {lift:lift+(held?21:0),dim,held};
      });
      if(q===4&&v.first!=null&&!done)take(v.first,xAt(Math.min(a.length-1,v.i??0),a.length),117,true,.78,false,-1);
      if(q===13&&v.seats){
        v.seats.forEach((x,i)=>{if(x!==0)take(x,xAt(i,a.length),115,i===hit('seats'),sz(a.length,.75),false,-1)});
      }
      return finish(q===5?'train':'row');
    }
    if(m===2&&[9,10,31].includes(q)&&v.a&&v.b){
      const rows=[v.a,v.b];
      for(const [r,items] of rows.entries()){
        const index=r?v.j:v.i;
        items.forEach((x,i)=>{
          const read=q===31?i>index:i<index;
          take(x,xAt(i,items.length),134+95*r-(index===i?16:0),i===index,sz(items.length,.78),read&&!done&&!(q===31&&!r&&i>v.write),i);
        });
      }
      if(q===10&&v.a[v.i]!=null&&v.a[v.i]===v.b[v.j])links.push([v.i,v.a.length+v.j]);
      return finish('rows');
    }
    if(m===3&&q===1){
      const remaining=new Set((v.rails||[]).map(pair=>pair[0]));
      const ordered=[...new Set(a)].sort((x,y)=>x-y);
      ordered.forEach((x,i)=>{
        const lit=v.next!=null&&x>=v.next-v.length&&x<v.next;
        take(x,xAt(i,ordered.length,64),lit?164:231,x===v.next,sz(ordered.length),!lit&&!remaining.has(x)&&!done,i);
        if(i&&x===ordered[i-1]+1&&remaining.has(x)&&remaining.has(x-1))links.push([i-1,i]);
      });
      return finish('train');
    }
    if(m===3&&q>1){
      const end=v.i,match=v.need??v.height??(q===4?v.total-v.k:undefined);
      const start=v.first?.find(pair=>pair[0]===match)?.[1];
      line(a,(x,i)=>({held:i===end,dim:i>end,lift:i===end?45:i<=end&&i>start?26:0}));
      const ledger=v.first??v.seen??[];
      ledger.slice(-10).forEach(([key,value],i)=>take(key+'·'+value,xAt(i,Math.min(10,ledger.length)),100,key===match,.68,false,-1));
      return finish('ledger');
    }
    if(m===9&&[3,13].includes(q)){
      line(a,(x,i)=>({held:i===v.i,lift:i===v.i?45:i<=v.end?22:0,dim:i>v.far}));
      if(v.i!=null&&v.far>v.i)links.push([v.i,Math.min(a.length-1,v.far)]);
      return finish('arc');
    }
    if(m===10){
      const items=input.a??input.s;
      if(!items?.length)return null;
      const n=items.length;
      let right=v.right??v.i??v.j,left=v.left;
      if(q===0&&v.right!=null){
        left=right-input.k+1;
      }else if(q===1){
        left=v.i!=null?Math.min(input.k,v.i+1):v.sum==null?0:input.k-(v.take??0);
        right=n-(v.take??0);
      }else if(q===8){
        left=v.start?.[input.t.length-1];right=v.i;
      }else if(q===9){
        left=v.last?Math.min(...v.last):-1;
      }
      if(left==null||left<0)left=0;
      const focus=hit('s')??hit('a')??right;
      const cap=20-(input.t?.length??0);
      const before=items.length>cap?Math.max(0,Math.min(items.length-cap,(focus??0)-Math.floor(cap/2))):0;
      const shown=items.slice(before,before+cap);
      if(done&&[7,8].includes(q)&&f.result){
        left=items.indexOf(f.result);right=left+f.result.length-1;
      }
      line(shown,(x,i)=>{
        const pos=i+before;
        let inside=pos>=left&&pos<=right;
        if(q===1)inside=pos<left||pos>=right;
        if(q===9)inside=v.last?.includes(pos);
        const held=focus===pos;
        const extra=q===3&&x===0||q===11&&x%2===1;
        return {held,lift:(inside?38:0)+(held?22:0)+(inside&&extra?23:0),dim:right!=null&&!inside};
      });
      if(q!==1&&q!==9&&right!=null&&left<=right&&right<n){
        for(let i=Math.max(left,before);i<Math.min(right,before+cap-1);i++)links.push([i-before,i+1-before]);
      }
      if((q===7||q===8)&&input.t){
        [...input.t].forEach((x,i)=>take(x,xAt(i,input.t.length,59),99,q===8?v.j===i:v.need?.some(pair=>pair[0]===x&&pair[1]>0),.68,false,-1));
      }
      return finish('window');
    }
    return null;
  }
  return {arrange};
})();
if(typeof module!=='undefined')module.exports=SequenceStage;
