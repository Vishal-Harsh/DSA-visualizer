'use strict';

// The player can jump to any instruction. Reconstruct every prop from that
// frame alone, including the holes, crossed-out tickets and temporary paths.
const DigitStage=(()=>{
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const span=(i,n,gap=68)=>394+(i-(n-1)/2)*Math.min(gap,528/Math.max(1,n));
  const length=x=>32-Math.clz32(x);
  const lowBit=x=>x?length(x&-x)-1:0;
  const bit=(x,i)=>(x>>>i)&1;

  function arrange(lab,f){
    const p=lab.problem,[m,q]=p.at;
    if(!(m===0&&q>=48&&q<=55||m===8||m===17))return null;
    const v=f.vars,input=f.inputs||v,done=f.result!==undefined;
    const objects=[],links=[],changes=f.changes||[];
    const access=key=>f.accesses?.find(a=>a.key===key);
    const put=(value,x,y,held=false,scale=.83,atEdge=false,place=objects.length)=>{
      objects.push({value,x,y,held:!!held&&!done,scale,atEdge:!!atEdge,place});
    };
    const finish=layout=>({objects,links,layout,done,prop:p.story[4]});
    if(m===0){
      const n=input.n;
      if(q===48){
        // The new arrival swings into the rightmost of the available gaps.
        const count=done?n:Math.min(n,v.places??1);
        const arrived=changes.includes('ways')||done;
        for(let i=0;i<count;i++){
          const last=i===count-1;
          put(i+1,span(i,count),last&&!arrived?130:201+12*Math.sin(i),last,.75);
        }
        if(!count)put('0!',394,195,false,1);
        return finish('lineup');
      }
      if(q===49){
        const digits=String(n).split(''),left=String(v.copy??n).length;
        const remain=v.copy===0&&n!==0?0:left;
        digits.forEach((d,i)=>{
          const active=i===remain-1,cut=i>=remain;
          const value=active&&v.power!=null?v.power:d;
          put(value,span(i,digits.length,94),cut?111:active?171:222,active,.9,cut);
        });
        if(v.total!=null)put('Σ'+v.total,646,210,changes.includes('total'),1);
        return finish('slices');
      }
      if(q===50||q===51){
        // Pack whole, visible rows. For a large input show a bounded window
        // of the final row and the loose items, never an invented divisor.
        const size=v.size??v.rows??1,loose=n%size,full=n-loose;
        const columns=Math.min(size,6),rows=Math.ceil(n/size);
        const first=Math.max(0,rows-3);
        for(let r=first;r<rows;r++){
          const begin=r*size,amount=Math.min(size,n-begin);
          // For a long row the last label is its real end position.
          for(let c=0;c<Math.min(columns,amount);c++){
            const k=begin+(c===columns-1?amount-1:c),extra=k>=full;
            put(k+1,span(c,columns,66)+(extra?26:0),116+(r-first)*53+(extra?17:0),k===n-1,.73,extra,k);
          }
        }
        if(q===50&&v.sum!=null)put('Σ'+v.sum,652,218,false,.8);
        return finish('grid');
      }
      if(q===52){
        const focus=access('crossed')?.i??v.j??v.i??v.p??2;
        const size=Math.min(18,n-1),cols=Math.min(6,size);
        const first=clamp(focus-8,2,n-size+1);
        for(let i=0;i<size;i++){
          const ticket=i+first,punched=v.crossed?.[ticket];
          const held=ticket===focus;
          put(ticket,span(i%cols,cols,75),116+Math.floor(i/cols)*54+(punched?13:held?-8:0),held,.83,punched,ticket);
        }
        return finish('grid');
      }
      if(q===53||q===54){
        const a=q===53?v.a:v.beat??input.a,b=q===53?v.b:v.next??input.b;
        const longest=Math.max(input.a,input.b);
        [a,b].forEach((amount,r)=>{
          const slots=clamp(Math.round(8*amount/longest),1,8);
          for(let i=0;i<slots;i++){
            const last=i===slots-1;
            if(i)links.push([objects.length-1,objects.length]);
            put(last?amount:'',178+i*53,138+77*r,last&&r===1,.81,!amount);
          }
        });
        if(v.rest!=null||done)put(done?f.result:v.rest,636,done?170:212,!done,1.03);
        return finish('measure');
      }
      if(q===55){
        const badges=v.badges||f.result;
        if(!badges){
          const d=v.d??1;
          put(d,275,179,true);
          put(n,394,117);
          put(n%d?'?':n/d,513,179,false,.86,!!(n%d));
          links.push([0,1],[1,2]);
        }else{
          const focus=access('badges')?.i??v.left??0;
          const size=Math.min(20,badges.length),start=clamp(focus-9,0,badges.length-size);
          badges.slice(start,start+size).forEach((x,i)=>{
            const active=i+start===focus;
            put(x||'·',span(i%10,Math.min(10,size),60),156+Math.floor(i/10)*66-(active?22:0),active,.76,!x,i+start);
          });
        }
        return finish('pairs');
      }
    }

    if(m===17&&q!==0){
      const child=v.child;
      if(!child?.[0]){
        const words=v.words??input.words??input.nums??[input.s];
        words.slice(0,10).forEach((w,i)=>put(w,span(i,words.length),205-(i===v.i?39:0),i===v.i,.88));
        return finish('inbox');
      }
      // Lay out the path currently explored by Kit from left to right.
      // Place real alternative branches above/below it at each fork.
      const binary=child[0].length===2,parent=[],letter=[];
      child.forEach((row,i)=>row?.forEach((to,c)=>{
        if(to>0){parent[to]=i;letter[to]=binary?c:String.fromCharCode(97+c)}
      }));
      const target=access('child')?.row;
      const focus=v.node??(target>=0?target:0);
      const path=[];
      for(let k=focus;k!=null&&path.length<8;k=parent[k])path.unshift(k);
      const dx=Math.min(79,466/Math.max(3,path.length));
      path.forEach((id,i)=>{
        const wordEnd=v.end?.[id]>0,active=id===focus;
        put(id===0?'★':String(letter[id])+(wordEnd?'✓':''),158+dx*i,178,active,active?.93:.76,false,id);
        if(i)links.push([i-1,i]);
      });
      for(let i=path.length-1;i>=0;i--){
        const id=path[i];
        const choices=(child[id]||[]).filter(k=>k&&k!==path[i+1]);
        choices.slice(0,2).forEach((to,j)=>{
          if(objects.length===20)return;
          const above=binary?letter[to]===0:j===0;
          links.push([i,objects.length,true]);
          put(letter[to],158+dx*(i+1),above?110:238,false,.67,false,to);
        });
      }
      return finish('paths');
    }

    if(m===8&&q===6){
      const both=changes.includes('a')||changes.includes('b');
      put(v.a,245,both&&changes.includes('a')?149:217,changes.includes('a'),1);
      put(v.b,535,both&&changes.includes('b')?149:217,changes.includes('b'),1);
      links.push([0,1]);
      return finish('exchange');
    }
    if(m===8&&[8,10,12].includes(q)){
      const a=input.nums,i=v.i??0;
      const seen=new Map();
      a.forEach((x,j)=>{
        const arrived=j<i||j===i&&changes.includes('scanner');
        if(arrived)seen.set(x,1+(seen.get(x)||0));
      });
      a.forEach((x,j)=>{
        const active=j===i;
        let y=225,xPos=span(j,a.length),dim=false;
        if(q===8){
          dim=seen.get(x)===2;
          y=dim?240:active?164:seen.has(x)?151:213;
        }else if(q===10){
          y=v.bit!=null&&j<=i?((x&v.bit)?119:230):181;
          dim=done&&!f.result.includes(x);
        }else{
          const chosen=done||bit(v.mask??0,j);
          y=chosen?125:226;
          dim=!chosen;
        }
        put(x,xPos,y-(active?11:0),active,.78,dim);
      });
      if(q===8&&v.scanner!=null)put(v.scanner,394,105,false,.78);
      return finish('sort');
    }
    if(m===8&&q===11){
      const units=Math.abs(v.units??1),count=Math.min(units,8);
      const fits=v.left!=null&&v.left<=v.chunk;
      for(let i=0;i<count;i++){
        put(units>8&&i===count-1?'×'+units:Math.abs(input.divisor),span(i,count,58),fits?214:133,i===count-1,.88);
        if(i)links.push([i-1,i]);
      }
      if(v.answer!=null)put(Math.abs(v.answer),654,212,false,.81);
      return finish('train');
    }
    if(m===8&&q===13){
      const end=v.end??input.right,first=end-end%4;
      for(let i=0;i<4;i++)put(first+i,span(i,4,88),i<=end%4?205:139,first+i===end,1,i>end%4);
      if(end%4>=1)links.push([0,1]);
      if(end%4===3)links.push([2,3]);
      return finish('relay');
    }

    // Binary place values are always most significant on the left. Keep
    // the same prop in each position as switches flip and lamps go dark.
    if(m===8||m===17){
      let top=input.n??input.a,lower,focus=v.i??v.bit,mode='lights';
      if(m===17){top=input.a;lower=input.b;mode='doors'}
      else if(q===0){top=input.a;lower=input.b;mode='filters'}
      else if(q===1)focus=input.i;
      else if(q===2)focus=0;
      else if(q===3||q===4){
        top=q===3?v.remaining??input.n:v.n;
        focus=lowBit(top);
      }else if(q===5){
        top=v.filled??input.n;
        focus=lowBit(~input.n);
      }else if(q===7){
        top=v.diff??input.start;lower=v.diff==null?input.goal:undefined;
        focus=lowBit(top);
      }else if(q===9){
        top=v.ones??0;lower=v.twos??0;mode='stamps';
      }
      const width=clamp(Math.max(4,length(top),length(lower),length(input.n),length(input.start),(focus??0)+1),4,32);
      const count=Math.min(width,lower==null?16:9);
      const lo=clamp((focus??0)-Math.floor(count/2),0,width-count);
      for(let j=0;j<count;j++){
        const pos=lo+count-j-1,x=span(j,count,78),on=bit(top,pos),lit=bit(lower,pos);
        let raised=on,marked=pos===focus;
        if(mode==='filters'){
          const filter=v.different??v.any??v.both;
          raised=filter===undefined?on:bit(filter,pos);
          marked=raised&&!objects.some(o=>o.held);
        }
        const size=clamp(7.1/count,.48,.88);
        put(on,x,lower==null?213-55*raised:148-raised*26,marked,size,!on&&!marked,pos);
        if(lower!=null){
          put(lit,x,229-lit*14,false,size,!lit,pos);
          if(mode==='doors'?bit(v.score,pos):mode==='filters'?raised:on!==lit)links.push([objects.length-2,objects.length-1]);
        }
      }
      return finish(mode);
    }
    return null;
  }
  return {arrange};
})();
if(typeof module!=='undefined')module.exports=DigitStage;
