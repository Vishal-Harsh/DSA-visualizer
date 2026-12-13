'use strict';
function buildSheet(data,lessons){
  const bySource=new Map(lessons.map(item=>[item.module+'|'+item.url,item]));
  return data.flatMap((groups,module)=>groups.flatMap(([group,rows])=>
    rows.map(([slug,title,level,kind,article])=>{
      const url='https://takeuforward.org'+(article?article+'?source=strivers-a2z-dsa-sheet':
        '/'+kind+'/dsa/'+encodeURIComponent(slug)+(kind==='learning'?'?tab=solution':''));
      const lesson=bySource.get(module+'|'+url);
      // Basic Hashing appears in two different modules. Each row owns its progress.
      const ref=module+'-'+slug;
      const item={ref,slug,id:ref,group,kind,title,module,level,url,playable:!!lesson};
      if(!lesson)return item;
      return {...item,...lesson,group,playable:true};
    })
  ));
}
if(typeof module!=='undefined')module.exports=buildSheet;
