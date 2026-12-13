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
  const letters=["(char)('A' + col - 1)",(n,r,c)=>String.fromCharCode(64+c),'Java stores letters using whole-number codes. Add col − 1 to the code for A. The (char) conversion makes the answer a character so Java prints the letter.'];
  const spaced={spaced:true};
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
      'The two halves print n × (n + 1) / 2 and n × (n − 1) / 2 stars, or n² together.',{rows:mirror}],
    ['lamp','Light lab',growing,
      ['(col == 1 ? "" : " ") + ((row + col + 1) % 2)',(n,r,c)=>String((r+c+1)%2),
        'Use empty text before the first digit and a space before each later one. The remainder after division by 2 gives 1 when row and col are both even or both odd, otherwise 0.'],
      'A lamp changes whenever you move one place right or one place down. Use the sum of the row and column to alternate. Add one before taking the remainder to start with 1.',
      'Row r needs r lamp values, a total of n × (n + 1) / 2.',spaced],
    ['tower block','River towers',
      ['2 * n',n=>2*n,'Each row uses two sides of width n. The empty river still takes positions.'],
      ['col <= row ? "" + col : col > 2*n - row ? "" + (2*n-col+1) : " "',
        (n,r,c)=>c<=r?String(c):c>2*n-r?String(2*n-c+1):' ',
        'Test the left tower first. For the right tower, count positions from the far edge. Between them print one space. Adding empty text to a number changes it to text so every choice produces text.'],
      'Build inward from both banks. Each row has 2n logical positions. The first row has 2n − 2 spaces between the numbers. Each row removes two spaces until both towers meet.',
      'There are n rows of 2n positions each.',{width:n=>2*n}],
    ['ticket','Carnival tickets',growing,
      ['(col == 1 ? "" : " ") + ((row-1)*row/2 + col)',(n,r,c)=>String((r-1)*r/2+c),
        'The first row − 1 rows contain (row − 1) × row / 2 tickets. Add col to that total to number the current ticket. Use a space between two tickets.'],
      'You could keep a running ticket number. You can also find any ticket directly. Count how many came before this row, then add its position in the row.',
      'The ticket count is n × (n + 1) / 2.',spaced],
    ['bead','Alphabet necklaces',growing,letters,
      'Each necklace needs one more bead than the previous one. Start each row at A. The column decides which letter goes on the bead.',
      'Across the n necklaces there are n × (n + 1) / 2 beads.',{maximum:26}],
    ['book','Alphabet bookshop',shrinking,letters,
      'Repeat the same alphabet from A on each shelf, removing one book at the right end each time. Keep the letter rule separate from the shrinking row length.',
      'The n shelves have n × (n + 1) / 2 books altogether.',{maximum:26}],
    ['badge','School fair',growing,
      ["(char)('A' + row - 1)",(n,r)=>String.fromCharCode(64+r),'Use the row number to move forward from A by row − 1 places. Converting the number to char prints its letter. The column has no effect on this choice.'],
      'Use the same stamp for a whole row of badges. The row number tells us how many to stamp and which letter to use.',
      'The first row has one letter, the last n. Together they have n × (n + 1) / 2 letters.',{maximum:26}],
    ['singer','Alphabet choir',
      ['n + row - 1',(n,r)=>n+r-1,'The centre is always at column n. Stop row − 1 places to its right.'],
      ["col <= n-row ? ' ' : (char)('A'+row-1-Math.abs(n-col))",
        (n,r,c)=>c<=n-r?' ':String.fromCharCode(64+r-Math.abs(n-c)),
        'Leave n − row spaces. Math.abs gives a distance without a minus sign. Start from the centre letter and move back in the alphabet by the distance to the centre. Convert the result to a letter with (char).'],
      'A choir row reads the same forwards and backwards. Put the highest letter in the centre. Both positions one place away take the preceding letter. Continue to A at both ends.',
      'Each of n rows prints from n to 2n − 1 positions including spaces.',{...centred,maximum:26}],
    ['sign','Alphabet garden',growing,
      ["(col == 1 ? \"\" : \" \") + (char)('A'+n-row+col-1)",(n,r,c)=>String.fromCharCode(64+n-r+c),
        'Start n − row letters after A and advance by col − 1. The (char) conversion prints the letter. Use one space between signs and none at the start.'],
      'All rows end with the same letter. The first sign of each new row starts one letter earlier, so the last row can display the whole alphabet up to that final letter.',
      'The triangle contains n × (n + 1) / 2 signs.',{maximum:26,spaced:true}],
    ['curtain star','Puppet theatre',
      ['2 * n',n=>2*n,'The two curtains and their gap take up exactly 2n positions.'],
      ["Math.min(col, 2*n-col+1) <= Math.max(n-row+1, row-n) ? '*' : ' '",
        (n,r,c)=>Math.min(c,2*n-c+1)<=Math.max(n-r+1,r-n)?'*':' ',
        'The smaller horizontal count measures how close we are to either edge. The larger of n − row + 1 and row − n gives the thickness of one curtain. Print a star inside that thickness and a space otherwise.'],
      'Describe just one curtain, then use the same test from the other edge. The curtain loses one star per row until one is left. Draw the thinnest row twice before the gap closes again.',
      'There are 2n rows of 2n characters, or 4n² positions.',{width:n=>2*n,rows:doubled}],
    ['wing spot','Butterfly garden',
      ['2 * n',n=>2*n,'Always count 2n positions across both wings, including the middle gap.'],
      ["Math.min(col, 2*n-col+1) <= Math.min(row, 2*n-row) ? '*' : ' '",
        (n,r,c)=>Math.min(c,2*n-c+1)<=Math.min(r,2*n-r)?'*':' ',
        'The first Math.min counts columns from the nearer edge. The second one counts rows from the nearer end of the butterfly. Print a star if the column count fits into that wing, otherwise a space.'],
      'Find how far each wing reaches into this row. Both wings grow to the middle, then shrink. The middle row occurs once and has no gap.',
      'Each of the 2n − 1 rows prints 2n positions.',{width:n=>2*n,rows:mirror}],
    ['frame star','Art gallery',
      ['n',n=>n,'A square always has n columns, including the unprinted part of the picture.'],
      ["row==1 || row==n || col==1 || col==n ? '*' : ' '",(n,r,c)=>r===1||r===n||c===1||c===n?'*':' ',
        'The symbol || means or. If any of the four edge tests passes, print one star. If none passes, print a space to preserve the gap.'],
      'Decide whether each position touches the top, bottom, left or right edge. One combined decision keeps a corner from getting two stars.',
      'All n rows include n output positions, even on a row with an empty middle.'],
    ['mosaic tile','Fountain mosaic',
      ['2 * n - 1',n=>2*n-1,'Use n columns up to the centre and n − 1 more after it. The centre counts once.'],
      ['(col == 1 ? "" : " ") + (1 + Math.max(Math.abs(n-row), Math.abs(n-col)))',
        (n,r,c)=>String(1+Math.max(Math.abs(n-r),Math.abs(n-c))),
        'Math.abs removes a minus sign. Find the horizontal and vertical distances from the centre. Math.max takes the larger distance, the number of rings outwards. Add 1 for the centre and a separating space after the first position.'],
      'Work from the centre outwards. A position stays in a square ring if its farther distance from the centre row or centre column stays the same. This gives any number directly, without storing a board.',
      'There are (2n − 1) × (2n − 1) labels.',{...centred,rows:mirror,spaced:true}],
    ['patch','Checkerboard quilt',
      ['n',n=>n,'Keep the width of every row at n patches. Only the colour changes.'],
      ["(row + col) % 2 == 0 ? 'R' : 'B'",(n,r,c)=>(r+c)%2===0?'R':'B',
        'Divide the sum of the two counters by 2. The remainder is 0 for an even sum. Use R for an even sum and B for an odd sum. The ? and : choose between these two letters.'],
      'Ask three questions. How many rows are there? How many places are in each row? What changes across a row? A checkerboard switches colour after every move right or down.',
      'Every one of n rows has exactly n patches.',{guide:'easy-and-medium',title:'Easy and Medium',level:'Medium'}],
    ['star','Night sky',
      ['n',n=>n,'Read the night sky from left to right, including all n possible star positions.'],
      ["row == col || row + col == n + 1 ? '*' : ' '",
        (n,r,c)=>r===c||r+c===n+1?'*':' ',
        'The first test follows the line from top left to bottom right. The other diagonal has a constant row and column sum of n + 1. The || means either test may pass. Print just once even at their crossing.'],
      'For each row, mark the same column number and its mirror position. Only one star belongs at their crossing. Checking both rules together handles odd and even sizes.',
      'Each of n rows contains n positions. Even the spaces must be printed.',{guide:'hard',title:'Hard',level:'Hard'}]
  ];
  function create([prop,theme,limitRule,printRule,idea,work,shape={}],index){
    const number=index+1,id='p'+number;
    const [limit,bound,whyLimit]=limitRule,[symbol,emit,whyPrint]=printRule;
    const [rows,height,whyRows]=shape.rows||['n',n=>n,'The outer loop repeats while row is at most n. It controls the vertical size.'];
    const width=shape.width||(n=>n);
    const guide=shape.guide;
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
      const frames=[],grid=[],tokens=[];
      const h=height(n),w=width(n);
      let row=null,col=null;
      function step(line,phase,actor,speech,note,printed){
        frames.push({line,phase,actor,speech,note,grid:[...grid],tokens:tokens.slice(),width:w,height:h,symbol:printed,
          write:printed===undefined?undefined:(shape.spaced&&col>1?' ':'')+printed,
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
        // Save one logical cell per write, even when a printed label has two digits.
        for(;;){
          step(6,'checkCol','prof','Is there space here?',`${col} ≤ ${last} is ${col<=last} — ${col<=last?'print here':'end this row'}.`);
          if(col>last)break;
          const char=emit(n,row,col);
          tokens[row-1]=[...(tokens[row-1]||[]),char];
          grid[row-1]=tokens[row-1].join(shape.spaced?' ':'');
          step(7,'print','kit',char===' '?'Leave a gap.':`Place the ${prop}!`,
            `Print ${shape.spaced&&col>1?'a space then ':''}${char===' '?'a space':'“'+char+'”'} at row ${row}, column ${col}.`,char);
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
      label:['Example','Smallest','Five'][i],why:[idea,'This is the smallest allowed input. Check that both loops stop correctly.',whyLimit][i]
    }));
    const method={id:'print',name:'Nested loops',trace,lines,
      idea:idea+' A loop inside another loop is called a nested loop. Each required position is visited once, with no need to save the picture first.',
      time:'O(n²) print operations. '+work+(symbol==='col'||symbol==='row'||number===12||number===13||number===22?' Labels can use more than one digit for large n.':''),
      space:'O(1) extra space. The counters and one printed label fit in a fixed amount of space for Java int values. No full row is stored.'};
    return {id,maximum:shape.maximum||100,spaced:!!shape.spaced,prop,limit,rows,symbol,title:(shape.title||'Pattern '+number)+' · '+theme,notes:notes[id],task:notes[id].task,level:shape.level||(number<20?'Easy':'Medium'),
      guided:!!guide,restricted:!!guide,collection:'pattern',module:0,group:guide?'Logic Building (Patterns)':'Patterns',tags:'printing nested loops symbols '+prop+' '+theme,href:'#learn/'+id,
      url:guide?'https://takeuforward.org/learning/dsa/'+guide+'?tab=solution':'https://takeuforward.org/practice/dsa/pattern-'+number,fields:[['n','Pattern size',1,5]],examples,
      diagram:'Printed output',methods:[method]};
  }
  return rules.map(create);
})();
if(typeof module!=='undefined')module.exports=Patterns;
