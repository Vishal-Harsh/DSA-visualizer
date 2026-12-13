'use strict';
// Teaching copy follows the displayed solution. These changes apply to
// authored prose and examples only, never the learner's input or notebook.
const PythonStudy=(()=>{
  const cache=new WeakMap();
  // The sheet includes language theory. Keep the original facts in those
  // lessons while presenting the practice problem in the selected language.
  function theory(s,id){
    if(id==='cpp')return s
      .replace('try the count in Java','try the count in Python')
      .replace('addition in Java','addition in Python')
      .replace('Java code counts pieces','Python code counts pieces');
    if(id==='python')return s
      .replace('we plan a cookie share in Python terms and follow it in Java','we follow a cookie share in Python')
      .replace('each = cookies / friends with int inputs','each = cookies // friends');
    if(id==='java')return s
      .replace('Track a Java variable','Track a Python variable')
      .replace('In this original Java exercise','In this Python version of the Java exercise')
      .replace('Its type tells Java what kind of value the variable can hold. We use int for these small whole-number counts.',
        'In Python, total = seeds gives the starting count another name. Java also asks you to declare a type, such as int for this whole number.')
      .replace('Create an int variable called total and copy seeds into it.', 'Set total = seeds to give the starting count a second name.')
      .replace('int total = seeds','total = seeds');
  }

  const terms={
    'Java conditional operator':['Conditional expression','In first if test else second, Python checks test. It picks first if the test passes and second otherwise.'],
    'Java choice':['Choosing a space',"The expression '' if col == 1 else ' ' puts nothing before the first label and a gap before each later label."],
    'Nested choice':['Nested choice','The first if checks the left bank. The second checks the right bank. The last else supplies a space between them.'],
    'Cast':['ord and chr',"ord('A') gives 65. chr(65) takes you back to the letter A."],
    'char':['One character','A letter such as A is a string with one character in Python.'],
    'String':['String','A piece of text. Python print can display numbers and spaces in the same row.'],
    'Integer division':['Floor division','The // operator divides and rounds down. For example, 17 // 2 gives 8.'],
    'Boolean':['Boolean','A value with two possibilities, True and False. Python calls this type bool.'],
    'Line break':['Line break',"A move to the start of the next line. Use print(value, end='') to stay on this line and print() to finish it."],
    'Pass by value':['Local names','Inside the function, a and b refer to two integers. Giving either name a new value leaves the caller’s numbers unchanged.']
  };
  function term([word,meaning],lab){
    if(word==='Conditional operator')return terms['Java conditional operator'];
    if(word==='Cast to char'||word==='char cast')return terms.Cast;
    if(word==='String'&&lab.collection!=='pattern')return ['String','A sequence of characters treated as one value. Each English letter here is a one-character string.'];
    if(word==='long')return ['int','A whole number. Python can grow its integer storage as needed. Even 15 factorial fits easily.'];
    if(word==='Boolean'&&lab.collection==='digits')return [word,prose(meaning,lab)];
    if(Object.hasOwn(terms,word))return terms[word];
    return [prose(word,lab),prose(meaning,lab)];
  }
  function pattern(s){
    return s
      .replace(/System\.out\.print\(([^)]+)\)/g,"print($1, end='')")
      .replace('System.out.println()','print()')
      .replace(/(col <= n - row|col < row) \? ' ' : '\*'/,"' ' if $1 else '*'")
      .replace("(row + col) % 2 == 0 ? 'R' : 'B'","'R' if (row + col) % 2 == 0 else 'B'")
      .replace('col == 1 ? "" : " "',"'' if col == 1 else ' '")
      .replace("(char) ('A' +","chr(ord('A') +")
      .replace('A cast to char','chr(67)')
      .replace('The cast turns','The chr function turns')
      .replace('Why can we add a number to A?', "Why can we add a number to ord('A')?")
      .replace('Java uses a numeric code for each character.', "Use ord('A') to find the number for A.")
      .replace('Java adds the steps to the number for A.', "Python adds the steps to ord('A'), the number for A.")
      .replace('casting the result to char','using chr on that sum')
      .replace(/to (?:a )?(?:Java )?char\b/g,'to a letter with chr')
      .replace('a Java character','a letter with chr')
      .replace('The Java symbol ||','The Python word or')
      .replace('Dividing before multiplying can lose a fraction in Java.', 'Using // before multiplying can discard part of an odd number.')
      .replace('fit in a fixed amount of space for Java int values','use a fixed number of variables for these picture sizes')
      .replace('(row - 1) * row / 2','(row - 1) * row // 2');
  }
  function early(s){
    return s
      .replace('Java uses int for whole numbers in a fixed range.', 'In Python a whole number has type int.')
      .replace('Java copies the value of a into best.', 'both names refer to the same number.')
      .replace('With fixed-size Java integers', 'For the counts used here')
      .replace('Multiply before dividing so Java does not drop part of an odd number.', 'Multiply before using // so rounding down does not lose part of an odd number.')
      .replace('A Java int array holds a whole number in each slot.', 'This Python list holds a whole number in each slot.')
      .replace('For the allowed inputs, the reverse fits in a Java int.', 'The reverse stays a whole number.')
      .replace('Every reversed answer here fits in a Java int.', 'Python can hold these larger results in an int.')
      .replace('Java drops the fractional part of 40.7.', 'The // operator rounds 40.7 down to 40.')
      .replace('left = left / 10', 'left = left // 10')
      .replace('Dividing a positive Java int by 10 and keeping the whole part', 'Using // 10 on a positive integer')
      .replace('/=','//=')
      .replace(/(\w+)\+\+/g,'$1 += 1')
      .replace('--','-= 1');
  }
  // Numeric limits, data structures and output conventions that differ
  // between the two languages. Keep explicit problem constraints intact.
  function workshop(s){
    return s
      .replace('Java integer division drops the fraction', 'Using // 2 rounds the result down')
      .replace('a Java collection called a HashSet', 'a Python set')
      .replace('Create an empty HashSet<Integer>. A set keeps just one copy of each value. Integer lets the collection hold whole numbers.',
        'Create an empty set with set(). It keeps just one copy of each visitor ID.')
      .replace('HashSet', 'set')
      .replace('collections.Counter in Java', 'collections.Counter')
      .replace('bisect_right search in Java', 'bisect_right search')
      .replace('Java’s HashMap','a dictionary')
      .replace('HashMap','dictionary')
      .replace('one Java char.', 'a one-character string.')
      .replace('one temporary char.', 'one temporary letter.')
      .replace('Java’s substring leaves out its second endpoint.', 'A Python slice leaves out its second endpoint.')
      .replace('Thirteen times 12! exceeds the maximum value of an int but fits in a long.', 'Thirteen times 12! is 6,227,020,800. Python integers can hold this value.')
      .replace('a 64-bit Java long', 'a whole number')
      .replace('Keep the product in a long throughout.', 'Every product is a whole number.')
      .replace(' An int can also overflow starting at 13!, so use long.', '')
      .replace('Multiplying two large int values can wrap around to a wrong value. Convert mid to a long before multiplying.',
        'Keep mid as an integer when squaring it. Decimal calculations can lose precision for large numbers.')
      .replace('Use long for totals, then reduce only the final time.', 'Keep full totals and reduce only the final time.')
      .replace('Java’s array sort', 'Python’s list sort')
      .replace('the smallest or largest possible int', 'a value below or above the allowed input range')
      .replace('The code uses long for counts that fit in 64 bits. Very large counts need BigInteger.', 'The player uses examples with counts that fit in 64 bits. Python integers can grow larger.')
      .replace('Use long for large travel times.', 'Keep travel times as whole numbers.')
      .replace('Use a long for the totals because many larger pieces can add up.', 'Keep the totals as integers because many larger pieces can add up.')
      .replace('Use long to hold large sums without wrapping around.', 'Python integers grow to hold large sums.')
      .replace('Using p × p <= n on very large inputs can overflow an int. The equivalent p <= n / p avoids that risk for positive integers.',
        'For positive integers, p <= n // p works like p * p <= n. Include equality so you catch a perfect square.')
      .replace('A Java int stores 32 of these digits.', 'This example looks at 32 of these digits.')
      .replace('In a Java int, 111 has a zero just to its left.', 'Read the unused position just left of 111 as zero.')
      .replace('Java passes numbers by value, so return the two final values to show the swap.', 'The names change inside solve. Return both final values so the caller can see the swap.')
      .replace('Keep sizes as negative integers because −2147483648 fits in a Java int but positive 2147483648 does not.',
        'Use negative sizes to stay inside the required 32-bit limits, which include −2147483648 and stop at 2147483647.')
      .replace('Negating the most negative int overflows.', 'Negating −2147483648 gives a value outside the required range.')
      .replace('for Java int.', 'for these 32-bit inputs.')
      .replace('Java arrays have a fixed length when created.', 'Counting first lets us create a list with exactly one place per node.')
      .replace('carry 17 / 10', 'carry 17 // 10')
      .replace('number N / 2 + 1 using whole-number division', 'number N // 2 + 1 using whole-number division')
      .replace('3 × (row / 3) and 3 × (column / 3)', '3 * (row // 3) and 3 * (column // 3)')
      .replace('Converting each whole number to int can overflow.', 'Converting the entire list to a number would lose the benefit of working digit by digit.')
      .replace('Double using 2L in Java. Doubling a large int without widening it can wrap around and give the wrong comparison.',
        'Compare with twice the right value. Dividing the left value first with // could lose a fraction and change the answer.')
      .replace('Use long numbers before multiplying. A square such as 100000 × 100000 is too large for a Java int.',
        'Keep the arithmetic in whole numbers. Even a large square such as 100000 × 100000 fits in a Python int.')
      .replace('Like the sheet’s 64-bit result, this Java method assumes the answer fits in a long.',
        'The sheet and player assume the answer fits in 64 bits.')
      .replace('Non-negative Java integers use at most 31 value bits.', 'The allowed numbers use at most 31 value bits.')
      .replace('the Java int range', 'the signed 32-bit range')
      .replace('A Java int runs from', 'The required range runs from')
      .replace('below the smallest int.', 'below the allowed 32-bit minimum.')
      .replace('Use a wider long for the calculation. If the signed result crosses an int limit, return that limit immediately.',
        'Keep the whole number as you read each digit. If the result crosses a 32-bit limit, return that limit immediately.')
      .replace('An int may overflow before a range check. Use long for the next digit and check after every addition.',
        'Python integers can exceed the required range. Check the 32-bit limits after every addition.');
  }
  function prose(s,lab){
    if(typeof s!=='string')return s;
    const specific=theory(s,lab.id);
    if(specific!==undefined)return specific;
    if(s.endsWith('in Java, Python and C++.'))return s;
    const adapted=lab.collection==='workshop'?workshop(s):lab.collection==='pattern'?pattern(early(s)):early(s);
    const text=adapted.replaceAll('Math.','').replaceAll('||','or').replaceAll('&&','and')
      .replace('Java method','Python function').replace('the method solve','the function solve')
      .replace(/\bMethod\b/g,'Function').replace(/\bmethod\b/g,'function');
    return Language.text(text,lab);
  }
  function task(lab){
    return Language.python()?prose(lab.task,lab):lab.task;
  }
  function lesson(lab){
    if(cache.has(lab))return cache.get(lab);
    const translate=x=>Array.isArray(x)?x.map(translate):prose(x,lab);
    const notes=Object.fromEntries(Object.entries(lab.notes).map(([key,v])=>[key,key==='words'?v.map(pair=>term(pair,lab)):translate(v)]));
    const aliases=lab.problem?.python?.names||{};
    const variable=key=>Object.hasOwn(aliases,key)?aliases[key]:key;
    const examples=lab.examples.map(e=>({...e,input:Language.text(e.input,lab),output:Language.text(e.output,lab),why:translate(e.why)}));
    if(lab.collection==='workshop'){
      const [word,meaning]=notes.words[0];
      notes.viva[0]=['What does “'+word+'” mean here?',meaning];
      notes.bridge[0][1]=variable(lab.notes.bridge[0][1]);
      notes.bridge[1][1]='solve('+lab.problem.params.map(([key])=>variable(key)).join(', ')+')';
      if(lab.problem.params.some(([,type])=>type==='Node'||type==='Tree')){
        notes.quiz[1][0]='For '+examples.at(-1).input+', what output does the visualizer show?';
      }
    }
    const methods=lab.methods.map(m=>{
      const py=Language.method(lab,m);
      return {...py,idea:translate(m.idea),time:translate(m.time),space:translate(m.space)};
    });
    const problem=lab.problem?{...lab.problem,approaches:translate(lab.problem.approaches)}:undefined;
    const result={...lab,task:task(lab),notes,methods,examples,problem};
    cache.set(lab,result);
    return result;
  }
  return {task,lesson};
})();
