'use strict';
// A guided exercise belongs to a sheet article. Its input limits keep each
// object count small enough to draw and let us verify the entire input space.
const CourseLabs=(()=>{
  const notes=typeof module!=='undefined'?require('./fundamental-notes.js'):FundamentalNotes;
  const constant='O(1) time. The same small number of operations works for every input.';
  const fixed='O(1) extra space. A fixed number of variables holds the working values.';
  function program(id,name,idea,time,space,signature,body,run){
    const lines=[
      ['class '+signature[0]+' {','A class is a named container. The instructions for this exercise go inside it.'],
      ['  static '+signature[1]+' solve('+signature[2]+') {','Call solve with the values in parentheses. Static means we can call it on the class. It returns '+(signature[1]==='int'?'a whole number.':'true or false.')],
      ...body.map(([code,why])=>['    '+code,why]),
      ['  }','End the solve method. A method is a named set of instructions.'],
      ['}','End the class.']
    ].map(([code,why])=>({code,why}));
    function trace(input){
      const frames=[];
      function record(line,phase,actor,speech,note,vars,result,details={}){
        frames.push({line,phase,actor,speech,note,vars:{...vars},result,...details});
      }
      run({...input},record);
      return frames;
    }
    return {id,name,idea,time,space,lines,trace};
  }
  function article(id,title,slug,task,diagram,fields,cases,methods,tags){
    const url='https://takeuforward.org/blogs/data-structure-and-algorithm/programming-fundamentals/'+slug+'?source=strivers-a2z-dsa-sheet';
    const examples=cases.map(([values,output,why,label])=>({values,output:String(output),why,label,
      input:Object.entries(values).map(([k,v])=>k+' = '+v).join(', ')}));
    return {id,title,url,task,diagram,fields,examples,methods,tags,notes:notes[id],guided:true,module:0,level:'Concept',group:'Fundamentals of Programming',href:'#learn/'+id};
  }
  function parse(lab,data){
    const values={};
    for(const [key,label,min,max] of lab.fields){
      const text=String(data[key]).trim();
      if(!/^-?\d+$/.test(text)||Number(text)<min||Number(text)>max)
        throw Error(label+' needs a whole number from '+min+' to '+max+'.');
      if(lab.collection==='digits'&&!/^(0|[1-9]\d*)$/.test(text))
        throw Error('Write the number without leading zeros. Use 0 for zero.');
      values[key]=Number(text);
    }
    return values;
  }
  const labs=[
    article('myth','Breaking The Myth','breaking-the-myth-dsa-is-language-independent',
      'Kit can take one apple basket. Compare the counts a and b and return the larger count. Keep A if they tie.',
      'Compare two counts',[['a','Apples in A',0,9],['b','Apples in B',0,9]],
      [[{a:3,b:5},5,'B has two more apples than A.','Example'],[{a:6,b:2},6,'A already has more.','A wins'],[{a:4,b:4},4,'Both have four, so keep A.','Tie'],[{a:0,b:0},0,'A count of zero is valid.','Empty']],
      [program('compare','Compare once','Start with A as the best choice. Only change it if B is larger. With two numbers, one comparison is enough.',constant,fixed,
        ['Baskets','int','int a, int b'],[
          ['int best = a; // Try A first','Create a box named best for a whole number. Copy the count in a into it.'],
          ['if (b > best) {','Run the next instruction only when b is strictly bigger than best. A tie fails this test.'],
          ['  best = b; // B has more','Replace the number in best with b. Neither basket changes.'],
          ['}','Finish the choice. Both paths meet here.'],
          ['return best;','Send the winning count back and stop.']
        ],(v,step)=>{
          const {a,b}=v;
          v.best=null;
          step(2,'start','kit','Which basket has more apples?',`We have ${a} in A and ${b} in B.`,v);
          v.best=a;
          step(3,'pick','prof','Try A first.',`Copy ${a} from a into best.`,v);
          step(4,'check','kit','Should I switch to B?',`${b} > ${a} is ${b>a} — ${b>a?'switch to B':a===b?'a tie keeps A':'keep A'}.`,v);
          if(b>v.best){
            v.best=b;
            step(5,'swap','prof','B has more!',`Replace ${a} in best with ${b}.`,v);
          }
          step(7,'end','pip','Return the count!',`Return ${v.best}, the number in basket ${b>a?'B':'A'}.`,v,v.best);
        })],'basket apples maximum algorithm language independent decision'),
    article('computer','Programming and What Are Computers?','programming-and-computers',
      'Help Kit pay for juice. Each cup costs 2 coins. Add 1 coin for a single tray shared by the whole order. Return the total.',
      'Input to output',[['cups','Cups of juice',1,6]],
      [[{cups:3},7,'Three cups cost 6 coins. One tray makes 7.','Example'],[{cups:1},3,'The tray is still needed for one cup.','One cup'],[{cups:6},13,'Six cups cost 12, with just one tray.','Full tray']],
      [program('bill','Calculate bill','Separate the price per cup from the price per order. Multiplication gives the cost of all cups at once.',constant,fixed,
        ['JuiceBill','int','int cups'],[
          ['int unit = 2; // One cup','Store the price of one cup in the whole-number variable unit.'],
          ['int cost = cups * unit;','The star means multiply. Multiply the number of cups by the price of each one.'],
          ['int total = cost + 1; // One tray','The plus sign adds the one-time tray fee to the cost of the drinks.'],
          ['return total;','Give the caller the bill including the tray.']
        ],(v,step)=>{
          Object.assign(v,{unit:null,cost:null,total:null});
          step(2,'start','kit','How much is my order?',`The input is ${v.cups} cup${v.cups===1?'':'s'} of juice.`,v);
          v.unit=2;
          step(3,'load','prof','Two coins for one cup.', 'Store 2 as the price per cup.',v);
          v.cost=v.cups*v.unit;
          step(4,'process','kit','I’ll pay for the cups first.',`Multiply ${v.cups} by 2 to get ${v.cost} coins for juice.`,v);
          v.total=v.cost+1;
          step(5,'output','pip','Just one tray!',`Add 1 to ${v.cost} to get ${v.total} coins in total.`,v);
          step(6,'end','prof','Here’s the bill!',`Return ${v.total} coins as the output.`,v,v.total);
        })],'juice bill cups input process output computer hardware'),
    article('thinking','How to Think Like a Programmer','how-to-think-like-a-programmer',
      'Kit runs a ferry. Each passenger needs one seat. Given the number of people and seats per trip, find the fewest trips to carry everyone across.',
      'Ferry trips',[['people','People waiting',0,12],['seats','Seats per trip',1,4]],
      [[{people:7,seats:3},3,'Two groups of three and one last person need three trips.','Example'],[{people:0,seats:3},0,'Nobody is waiting.','Empty dock'],[{people:8,seats:4},2,'Two full trips leave no one behind.','Exact fit'],[{people:1,seats:4},1,'One person still needs a crossing.','One rider']],
      [program('cross','One trip at a time','Break the problem into trips. Board as many people as fit, then count one crossing. Repeat until the dock is empty.',
        'O(⌈people / seats⌉) time for a nonempty dock. Round up the division because even one leftover person needs a trip. An empty dock takes one check.',fixed,
        ['FerryLoop','int','int people, int seats'],[
          ['int left = people;','Copy the number waiting so the original input stays unchanged.'],
          ['int trips = 0;','Start counting at zero because the ferry has not moved.'],
          ['while (left > 0) {','A while loop repeats its block as long as the question inside the parentheses is true. Check before boarding.'],
          ['  left = Math.max(0, left - seats);','Math.max picks the larger value. If the last group is small, this keeps the number left at zero.'],
          ['  trips++; // Count this crossing','The two plus signs increase trips by exactly one.'],
          ['}','Return to the test at the top of the loop.'],
          ['return trips;','Once nobody is left, send back the trip count.']
        ],(v,step)=>{
          Object.assign(v,{left:null,trips:null});
          step(2,'start','kit','Can everyone get across?',`The ferry has ${v.seats} seat${v.seats===1?'':'s'} for a group of ${v.people}.`,v);
          v.left=v.people;
          step(3,'start','prof','Count the people waiting.',`Copy ${v.people} into left.`,v);
          v.trips=0;
          step(4,'start','pip','We haven’t sailed yet.', 'Start trips at 0.',v);
          for(;;){
            step(5,'check','kit','Anyone still waiting?',`${v.left} > 0 is ${v.left>0} — ${v.left>0?'board another group':'stop boarding'}.`,v);
            if(v.left<=0)break;
            const old=v.left;
            v.left=Math.max(0,v.left-v.seats);
            step(6,'board','prof',old<v.seats?'A small group can sail.':'All seats filled!',`${old-v.left} ${old-v.left===1?'person boards':'people board'}, leaving ${v.left} on the dock.`,v);
            ++v.trips;
            step(7,'sail','kit','Across we go!',`Increase trips to ${v.trips} after this crossing.`,v);
          }
          step(9,'end','pip','The dock is clear!',`Return ${v.trips} passenger trip${v.trips===1?'':'s'}.`,v,v.trips);
        }),
        program('divide','Divide and round up','Count all full groups with one division. Check for a remainder, the people who cannot fill a group. This saves a loop over trips.',constant,fixed,
        ['FerryGroups','int','int people, int seats'],[
          ['int trips = people / seats;','With two nonnegative whole numbers, Java division drops the fractional part. This counts only full boats.'],
          ['if (people % seats != 0) {','The % operator gives the remainder after division. The symbol != means different from. Check for any riders left.'],
          ['  trips++; // Last partial boat','Add exactly one trip for the smaller group.'],
          ['}','The extra trip is skipped if all groups were full.'],
          ['return trips;','Give back the total including the smaller group if there was one.']
        ],(v,step)=>{
          v.trips=null;
          step(2,'start','prof','Let’s group them first.',`Split ${v.people} people into groups of ${v.seats}.`,v);
          v.trips=Math.trunc(v.people/v.seats);
          step(3,'board','kit','How many full boats?',`Whole-number division gives ${v.trips} full groups.`,v);
          const r=v.people%v.seats;
          step(4,'check','pip','Check for a smaller group!',`The remainder is ${r}, so ${r?'one more trip is needed':'all groups are full'}.`,v);
          if(r){
            ++v.trips;
            step(5,'sail','kit','One last trip!',`Add one for the final group of ${r}.`,v);
          }
          step(7,'end','prof','Every group is counted.',`Return ${v.trips} as the minimum number of trips.`,v,v.trips);
        })],'ferry boat people seats decomposition division loop remainder'),
    article('flow','Flowcharts and Pseudocode','flowcharts-and-pseudocode',
      'Kit wants to ride the roller coaster. Return true if Kit is at least 120 cm tall. Return false otherwise.',
      'Decision path',[['h','Height in cm',80,170]],
      [[{h:128},true,'128 is above the line.','Example'],[{h:120},true,'At least includes the exact limit.','On the line'],[{h:119},false,'One centimetre below is too short.','Just below']],
      [program('branch','Yes or no','Draw two exits for the question “120 cm or taller?” Only one exit can be taken. A single comparison decides.',constant,fixed,
        ['RideGate','boolean','int h'],[
          ['if (h >= 120) {','Compare the height to 120. The symbol >= means greater than or equal to.'],
          ['  return true; // May ride','A boolean is either true or false. Return true and stop if the test passed.'],
          ['}','The remaining path is for heights below 120.'],
          ['return false; // Too short','Only a failed test can reach this instruction. Return false and stop.']
        ],(v,step)=>{
          step(2,'start','kit','Am I tall enough?',`Read the height of ${v.h} cm.`,v);
          const pass=v.h>=120;
          step(3,'check','pip','Exactly 120 counts!',`${v.h} ≥ 120 is ${pass}, so follow the ${pass?'yes':'no'} arrow.`,v);
          if(pass)step(4,'yes','kit','I can ride!', 'Return true and stop before the other exit.',v,true);
          else step(6,'no','prof','Let’s try another ride.', 'Return false because the height is below 120 cm.',v,false);
        })],'height roller coaster if condition boolean branch flowchart'),
    article('solve','Flowchart Problem-Solving','flowchart-problem-solving',
      'Light a staircase with n rows. Row 1 has one star, row 2 has two and each new row adds one more star. How many stars do we need in total?',
      'Stars in each row',[['n','Number of rows',0,6]],
      [[{n:4},10,'The four rows use 1 + 2 + 3 + 4 stars.','Example'],[{n:0},0,'No rows need no stars.','Empty'],[{n:1},1,'The first row is also the last.','One row'],[{n:6},21,'The last row adds six to fifteen.','Six rows']],
      [program('count','Add each row','Keep a running sum, a number that remembers the total so far. Add each row once.','O(n) time. We add exactly n rows and check the loop n + 1 times.',fixed,
        ['StairRows','int','int n'],[
          ['int row = 1; // First row','Start at row 1 because it has one star.'],
          ['int sum = 0;','Before the first row is lit, the total is zero.'],
          ['while (row <= n) {','Keep going while the row is smaller than or equal to n. Equality lets the last row run.'],
          ['  sum += row; // Light one row','The symbol += adds the value on the right to the old sum and stores the new total.'],
          ['  row++;','Move to the next row by increasing row by one.'],
          ['}','Go back and test the new row number.'],
          ['return sum;','The loop has ended. Return the total stars lit.']
        ],(v,step)=>{
          Object.assign(v,{row:null,sum:null});
          step(2,'start','kit','How many stars will we need?',`The staircase has ${v.n} row${v.n===1?'':'s'}.`,v);
          v.row=1;
          step(3,'start','prof','Start at the first row.', 'Set row to 1.',v);
          v.sum=0;
          step(4,'start','pip','Nothing is lit yet.', 'Set sum to 0 before adding any stars.',v);
          for(;;){
            step(5,'check','kit','Is there another row?',`${v.row} ≤ ${v.n} is ${v.row<=v.n} — ${v.row<=v.n?'light this row':'stop here'}.`,v);
            if(v.row>v.n)break;
            const old=v.sum;
            v.sum+=v.row;
            step(6,'add','prof',`Light row ${v.row}!`,`Add ${v.row} to ${old} to get ${v.sum} star${v.sum===1?'':'s'}.`,v);
            ++v.row;
            step(7,'advance','kit','Let’s move up one.',`Set row to ${v.row} and keep sum at ${v.sum}.`,v);
          }
          step(9,'end','pip','Every row counted!',`Return ${v.sum} as the total.`,v,v.sum);
        }),
        program('pair','Pair the stairs','Imagine a second upside-down staircase. Each of n paired rows has n + 1 stars. Divide the rectangle by two for one staircase. This replaces all the loop repetitions.',constant,fixed,
        ['StairPairs','int','int n'],[
          ['return n * (n + 1) / 2; // Half','Multiply the number of rows by the paired width, then divide by two. One of two consecutive numbers is even, so the division is exact. For this exercise n is at most 6.']
        ],(v,step)=>{
          step(2,'start','kit','What if we pair two sets?',`Two matching staircases make a rectangle with ${v.n} rows of ${v.n+1}.`,v);
          const count=v.n*(v.n+1)/2;
          step(3,'end','prof','Take half the rectangle.',`Return ${v.n} × ${v.n+1} ÷ 2 = ${count} star${count===1?'':'s'}.`,v,count);
        })],'stairs sum stars series loop counting formula')
  ];
  const makePath=typeof module!=='undefined'?require('./path-labs.js'):makePathLabs;
  labs.push(...makePath({article,program,constant,fixed}));
  const makeDigits=typeof module!=='undefined'?require('./digit-labs.js'):makeDigitLabs;
  labs.push(...makeDigits({article,program}));
  return {labs,parse};
})();
if(typeof module!=='undefined')module.exports=CourseLabs;
