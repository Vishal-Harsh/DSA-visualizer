'use strict';
// The same loop structure draws each shape. Every width and symbol rule
// pairs its Java source with a browser evaluator, checked against the JDK.
const Patterns=(()=>{
  const notes=typeof module!=='undefined'?require('./pattern-notes.js'):PatternNotes;
  const star=["'*'",()=>'*','The quotes make * one character. Print it without moving to another line.'];
  const growing=['row',(n,r)=>r,'Each row ends when the column passes the current row number.'];
  const shrinking=['n - row + 1',(n,r)=>n-r+1,'Subtract one place each time. The + 1 keeps the last row one place wide.'];
  const column=['col',(n,r,c)=>String(c),'Print the current column number. It starts at 1 again in every row.'];
  const centred={width:n=>2*n-1};
  const mirror=['2 * n - 1',n=>2*n-1,'Use n growing rows followed by n − 1 shrinking rows. This counts the widest row once.'];
  const doubled=['2 * n',n=>2*n,'There are n rows for each half. The central row appears once in each half.'];
  const rules=[
    ['tile','Square patio',['n',n=>n,'Stop after n positions. Every row has the same width.'],star,
      'A square needs the same number of rows and columns. Use n as both limits.',
      'The n rows have n tiles each.'],
    ['lantern','Lantern steps',growing,star,
      'The first row holds one lantern. Each row adds one. Use the row number as the last column.',
      'The rows use 1 + 2 + … + n lanterns. This is n × (n + 1) / 2.'],
    ['seat','Theatre seats',growing,column,
      'Make the row longer by one seat each time. Print the column because seat numbers restart at 1 on every row.',
      'There are n × (n + 1) / 2 seat numbers.'],
    ['parcel','Parcel shelves',growing,['row',(n,r)=>String(r),'Print the shelf number. It stays the same until this row is complete.'],
      'The shelf number tells you how many parcels fit and which number to print on each parcel. The column just counts repetitions.',
      'There are n × (n + 1) / 2 parcel labels.'],
    ['icicle','Ice cave',shrinking,star,
      'Start with n icicles. Row 1 loses none. Row 2 loses one. Row r loses r − 1, so its width is n − r + 1.',
      'The rows use n, n − 1 down to 1 icicle. There are n × (n + 1) / 2 in total.'],
    ['lane marker','Racetrack',shrinking,column,
      'Count positions from 1 on every row, but shorten the finish line by one position each time. This keeps the number sequence separate from the row length.',
      'The n rows together print n × (n + 1) / 2 lane numbers.'],
    ['block','Sand pyramid',
      ['n + row - 1',(n,r)=>n+r-1,'Stop at the right edge, n + row − 1. The left padding is included in that count.'],
      ["col <= n - row ? ' ' : '*'",(n,r,c)=>c<=n-r?' ':'*','The ? and : choose between two characters. Print a space in the first n − row positions and a star everywhere else in this row.'],
      'Line up the first block with column n. As you move down, reduce the left padding by one and add two blocks. Stop at the last block to avoid trailing spaces.',
      'Each of n rows needs between n and 2n − 1 positions, counting spaces.',centred],
    ['grape','Vineyard',
      ['2 * n - row',(n,r)=>2*n-r,'The first row ends at column 2n − 1. The last ends at column n.'],
      ["col < row ? ' ' : '*'",(n,r,c)=>c<r?' ':'*','This choice prints a space when col is smaller than row. After row − 1 spaces it prints stars.'],
      'Start with a wide row of grapes. Move the left edge right and the right edge left by one on each row. These two moves remove two grapes.',
      'The n rows need widths 2n − 1 down to n, including spaces.',centred],
    ['gem','Diamond workshop',
      ['n + Math.min(row, 2*n-row+1) - 1',(n,r)=>n+Math.min(r,2*n-r+1)-1,'Math.min picks the smaller number. Measure from the nearer end, counting the end row as 1. Add that level to n and subtract 1 to get the right edge.'],
      ["col <= n - Math.min(row, 2*n-row+1) ? ' ' : '*'",(n,r,c)=>c<=n-Math.min(r,2*n-r+1)?' ':'*','Subtract the level from n to get the left padding. The choice prints a space inside the padding and a star after it.'],
      'A top pyramid and a bottom pyramid share the same rule. Use the distance from the nearer tip to decide the width of each row. At both middle rows the level is n.',
      'There are 2n rows and each prints between n and 2n − 1 positions.',{...centred,rows:doubled}],
    ['pine tree','Mountain trail',
      ['Math.min(row, 2*n - row)',(n,r)=>Math.min(r,2*n-r),'The smaller of row and 2n − row gives lengths that grow to n, then decrease to 1.'],
      star,'Count rows from the nearer end of the trail. Stop growing at n. The first shrinking row has n − 1 trees, so the longest row is used just once.',
      'The two halves print n × (n + 1) / 2 and n × (n − 1) / 2 stars, or n² together.',{rows:mirror}]
  ];
  function create([prop,theme,limitRule,printRule,idea,work,shape={}],index){
    const number=index+1,id='p'+number;
    const [limit,bound,whyLimit]=limitRule,[symbol,emit,whyPrint]=printRule;
    const [rows,height,whyRows]=shape.rows||['n',n=>n,'The outer loop repeats while row is at most n. It controls the vertical size.'];
    const width=shape.width||(n=>n);
    const lines=[
      ['class Pattern'+number+' {','The class holds our Java method.'],
      ['  public void pattern(int n) {','Start with a positive whole number n. The word void means this method prints the answer instead of returning a value.'],
      ['    int row = 1; // Top row','Create a whole-number counter for the horizontal lines. Row 1 is the top line.'],
      [`    while (row <= ${rows}) {`,whyRows],
      ['      int col = 1; // Restart','Begin every row at column 1, the leftmost position. The old counter is gone when the previous row finishes.'],
      [`      while (col <= ${limit}) {`,whyLimit],
      [`        System.out.print(${symbol});`,whyPrint],
      ['        col++;','Increase col by one. The next check decides whether another symbol fits.'],
      ['      }','Go back to the inner while test on line 6.'],
      ['      System.out.println();','End the printed line once. The next print will start on a new line.'],
      ['      row++;','Move the outer counter ahead by one. The col variable belongs only to this loop body.'],
      ['    }','Leave the current row and test the outer loop again.'],
      ['  }','The outer test failed. The picture is complete and the method finishes.'],
      ['}','End the class.']
    ].map(([code,why])=>({code,why}));
    function trace({n}){
      const frames=[],grid=[];
      const h=height(n),w=width(n);
      let row=null,col=null;
      function step(line,phase,actor,speech,note,printed){
        frames.push({line,phase,actor,speech,note,grid:[...grid],width:w,height:h,symbol:printed,
          vars:{n,row,col},bound:row&&row<=h?bound(n,row):null,
          result:phase==='end'?grid.join('\n'):undefined});
      }
      step(2,'start','kit',`Can we build the ${theme.toLowerCase()}?`,`Read n = ${n} and plan ${h} row${h===1?'':'s'}.`);
      row=1;
      step(3,'row','prof','Begin at the top.', 'Set row to 1 before the first test.');
      for(;;){
        col=null;
        step(4,'checkRow','kit','Do we need another row?',`${row} ≤ ${h} is ${row<=h} — ${row<=h?'start this row':'stop the outer loop'}.`);
        if(row>h)break;
        col=1;
        step(5,'first','pip','Restart at the left edge.',`Set col to 1 for row ${row}.`);
        const last=bound(n,row);
        for(;;){
          step(6,'checkCol','prof','Is there space here?',`${col} ≤ ${last} is ${col<=last} — ${col<=last?'print here':'end this row'}.`);
          if(col>last)break;
          const char=emit(n,row,col);
          grid[row-1]=(grid[row-1]||'')+char;
          step(7,'print','kit',char===' '?'Leave a gap.':`Place the ${prop}!`,
            `Print ${char===' '?'a space':'“'+char+'”'} at row ${row}, column ${col}.`,char);
          ++col;
          step(8,'nextCol','prof','Move one position right.',`Increase col to ${col} without changing row.`);
        }
        step(10,'newline','pip','End the line just once.',`Finish row ${row} with a line break.`);
        ++row;
        step(11,'nextRow','kit','Ready for the next check.',`Increase row to ${row} before testing it again.`);
      }
      step(13,'end','prof','The whole picture is ready!',`The method ends after printing ${h} row${h===1?'':'s'}.`);
      return frames;
    }
    const examples=[3,1,5].map((n,i)=>({
      input:'n = '+n,values:{n},output:trace({n}).at(-1).result,
      label:['Example','Smallest','Five'][i],why:[idea,'This is the smallest input on the sheet. Check that both loops stop correctly.',whyLimit][i]
    }));
    const method={id:'print',name:'Nested loops',trace,lines,
      idea:idea+' A loop inside another loop is called a nested loop. Printing each required position once already uses the least possible number of writes.',
      time:'O(n²) print operations. '+work+(symbol==='col'||symbol==='row'?' Labels can use more than one digit for large n.':''),
      space:'O(1) extra space. Only n and two counters are needed. Each character goes straight to the output.'};
    return {id,prop,limit,rows,symbol,title:'Pattern '+number+' · '+theme,notes:notes[id],task:notes[id].task,level:number<20?'Easy':'Medium',
      collection:'pattern',module:0,group:'Patterns',tags:'printing nested loops symbols '+prop+' '+theme,href:'#learn/'+id,
      url:'https://takeuforward.org/practice/dsa/pattern-'+number,fields:[['n','Pattern size',1,5]],examples,
      diagram:'Printed output',methods:[method]};
  }
  return rules.map(create);
})();
if(typeof module!=='undefined')module.exports=Patterns;
