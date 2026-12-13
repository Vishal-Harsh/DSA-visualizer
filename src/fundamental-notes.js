const FundamentalNotes = {
  myth: {
    intro: 'Can you solve a coding problem before you know much Java? Try telling Kit how to pick the fuller basket. If a friend can follow your steps for any two baskets, you already have an algorithm. Java gives you a way to tell a computer those steps.',
    analogy: 'A shopper can follow the same shopping list in two languages. The words change, but the shopper still brings home the same things. A useful first draft of a program is a list of steps in your own words.',
    think: [
      'Call the counts in the first and second baskets a and b. Each can be any whole number from 0 to 9.',
      'We want one count, the most apples Kit can take by picking just one basket.',
      'Pretend the first basket wins for now. Keep its count in a variable called best.',
      'If the second basket holds more than best, replace best with its count. A tie leaves the first choice in place.',
      'Try 3 and 7. The saved count starts at 3 and changes to 7, so Kit takes 7 apples.'
    ],
    patterns: [
      'Words like “more”, “largest” and “highest” often mean you need to compare values.',
      'When you must choose just one item, ask what you would remember about the best choice so far.'
    ],
    mistakes: [
      'Adding both counts answers how many apples there are altogether. Check that your result is the count in one basket.',
      'A test using greater than or equal to would switch baskets on a tie. Use b > best to keep the first choice when the counts match.'
    ],
    words: [
      ['Algorithm', 'A clear sequence of steps that finishes with an answer.'],
      ['Data structure', 'A way to arrange information so you can use it. An array, for instance, keeps values in numbered positions.'],
      ['DSA', 'Data structures and algorithms. They describe how to organise information and how to work with it.'],
      ['Logic', 'The reasoning behind a rule, such as changing your choice only when you find more apples.'],
      ['Pseudocode', 'A plan written in short, precise instructions that people can follow.'],
      ['Syntax', 'The rules for writing instructions in a particular programming language.'],
      ['Variable', 'A name for a value the program remembers. Java uses int for whole numbers in a fixed range.'],
      ['Assignment', 'Storing a value under a name. In best = a, Java copies the value of a into best.'],
      ['Return', 'Finish the current task and give its answer back to the part of the program that asked for it.']
    ],
    exam: 'An algorithm describes the logic of a solution. Pseudocode expresses that logic without depending on the syntax of a particular language. To find the greater of two counts, save the first, replace it only if the second is larger, and return the saved count. The same comparison works in Java, Python and C++.',
    viva: [
      ['How could you test the idea without a computer?', 'Act it out with three pairs of baskets. Try the first basket fuller, the second fuller and both equal. For each pair, check the count you would give back.'],
      ['If the result is 5, can you tell which basket Kit picked?', 'A count alone does not identify a basket. If both hold 5, you need the tie rule or a separate record of which basket won.']
    ],
    quiz: [
      ['Kit sees 4 apples and 9 apples. What count should come back?', ['4', '9', '13'], 1, 'Kit can take only one basket. The second one holds more, so best changes from 4 to 9.'],
      ['Both baskets hold 6 apples. What happens to the first choice?', ['It stays selected', 'It is replaced', 'Kit takes both'], 0, 'Six is equal to six, so the test for strictly more apples fails. The saved count stays 6.'],
      ['You rewrite these steps in another programming language. What can stay the same?', ['Every punctuation mark', 'The spelling of every command', 'The rule for comparing counts'], 2, 'The two languages may have different writing rules. Both can express “change the choice only when the second count is larger”.']
    ],
    pseudo: [
      'Read the two counts a and b.',
      'Set best to a.',
      'If b is greater than best, set best to b.',
      'Give back best.'
    ],
    bridge: [
      ['the two apple counts', 'a and b, the numbers given to the method'],
      ['the count Kit remembers', 'best, the number saved so far'],
      ['checking the second basket', 'b > best, the test for a better choice'],
      ['telling Kit how many apples to take', 'return best']
    ]
  },
  computer: {
    intro: 'A computer follows instructions in order. At Kit’s juice stand, you give the till a number of cups. The till works out the bill and gives a number back. Writing the instructions that make this happen is programming.',
    analogy: 'Imagine a recipe book, a worktop and a cook. Storage keeps the recipe for tomorrow. RAM is the worktop holding what you need right now. The CPU carries out each instruction, like a cook following the recipe.',
    think: [
      'Take one order for 1 to 6 cups. The number of cups is the input.',
      'Each cup costs 2 coins. Multiply the cup count by 2 and store this first price in cost.',
      'The whole order uses one tray. Add 1 coin once and keep the answer in total.',
      'Return total as the output. For 3 cups, that means 6 coins for juice plus 1 for the tray, giving 7.'
    ],
    patterns: [
      'When you see a price “per item”, multiply that price by the number of items.',
      'When a fee applies “per order”, count how many orders there are. A single order pays the fee once.'
    ],
    mistakes: [
      'Multiplying the tray fee by the number of cups overcharges a shared tray. Add the fee after multiplying the juice price.',
      'Returning cost gives only the price of the juice. Check the last instruction sends back total, which includes the tray.'
    ],
    words: [
      ['Computer', 'An electronic device that accepts information, follows instructions and produces results.'],
      ['Hardware', 'Physical parts of a computer, such as a keyboard, a processor and a screen.'],
      ['Software', 'Programs and instructions that tell hardware what to do. The billing app is software.'],
      ['CPU', 'Central processing unit. It carries out instructions, including arithmetic and comparisons.'],
      ['RAM', 'Random access memory. It holds information in use while a program runs and normally loses it when power is removed.'],
      ['Storage', 'A place such as a drive that can keep a saved program or receipt even when the power is off.'],
      ['Operating system', 'The main software that starts programs and manages resources such as memory and devices.'],
      ['Input, processing and output', 'What you give a program, what it does with that information and what it gives back.'],
      ['Method', 'A named block of Java instructions that can receive information and give back a result.']
    ],
    exam: 'Programming is the process of writing instructions that a computer can execute. The operating system loads a program from storage into working memory. The CPU carries out its instructions. A billing method takes the number of cups as input, multiplies it by 2, adds a single tray fee of 1, and returns the total as output.',
    viva: [
      ['What happens when you open the billing app?', 'The operating system makes the saved program available in RAM and gives it time on the CPU. It can then take an order and calculate the price.'],
      ['Does returning the total save a receipt?', 'No. Returning passes the number back to the program that asked for it. Keeping a receipt after power is removed requires a separate save to storage.']
    ],
    quiz: [
      ['What does Kit enter before the till calculates anything?', ['The final bill', 'The number of cups', 'The price with the tray'], 1, 'The cup count is the input. Both prices come from calculations that use it.'],
      ['How much do 4 cups on one tray cost?', ['8 coins', '12 coins', '9 coins'], 2, 'Four cups cost 4 × 2 = 8 coins. One shared tray costs 1 more coin, making 9.'],
      ['Which part carries out the multiplication?', ['CPU', 'Screen', 'Keyboard'], 0, 'The CPU executes the arithmetic instruction. The keyboard can enter a count and the screen can display the result.']
    ],
    pseudo: [
      'Read cups.',
      'Set cost to cups times 2.',
      'Set total to cost plus 1.',
      'Give back total.'
    ],
    bridge: [
      ['the number on Kit’s order slip', 'cups, the input to the method'],
      ['pricing the drinks', 'cups * unit, stored in cost'],
      ['charging once for the tray', 'cost + 1, stored in total'],
      ['handing back the bill', 'return total']
    ]
  },
  thinking: {
    intro: 'How many trips will the ferry need? Before writing code, decide what counts as a trip, what information you have and what a correct answer looks like. Solve one small example by hand, then look for steps that work for any allowed group.',
    analogy: 'Kit has 7 passengers and 3 seats. The first crossing takes 3 people, the second takes 3 and the last takes 1. We count only crossings carrying passengers to the other side. The empty returns do not count.',
    think: [
      'Name the inputs people and seats. We allow 0 to 12 passengers and 1 to 4 seats. The answer is the fewest loaded crossings.',
      'Start with everyone waiting and zero trips. If nobody is waiting, the answer is already 0.',
      'Fill as many seats as possible. Subtract the number of seats from the waiting count, stopping at zero if the group was smaller than the boat.',
      'Count one trip. Repeat until nobody is waiting. With 7 people and 3 seats, the waiting count goes from 7 to 4 to 1 to 0.',
      'Look for a shortcut. Whole-number division counts complete boatloads. A nonzero remainder means one more crossing. For 7 divided by 3, there are 2 full loads and 1 person left, so the answer is 3.'
    ],
    patterns: [
      'Questions about the fewest boxes, vans or tables often have the same rule when every item uses one space and each container has the same capacity.',
      'If each step removes the same number until a group runs out, try dividing to count full groups and checking the remainder.'
    ],
    mistakes: [
      'Dividing 7 by 3 with whole numbers gives 2. Check for a remainder before giving the answer, or one person will still be waiting.',
      'Allowing zero seats would leave the waiting count unchanged forever. Require at least one seat before starting.'
    ],
    words: [
      ['Problem', 'The general question we need to answer for every allowed input.'],
      ['Instance', 'One particular example of the problem, such as 7 people and 3 seats.'],
      ['Constraint', 'A rule that limits the allowed inputs. Here seats must be between 1 and 4.'],
      ['Decomposition', 'Breaking a task into smaller jobs, such as loading the boat, counting the trip and checking who remains.'],
      ['Abstraction', 'Keeping only the details that matter. Counts are enough here because everyone uses one seat.'],
      ['Pattern recognition', 'Spotting a rule you can reuse, such as dividing items into equal-sized groups.'],
      ['Loop', 'Instructions that repeat while a condition stays true. A condition is a question with a yes or no answer.'],
      ['Remainder', 'The amount left after forming all possible complete groups. Java uses % to find it.'],
      ['Efficiency', 'How much work and extra memory a solution needs as its inputs grow.']
    ],
    exam: 'Computational thinking turns a problem into clear steps. Identify the inputs, output and constraints, split the task into smaller parts, and keep the details that affect the answer. For a ferry of fixed capacity, each full trip carries as many passengers as possible. Divide the people by the seats and add one trip when the remainder is positive. Check zero passengers and exact multiples.',
    viva: [
      ['Why is filling the ferry each time a good choice?', 'No trip can carry more than the seat count. Filling every trip except possibly the last reaches that limit and leaves the smallest possible group behind. No plan can use fewer loaded crossings.'],
      ['What is the difference between a correct solution and an efficient one?', 'Both the repeated crossings and division give the right answer. A simulation does one round per trip. With fixed-size Java integers, division and a remainder check take a fixed number of operations.']
    ],
    quiz: [
      ['The ferry has 4 seats and 0 passengers. How many loaded trips?', ['0', '1', '4'], 0, 'The waiting count starts at zero. The check fails immediately, so no crossing is counted.'],
      ['Eight people share a boat with 4 seats. How many trips?', ['1', '3', '2'], 2, 'Two groups of four fill the boat exactly. There is no remainder, so a third trip would be empty.'],
      ['Which change can affect the number of crossings?', ['Changing the boat’s colour', 'Adding another seat', 'Renaming the passengers'], 1, 'Capacity changes how many people can leave together. With 4 passengers, changing from 3 seats to 4 cuts the number of trips from 2 to 1.']
    ],
    pseudo: [
      'Read people and seats.',
      'Set left to people and trips to 0.',
      'While left is greater than 0, repeat the next two steps.',
      'Reduce left by seats, keeping 0 if the difference would be negative.',
      'Add 1 to trips and check left again.',
      'When nobody is waiting, give back trips.'
    ],
    bridge: [
      ['the size of the whole group', 'people, the starting passenger count'],
      ['the ferry’s capacity', 'seats, the most people per trip'],
      ['the passengers still waiting', 'left, updated with Math.max(0, left - seats) to keep the larger of zero and the difference'],
      ['a mark for each loaded crossing', 'trips++, which increases trips by 1']
    ]
  },
  flow: {
    intro: 'A flowchart draws the steps of a plan with shapes and arrows. Pseudocode writes the same plan in words. Kit’s ride has one rule, so draw a question with two exits. Can you predict which exit a rider exactly 120 cm tall will take?',
    analogy: 'Imagine following signs at a park. At the measuring post, a sign asks whether you reach the 120 cm line. One arrow leads to the ride and the other leads to a shorter ride. You follow just one arrow.',
    think: [
      'Read the rider’s height h in whole centimetres from 80 to 170.',
      'Draw a diamond for the question “Is h at least 120?” The words “at least” include 120.',
      'The Yes arrow leads to the answer true, meaning the rider can enter. The No arrow leads to false.',
      'Finish after giving the answer. Trace heights 119, 120 and 121 to see exactly where the path changes.'
    ],
    patterns: [
      'Look for “if”, “at least” and “otherwise”. They tell you where to draw a decision with labelled exits.',
      'Look for “repeat” or “for each”. These can require an arrow back to an earlier check. Here we check one rider once.'
    ],
    mistakes: [
      'Using h > 120 would turn away a rider exactly on the line. Include equality with h >= 120.',
      'Leaving the two arrows unlabelled makes the path hard to follow. Write Yes and No next to the matching exits and take only one.'
    ],
    words: [
      ['Flowchart', 'A picture that uses connected shapes to describe the steps of a task.'],
      ['Oval', 'Marks a start or an end.'],
      ['Parallelogram', 'A slanted box for receiving input or giving output.'],
      ['Rectangle', 'A box for an action, such as calculating or storing a value.'],
      ['Diamond', 'A decision point with a question inside. The answer selects an outgoing arrow.'],
      ['Control flow', 'The order in which a program carries out instructions. Arrows show this order in a flowchart.'],
      ['Sequence', 'Following instructions one after another in order.'],
      ['Selection', 'Choosing one path according to the result of a test. Each path is called a branch.'],
      ['Iteration', 'Repeating a set of steps. A loop needs a way to stop.'],
      ['Pseudocode', 'A written description of an algorithm using familiar words such as read, if and return.'],
      ['Boolean', 'A value with two possibilities, true and false. Java calls this type boolean.'],
      ['Assignment', 'Putting a value into a variable. A comparison such as h >= 120 asks a question and leaves h unchanged.']
    ],
    exam: 'A flowchart represents an algorithm with standard shapes joined by arrows. Pseudocode describes the same logic in structured words. In a height check, read h and use a decision diamond for h ≥ 120. Return true on the Yes branch and false on the No branch. Both paths end after one decision.',
    viva: [
      ['Why can the code return false without writing another test?', 'Returning true ends the method immediately. The only way to reach the remaining answer is for the height check to fail.'],
      ['How would you check a whole queue?', 'Ask whether a rider is waiting. If yes, take the next rider, check their height and report one result. Go back to the queue check. Stop when the queue is empty.']
    ],
    quiz: [
      ['Which shape holds the height question?', ['Oval', 'Rectangle', 'Diamond'], 2, 'A diamond signals a decision. The result of its test tells you which arrow to follow.'],
      ['The height is exactly 120 cm. What does the method return?', ['true', 'false', '120'], 0, 'The minimum is included. A height of 120 passes the test, and the answer is a boolean.'],
      ['What does the arrow from the No exit mean?', ['Read the same height again', 'Follow the path for a rider below 120 cm', 'Follow both paths'], 1, 'The answer to “at least 120?” is No for every smaller height. That branch gives the answer false.']
    ],
    pseudo: [
      'Read h in centimetres.',
      'If h is at least 120, give back true and stop.',
      'Otherwise give back false and stop.'
    ],
    bridge: [
      ['the height on the measuring post', 'h, the height in centimetres'],
      ['checking the minimum height line', 'h >= 120, a comparison that includes equality'],
      ['opening the ride gate', 'return true'],
      ['keeping the ride gate closed', 'return false']
    ]
  },
  solve: {
    intro: 'How many lights does Kit need for a staircase? The first row holds one star, the next holds two, and each new row adds one more star than the last. A flowchart can count every row with one arrow that goes back to a question.',
    analogy: 'Picture a stage crew opening a box of star lights. Kit hangs the lights for one step and writes the new total on a clipboard. Pip moves a marker to the next step. Professor Acorn checks whether any steps remain.',
    think: [
      'Read the number of rows n, from 0 to 6. Each row needs as many lights as its row number.',
      'Start the row marker at 1. Set sum to 0 because no lights have been hung yet.',
      'Ask whether row is at most n. If it is, add row lights to sum.',
      'Move the marker forward by 1 and go back to the same question. The first row beyond n makes the check fail.',
      'For 3 rows the totals are 1, 3 and 6. The next row would be 4, which is too far, so give back 6.',
      'For a shortcut, fit an upside-down copy of the staircase next to the first. Together they make n rows of n + 1 stars. Divide the rectangle’s total by 2 to count one staircase.'
    ],
    patterns: [
      'When a task asks for a total across several rows or days, draw one box to add the current contribution and another to move forward.',
      'When the amounts are exactly 1, 2, 3 through n, two matching staircases form a rectangle. This gives a direct calculation.'
    ],
    mistakes: [
      'A check using row < n would skip the last row. Use row <= n so the final row gets its lights.',
      'If row never changes, a positive n keeps the loop running. Put the move to the next row before the arrow back to the check.'
    ],
    words: [
      ['Initialisation', 'Giving a variable its starting value before it is used.'],
      ['Counter', 'A variable that tracks which step comes next. Here row starts at 1.'],
      ['Running total', 'A value that collects amounts as you go. It is also called an accumulator. Here its name is sum.'],
      ['Loop condition', 'The question that decides whether to repeat the actions. Here it asks if row is at most n.'],
      ['Update', 'A change to a stored value. The instruction row++ increases row by 1.'],
      ['Dry run', 'Following the steps by hand with sample values and recording each change.'],
      ['Termination', 'The point where the algorithm finishes. The loop here stops when row grows past n.'],
      ['Edge case', 'An input near a limit that may reveal an error. Zero rows is an example.']
    ],
    exam: 'To find the sum of the first n positive integers, read n, set row to 1 and sum to 0. While row ≤ n, add row to sum and increase row by 1. Draw the return arrow to the decision diamond. Its No branch outputs sum and ends. The loop makes n additions. The formula n × (n + 1) / 2 gives the same total directly.',
    viva: [
      ['Why does the total start at 0 when the row starts at 1?', 'The first row is numbered 1, but nothing has been added yet. Before each check, sum counts exactly the lights on all earlier rows.'],
      ['Why is dividing by 2 safe in the formula?', 'One of two consecutive whole numbers is even. Their product is therefore divisible by 2. Multiply before dividing so Java does not drop part of an odd number.']
    ],
    quiz: [
      ['There are 0 rows. What happens at the first check?', ['Add 1 light', 'Stop with 0 lights', 'Keep repeating'], 1, 'The row marker starts at 1. The test 1 ≤ 0 fails, so the starting total of 0 is returned.'],
      ['The first two rows are lit. What is the total just after adding row 3?', ['6', '3', '9'], 0, 'Rows 1 and 2 already have 3 lights together. Adding the 3 lights on the new row brings the total to 6.'],
      ['For 4 rows, which value of row first makes the loop stop?', ['3', '4', '5'], 2, 'The check includes row 4. After lighting it, the marker advances to 5 and the decision then takes the No branch.']
    ],
    pseudo: [
      'Read n.',
      'Set row to 1 and sum to 0.',
      'While row is at most n, repeat the next two steps.',
      'Add row to sum.',
      'Increase row by 1 and go back to the check.',
      'When row is past n, give back sum.'
    ],
    bridge: [
      ['the number of steps to light', 'n, the last row number'],
      ['Pip’s marker', 'row, the number of the next row to light'],
      ['the count on the clipboard', 'sum, the number of lights added so far'],
      ['hanging one row of stars', 'sum += row, which adds the row number to the total'],
      ['moving to the next step', 'row++, which adds 1 to row']
    ]
  }
};
if(typeof module!=='undefined')module.exports=FundamentalNotes;
