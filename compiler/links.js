'use strict';
// Shared vocabulary and input rules. Each scene can be rerun with a new list.
const list=([a])=>a.length<=8&&a.every(x=>x>=0&&x<=99);
const nonempty=([a])=>a.length>0&&a.length<=8&&a.every(x=>x>=0&&x<=99);
const pick=([a,k])=>a.length<=8&&a.every(x=>x>=0&&x<=99)&&k>=1&&k<=a.length;
const add=([a,x])=>a.length<=8&&a.every(x=>x>=0&&x<=99)&&x>=0&&x<=99;
const limits='Use up to 8 values from 0 to 99. [] means an empty list.';
const required='Use 1 to 8 values from 0 to 99.';
const indexed='Use 1 to 8 values from 0 to 99. Count k from 1 to the size of the list.';
const adding='Use up to 8 values. All numbers including x should be from 0 to 99.';
function link(i,task,story,plan,trap,idea,time,space,code,tests,quiz,options={}){
  const doubly=i>=14&&i<=26||i>=46;
  const [title,situation,item='coach',key='head',prop='train']=story;
  return {at:[7,i],task,story:[title,situation,item,key,prop],plan,trap,
    term:doubly?['Two-way link','Each node stores its value and the addresses of the previous and next nodes. A missing neighbour is called null.']:
      ['Node','A little box containing a value and a link called next. The head is the first box. A null link means there is no next box.'],
    approaches:[idea],time,space,code,tests,quiz,valid:list,limits,doubly,
    restricted:[2,3,15,16].includes(i),diagram:doubly?'Two-way links':'Node links',...options};
}
module.exports={link,list,nonempty,pick,add,limits,required,indexed,adding,
  one:'O(1). The number of links to read or change stays fixed.',
  few:'O(1). Only a fixed number of node addresses are kept.',
  walk:'O(n). We follow at most n links in a list of n nodes.'};
