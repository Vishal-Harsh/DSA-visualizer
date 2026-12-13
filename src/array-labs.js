'use strict';
const ArrayLabs=(()=>{
  const notes=typeof module!=='undefined'?require('./array-notes.js'):ArrayNotes;
  const format=arr=>'['+arr.join(', ')+']';
  function parse(lab,text){
    const parts=text.trim().split(/\s*,\s*|\s+/);
    if(parts.length>6||!parts.every(s=>/^-?\d+$/.test(s)))
      throw Error('Enter 1 to 6 whole numbers with a comma or space between them.');
    const arr=parts.map(Number),min=lab.id==='sorted'?-99:1;
    if(arr.some(n=>n<min||n>99))throw Error(`For this picture, each number must be between ${min} and 99.`);
    return {arr};
  }
  const specs=[
    ['sum','Sum of Array Elements','sum-of-array-elements','Purses',
      'Kit has a row of coin purses. The number on each purse is its coin count. Add all the counts and return the total.',
      'Carry one running total. A separate list of partial sums would take extra memory. Because we only need the final total, one variable is enough.',
      'Add coins','How many coins altogether?',
      [[[4,2,7,3],16,'Add 4 + 2 + 7 + 3.','Example'],[[8],8,'A single purse contributes its whole value.','One purse'],[[3,3,3],9,'Every purse counts, even if amounts repeat.','All equal']]],
    ['oddArray','Count of odd numbers in Array','count-of-odd-numbers-in-array','SportsBalls',
      'Kit scores a point for each ball with an odd number. How many points will Kit earn? Count a number as odd when dividing it by two leaves a remainder.',
      'Making a list of odd numbers would work but take extra space. Increase a counter whenever the remainder test succeeds, then move past the ball whether it scored or not.',
      'Odd score','Which balls earn a point?',
      [[[2,7,5,8,3],3,'Seven, five and three all score.','Example'],[[4],0,'The only number is even.','One ball'],[[1,3,3],3,'Both 3s score separately.','All odd'],[[6,8],0,'No number leaves a remainder.','All even']]],
    ['sorted','Check if the Array is Sorted I','check-if-the-array-is-sorted-i','StoneTrail',
      'Check whether the stone heights stay level or rise from left to right. Return false at the first drop. Equal neighbours are allowed.',
      'Checking every pair compares too much. If each neighbour is at least as high as the previous one, the entire row is in order. Stop as soon as one pair breaks the rule.',
      'Compare neighbours','Is there a drop ahead?',
      [[[-3,1,1,5,4],false,'The last pair drops from 5 to 4.','Example'],[[2],true,'One stone has no pair that could drop.','One stone'],[[-5,-5,0,8],true,'Equal neighbours and negative heights are allowed.','Ties'],[[5,1,6],false,'Stop immediately at 5 followed by 1.','Early drop']]],
    ['flip','Reverse an array','reverse-an-array','Gallery',
      'Reverse the portraits on this wall in place. In place means using the original array. Return the same array after changing the order.',
      'Copying the row backwards to a new array would take n extra slots. Instead, swap the two ends and move inward. Each swap settles two portraits with just one temporary slot.',
      'Swap ends','Can we reverse the portraits?',
      [[[2,8,5,4,9],[9,4,5,8,2],'Swap 2 with 9, then 8 with 4. The middle 5 stays put.','Example'],[[7],[7],'One frame needs no swap.','One portrait'],[[3,1,6,2],[2,6,1,3],'Two pairs swap and the pointers cross.','Even length'],[[2,2,1],[1,2,2],'Both copies of 2 are kept.','Ties']]]
  ];
  function create([id,title,slug,java,task,idea,name,opening,examples]){
    const sum=id==='sum',odd=id==='oddArray',sorted=id==='sorted',flip=id==='flip',key=sum?'sum':'count';
    const lines=[],add=(code,why)=>lines.push({code,why});
    add('class '+java+' {','The class is a named container for our Java instructions.');
    add('  static '+(flip?'int[]':sorted?'boolean':'int')+' solve(int[] arr) {','Call solve with an array of whole numbers. Its positions start at 0. The last one is arr.length − 1.');
    if(flip){
      add('    int left = 0;','Point left at the first portrait. A pointer here is a number that identifies a position.');
      add('    int right = arr.length - 1;','Point right at the last portrait.');
      add('    while (left < right) {','Swap only when the two positions are different and have not crossed.');
      add('      int temp = arr[left];','Save the old left value in a temporary variable. Writing over the left slot now cannot lose it.');
      add('      arr[left] = arr[right];','Copy the old right value to the left. Both ends briefly hold the same number.');
      add('      arr[right] = temp;','Put the saved value into the right slot. The swap is now complete.');
      add('      left++;','Move the left position one step right.');
      add('      right--;','Subtract one to move the right position left.');
      add('    }','The temporary variable leaves scope, which means the next loop cannot read its old value.');
      add('    return arr;','The original array has changed in place. Send that same array back.');
    }else{
      if(!sorted)add('    int '+key+' = 0;',sum?'Zero is the total before any purse is seen.':'No ball has scored yet. Start at zero.');
      add('    int i = '+(sorted?'1;':'0;'),sorted?'Start at 1 because the first comparison needs a stone just before i.':'Start at 0, the first valid array position.');
      add('    while (i < arr.length) {','Check that position i exists before looking inside the array.');
      if(sorted||odd){
        add(sorted?'      if (arr[i-1] > arr[i]) {':'      if (arr[i] % 2 != 0) {',
          sorted?'Check whether the previous value is bigger. A tie is allowed, so do not use >=.':'The % operator finds the remainder. The symbol != asks whether it differs from zero.');
        add(sorted?'        return false;':'        count++;',sorted?'One drop proves the row is out of order. Stop now.':'Increase the score by exactly one.');
        add('      }',sorted?'Continue if this pair is in order.':'Both even and odd balls move on to the next position.');
      }else add('      sum += arr[i];','Add the current count to the running total. The largest permitted total is 1,000,000,000, which fits in a Java int.');
      add('      i++;','Increase i by one so the next test uses a new position.');
      add('    }','Repeat the loop test before reading another position.');
      add('    return '+(sorted?'true':key)+';',sorted?'Every pair passed. A single element also reaches this line.':'All positions have been visited. Give the final result back.');
    }
    add('  }','End the method.');add('}','End the class.');
    function trace({arr:input}){
      const arr=input.slice(),n=arr.length;
      const v=flip?{arr,left:null,right:null,temp:null}:sorted?{arr,i:null}:{arr,[key]:null,i:null};
      const frames=[];
      function step(line,phase,actor,speech,note,result){
        frames.push({line,phase,actor,speech,note,result,vars:{...v,arr:arr.slice()}});
      }
      step(2,'start','kit',opening,`Read ${n} value${n===1?'':'s'} from the array.`);
      if(flip){
        v.left=0;
        step(3,'start','prof','Start on the left.', 'Set left to index 0.');
        v.right=n-1;
        step(4,'start','pip','Find the last index.',`Set right to ${n} − 1 = ${v.right}.`);
        for(;;){
          v.temp=null;
          const {left:l,right:r}=v;
          step(5,'check','kit','Another pair to swap?',`${l} < ${r} is ${l<r}, so ${l<r?'swap this pair':'stop swapping'}.`);
          if(l>=r)break;
          v.temp=arr[l];
          step(6,'lift','pip','Save this portrait first!',`Copy ${v.temp} from position ${l} into temp.`);
          arr[l]=arr[r];
          step(7,'move','kit','Copy the right one over.',`Position ${l} now holds ${arr[l]}, with ${v.temp} safe in temp.`);
          arr[r]=v.temp;
          step(8,'place','kit','Finish the swap.',`Write ${v.temp} into position ${r}.`);
          v.left++;
          step(9,'left','prof','Move in from the left.',`Increase left to ${v.left}.`);
          v.right--;
          step(10,'right','prof','Move in from the right.',`Decrease right to ${v.right}.`);
        }
        step(12,'end','kit','The wall is ready!',`Return ${format(arr)}, the same array in reverse order.`,arr.slice());
      }else{
        if(!sorted){
          v[key]=0;
          step(3,'start','prof','Begin with zero.',`Set ${key} to 0.`);
        }
        v.i=sorted?1:0;
        step(sorted?3:4,'start','pip',sorted?'Start with the second spot.':'Positions start at zero.',`Set i to ${v.i}.`);
        for(;;){
          const i=v.i;
          step(sorted?4:5,'check','kit','Can I read this position?',`${i} < ${n} is ${i<n}, so ${i<n?'position '+i+' exists':'the scan is complete'}.`);
          if(i>=n)break;
          const x=arr[i];
          if(sorted){
            const drop=arr[i-1]>x;
            step(5,'test','prof',drop?'A drop!':'This pair is fine.',`${arr[i-1]} > ${x} is ${drop}.`);
            if(drop){
              step(6,'end','pip','One drop is enough.',`Return false because ${x} follows the larger value ${arr[i-1]}.`,false);
              return frames;
            }
          }else if(odd){
            step(6,'test','kit',x%2?'Odd!':'Even this time.',`${x} % 2 gives ${x%2}, so ${x%2?'score this ball':'leave the score alone'}.`);
            if(x%2){
              v.count++;
              step(7,'take','prof','One more point!',`Increase count to ${v.count}.`);
            }
          }else{
            const before=v.sum;
            v.sum+=x;
            step(6,'take','kit','Into the cart!',`${before} + ${x} makes ${v.sum} coins.`);
          }
          v.i++;
          step(sorted?8:odd?9:7,'advance','pip','Try the next position.',`Increase i to ${v.i}.`);
        }
        const result=sorted?true:v[key];
        step(sorted?10:odd?11:9,'end','prof','That’s the whole row.',sorted?'Return true because no pair drops.':`Return ${result}, the final ${key}.`,result);
      }
      return frames;
    }
    const method={id:'scan',name,idea,lines,trace,
      time:flip?'O(n) time. Each swap fixes two positions, so at most n / 2 swaps are needed.':sorted?'O(n) worst case for n − 1 checks. A first-pair drop stops in O(1) time.':'O(n) time. Each of the n positions is read once and needs only a fixed amount of work.',
      space:'O(1) extra space. The input array is already available and the number of additional variables stays fixed.'};
    return {id,title,task,notes:notes[id],tags:'array '+name+' '+opening,level:'Easy',collection:'arrays',module:0,group:'Basic Arrays',
      url:'https://takeuforward.org/practice/dsa/'+slug,href:'#learn/'+id,diagram:'Array',methods:[method],
      examples:examples.map(([arr,out,why,label])=>({input:'arr = '+format(arr),output: Array.isArray(out)?format(out):String(out),why,label,values:{arr}}))};
  }
  return {labs:specs.map(create),parse};
})();
if(typeof module!=='undefined')module.exports=ArrayLabs;
