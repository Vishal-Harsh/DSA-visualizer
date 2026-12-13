const PatternNotes = {
  p1: {
    task: 'Print a square with n rows of n stars each. Put the stars together with no spaces. Start a new line after each row.',
    intro: 'Kit is laying a square patio. Trace one finger across a row and move another down the side. The first finger counts tiles in a row. The second counts how many rows you finish. Java can keep those two counts for you.',
    analogy: 'For a patio three tiles wide, Kit lays three tiles, returns to the left edge and starts another strip. Three strips of three fill the square.',
    think: [
      'Read n, the length of one side. The question accepts 1 to 100. Try 1 to 5 in the player so every tile fits on screen.',
      'Start row at 1. As long as row is at most n, there is another strip to lay.',
      'Set col to 1 at the start of each strip. The last column is always n.',
      'While col is at most n, print one star and add 1 to col. The star stays on the current line.',
      'When col passes n, end the line. Increase row by 1 and check for another strip.'
    ],
    patterns: [
      'Equal row lengths suggest a fixed limit for the inner loop. Read the width from any row.',
      'If a picture has n rows and n columns, use n twice. One loop moves down and one moves across.'
    ],
    mistakes: [
      'If only the first line has stars, check where col starts. Reset it to 1 inside the row loop.',
      'If every star gets its own line, move the line break outside the column loop. Break once per row.'
    ],
    words: [
      ['Row', 'One horizontal line of tiles, read from left to right.'],
      ['Column', 'A position across a row. Tiles in the same column line up vertically.'],
      ['Counter', 'A variable that keeps track of a number, such as the current row.'],
      ['While loop', 'Instructions that repeat while a test is true. The test comes before each repetition.'],
      ['Nested loops', 'One loop inside another. The outer loop starts a row. The inner loop fills it.'],
      ['Asterisk', 'The star symbol *. Each printed star stands for one tile.'],
      ['Line break', 'A move to the start of the next line. Java print writes a value and println() ends the line.']
    ],
    exam: 'Use two nested loops. For each row from 1 to n, reset col to 1 and print a star for each column through n. End the line after the inner loop. The program prints n × n stars and needs only two counters besides the input.',
    viva: [
      ['Why does the inner loop start again at 1?', 'Every strip starts at the left edge. The old col value is n + 1, so keeping it would skip the new strip.'],
      ['What happens when n is 1?', 'Each loop runs once. One star and a line break complete the square.']
    ],
    quiz: [
      ['A patio has side length 4. How many stars appear altogether?', ['4', '8', '16'], 2, 'There are four rows of four stars. Multiply 4 by 4 to get 16.'],
      ['Which value starts each row at the left edge?', ['col = 1', 'row = 1', 'col = n + 1'], 0, 'Column 1 is the first position. Resetting the row would send Kit back to the top.'],
      ['For n = 3, how many times does the program end a line?', ['1', '3', '9'], 1, 'Each of the three rows ends once, after all three tiles in it.']
    ],
    pseudo: [
      'Read the side length n and start row at 1.',
      'If row is greater than n, stop.',
      'Start the current row with col at 1.',
      'While col is at most n, print a star and increase col by 1.',
      'End the completed line.',
      'Increase row by 1 and return to the row check.'
    ],
    bridge: [
      ['the patio side length', 'n'],
      ['the strip Kit is laying', 'row'],
      ['the next tile position', 'col'],
      ['placing a tile', "System.out.print('*')"],
      ['moving to the next line', 'System.out.println()']
    ]
  },
  p2: {
    task: 'Print n rows of stars. Begin with one star and add one more star in each new row. Keep the left edge straight and leave no spaces.',
    intro: 'Kit wants a triangle of glowing lanterns. The top row holds one, the second holds two and the third holds three. Can the number of a row also tell Kit how many lanterns it needs?',
    analogy: 'Imagine shelves that get one place wider as you move down. Shelf 4 has room for four lanterns. Kit fills the shelf from the left, then starts the next one.',
    think: [
      'Read the number of rows n. Use 1 to 5 in the player to explore the rule for inputs up to 100.',
      'Number the rows from 1 at the top to n at the bottom. The width of each row equals its number.',
      'Begin each row at col = 1. Print a star and move right by one place while col is at most row.',
      'When col becomes row + 1, end the line. Increase row by 1 and check whether it still fits within n.',
      'For n = 4 the row lengths are 1, 2, 3 and 4. Add them to check that the display has 10 lanterns.'
    ],
    patterns: [
      'When the first row has one item and each next row gains one, the row number gives the width directly.',
      'A straight left edge means every row begins immediately. You can start printing without adding any blank spaces.'
    ],
    mistakes: [
      'Using n as the width on every row makes a square. Compare col with row so the width grows.',
      'Using col < row skips the last lantern. Include equality so even the first row has a star.'
    ],
    words: [
      ['Ascending', 'Growing from a smaller value to a larger one. Here each row gains a star.'],
      ['Width', 'The number of lanterns on a particular row.'],
      ['Outer loop', 'The repetition that chooses which row to fill.'],
      ['Inner loop', 'The repetition inside the row that prints one star at a time.'],
      ['Inclusive limit', 'The final value is allowed. With col ≤ row, the column equal to row gets a star.'],
      ['Increment', 'Increase a value by 1. In Java col++ moves the column counter one step forward.']
    ],
    exam: 'Run the outer loop from row 1 to n. In each row print one star for every column from 1 through row, then end the line. Each row gains one star. The total number of stars is n × (n + 1) / 2.',
    viva: [
      ['How can we predict the bottom width?', 'The last row has number n. Its column limit is also n, so it contains n stars.'],
      ['Where does the formula for the total come from?', 'Pair two triangles, turning one upside down. Each paired row has n + 1 stars. Divide the n paired rows by two to count one triangle.']
    ],
    quiz: [
      ['With n = 5, how many stars belong in row 2?', ['2', '3', '5'], 0, 'Row 2 allows columns 1 and 2. The value 5 sets the total number of rows.'],
      ['Kit has placed three lanterns in row 3. Which col value stops that row?', ['2', '3', '4'], 2, 'After placing lantern 3, col increases to 4. The check 4 ≤ 3 fails.'],
      ['Which column test produces a growing triangle?', ['col ≤ n', 'col ≤ row', 'col < 1'], 1, 'The limit row changes from 1 to 2 to 3 as Kit moves down.']
    ],
    pseudo: [
      'Read the height n and set row to 1.',
      'Stop if the row number exceeds n.',
      'Put col at 1 for the new shelf.',
      'While col is at most row, print one star and add 1 to col.',
      'Move to a new line once the shelf is full.',
      'Add 1 to row and repeat the height check.'
    ],
    bridge: [
      ['the number of shelves', 'n'],
      ['the width of this shelf', 'row'],
      ['checking for another lantern position', 'col <= row'],
      ['lighting one lantern', "System.out.print('*')"],
      ['moving to a wider shelf', 'row++']
    ]
  },
  p3: {
    task: 'Print n rows of numbers. In each row, start at 1 and count up to the row number. Write the numbers side by side without spaces.',
    intro: 'Kit numbers the seats in a small theatre. Row 3 needs three labels. A visitor looking for seat 2 expects the second chair in that row to say 2. Which counter already knows that number?',
    analogy: 'At the start of every theatre row, Kit opens a fresh roll of stickers beginning at 1. Row 4 uses stickers 1, 2, 3 and 4. The next row gets a fresh roll too.',
    think: [
      'Take n rows, starting at 1. The full range is 1 to 100. In the player you can try 1 to 5.',
      'First count the seats. Row 3 has three, so its last column is 3. In general the last column is row.',
      'Now decide what goes on a seat. Its position in the row gives the label, so print col.',
      'Start col at 1, print the current value and add 1 to col. Repeat while col is at most row.',
      'End the line, move to the next row and begin numbering at 1 again. Stop after row n.'
    ],
    patterns: [
      'If the numbers rise as your finger moves right, look for a rule based on the column.',
      'If every line starts with 1, reset the label counter when a new row starts.'
    ],
    mistakes: [
      'Printing row makes every chair in row 3 say 3. Print col to get 123.',
      'Increasing col before printing shifts the first label to 2. Print the current value first, then increase it.'
    ],
    words: [
      ['Position', 'A place counted from the start. The first seat here is at position 1.'],
      ['Column counter', 'The variable col. It tracks the current seat and also supplies the label to print.'],
      ['Row limit', 'The last seat allowed on this row. Its number equals row.'],
      ['Reset', 'Give a counter its starting value again. Each new row resets col to 1.'],
      ['Digit', 'One written symbol from 0 to 9. Seat 10 has a single label made of two digits.'],
      ['Output', 'The text the program prints. Three print calls with 1, 2 and 3 on one line show 123.']
    ],
    exam: 'For row numbers 1 through n, run a column loop from 1 through row. Print the column number before increasing it. End the line after the column loop. This produces 1 on the first line, 12 on the second and 123 on the third when n is 3.',
    viva: [
      ['Why does seat 1 appear on every line?', 'The inner loop starts with col = 1 each time a row begins. The first print uses that value.'],
      ['How many labels are on row 10?', 'Ten labels. The printed line is 12345678910, which contains eleven digits because 10 uses two.']
    ],
    quiz: [
      ['What appears on the fourth line?', ['4444', '1234', '0123'], 1, 'The column visits 1, 2, 3 and 4. Printing these values together gives 1234.'],
      ['At row 5 and col 2, what should Kit print next?', ['5', '7', '2'], 2, 'The row sets the last seat. The column tells Kit the current label, which is 2.'],
      ['Why does each line begin with 1?', ['Kit resets col to 1', 'Kit resets row to 1', 'Kit prints n first'], 0, 'The first seat in each row receives the value of col before it increases.']
    ],
    pseudo: [
      'Read the number of rows n and set row to 1.',
      'Check whether row exceeds n. If it does, stop.',
      'Restart the seat numbers with col at 1.',
      'While col is at most row, print col and then increase it by 1.',
      'End the line after the last seat.',
      'Advance row by 1 and check the row number again.'
    ],
    bridge: [
      ['the theatre row', 'row'],
      ['the first sticker on a fresh roll', 'col = 1'],
      ['the label on the current chair', 'System.out.print(col)'],
      ['peeling off the next sticker', 'col++']
    ]
  },
  p4: {
    task: 'Print n rows of numbers. On each line repeat the row number as many times as its value. Leave no spaces between the numbers.',
    intro: 'Every parcel on one shelf is going to the same floor. Kit writes 2 on both parcels for floor 2 and 3 on all three parcels for floor 3. The parcel position changes while the destination stays the same.',
    analogy: 'Picture a stamp set to the delivery floor. On shelf 4, Kit presses the stamp four times before changing its number. The stamp controls the label and Kit’s hand counts the parcels.',
    think: [
      'Read n, the number of shelves. The question allows 1 to 100, and the player displays 1 to 5.',
      'Take row 1 first. Its number tells us both the floor to print and how many parcels belong there.',
      'Start col at 1. While col is at most row, print row on the next parcel and increase col by 1.',
      'For row 3, col moves through 1, 2 and 3. The value printed each time is 3, so the line reads 333.',
      'When the shelf is full, end the line and increase row by 1. Stop when row passes n.'
    ],
    patterns: [
      'If every value in one line is identical, find a value that stays fixed while moving across the line.',
      'When a line shows its own number that many times, use row for both the label and the limit. Use col to count the copies.'
    ],
    mistakes: [
      'Printing col makes labels increase along a shelf. Use row for the floor stamped on each parcel.',
      'Changing row inside the parcel loop also changes the stopping point. Increase only col there and change row after the line break.'
    ],
    words: [
      ['Row number', 'The shelf number, counting from 1. It stays fixed until that shelf is full.'],
      ['Column number', 'The position of a parcel within its shelf. It increases after every stamp.'],
      ['Loop limit', 'The last value allowed by the loop test. Here col can reach row.'],
      ['Repetition', 'Doing the same action again. Each pass through the inner loop prints one copy of row.'],
      ['Printed value', 'The number sent to the output. The expression inside print decides which number appears.']
    ],
    exam: 'Use an outer loop for row numbers 1 through n. For each row start col at 1 and print row while col is at most row, increasing col after each print. End the line and advance row. The result is row copies of the same number on each line.',
    viva: [
      ['Do we still need col if the floor number never changes across a shelf?', 'Yes in this loop. It counts the parcel positions so the program knows when it has printed enough copies.'],
      ['Which test quickly distinguishes row labels from seat labels?', 'Try n = 2. The first line is 1 for both patterns. The second is 22 for floor labels and 12 for seat labels.']
    ],
    quiz: [
      ['Which line belongs to shelf 3?', ['123', '33', '333'], 2, 'Shelf 3 needs three parcels, and each parcel gets the floor number 3.'],
      ['Kit moves from parcel 1 to parcel 2 on shelf 4. What changes?', ['col', 'row', 'n'], 0, 'The next parcel has a new position. The floor stays 4 and the number of shelves stays fixed.'],
      ['How many times does Kit stamp the number 5 when n = 5?', ['1', '5', '15'], 1, 'Only shelf 5 gets that label. Five of the fifteen parcels are on that shelf.']
    ],
    pseudo: [
      'Read n and begin with shelf row = 1.',
      'If row is larger than n, finish.',
      'Set the first parcel position col to 1.',
      'While col is at most row, print row and increase col by 1.',
      'After the final parcel, start a new line.',
      'Increase row by 1 and return to the shelf check.'
    ],
    bridge: [
      ['the floor on the stamp', 'row'],
      ['the parcel position', 'col'],
      ['checking whether this shelf still needs parcels', 'col <= row'],
      ['stamping the floor number', 'System.out.print(row)']
    ]
  },
  p5: {
    task: 'Print n rows of stars. The first row has n stars. Each new row has one fewer, down to a single star. Start every line at the left edge with no spaces.',
    intro: 'Kit hangs icicles along a cave roof, starting with the longest on the left. Look across the roof and you see every icicle. Look one level lower and the shortest has ended. How many icicles reach each level?',
    analogy: 'Imagine four icicles reaching down 4, 3, 2 and 1 levels. Slide a ruler down the wall. It touches four icicles at level 1, three at level 2, two at level 3 and one at level 4.',
    think: [
      'Start at the roof with n icicles. The problem accepts 1 to 100. Try 1 to 5 in the player.',
      'Count the levels already passed. On row 1 that is zero. On row 3 it is two. In general, row − 1 levels have passed.',
      'Subtract that count from n. The width is n − (row − 1), which equals n − row + 1.',
      'Set col to 1. While col is at most this width, print a star and increase col by 1.',
      'End the line and move down one row. Repeat until row n, where n − n + 1 gives the final star.'
    ],
    patterns: [
      'When a width starts at n and falls by one per line, subtract the number of completed rows from n.',
      'Check a shrinking pattern at both ends. Row 1 must have the maximum width and row n must still have one star.'
    ],
    mistakes: [
      'The rule n − row makes the first line too short and the last line empty. Add 1 because the first row has no completed rows above it.',
      'Reducing n itself also changes when the outer loop stops. Keep n fixed and work out each width using row.'
    ],
    words: [
      ['Descending', 'Decreasing from a larger number to a smaller one. The widths here drop by one.'],
      ['Level', 'One horizontal slice through the icicles. Each level becomes one printed row.'],
      ['Width', 'The number of icicles that reach the current level.'],
      ['Expression', 'A calculation that produces a value. Here n − row + 1 gives the width.'],
      ['Off-by-one error', 'Counting one too many or one too few. Testing the first and last row often reveals it.'],
      ['Loop test', 'The question checked before each repetition. A false answer ends that loop.']
    ],
    exam: 'Number the rows from 1 through n. At the start of each row, row − 1 lines are complete, so the width is n − row + 1. Print that many stars from the left and end the line. The first width is n, the last is 1 and the total is n × (n + 1) / 2 stars.',
    viva: [
      ['Why does the column counter increase when the picture shrinks?', 'Kit still moves from left to right. The last allowed column gets smaller on each new row.'],
      ['Do the growing and shrinking triangles use the same number of stars?', 'Yes. They use the same row lengths in reverse order. For n = 3, both 1 + 2 + 3 and 3 + 2 + 1 give 6.']
    ],
    quiz: [
      ['There are five icicles at the roof. How many stars appear on row 3?', ['2', '3', '5'], 1, 'Two levels have passed, so 5 − 2 = 3 icicles reach row 3.'],
      ['Which width rule gives n on the first row and 1 on the last?', ['n − row', 'row', 'n − row + 1'], 2, 'With row = 1 the subtraction and addition cancel. With row = n only the extra 1 remains.'],
      ['For n = 1, what should Kit print?', ['One star', 'An empty line', 'Two stars'], 0, 'The first level is also the last. Its width is 1 − 1 + 1 = 1.']
    ],
    pseudo: [
      'Read n and start at level row = 1.',
      'Stop when row is greater than n.',
      'Set col to 1 at the left edge.',
      'While col is at most n − row + 1, print a star and increase col by 1.',
      'End the line after the last visible icicle.',
      'Increase row by 1 and check the next level.'
    ],
    bridge: [
      ['the number of icicles at the roof', 'n'],
      ['the current level in the cave', 'row'],
      ['the width left at this level', 'n - row + 1'],
      ['a visible piece of ice', "System.out.print('*')"],
      ['looking one level lower', 'row++']
    ]
  }
};
if(typeof module!=='undefined')module.exports=PatternNotes;
