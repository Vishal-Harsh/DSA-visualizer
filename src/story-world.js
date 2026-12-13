'use strict';
const StoryWorld=(()=>{
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const at=(x,y,part,size=1)=>`<g transform="translate(${x} ${y}) scale(${size})">${part}</g>`;
  const fx=(name,part)=>`<g data-stage="${name}">${part}</g>`;
  const palette=['#fa8759','#44c2b6','#fac651','#a897ed','#ff9bb4','#8ac859','#68b4fc'];
  const line=(d,c,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" />`;
  const rect=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const label=(name,y=7,size=20,ink='#332441')=>`<text data-stage="${name}" font-size="${size}" font-weight="950" text-anchor="middle" y="${y}" fill="${ink}" stroke="none"/>`;
  const sign=`<path d="M-18 -15H18L23 6L0 23L-23 6Z"/>`;
  const tree=`<path d="M-5 0L-9-73H7L6 0Z" fill="#b56c46"/>${dot(0,-80,34,'#519969')}${dot(-23,-68,25,'#73b45c')}${dot(19,-88,26,'#99ca62')}`;
  const props={
    box:rect(-27,-24,54,47,'currentColor')+rect(-30,-26,60,13,'currentColor')+line('M0-25V20','#fff3b4',7),
    gem:`<path d="M-18-25H18L32-5L0 27L-32-5Z"/>`+line('M-31-5H31M-13-5L0-25L13-5L0 27Z','#fff8c8'),
    book:rect(-24,-30,48,59,'currentColor')+rect(-20,17,40,10,'#fff3ca')+line('M-14-28V16','#824835'),
    coin:dot(0,0,27,'#eda83a')+dot(0,-4,24,'#ffdd68')+line('M-15-12Q-10-21 1-20','#fffee7',4),
    lamp:dot(0,-6,23,'#fcdb5e')+rect(-12,13,24,12,'#736285')+line('M-26-23l-6-6M0-34v-5M26-23l6-6','#fff5a7',5),
    flower:line('M0 30V-8','#378568',7)+repeat(6,i=>dot(Math.cos(i*1.047)*16,Math.sin(i*1.047)*16-5,12,'currentColor'))+dot(0,-5,16,'#ffe68e'),
    flag:line('M-24 26V-32','#673533',6)+`<path d="M-24-29Q-9-38 5-30T31-27V7Q18 16 3 8T-24 11Z"/>`,
    fruit:`<path d="M0-16C33-33 36 25 10 25L0 22L-10 25C-36 25-33-33 0-16" /><path d="M0-15Q-4-40 22-32Q21-18 0-15Z" fill="#65b440"/>`,
    tile:rect(-26,-16,52,44,'#9b898e',12)+rect(-26,-23,52,42,'currentColor',12),
    card:rect(-22,-30,44,60,'#fff9dd')+dot(-13,-20,4,'currentColor')+dot(13,20,4,'currentColor'),
    train:rect(-29,-25,58,40,'currentColor')+rect(-23,-19,46,21,'#c9f6ff')+dot(-16,18,8,'#614550')+dot(16,18,8,'#614550'),
    stair:`<path d="M-26 22V-8H-4V-28H28V22Z"/>`,
    jar:rect(-22,-23,44,49,'#c0efee',12)+rect(-19,-27,38,9,'#cf9065')+rect(-16,2,32,18,'currentColor'),
    star:`<path d="M0-32L10-13L31-9L17 7L20 29L0 19L-20 29L-17 7L-31-9L-10-13Z" fill="#ffcc45"/>`,
    plate:`<ellipse cy="4" rx="32" ry="17"/><ellipse cy="-4" rx="32" ry="16" fill="#fff5e0"/>`,
    ticket:`<path d="M-30-19H30V-6Q15 0 30 6V19H-30V6Q-15 0-30-6Z"/>`,
    tree:at(0,27,tree,.53),
    island:`<ellipse cy="12" rx="31" ry="13" fill="#d3a169"/><ellipse cy="4" rx="31" ry="13" fill="#9bce6a"/>`+at(9,0,tree,.31),
    ball:dot(0,0,26,'currentColor')+dot(-10,-12,6,'#fff6d1')+line('M-22 10Q0 29 22 10','#702c4e'),
    letter:rect(-29,-23,58,45,'#fff5cf')+`<path d="M-29-21L0 4L29-21Z"/>`,
    house:rect(-23,-13,46,40,'#ffedbd')+`<path d="M-30-11L0-35L30-11Z"/>`+rect(-9,9,18,17,'currentColor'),
    key:dot(-8,-5,18,'#ffe495')+line('M2 3L29 24M20 15L28 6','#965128',10)+line('M2 3L29 24M20 15L28 6','#ffd651',5),
    cake:rect(-27,-17,54,41,'#ffc85e')+rect(-27,2,54,10,'#ff98a9')+rect(-29,-22,58,13,'#fff9e6')+dot(1,-28,7,'#fb6b50')
  };
  function scenery(prop,m,q){
    const night=['star','lamp','island','gem','key'].includes(prop);
    const room=['card','book','cake','plate','jar','letter'].includes(prop);
    const water=['island','tile','star'].includes(prop);
    const floor=room?'#e8bf88':night?'#386988':'#b0d570';
    const sky=night?'#264572':room?'#ffcf9c':['#8edcf3','#9fdcda','#ffcb9b','#bfc2fa'][q%4];
    const skies=rect(0,0,720,280,sky,0)+(night?dot(486,51,28,'#fffac9')+repeat(21,i=>dot(i*107%718,i*i*13%151,1+i%3,'#fff4d0')):
      repeat(5,i=>at(75+i*141,24+(i*19+q*7)%72,'<path d="M-49 0Q-42-16-26-11Q-20-36 6-22Q16-34 31-9Q50-13 54 0Z" fill="#fffdf1" opacity=".79"/>'))+
      dot(478,55,29,'#ffe486'))+`<path d="M0 139Q99 72 217 135T525 120T730 105V280H0Z" fill="${night?'#354965':'#70b996'}"/>`;
    const indoors=rect(0,0,720,280,sky,0)+repeat(32,i=>rect(i*24,0,4,200,'#ffc492',0))+rect(282,4,205,142,'#ae6e49',22)+rect(290,11,189,132,'#98dbe5',18)+
      dot(428,43,20,'#fff0ad')+at(339,144,tree,.75)+line('M385 8V143M287 65H481','#ffefcb',9)+
      repeat(3,i=>rect(530,i*50,190,48,'#955938',1)+repeat(9,j=>rect(535+j*22,9+i*50,18,37,palette[(j+i*3+q)%7],3)));
    const setting=(room?indoors:skies+(night?'':at(30,178,tree,1.2)+at(690,174,tree,1.05)))+rect(0,163,720,117,floor,0);
    const base=water?rect(0,185,720,96,'#439ac1',0)+repeat(12,i=>line('M'+(i*103%718)+' '+(i*49%83+190)+'q21 7 31 0','#98e6eb')):
      prop==='train'?rect(0,196,720,84,'#cc9766',0)+repeat(19,i=>rect(i*40,212,27,54,'#885338'))+line('M0 220H720M0 258H720','#403c50',7):
      room?rect(0,206,720,74,'#ba6e4e',0)+rect(0,196,720,57,'#ffdfa1',0):
      `<path d="M0 207Q397 175 720 208V270L0 280Z" fill="${night?'#668292':'#fce1a3'}"/>`;
    return setting+base;
  }
  function scene(id){
    const p=Chapters.find(l=>l.id===id).problem;
    const prop=p.story[4], [m,q]=p.at;
    const arm='<path d="M36 65Q78 26 92 65L89 76Q53 69 36 92Z" fill="#28ad92" stroke="#73341e" stroke-width="4"/><ellipse cx="92" cy="63" rx="20" ry="14" fill="url(#cream)" stroke="#73341e" stroke-width="4"/>';
    const kit=`<g class="kit">${Art.puppets.kit}${fx('arm',arm)}</g>`;
    const shape=props[prop]||props.box;
    return `<svg width="100%" height="100%" viewBox="0 0 720 280" class="storyWorld" stroke-linejoin="round" stroke-linecap="round">
      ${scenery(prop,m,q)}
      ${at(63,147,'<g class="prof">'+Art.puppets.prof+'</g>',.78)}
      ${fx('routes','')}
      ${fx('gate',rect(-58,-73,116,80,'#af6744')+rect(-44,-55,88,51,'#fff1bf')+rect(-65,-83,130,19,'#dc553e')+`<text y="-23" font-size="16" text-anchor="middle" font-weight="950" fill="#76402a">Tickets</text>`)}
      ${fx('kit',kit)}
      ${fx('pip','<g class="pip">'+Art.puppets.pip+'</g>')}
      ${fx('rail','<path d="M-60 0H60" stroke="#985d36" stroke-width="9"/>')}
      ${repeat(20,i=>fx('piece'+i,`<g color="${palette[(i+q)%7]}" fill="currentColor" stroke="#5d3b3a" stroke-width="2.7">
        <ellipse cy="29" rx="25" ry="5" fill="#41304b" opacity=".16" stroke="none"/>${shape}
        <g stroke="none">${rect(-20,-13,40,26,'#fffbeb',9)}${label('val'+i)}</g></g>`))}
      ${fx('guide','<path d="M-12 0H12L0 11Z" fill="#fff690" stroke="#7d433e" stroke-width="3"/>')}
      ${fx('card',rect(-76,-18,152,36,'#253554',16)+label('tag',6,18,'#fff8d2'))}
      ${fx('win',repeat(7,i=>at(149+i*73,86+(i%3)*26,'<path d="M0-13Q2-2 13 0Q2 2 0 13Q-2 2-13 0Q-2-2 0-13" fill="#ffe966" stroke="#cd7333" stroke-width="1.5"/>')))}
    </svg>`;
  }
  function moving(lab,f){
    const special=(typeof module!=='undefined'?require('./stage-layouts.js'):StageLayouts).arrange(lab,f);
    if(special)return special;
    const [m,q]=lab.problem.at,v=f.vars;
    const prop=lab.problem.story[4];
    const done=f.result!==undefined;
    let subject=f.subject,index=f.focus;
    let items=Array.isArray(subject)?subject:typeof subject==='string'?subject.split(''):[subject];
    let layout='row';
    if(m===8&&typeof subject==='number'){
      items=(subject>>>0).toString(2).padStart(4,'0').split('').reverse();index=v.i??v.bit??0;
    }else if(m===0&&q===48){
      items=Array.from({length:Math.min(v.places??(done?v.n:1),v.n)},(_,i)=>i+1);index=items.length-1;
    }else if(m===0&&q===49){
      items=String(v.copy??v.n).split('');index=items.length-1;
    }else if(m===0&&q===53){
      items=[v.a,v.b,v.rest].filter(x=>x!==undefined);
      index=items.length-1;layout='bar';
    }else if(m===0&&q===54){
      items=[v.a,v.b,v.beat].filter(x=>x!==undefined);index=items.length-1;
    }else if(!Array.isArray(subject)&&typeof subject==='number'&&m!==8){
      const pairs=Object.entries(v).filter(([k,x])=>typeof x==='number'&&k!=='answer');
      items=pairs.map(t=>t[1]);
      index=Math.max(0,pairs.findIndex(([k])=>k===f.changes.at(-1)));
    }else if(items.some(Array.isArray)){
      const hit=f.accesses.find(a=>a.row!=null);
      const row=Math.min(Math.max(0,hit?.row??v.r??v.row??0),items.length-1);
      items=items[row]||[];index=hit?.i??v.col??v.j??0;
    }
    if(m===4&&q<=11)index=v.mid??v.low??0;
    if(m===1)layout='bar';
    if(prop==='train')layout='train';
    else if(prop==='plate'||m===11&&v.top!=null)layout='stack';
    else if(prop==='stair'||m===6)layout='steps';
    else if(prop==='island'||prop==='star')layout='arc';
    if(done&&Array.isArray(f.result)&&!f.result.some(Array.isArray)){
      items=f.result;index=-1;
    }
    const max=layout==='stack'?7:10,base=Math.max(0,Math.min(items.length-max,index-Math.floor(max/2)));
    const shown=items.slice(base,base+max),count=shown.length;
    const gap=Math.min(layout==='train'?65:79,565/Math.max(1,count));
    const order=[...new Set(shown)].sort((a,b)=>a-b);
    const objects=shown.map((value,i)=>{
      const place=i+base,held=place===index&&!done;
      const atEdge=m===4&&q<12&&!done&&(place<(v.low??0)||place>(v.high??Infinity));
      const dist=i-(count-1)/2;
      let x=380+gap*dist,y=227;
      if(layout==='bar')y-=order.indexOf(value)*Math.min(9,44/order.length);
      if(layout==='steps')y-=i*8;
      if(layout==='arc')y-=dist*dist*2;
      if(layout==='stack'){x=404;y-=i*19}
      if(atEdge)y+=20;
      if(held)y-=f.phase==='move'?43:21;
      return {value,x,y,held,atEdge,place,scale:Math.min(1,gap/65)*(held?1.1:1)};
    });
    return {layout,objects,done,prop};
  }
  function update(root,id,f,prior){
    const lab=Chapters.find(l=>l.id===id);
    const {layout,objects,done,prop,links=[]}=moving(lab,f);
    const before=prior&&moving(lab,prior).objects;
    const get=k=>root.querySelector('[data-stage="'+k+'"]');
    const svg=root.querySelector('.storyWorld');
    svg.dataset.motion=prior?'on':'off';
    svg.dataset.face=done?'happy':f.test?'think':'';
    function move(name,x,y,scale=1,angle=0,opacity=1){
      const node=get(name);
      node.style.transform=`translate(${x}px,${y}px) rotate(${angle}deg) scale(${scale})`;
      node.style.opacity=String(opacity);
    }
    get('routes').innerHTML=links.map(([a,b,extra])=>{
      const left=objects[a],right=objects[b];
      if(!left||!right)return '';
      const d=layout==='coupling'?`M${left.x} ${left.y}Q${(left.x+right.x)/2} ${Math.min(left.y,right.y)-(extra?111:45)} ${right.x} ${right.y}`:`M${left.x} ${left.y}L${right.x} ${right.y}`;
      return line(d,'#69432f',8)+line(d,extra?'#efa8e6':left.held||right.held?'#ffd858':'#fff6c9',4);
    }).join('');
    const held=objects.find(s=>s.held);
    const x=held?.x??380, y=held?.y??205;
    const actorX=Math.max(163,x-(layout==='grid'?83:60));
    const mark=objects.find(o=>o.place===(f.vars.best??f.vars.right??f.vars.high??f.vars.end));
    move('gate',130,250,.76,0,layout==='line'?1:0);
    move('kit',actorX,done?126:Math.max(118,y-59),.69,done?6:f.test?-5:0);
    move('arm',0,0,1,done?-46:held?Math.max(-22,(y-198)/2):8);
    move('pip',Math.min(661,Math.max(307,mark?.x??x+106)),f.test?116:89,.72,f.test?-12:6);
    move('rail',404,248,1,0,layout==='stack'?1:0);
    const label=done?'✓ '+Workshop.display(f.result):f.depth?'Call '+(f.depth+1)+' · '+f.method:lab.problem.story[2]+' · '+lab.problem.story[3];
    get('tag').textContent=label.length>16?label.slice(0,15)+'…':label;
    move('card',398,35,1,0,1);
    move('guide',x,y-53,.9,0,held?1:0);
    move('win',0,0,1,0,done?1:0);
    for(let i=0;i<20;i++){
      const item=objects[i];
      if(!item){move('piece'+i,445,270,.2,0,0);get('val'+i).textContent='';continue}
      const str=item.value==='\0'?'':typeof item.value==='boolean'?item.value?'✓':'·':String(item.value??'—');
      const name='piece'+i;
      const txt=get('val'+i);
      txt.textContent=str.length>6?str.slice(0,5)+'…':str;
      txt.setAttribute('font-size',str.length>4?'11':str.length>2?'15':'20');
      const turn=item.atEdge?18:item.held&&f.phase==='move'?-9:done&&prop!=='train'?(i%2?4:-4):0;
      const opacity=item.atEdge?.38:item.value===true&&lab.problem.story[3]==='crossed'?.3:1;
      move(name,item.x,item.y,item.scale,turn,opacity);
      if(before&&layout!=='grid'&&get(name).animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        const from=before.find(o=>o.value===item.value);
        if(before[i]?.value!==item.value&&from&&from.x!==item.x){
          get(name).animate([{translate:(from.x-item.x)+'px 0'},{translate:(from.x-item.x)*.48+'px -26px'},{translate:'0 0'}],{duration:460,easing:'ease-out'});
        }
      }
    }
  }
  return {scene,update,moving};
})();
if(typeof module!=='undefined')module.exports=StoryWorld;
