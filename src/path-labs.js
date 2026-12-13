'use strict';

function makePathLabs({article,program,constant,fixed}){
  const notes=typeof module!=='undefined'?require('./path-notes.js'):PathNotes;
  function practice(...args){
    const item=article(...args);
    item.notes=notes[item.id];
    item.collection='path';
    const language=['cpp','java','python'].includes(item.id);
    if(language){
      item.level='Easy';
      item.group='Language Basics';
      item.url='https://takeuforward.org/learning/dsa/learn-'+item.id+'?tab=solution';
      item.restricted=item.id!=='cpp';
    }
    return item;
  }
  return [
    practice('debug','Dry Runs, Edge Cases and Debugging','dry-runs-edge-cases-and-debugging',
      'Kit has n different flags to hang in a line. How many different orders are possible? Watch why starting the count at zero would break the answer.',
      'Ways to hang flags',[['n','Different flags',0,5]],
      [[{n:4},24,'There are 4 choices for the first spot, 3 for the next, then 2 and 1.','Example'],
       [{n:0},1,'There is exactly one empty line. This is why 0! equals 1.','No flags'],
       [{n:1},1,'One flag has just one place to go.','Single flag'],
       [{n:5},120,'There are 5 places for the fifth flag in each of 24 orders.','Five flags']],
      [program('flags','Multiply choices','Try listing the orders of red, green and blue flags. Listing every order soon gets slow. Instead, count the places to insert each new flag into every previous order. Multiplying gives the count without drawing every arrangement.',
        'O(n) time. Each of the n flags takes one multiplication and one counter change.',fixed,
        ['FlagOrders','int','int n'],[
          ['int ways = 1; // One empty line','A count of zero would stay zero after every multiplication. Start with the one way to arrange no flags.'],
          ['int i = 1;','The first flag is number 1. The variable i counts which flag we are adding.'],
          ['while (i <= n) {','Check that a flag is still available. When n is zero, skip the loop completely.'],
          ['  ways *= i; // All open slots','The symbol *= multiplies and saves the answer. The next flag can go before, between or after the ones already hung. There are i positions.'],
          ['  i++;','Move to the next flag by adding one to i.'],
          ['}','Test the new flag number at the top of the loop.'],
          ['return ways;','Return the number of different orders. It is called n factorial, written n!. A Java int can hold factorials only through 12!, well above our five flags.']
        ],(v,step)=>{
          Object.assign(v,{ways:null,i:null});
          step(2,'start','kit','Can we count every order?',`We have ${v.n} distinct flag${v.n===1?'':'s'} to hang.`,v);
          v.ways=1;
          step(3,'start','pip','Zero would trap us!', 'Start with 1 way to arrange an empty line.',v);
          v.i=1;
          step(4,'start','prof','Try the first flag.', 'Set i to 1 before the first check.',v);
          for(;;){
            step(5,'check','kit','Any flags left?',`${v.i} ≤ ${v.n} is ${v.i<=v.n} — ${v.i<=v.n?'count this flag':'finish the count'}.`,v);
            if(v.i>v.n)break;
            const old=v.ways;
            v.ways*=v.i;
            step(6,'multiply','prof',v.i===1?'Just one slot.':`Try all ${v.i} slots!`,`${old} × ${v.i} gives ${v.ways} possible order${v.ways===1?'':'s'}.`,v);
            ++v.i;
            step(7,'advance','kit','Time for the next check.',`Increase i to ${v.i} without changing ways.`,v);
          }
          step(9,'end','pip','Check the empty case too.',`Return ${v.ways} for ${v.n} factorial.`,v,v.ways);
        })],'factorial flags count permutations bug test debug edge case dry run'),
    practice('path','Programming Languages and Choosing a Path','programming-languages-and-choosing-a-path',
      'Kit hangs socks in pairs. All socks match. Return true if every sock has a partner and false if one is left over.',
      'Pairs of socks',[['n','Number of socks',0,9]],
      [[{n:7},false,'Three pairs use six socks, with one left over.','Example'],
       [{n:0},true,'The empty line has no unpaired socks. Zero is even.','Empty line'],
       [{n:1},false,'There is no partner for a single sock.','Single sock'],
       [{n:8},true,'Four complete pairs leave zero socks.','Four pairs']],
      [program('socks','Check pairs','You could take away two socks at a time. Instead, use the remainder after division by 2. It tells you directly whether anything is left.',constant,fixed,
        ['SockPairs','boolean','int n'],[
          ['int spare = n % 2; // Left over','The % operator gives the remainder after whole-number division. With groups of 2, only 0 or 1 can be left.'],
          ['return spare == 0;','The double equals sign asks whether two values are equal. The answer is true for zero spare socks, false for one.']
        ],(v,step)=>{
          v.spare=null;
          step(2,'start','kit','Can every sock find a buddy?',`Start with ${v.n} sock${v.n===1?'':'s'} to pair.`,v);
          v.spare=v.n%2;
          step(3,'group','prof','Make groups of two.',`${v.n} % 2 leaves ${v.spare} unpaired.`,v);
          const even=v.spare===0;
          step(4,'end','pip',even?'No lonely socks!':'One needs a partner.',`Return ${even} because ${v.spare} ${even?'is':'is not'} equal to 0.`,v,even);
        })],'even odd socks languages path choose java remainder modulo'),
    practice('cpp','Learn C++','learn-cpp',
      'Kit builds a robot from body pieces and arm pieces. Find the total number of pieces. Explore how a C++ program is built in Topic guide, then try the count in Java.',
      'Robot parts',[['body','Body pieces',1,4],['arms','Arm pieces',0,4]],
      [[{body:2,arms:2},4,'Two body pieces plus two arm pieces make four.','Example'],
       [{body:1,arms:0},1,'Without arms the body is the entire robot.','No arms'],
       [{body:4,arms:4},8,'All eight parts are counted once.','All parts']],
      [program('robot','Add the parts','Count the two types separately. We already know both counts, so one addition gives the total. A compiler translates code before it runs. The robot is a picture of assembly, while the Java code counts pieces.',constant,fixed,
        ['RobotParts','int','int body, int arms'],[
          ['int pieces = body + arms;','Create one whole-number variable. Add the body and arm counts and store the sum in pieces.'],
          ['return pieces;','Send the part count back. Returning gives the result to the caller. Printing would show it on a screen.']
        ],(v,step)=>{
          v.pieces=null;
          step(2,'start','kit','How many pieces do I need?',`Read body = ${v.body} and arms = ${v.arms}.`,v);
          v.pieces=v.body+v.arms;
          step(3,'build','prof','Combine the counts.',`${v.body} + ${v.arms} gives ${v.pieces} in pieces.`,v);
          step(4,'end','pip','All pieces accounted for!',`Return ${v.pieces} as the total part count.`,v,v.pieces);
        })],'setup compiler build run workshop robot addition learn cpp c++ basics'),
    practice('java','Learn Java','learn-java',
      'Kit starts a tray with seeds, then plants a few more. Track a Java variable as it changes and return the final seed count.',
      'Seed tray',[['seeds','Starting seeds',0,6],['more','Extra seeds',0,3]],
      [[{seeds:3,more:2},5,'Start with three seeds and add two.','Example'],
       [{seeds:0,more:3},3,'An empty tray can receive new seeds.','Empty tray'],
       [{seeds:5,more:0},5,'Adding zero keeps the value the same.','No extra'],
       [{seeds:6,more:3},9,'Six plus three fills all nine spaces.','Full tray']],
      [program('seeds','Update a variable','Copy the starting count into total. Now update total when the next seeds arrive. The original starting value remains available for comparison.',constant,fixed,
        ['SeedTray','int','int seeds, int more'],[
          ['int total = seeds; // Start here','Write int to make a variable that holds a whole number. The single equals sign stores the starting value in total.'],
          ['total += more; // Add new seeds','This is short for total = total + more. Read the old total, add more, then save the new value in the same variable.'],
          ['return total;','Send the final count back. Neither input has been changed.']
        ],(v,step)=>{
          v.total=null;
          step(2,'start','kit','Can I keep track as I plant?',`We start with ${v.seeds} and have ${v.more} more to plant.`,v);
          v.total=v.seeds;
          step(3,'fill','prof','Remember the starting count.',`Copy ${v.seeds} into total.`,v);
          v.total+=v.more;
          step(4,'plant','kit',v.more?'In go the new seeds!':'No new seeds today.',`Store ${v.seeds} + ${v.more} = ${v.total} in total.`,v);
          step(5,'end','pip','Read the updated count.',`Return ${v.total} as the number of seeds in the tray.`,v,v.total);
        })],'seeds garden variables learn java jvm assignment int basics'),
    practice('python','Learn Python','learn-python',
      'Share whole cookies equally among friends. Find each share and return the number left over. Compare Python and Java division in Topic guide.',
      'Cookie shares',[['cookies','Whole cookies',0,12],['friends','Friends sharing',1,4]],
      [[{cookies:8,friends:3},2,'Each friend gets two cookies. Two remain.','Example'],
       [{cookies:2,friends:4},2,'There are too few for a full round, so both cookies remain.','Too few'],
       [{cookies:9,friends:3},0,'Three friends each receive three cookies.','Exact share'],
       [{cookies:0,friends:1},0,'Without cookies, the share and the remainder are zero.','Empty plate']],
      [program('share','Share equally','Passing out cookies one at a time takes more work for larger piles. Divide once for the share and use the remainder for the leftovers. If you only need the leftovers, the division line can be left out.',constant,fixed,
        ['CookieShares','int','int cookies, int friends'],[
          ['int each = cookies / friends;','Java divides these two whole numbers and drops the fraction. This gives the full cookies per friend. At least one friend is needed because we cannot divide by zero.'],
          ['int extra = cookies % friends;','The remainder counts the cookies left after complete rounds. It must be smaller than the number of friends.'],
          ['return extra;','Hand back the leftovers. The number per friend is stored in each and stays separate.']
        ],(v,step)=>{
          Object.assign(v,{each:null,extra:null});
          step(2,'start','kit','Can we share these fairly?',`Share ${v.cookies} whole cookies among ${v.friends} friend${v.friends===1?'':'s'}.`,v);
          v.each=Math.trunc(v.cookies/v.friends);
          step(3,'share','prof','Give equal shares.',`Whole-number division gives each friend ${v.each} cookie${v.each===1?'':'s'}.`,v);
          v.extra=v.cookies%v.friends;
          step(4,'remain','pip','Check the serving plate.',`${v.cookies} % ${v.friends} leaves ${v.extra} on the plate.`,v);
          step(5,'end','kit','These are the leftovers.',`Return ${v.extra}, the number of unshared cookies.`,v,v.extra);
        })],'cookies remainder division python learn interpreter sharing basic')
  ];
}
if(typeof module!=='undefined')module.exports=makePathLabs;
