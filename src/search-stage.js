'use strict';
// Take every position, branch and recorded value from the current Java frame.
const SearchStage=(()=>{
  function arrange(lab,f){
    const p=lab.problem,[m,q]=p.at;
    if(m!==4&&m!==16)return null;
    const v=f.vars,src=f.inputs,objects=[],links=[],done=f.result!==undefined;
    const finish=layout=>({objects,links,done,layout,prop:p.story[4]});
    function put(value,x,y,held=false,scale=.8,atEdge=false,place=objects.length){
      if(objects.length<20)objects.push({value,x,y,held:!!held&&!done,scale,atEdge,place});
    }
    const hit=key=>f.accesses.findLast(a=>a.key===key);
    const xAt=(i,n)=>400+(i-(n-1)/2)*Math.min(78,545/Math.max(1,n));
    const size=n=>Math.min(.92,7.8/Math.max(1,n));
    const a=v.a??src.a;
    if(m===4){
      if(q<=11&&Array.isArray(a)){
        const lo=v.low??0,hi=v.high??a.length-1;
        const mid=hit('a')?.i??v.mid??lo;
        const gap=q===3&&done&&a[f.result]!==src.x?f.result:-1;
        const count=a.length+(gap>=0?1:0);
        const want=src.x;
        a.forEach((value,i)=>{
          const outside=!done&&(i<lo||i>hi);
          const here=i===mid&&!outside;
          const mark=done&&((q===1||q===2||q===6||q===9)?i===f.result:
            q===4?f.result.includes(value):q===8||q===10?value===f.result:value===want);
          const paired=q===10&&(i===mid||i===mid+1);
          const offset=outside?(i<lo?-14:14):0;
          const x=xAt(i+(gap>=0&&i>=gap?1:0),count)+offset;
          const y=outside?249:mark?155:here&&!done?175:paired?193:222;
          put(value,x,y,here,size(count),outside||done&&!mark,i);
        });
        if(gap>=0)put(want,xAt(gap,count),176,false,size(count));
        if(!done&&want!==undefined)put(want,178,104,false,.72);
        if(q===9&&done)for(let i=0;i<f.result;i++)links.push([i,i+1]);
        return finish('narrow');
      }
      if(q===12||q===13){
        const labels=[v.low,v.mid,v.high].map((x,i)=>x??(i===2?(src.m??src.n):i===0?1:'?'));
        labels.forEach((x,i)=>put(x,260+143*i,222-(i===1?27:0),i===1,.86));
        put(v.square??v.count??src.m??src.n,398,105,false,.79);
        links.push([0,1],[1,2]);
        return finish('trial');
      }
      if(q===23||q===24){
        for(const [row,arr,cut] of [[0,src.a,v.i],[1,src.b,v.j]]){
          arr.forEach((x,i)=>{
            const left=cut!=null&&i<cut;
            const side=cut==null?0:left?-24:24;
            put(x,xAt(i,arr.length)+side,145+row*86-(left?10:0),
              (hit(row?'b':'a')?.i??cut)===i,size(arr.length),cut!=null&&i!==cut&&i!==cut-1);
          });
        }
        return finish('divide');
      }
      if(q>=27&&a?.length){
        const access=hit('a');
        const row=access?.row??v.row??v.best??0,col=access?.i??v.col??v.mid??0;
        const w=a[0].length,visible=Math.min(a.length,Math.floor(20/w));
        const first=Math.max(0,Math.min(a.length-visible,row-Math.floor(visible/2)));
        for(let r=first;r<first+visible;r++)a[r].forEach((value,c)=>{
          const index=r*w+c;
          const dim=q===28?(index<(v.low??0)||index>(v.high??Infinity)):
            q===29?(r<row||c>col):q===30?(c<(v.low??0)||c>(v.high??w)):
            q===31?value>(v.price??Infinity):value===0;
          put(value,xAt(c,w),174+(r-first-(visible-1)/2)*Math.min(65,165/visible),r===row&&c===col,
            Math.min(.84,2.66/visible),dim,index);
        });
        return finish('grid');
      }
      if(Array.isArray(a)){
        const i=hit('a')?.i??v.i??v.mid??0;
        const trial=v.speed??v.divisor??v.capacity??v.limit??v.gap??v.day??
          (v.range!==undefined&&v.scale?Math.ceil(v.range*100/v.scale)/100:undefined);
        const peak=Math.max(...a);
        a.forEach((value,j)=>{
          const x=xAt(j,a.length);
          let y=224;
          if(q===20||q===25)y-=j%2*22;
          if(q===22||q===18)y-=55*(value-Math.min(...a))/Math.max(1,peak-Math.min(...a));
          else if(q===16)y-=value<=trial?42:0;
          else if(q===14||q===15)y-=Math.min(54,6*Math.ceil(value/(trial??peak)));
          else if(j<i)y-=37;
          put(value,x,y-(i===j?18:0),i===j,size(a.length),q===16&&trial!=null&&value>trial,j);
          if(j&&(q===22||q===25||q===18))links.push([j-1,j]);
        });
        if(trial!=null)put(trial,397,97,false,.72);
        return finish('trials');
      }
      return null;
    }
    if(q>=13&&q<=18){
      const prices=src.a;
      const i=hit('a')?.i??v.i??0;
      const highest=Math.max(1,...prices);
      prices.forEach((price,j)=>{
        put(price,xAt(j,prices.length),245-price*76/highest,i===j,size(prices.length),!done&&j>i);
        if(j)links.push([j-1,j,prices[j]<prices[j-1]]);
      });
      const balances=[v.sell1,v.sell2,v.profit,v.best,v.cash,v.sold,v.rest].filter(x=>x!=null).flat();
      balances.slice(0,8).forEach((x,j)=>put(x,xAt(j,balances.length),93,false,.66));
      return finish('market');
    }
    if(q>=19&&q<=29){
      const values=src.wt??src.price??src.a;
      const i=hit(src.wt?'wt':src.price?'price':'a')?.i??v.i??0;
      values.forEach((x,j)=>put(x,xAt(j,values.length),133-(j===i?22:0),j===i,size(values.length),j<i));
      const dp=v.dp;
      if(dp?.length){
        const focus=hit('dp')?.i??v.room??v.s??v.len??0;
        const count=Math.min(10,dp.length),base=Math.max(0,Math.min(dp.length-count,focus-4));
        dp.slice(base,base+count).forEach((x,j)=>{
          const k=j+base;
          put(k+'·'+(typeof x==='boolean'?(x?'✓':'·'):x),xAt(j,count),233-(focus===k?21:0),
            focus===k,.75,x===false||x===0,values.length+k);
        });
      }
      return finish('ledger');
    }
    if(q>=36&&q<=46&&q!==45){
      const first=src.a??src.s,second=src.b??src.t??src.p;
      const rows=second==null?[first]:[first,second];
      rows.forEach((word,row)=>{
        if(typeof word!=='string')return;
        const key=row?(src.b!=null?'b':src.t!=null?'t':'p'):src.a!=null?'a':'s';
        const pos=hit(key)?.i??(row?(v.j??v.n??1)-1:second==null?v.i:(v.i??v.m??1)-1);
        [...word].forEach((letter,j)=>{
          const active=pos===j||second==null&&j===v.j;
          const faded=second==null&&(j<(v.i??0)||j>(v.j??word.length));
          const y=second==null?220-(active?50:0):130+row*105+(active?(row?-24:24):0);
          put(letter,xAt(j,word.length),y,active,size(word.length),faded);
        });
      });
      const selected=objects.flatMap((o,i)=>o.held?[i]:[]);
      if(selected.length===2)links.push(selected);
      return finish('pair');
    }
    if(q===2||q===3||q===4||q===5||q===30||q===31||q===32||q===34||q===35||q===47||q===48||q===50||q===51){
      const values=a??src.cuts;
      const active=hit(a?'a':'cuts')?.i??v.k??v.i??v.end??0;
      const min=Math.min(...values),span=Math.max(1,Math.max(...values)-min);
      values.forEach((x,i)=>{
        const height=q===5?46*Math.sin(Math.PI*i/Math.max(1,values.length-1)):82*(x-min)/span;
        const focus=i===active;
        put(x,xAt(i,values.length),237-height-(focus?19:0),focus,size(values.length),q>=47&&(i<(v.i??0)||i>(v.j??values.length)));
        if((q===2||q===3)&&v.i===i&&i>0)links.push([v.j??i-1,i]);
        if(q===5&&i)links.push([i-1,i]);
        if(q===32&&v.dp?.[i]>1&&v.prev?.[i]>=0&&v.prev[i]<i)links.push([v.prev[i],i]);
      });
      if(q===5&&values.length>2)links.push([0,values.length-1,true]);
      return finish('slope');
    }
    return null;
  }
  return {arrange};
})();
if(typeof module!=='undefined')module.exports=SearchStage;
