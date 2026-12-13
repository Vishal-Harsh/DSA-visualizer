'use strict';
function makeDigitLabs({article,program}){
  const notes=typeof module!=='undefined'?require('./digit-notes.js'):DigitNotes;
  const rules=[
    ['digits','Count all Digits of a Number','count-all-digits-of-a-number','CountDigits',
      'How many digits are written on the parcel label? Count every position, including a zero in the middle. The number 0 has one digit.',
      'How many stamps are here?','Stamp count',
      [[{n:4027},4,'The four stamps are 4, 0, 2 and 7.','Example'],[{n:0},1,'Zero is written with one digit.','Zero'],[{n:7},1,'A single nonzero digit takes one step.','Single'],[{n:5000},4,'The three zeros still take up places.','Maximum']],
      'You can turn n into text and count its characters. Dividing by 10 instead removes one digit per step, so we can count them without making any text. Handle zero before the loop.'],
    ['odd','Count number of odd digits in a number','count-number-of-odd-digits-in-a-number','OddDigits',
      'Count the ladybugs carrying an odd digit. The odd digits are 1, 3, 5, 7 and 9. Count repeated ones separately.',
      'Which spots have odd numbers?','Odd digits',
      [[{n:1307},3,'The digits 1, 3 and 7 count. Zero is even.','Example'],[{n:0},0,'There is no odd digit in zero.','Zero'],[{n:2468},0,'All digits are even.','All even'],[{n:3333},4,'Each of the four 3s counts.','Repeated']],
      'A first idea is to read a text copy one character at a time. We can inspect the last digit directly with % 10. Count it only when it leaves 1 after division by 2, then remove it from the number.'],
    ['reverse','Reverse a number','reverse-a-number','ReverseNumber',
      'Take the last coach each time and add it to the right end of a new train. Return the reversed number. Zeros at the beginning disappear.',
      'Can we reverse this train?','Reversed number',
      [[{n:1204},4021,'Take 4, 0, 2 and 1 in that order.','Example'],[{n:0},0,'The reverse of zero is zero.','Zero'],[{n:1200},21,'The two trailing zeros become leading zeros and disappear.','Ends in 00'],[{n:4099},9904,'An internal zero keeps its position value.','Middle zero']],
      'One option is to copy the digits to text, reverse the text and convert back. Instead, grow a number one digit at a time. Multiplying by ten opens a new place on the right, ready for the digit.'],
    ['palin','Palindrome Number','palindrome-number','Palindrome',
      'A palindrome reads the same in both directions. Return true if the lantern number matches its reflection and false otherwise.',
      'Will the reflection match?','Mirror check',
      [[{n:1221},true,'Reading 1221 backwards gives the same number.','Example'],[{n:0},true,'Zero matches itself.','Zero'],[{n:120},false,'Reversing gives 21, which differs from 120.','Ends in 0'],[{n:101},true,'The middle zero stays in the middle.','Middle zero']],
      'You could compare opposite ends of a text copy. Instead, reverse a working copy with arithmetic and keep the input unchanged for the comparison. For the allowed inputs, the reverse fits in a Java int.'],
    ['largest','Return the Largest Digit in a Number','return-the-largest-digit-in-a-number','LargestDigit',
      'Find the largest digit painted on any surfboard. Return that digit, even if it appears more than once.',
      'Which board has the top digit?','Largest digit',
      [[{n:3816},8,'Eight is larger than 3, 1 and 6.','Example'],[{n:0},0,'The only digit is 0.','Zero'],[{n:2992},9,'Both 9s tie for the largest value.','Tie'],[{n:5000},5,'Keep checking through all the zeros.','Maximum']],
      'Saving all digits and sorting them puts the largest last, but that requires storage and extra comparisons. One running best digit is enough. After each check it is the largest seen so far.']
  ];
  return rules.map(([id,title,slug,java,task,opening,diagram,examples,idea])=>{
    const count=id==='digits',odd=id==='odd',palin=id==='palin',largest=id==='largest';
    const key=largest?'best':count||odd?'count':'rev';
    const body=[],line={};
    const add=(event,code,why)=>{line[event]=body.length+3;body.push([code,why])};
    add('copy','int left = n; // Work on a copy','Store a copy in left. Keep n unchanged while we remove digits from left.');
    add('init','int '+key+' = 0;',largest?'Digits cannot be negative. Zero is a safe starting candidate.':key==='rev'?'Begin with a reversed value of zero. We have not moved any digits yet.':'Begin at zero before counting any digits.');
    if(count){
      add('zero','if (n == 0) {','Zero would fail the loop test immediately. Handle the single written digit 0 here.');
      add('special','  return 1;','Stop and report one digit for the number zero.');
      add('close','}','Nonzero numbers continue below.');
    }
    add('check','while (left > 0) {','Repeat while a positive part of the original number remains. Test again after every division.');
    if(odd)add('test','  if ((left % 10) % 2 != 0) {','The remainder left % 10 is the last digit. Its remainder after division by 2 is nonzero precisely for odd digits.');
    if(odd||count)add('take',(odd?'    ':'  ')+'count++;',odd?'This digit is odd. Increase count by one.':'There is at least one digit left. Increase count by one before removing it.');
    else if(largest)add('take','  best = Math.max(best, left % 10);','The larger of best and the last digit becomes the new best. If the two are equal, the value stays the same.');
    else add('take','  rev = rev * 10 + left % 10;','Multiply the old reverse by 10 and add the last digit from left. This puts that digit on the right. For inputs up to 5000 the result stays below 10000.');
    if(odd)add('after','  }','Rejoin the path taken for even digits. Both paths must shorten left.');
    add('drop','  left /= 10; // Remove one digit','This is short for left = left / 10. Division of nonnegative integers discards the fractional part, dropping the last digit.');
    add('loop','}','Repeat the while test with the shorter number.');
    add('end',palin?'return n == rev;':'return '+key+';',palin?'Double equals compares two values. The result is true only if the original and the reverse match.':'Give back the final value of '+key+'.');
    const primary=program('decimal',diagram,idea,
      'O(d) time, where d is the number of decimal digits. Each pass removes one digit and does a fixed amount of work. Zero takes a single check.',
      'O(1) extra space. The method only keeps a working number and one result, regardless of how many digits it reads.',
      [java,palin?'boolean':'int','int n'],body,(v,record)=>{
        v.left=null;v[key]=null;
        let index=0,digit=null;
        function step(event,phase,actor,speech,note,result){
          record(line[event]??2,phase,actor,speech,note,v,result,{digit,index});
        }
        step('open','start','kit',opening,`Read ${v.n} as a whole number.`);
        v.left=v.n;
        step('copy','start','prof','Save the original.',`Copy ${v.n} into left.`);
        v[key]=0;
        step('init','start','pip','Start at zero.',`Set ${key} to 0 before reading any digits.`);
        if(count){
          step('zero','zero','pip','What if the label says 0?',`${v.n} == 0 is ${v.n===0}, so ${v.n?'continue to the loop':'use the special answer'}.`);
          if(!v.n){
            step('special','end','prof','Zero is one written digit.', 'Return 1 for the label 0.',1);
            return;
          }
        }
        for(;;){
          digit=v.left?v.left%10:null;
          step('check','check','kit','Anything left to read?',`${v.left} > 0 is ${v.left>0} — ${v.left?'take the rightmost digit':'stop the loop'}.`);
          if(!v.left)break;
          if(odd)step('test','test','pip',digit%2?'An odd visitor!':'That one is even.',`${digit} % 2 is ${digit%2}, so ${digit%2?'count this digit':'keep count unchanged'}.`);
          if(count||odd){
            if(count||digit%2){
              v.count++;
              step('take','take','kit',count?'One more stamp!':'Count this ladybug!',`Include ${digit} and increase count to ${v.count}.`);
            }
          }else if(largest){
            const old=v.best;
            v.best=Math.max(old,digit);
            step('take','take','prof',digit>old?'A higher number!':'Keep the best number.',`Compare ${old} with ${digit} and keep ${v.best}.`);
          }else{
            const old=v.rev;
            v.rev=old*10+digit;
            step('take','take','kit',old===0&&digit===0?'A leading zero disappears.':palin?'Build the reflection.':'Join the next coach.',`${old} × 10 + ${digit} makes ${v.rev}.`);
          }
          const old=v.left;
          v.left=Math.trunc(v.left/10);index++;
          step('drop','drop','prof','Remove the digit we read.',`Divide ${old} by 10 and keep the whole part, ${v.left}.`);
        }
        const answer=palin?v.rev===v.n:v[key];
        step('end','end','pip',palin?(answer?'They match!':'A different reflection!'):'Every digit checked.',
          palin?`Return ${answer} because ${v.n} ${answer?'matches':'differs from'} ${v.rev}.`:`Return ${answer}, the final value of ${key}.`,answer);
      });
    const result=article(id,title,slug,task,diagram,[['n','Whole number',0,5000]],examples,[primary],title+' decimal maths remainder '+diagram);
    return {...result,notes:notes[id],group:'Basic Maths',collection:'digits',guided:false,
      level:id==='reverse'?'Medium':'Easy',url:'https://takeuforward.org/practice/dsa/'+slug};
  });
}
if(typeof module!=='undefined')module.exports=makeDigitLabs;
