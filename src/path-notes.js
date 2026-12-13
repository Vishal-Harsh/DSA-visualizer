const PathNotes = {
  debug: {
    intro: 'Kit has four different flags for the festival. Can there really be zero ways to hang them? A dry run means following a program with pencil and paper. It lets us catch the first step where the numbers stop making sense.',
    analogy: 'Put a red flag on a string. A blue flag can go to its left or right. Each of those two lines has three places for a yellow flag, including the gap in the middle. That gives 2 × 3 = 6 orders. Pull out yellow and you can always tell which line and gap you used.',
    think: [
      'Choose n different flags, from 0 to 5. Count two lines as different when the colours appear in a different order.',
      'Start with one empty line. There is exactly one way to arrange no flags, so set ways to 1. The first flag has number i = 1.',
      'Ask whether i is at most n. If it is larger, every flag is already on the line. Return ways.',
      'There are i places to insert flag i into each order of the first i − 1 flags. Multiply ways by i, then increase i by 1 and check again.',
      'Trace four flags. The running counts after each flag are 1, 2, 6 and 24. Starting at 0 would give 0, 0, 0 and 0.',
      'Test the fix with no flags, one flag and four flags. You should get 1, 1 and 24 respectively.'
    ],
    patterns: [
      'If a program runs but gives the wrong number, try the smallest input you can check by hand. Compare each saved value with your prediction.',
      'When all items are different and every possible order counts, ask how many gaps the next item could fill. The answer grows by multiplication.'
    ],
    mistakes: [
      'Starting ways at 0 makes every later product zero. Test n = 0 to isolate this bug. The loop never runs, so the wrong answer comes straight from the starting value. Change it to 1.',
      'Stopping when i reaches n leaves out the last flag. Trace n = 2 and check that the loop multiplies by 2 before it stops.'
    ],
    words: [
      ['Dry run', 'Following instructions by hand and writing down each change in value.'],
      ['Trace table', 'A record of a dry run with one row for each step and a column for each value you track.'],
      ['Edge case', 'An input at or near a limit, such as an empty line or the maximum of five flags.'],
      ['Bug', 'A mistake in a program. A logic bug can give a wrong answer even if the program runs.'],
      ['Debugging', 'Finding the cause of a bug, fixing it and checking the fix on several inputs.'],
      ['Initialisation', 'Giving a variable its first value. Start a running product at 1 because multiplying by 1 preserves a number.'],
      ['Factorial', 'The product of the whole numbers from 1 through n, written n!. The empty product 0! is 1.'],
      ['Permutation', 'One ordering of the items. Red followed by blue and blue followed by red are two permutations.']
    ],
    exam: 'A dry run traces the values of variables on a chosen input. To debug a factorial calculation, compare the trace with a known answer. For n = 0 the loop is skipped, so a result of 0 reveals the wrong initial value. Set ways to 1, multiply by each number from 1 to n and test again. The results for 0! and 4! are 1 and 24.',
    viva: [
      ['Why multiply by the number of gaps?', 'Every old order creates one new order for each gap. With two old orders and three gaps per order, there are six new orders.'],
      ['How can you tell a wrong starting value from a skipped last step?', 'Try zero flags first. If this fails, inspect the starting value. If zero passes but two flags give 1, check whether the step for i = 2 ran.']
    ],
    quiz: [
      ['Kit has three flags in a line. How many slots can the fourth flag fill?', ['2', '3', '4'], 2, 'Count before the first flag, the two gaps between flags and after the last flag. Each of the six old orders gives four new ones.'],
      ['Which input checks the starting value without entering the loop?', ['0', '1', '5'], 0, 'The first test is 1 ≤ n. Only n = 0 makes this false before any multiplication.'],
      ['A trace starts ways at 0. What is ways after multiplying by 1, 2 and 3?', ['6', '0', '3'], 1, 'The first product is 0 × 1 = 0. Multiplying that by 2 and then by 3 keeps it at 0. Starting at 1 fixes the bug.']
    ],
    pseudo: [
      'Read the number of flags n.',
      'Set ways to 1 and the first flag number i to 1.',
      'Check whether i is at most n.',
      'If yes, multiply ways by i.',
      'After multiplying, increase i by 1 and go back to the check.',
      'If the check says no, return ways.'
    ],
    bridge: [
      ['the number of different flags', 'n'],
      ['one way to leave the line empty', 'ways = 1'],
      ['the number of the next flag', 'i'],
      ['choosing a slot in each old order', 'ways *= i, multiplying the count by i'],
      ['moving to the following flag', 'i++']
    ]
  },
  path: {
    intro: 'A programming language gives you a way to write a plan for a computer. Choose one that fits your goal, your class and the tools you can use. Here we practise Java. Kit’s first challenge is to tell whether every sock can have a partner.',
    analogy: 'Picture a washing line with seven identical socks. Clip two together, then two more, then two more. One hangs alone. You could tell a friend how to make those pairs in any language. The rule for spotting a spare sock stays the same.',
    think: [
      'Take a count n from 0 to 9. Only the count matters because any two socks make a pair.',
      'Ask a yes or no question. Can we use every sock in a pair?',
      'Find what is left after making pairs. In Java, n % 2 gives the remainder after division by 2. Store it in spare.',
      'Return true when spare equals 0. Seven socks leave 1, so the answer is false. Zero socks leave none, so the answer is true.'
    ],
    patterns: [
      'If a task asks whether items divide into equal groups with nothing left, check whether the remainder is zero.',
      'When choosing a learning path, check the course language and available feedback. Practise tracing, writing and testing small programs in that language.'
    ],
    mistakes: [
      'Counting pairs alone can hide a spare sock. Six and seven socks both make three full pairs. Look at n % 2 to tell them apart.',
      'A single equals sign stores a value in Java. Use two equals signs in spare == 0 to ask a question and get true or false.'
    ],
    words: [
      ['Programming language', 'A set of words, symbols and rules for writing instructions a computer can carry out.'],
      ['Syntax', 'The rules for writing an instruction correctly in a particular language.'],
      ['Algorithm', 'The steps that solve a problem. You can plan them before you choose how to write them.'],
      ['Remainder', 'What is left after making as many whole groups as possible. The % symbol finds it in Java.'],
      ['Even and odd', 'An even whole number divides into pairs with nothing left. An odd one leaves one spare.'],
      ['Boolean', 'A value with two possibilities, true and false. Java writes the type as boolean.']
    ],
    exam: 'A programming language expresses an algorithm using a set of writing rules. Choose a language based on the task, course requirements and support available for practice. To check whether a count is even in Java, find the remainder after division by 2 and return whether it equals 0. The same mathematical test works across languages.',
    viva: [
      ['Why practise one language first?', 'Familiar writing rules leave more attention for solving the problem. Once you can explain and test the steps, you can translate them into another language.'],
      ['Would this test work if each sock had to match a colour?', 'An even total alone would be insufficient. One green and one blue sock make an even count with no matching pair. Check each colour separately.']
    ],
    quiz: [
      ['What does the method return for seven socks?', ['3', 'false', 'true'], 1, 'Three pairs use six socks. One is left, so the test spare == 0 gives false.'],
      ['Kit has no socks. What is the value of spare?', ['0', '1', '2'], 0, 'Zero socks make zero pairs and leave zero spare. Dividing zero by 2 is allowed.'],
      ['If you change the programming language, which part of this plan still works?', ['Use the same file ending', 'Keep every line of Java', 'Check for zero socks left after pairing'], 2, 'The question about pairs is mathematical. File names and rules for writing the program can change with the language.']
    ],
    pseudo: [
      'Read the number of socks n.',
      'Keep the remainder after dividing n by 2 in spare.',
      'Return true if spare equals 0, otherwise return false.'
    ],
    bridge: [
      ['all the socks on the washing line', 'n'],
      ['the sock count left after pairing', 'spare = n % 2'],
      ['checking that every sock has a partner', 'spare == 0']
    ]
  },
  cpp: {
    intro: 'To try C++, you need a place to write a source file and tools to turn it into a program you can run. A simple first test is adding two counts. In Kit’s workshop we follow that addition in Java, the language used for practice here.',
    analogy: 'Kit writes a plan for a robot. The workshop translates the plan into labelled parts, then packs the parts together so the robot can run. This is a model of compiling and linking. For the addition exercise, help Kit count the pieces that go into one robot.',
    think: [
      'Read the two labels. The kit contains 1 to 4 body parts and 0 to 4 arm parts. Each label counts separate pieces.',
      'Decide what the robot must report. We want the total number of pieces, so combine both counts with addition.',
      'Store body + arms in the whole-number variable pieces. With 2 body parts and 2 arm parts, pieces becomes 4.',
      'Return pieces. Test a kit with 1 body part and no arms. The answer should still include that one body part.'
    ],
    patterns: [
      'If you cannot get a first program to run, check the file type, selected language and build messages. A small addition with a known answer is a useful starting test.',
      'When two labels count separate groups and you need the total, add them. Check that no part appears in both groups.'
    ],
    mistakes: [
      'An editor can save text without building a program. Install a C++ compiler and build tools or choose an online C++ environment that provides them.',
      'A previous program may still run after a failed build. Save your changes, fix the first reported error and build again before testing the new answer.'
    ],
    words: [
      ['C++', 'A programming language often used for software that needs close control over speed and memory.'],
      ['Source file', 'A text file with the instructions you write. A common file ending for C++ is .cpp.'],
      ['Editor', 'A tool for writing and saving source files. An IDE, or integrated development environment, brings editing and other tools together.'],
      ['Compiler', 'A tool that checks source code and translates it into another form. A C++ compiler can produce a file of machine instructions.'],
      ['Linker', 'A tool that joins translated pieces and any required library code into a program. A library provides code you can reuse.'],
      ['Build', 'Turn source files into a program, usually by compiling and linking.'],
      ['Executable', 'A file the operating system can start as a program.'],
      ['Run', 'Start the built program so it can carry out its instructions.']
    ],
    exam: 'A typical C++ setup includes an editor, a compiler and a linker. Save the source in a .cpp file, build it, read any errors and run the executable after a successful build. Check the output against a known example. Adding two body parts and two arm parts should give four pieces.',
    viva: [
      ['How does the usual Java build differ?', 'A Java compiler produces bytecode, instructions for the Java Virtual Machine. That machine runs the bytecode. A typical C++ build produces an executable for the chosen system.'],
      ['Can a program build successfully and still count the wrong number of pieces?', 'Yes. The tools can accept subtraction even when the task needs addition. Test two body parts and one arm part. The total must be three.']
    ],
    quiz: [
      ['Which file would you usually open to edit the C++ source?', ['Robot.cpp', 'Robot.exe', 'Robot.class'], 0, 'The .cpp file holds the source. An .exe file can run on Windows, and a .class file usually contains Java bytecode.'],
      ['What does the linker do in a typical C++ build?', ['Counts the parts in Kit’s box', 'Combines translated pieces into a program', 'Chooses new names for the labels'], 1, 'The linker joins compiled pieces and connects them to code they need. The running program does the counting.'],
      ['The robot receives body = 3 and arms = 0. What should it return?', ['0', '30', '3'], 2, 'Adding zero to three keeps the three body parts. This test catches a program that returns only the arm count.']
    ],
    pseudo: [
      'Read body and arms from the two labels.',
      'Add body and arms and store the result in pieces.',
      'Return pieces.'
    ],
    bridge: [
      ['the body parts label', 'body, a whole-number count'],
      ['the arm parts label', 'arms, which can be zero'],
      ['combining the counts', 'pieces = body + arms'],
      ['the robot reporting its count', 'return pieces']
    ]
  },
  java: {
    intro: 'In this original Java exercise, Kit needs to remember how many seeds are in a tray. A variable gives a value a name. Its type tells Java what kind of value the variable can hold. We use int for these small whole-number counts.',
    analogy: 'Imagine a reusable label on a seed tray. Kit copies the starting count onto the label. After adding seeds, Kit erases the old total and writes a new one. The original packet still shows its starting count.',
    think: [
      'Read seeds, the 0 to 6 seeds already in the tray, and more, the 0 to 3 seeds Kit plans to add.',
      'Create an int variable called total and copy seeds into it. With 3 seeds, both seeds and total now hold 3.',
      'Add more to the current total. The instruction total += more stores the new answer back in total. Adding 2 changes total to 5.',
      'Return total. Check that seeds still holds 3 and more still holds 2. Only total changed during the addition.'
    ],
    patterns: [
      'If a question gives a starting amount and asks for a final count after a change, copy the starting amount into a running total first.',
      'Look at the kind of answer before choosing a Java type. “How many seeds?” calls for a whole number. “Is the tray empty?” calls for true or false.'
    ],
    mistakes: [
      'Starting total at 0 loses the seeds already in the tray. Initialise it from seeds before adding more.',
      'Writing total = more replaces the saved count. Use total += more to keep the old count and add to it.'
    ],
    words: [
      ['Java', 'A programming language whose programs commonly run on the Java Virtual Machine, or JVM.'],
      ['JDK', 'Java Development Kit. It supplies tools for compiling and running Java programs.'],
      ['Class', 'A named container in Java that can group data and methods.'],
      ['Method', 'A named set of instructions. In this exercise the method solve receives two counts and gives one back.'],
      ['Parameter', 'A name a method uses for an input. Here seeds and more are parameters.'],
      ['Type', 'The kind of value a variable can store. Java checks types before the program runs.'],
      ['int', 'A Java type for whole numbers from −2,147,483,648 to 2,147,483,647.'],
      ['Declaration', 'Introducing a variable by giving its type and name. The words int total declare a count named total.'],
      ['Assignment', 'Storing a value in a variable. The expression total += more means total = total + more for these int counts.']
    ],
    exam: 'Java checks the types of variables at compile time, when it translates the source code. An int variable stores a whole number in a fixed range. Declare total and initialise it with seeds, then add more using total += more. Returning total gives the new count while both input values stay unchanged.',
    viva: [
      ['Why does changing total leave seeds alone?', 'An int assignment copies the number. After the copy, seeds and total hold separate values. Updating total changes only its own value.'],
      ['What happens if you try to put true into an int variable?', 'Java reports a type error before the program runs. A value such as true belongs in a boolean variable.']
    ],
    quiz: [
      ['Which Java type fits Kit’s small whole-number seed count?', ['boolean', 'int', 'char'], 1, 'An int holds a whole number. A boolean holds true or false. A char represents a single unit of text.'],
      ['Kit starts with 3 seeds and adds 2. What does seeds hold after total changes?', ['5', '2', '3'], 2, 'The first assignment copies 3 into total. Adding 2 writes 5 only to total, so seeds stays 3.'],
      ['What does total += more do?', ['Adds more to total and saves the sum', 'Replaces total with more', 'Adds total to more and changes more'], 0, 'The name on the left receives the new value. With total = 4 and more = 0, the new total stays 4.']
    ],
    pseudo: [
      'Read the starting count seeds and the extra count more.',
      'Copy seeds into total.',
      'Increase total by more.',
      'Return the updated total.'
    ],
    bridge: [
      ['seeds already in the tray', 'seeds, the starting count'],
      ['the first number on the label', 'int total = seeds'],
      ['putting more seeds into the tray', 'total += more'],
      ['reading the final label', 'return total']
    ]
  },
  python: {
    intro: 'Python uses indentation, the spaces at the start of a line, to show which instructions belong together. You can give a number a name without first writing its type. In this original exercise we plan a cookie share in Python terms and follow it in Java.',
    analogy: 'Kit gives one whole cookie to each friend in turn. Eight cookies and three friends allow two full rounds. Two cookies stay on the plate because another round would need three. The task asks what is on the plate.',
    think: [
      'Read cookies from 0 to 12 and friends from 1 to 4. Every friend must get the same number of whole cookies.',
      'Count full rounds. For these nonnegative counts, Python uses cookies // friends and Java uses cookies / friends with int inputs. Store the share per friend in each.',
      'Count the leftover cookies with cookies % friends. Store this number in extra. In both languages 8 % 3 gives 2.',
      'Check the share. Three friends with two each use six cookies. Six plus the two left over makes the original eight.',
      'Return extra. Try 7 cookies and 3 friends as well. Now each is 2 and extra is 1, so you can tell which value you returned.'
    ],
    patterns: [
      'Words like “each” or “full rounds” point to whole-number division. Words like “left over” or “unused” point to the remainder.',
      'Check a sharing answer by multiplying the share by the number of friends and adding the leftovers. The result must equal the starting count.'
    ],
    mistakes: [
      'In Python, / can give a fractional answer. Use // to count full rounds for these positive group sizes. Java / already drops the fraction when both inputs are int.',
      'The example with 8 cookies hides a mix-up because each and extra are both 2. Test 7 cookies with 3 friends, then check that the returned answer is 1.'
    ],
    words: [
      ['Python', 'A programming language that groups instructions using indentation. Python source files often end in .py.'],
      ['Interpreter', 'Software that runs a program. A Python interpreter can run a saved file or instructions typed one at a time.'],
      ['Indentation', 'Spaces at the start of a line. Lines in the same Python block, such as the body of a loop, align with each other.'],
      ['Variable', 'A name for a value. Python lets you assign a number to a name without declaring its type first. The value still has a type.'],
      ['Whole-number share', 'The number each friend gets when we use only complete rounds. This is the quotient for these counts.'],
      ['Floor division', 'Python’s // divides and rounds down to a whole number. For 7 // 3 the result is 2.'],
      ['Remainder', 'The whole cookies left after equal sharing. For these nonnegative inputs, % gives the same remainder in Python and Java.']
    ],
    exam: 'Python groups instructions using indentation and lets names refer to values without a prior type declaration. For nonnegative cookie counts and a positive number of friends, Python // gives the same whole share as Java / on int values. Both use % for the leftovers. With seven cookies and three friends, each gets two and one remains.',
    viva: [
      ['Why do we require at least one friend?', 'Both division and remainder need a nonzero group size. With zero friends these operations would fail, even if there were no cookies.'],
      ['Can the leftover count equal the number of friends?', 'No. If at least that many cookies remained, Kit could give everyone another cookie. The remainder must be smaller than the number of friends.']
    ],
    quiz: [
      ['Which Python expression counts full rounds for 8 cookies and 3 friends?', ['8 + 3', '8 / 3', '8 // 3'], 2, 'Python // gives 2 full rounds. The single slash gives a number between 2 and 3, which would require breaking cookies.'],
      ['Kit has 11 cookies and 4 friends. Which value should the method return?', ['2', '3', '8'], 1, 'Each friend gets two cookies, using eight. The method returns the three cookies left on the plate.'],
      ['How does Python show which instructions belong inside a loop?', ['Indent them together', 'Give each a different colour', 'Write them in capital letters'], 0, 'Indent the loop body by a consistent amount. Moving back to the earlier indentation level ends the block.']
    ],
    pseudo: [
      'Read cookies and a positive number of friends.',
      'Store the number of complete sharing rounds in each.',
      'Store the remainder after sharing in extra.',
      'Return extra.'
    ],
    bridge: [
      ['the plate and the group of friends', 'cookies and friends, the input counts'],
      ['the whole cookies per friend', 'each = cookies / friends with int inputs'],
      ['the cookies still on the plate', 'extra = cookies % friends'],
      ['telling Kit how many remain', 'return extra']
    ]
  }
};
if(typeof module!=='undefined')module.exports=PathNotes;
