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
  },
  p6: {
    task: 'Print n rows. Count from 1 to n on the first line. Restart at 1 on each new line and end one number earlier. Put no spaces between numbers.',
    intro: 'The racetrack loses its rightmost lane at each stage. Kit stamps a number on every lane that remains. Even when a lane closes, the leftmost lane still says 1.',
    analogy: 'Walk down a track with four lanes. At the first checkpoint you see 1234. After lane 4 closes, you see 123. Next come 12 and then 1.',
    think: [
      'Start with n open lanes. Row 1 is the first checkpoint. Each later checkpoint closes one lane.',
      'At row 3, two lanes have closed. In general, subtract row − 1 from n to find the last open lane.',
      'Reset col to 1. While col is at most n − row + 1, print col and move to the next lane.',
      'End the line, increase row by 1 and test again. Row n has only lane 1.'
    ],
    patterns: [
      'If each new line loses its last number, reduce the final column by one.',
      'If each line still reads upwards from 1, print the increasing column number.'
    ],
    mistakes: [
      'Counting down gives 321 on a three-lane track. Count up from 1 and shrink only the end point.',
      'Stopping at n − row removes the last lane too early. Test n = 1 and keep the extra 1 in the limit.'
    ],
    words: [
      ['Checkpoint', 'One place along the track where Kit labels all the open lanes. It represents one output row.'],
      ['Column', 'A position counted from the left, starting with 1.'],
      ['Limit', 'The last number the loop may print on this row.'],
      ['Nested loops', 'The outer loop selects a checkpoint. A second loop inside it visits the lanes.'],
      ['Digit', 'One written symbol from 0 to 9. Lane 10 uses two digits but only one print call.']
    ],
    exam: 'For each row from 1 through n, print column numbers from 1 through n − row + 1, then end the line. Every row begins at 1. The last number decreases by one until only 1 remains.',
    viva: [
      ['Why does each line begin with 1?', 'The column counter starts again at 1 inside the row loop.'],
      ['What changes if we print a star instead of col?', 'The line lengths in items stay the same. Each lane now appears as a star, forming a shrinking triangle.']
    ],
    quiz: [
      ['For n = 4, what is the second line?', ['123', '321', '234'], 0, 'One lane has closed. The open lanes are 1, 2 and 3.'],
      ['Which number goes on the second lane of row 3 when n = 5?', ['3', '2', '5'], 1, 'Three lanes are open. The second one has col = 2, so Kit stamps 2.'],
      ['How many labels are on the last line for n = 5?', ['0', '5', '1'], 2, 'The limit is 5 − 5 + 1 = 1. Lane 1 is still open.']
    ],
    pseudo: [
      'Read n and begin at row 1.',
      'Stop if row exceeds n.',
      'Set the lane number col to 1.',
      'While col is at most n − row + 1, print col and increase it by 1.',
      'End the line and add 1 to row.',
      'Return to the row check.'
    ],
    bridge: [
      ['the checkpoint number', 'row'],
      ['the last open lane', 'n - row + 1'],
      ['the first lane at every checkpoint', 'col = 1'],
      ['stamping a lane number', 'System.out.print(col)']
    ]
  },
  p7: {
    task: 'Print a centred pyramid of n rows. Begin with one star. Add two stars per row, using spaces on the left to keep the tip above the middle.',
    intro: 'Kit marks a pyramid on the sand with gold blocks. The top block sits in column n. Every new row extends one place farther left and one farther right.',
    analogy: 'For three rows, draw five empty squares across the sand. Put the tip in square 3, the next layer in squares 2 through 4 and the base in squares 1 through 5.',
    think: [
      'Draw n rows from the tip down. On row 1, skip n − 1 places to reach the centre.',
      'Each lower row skips one fewer place. Row number row begins with n − row spaces.',
      'The last block moves one place right per row. Its column is n + row − 1.',
      'Visit col from 1 to that last column. Print a space if col ≤ n − row. Otherwise print a star.',
      'End the line and advance row. For n = 3 the rows have 2, 1 and 0 spaces followed by 1, 3 and 5 stars.'
    ],
    patterns: [
      'A fixed centre and widths 1, 3, 5 suggest adding one star at each edge.',
      'To line up a narrow tip over a wide base, count the empty positions before the first star.'
    ],
    mistakes: [
      'Omitting the spaces pushes the tip to the left. Print every leading space before the first star.',
      'Using the star count as the final column forgets the spaces. Add the number of spaces to the number of stars.'
    ],
    words: [
      ['Leading space', 'A blank character before the first visible symbol. It moves the next symbol one place right.'],
      ['Centre', 'The column through the middle of every layer, here column n.'],
      ['Condition', 'A test with a true or false answer. Here it asks if the position is still empty sand.'],
      ['Java conditional operator', 'In test ? first : second, Java chooses first for a true test and second for a false test.'],
      ['Last column', 'The final position printed on the line, counting both spaces and blocks.']
    ],
    exam: 'In row r from 1 through n, print n − r spaces and 2r − 1 stars. The final column is their sum, n + r − 1. End the line after that column. The centre stays at column n.',
    viva: [
      ['Why does the star count grow by two?', 'The first block moves one place left and the last moves one place right. Both new places hold stars.'],
      ['Are spaces needed after the final block?', 'No. The next line starts immediately after the last star and its line break.']
    ],
    quiz: [
      ['For n = 4, how many spaces come before the tip?', ['1', '4', '3'], 2, 'Skip columns 1, 2 and 3. The tip belongs in column 4.'],
      ['For n = 3 and row = 2, which columns hold stars?', ['2 through 4', '1 through 3', '3 through 5'], 0, 'Column 1 is a space. The last block is at 3 + 2 − 1 = 4.'],
      ['What does Kit print when col ≤ n − row is true?', ['A star', 'A space', 'A new line'], 1, 'The true choice is a blank space. The first star goes immediately after the blanks.']
    ],
    pseudo: [
      'Read n and start at row 1, the tip.',
      'Stop when row exceeds n.',
      'Begin the layer at col = 1.',
      'While col is at most n + row − 1, print a space if col ≤ n − row or a star otherwise, then increase col by 1.',
      'End the layer and increase row by 1.',
      'Check whether another layer fits.'
    ],
    bridge: [
      ['empty sand before the gold', 'n - row spaces'],
      ['the rightmost block', 'n + row - 1'],
      ['choosing sand or gold', "col <= n - row ? ' ' : '*'"],
      ['the next layer down', 'row++']
    ]
  },
  p8: {
    task: 'Print an upside-down pyramid with n rows. Begin with 2 × n − 1 stars. Each lower line has one more leading space and two fewer stars, ending with one star.',
    intro: 'Kit makes a bunch of grapes at the vineyard. Look at the widest row first. Move both ends one place inward on each lower row until a single grape hangs in the centre.',
    analogy: 'Lay five grapes in a line. In the next line put grapes under the middle three. Finish with one under the middle grape. Each step inwards leaves another empty place on the left.',
    think: [
      'Start at row 1. The first grape is in column 1 and the last is in column 2 × n − 1.',
      'On each new row the first grape moves right. Its column equals row, so all earlier columns are spaces.',
      'The right edge moves left. The last column is 2 × n − row.',
      'Visit columns from 1 through that limit. Print a space for col < row and a star for every other visited column.',
      'End the line and move down. At row n both edges meet in column n.'
    ],
    patterns: [
      'When a wide top narrows equally on both sides, move the first star right and the last star left.',
      'If the first star sits in column row, exactly row − 1 spaces come before it.'
    ],
    mistakes: [
      'Using col ≤ row for the blanks hides the first grape. Use col < row so the equal position gets a star.',
      'Cutting two positions from the right edge makes the bunch lean. Move each edge by just one place.'
    ],
    words: [
      ['Inverted pyramid', 'A shape with a wide top and a single point below the centre.'],
      ['Leading space', 'A blank place printed before any stars on a line.'],
      ['Strictly less than', 'The symbol < excludes equality. In col < row, a matching column number makes the test false.'],
      ['Java conditional operator', 'The expression test ? first : second picks the first value if the test is true and the second if false.'],
      ['Right edge', 'The last column visited on a row, including any spaces counted at the start.']
    ],
    exam: 'For each row r from 1 to n, print r − 1 leading spaces followed by 2 × (n − r) + 1 stars. The last printed column is 2 × n − r. End each line there. The two edges meet at column n in the final row.',
    viva: [
      ['Why does the first row have no blanks?', 'Its row number is 1. The first column is already 1, so col < row is false.'],
      ['How can the line get one place shorter but lose two stars?', 'One star on the left becomes a space. The last star on the right disappears completely.']
    ],
    quiz: [
      ['How many grapes are in the top row for n = 4?', ['4', '7', '8'], 1, 'The top reaches column 2 × 4 − 1 = 7. All seven positions are stars.'],
      ['At row 3 and col 3, what appears if n = 4?', ['A space', 'A line break', 'A star'], 2, 'The test 3 < 3 is false. Column 3 is the first grape on this line.'],
      ['For n = 3, what is on the final line?', ['Two spaces and one star', 'One space and two stars', 'Three spaces'], 0, 'The first two positions are blank. The final grape sits in the centre at column 3.']
    ],
    pseudo: [
      'Read n and begin with row 1 at the top.',
      'If row is greater than n, finish.',
      'Set col to 1 at the left edge.',
      'While col is at most 2 × n − row, print a space for col < row or a star otherwise, then increase col by 1.',
      'Break the line and increase row by 1.',
      'Go back to the row test.'
    ],
    bridge: [
      ['the first grape on this line', 'column row'],
      ['empty places before that grape', 'col < row'],
      ['the last grape on the right', '2 * n - row'],
      ['leaving a gap or adding a grape', "col < row ? ' ' : '*'"]
    ]
  },
  p9: {
    task: 'Print a centred diamond with 2 × n rows. Grow from one star to 2 × n − 1 stars, repeat the widest row, then shrink to one star.',
    intro: 'Kit fits gems into two matching triangular trays. The top tray widens towards the middle. The bottom tray is its reflection. Both trays keep their wide edge, so the middle has two identical rows.',
    analogy: 'For n = 3, lay out rows of 1, 3 and 5 gems. Put a mirror below the last row. Its reflection adds rows of 5, 3 and 1 gems, starting with a second row of five.',
    think: [
      'Number all 2 × n rows from the top. A row has a number from the bottom too. Count the last row as 1 from below.',
      'For row r, the bottom count is 2 × n − r + 1. Call the smaller of the two counts k. We use k as a short name for the calculation.',
      'For n = 3, k takes the values 1, 2, 3, 3, 2, 1. Both middle rows reach 3.',
      'Start col at 1 and finish at n + k − 1. Use a space when col ≤ n − k. Fill the remaining positions with stars.',
      'End each line and advance to the next row. Each line has 2 × k − 1 gems centred on column n.'
    ],
    patterns: [
      'If the top and bottom mirror each other, count the row from both ends and take the smaller count.',
      'If the widest line appears twice, keep all n rows of both halves. The height is 2 × n.'
    ],
    mistakes: [
      'Using 2 × n − 1 rows loses one middle line. Check n = 1, which must print two lines with one star each.',
      'Forgetting the + 1 in the bottom count gives the last row a count of zero. Count the current row when measuring from either end.'
    ],
    words: [
      ['Reflection', 'The same rows seen in reverse order, as if in a mirror.'],
      ['Math.min', 'A Java method that gives the smaller of two numbers. Equal inputs give that same number.'],
      ['k', 'A short name in the explanation for the row number counted from the nearer end. The Java code computes it directly.'],
      ['Leading space', 'A blank position to the left of the first gem. It keeps narrow rows centred.'],
      ['Java conditional operator', 'In test ? first : second, true selects the first option and false selects the second. Here the options are a space and a star.']
    ],
    exam: 'Use 2 × n rows. For row r, take k as the smaller of r and 2 × n − r + 1. Print n − k spaces followed by 2 × k − 1 stars and a line break. Rows n and n + 1 both give k = n, so the widest line occurs twice.',
    viva: [
      ['Why is the bottom count one on the final row?', 'Substitute r = 2 × n. The two equal terms cancel and the added 1 remains.'],
      ['How can you check that the diamond is centred?', 'Find the first and last gem on any row. Their column numbers average to n. For columns 2 and 4 the centre is 3.']
    ],
    quiz: [
      ['For n = 3, which rows hold five gems each?', ['2 and 3', '3 only', '3 and 4'], 2, 'Counting from the nearer end gives 3 on rows 3 and 4. Each gets 2 × 3 − 1 = 5 gems.'],
      ['For n = 4, row 7 is second from the bottom. What is k?', ['2', '4', '7'], 0, 'The top count is 7 and the bottom count is 2. Math.min picks 2.'],
      ['How many lines appear when n = 1?', ['1', '2', '3'], 1, 'Both halves have one line. They meet at two identical rows, each with one star.']
    ],
    pseudo: [
      'Read n and set row to 1.',
      'Stop if row exceeds 2 × n.',
      'Use the smaller of row and 2 × n − row + 1 as k.',
      'Start col at 1 for this tray row.',
      'While col is at most n + k − 1, print a space for col ≤ n − k or a star otherwise, then increase col by 1.',
      'End the line, increase row by 1 and repeat the height check.'
    ],
    bridge: [
      ['the height of both trays', '2 * n'],
      ['the count from the bottom', '2 * n - row + 1'],
      ['the count from the nearer end', 'Math.min(row, 2 * n - row + 1)'],
      ['the middle column shared by the gems', 'n']
    ]
  },
  p10: {
    task: 'Print a left-aligned pattern of stars. Grow from one star to n stars, then shrink back to one. Print the widest row only once.',
    intro: 'Kit plants pine trees along a mountainside. Each row starts beside the same trail. The rows gain one tree at a time up to the widest clearing, then lose one tree at a time.',
    analogy: 'For n = 3, place one pine, then two, then three. The next strip already narrows to two, and the last has one. Count the widest clearing only once.',
    think: [
      'Count n growing rows including the widest one. The shrinking part still needs n − 1 rows. Together they make 2 × n − 1.',
      'Count each row from both ends. Row r has count r from the top and 2 × n − r from the bottom.',
      'The smaller count is the number of trees. With n = 3 the widths are 1, 2, 3, 2, 1.',
      'Begin each strip at col = 1. Print a star and increase col by 1 while it stays within the width.',
      'End the line, increase row by 1 and stop after the last strip. Every row starts directly beside the trail.'
    ],
    patterns: [
      'A single widest row shared by two halves means subtract one when adding their heights.',
      'If all left edges form a straight line, vary only the last column. No starting spaces are needed.'
    ],
    mistakes: [
      'Repeating the widest row adds a second clearing. Start the shrinking part at n − 1 trees.',
      'Using 2 × n − row − 1 for the bottom count makes the last strip empty. The count must be 1 on row 2 × n − 1.'
    ],
    words: [
      ['Left-aligned', 'The first star of every row sits in column 1.'],
      ['Height', 'The total number of printed rows, here 2 × n − 1.'],
      ['Width', 'The number of trees printed on one row.'],
      ['Math.min', 'A Java method that selects the smaller of two values. Math.min(4, 2) gives 2.'],
      ['Middle row', 'The row with equally many rows above and below it. Here it is row n.']
    ],
    exam: 'Use 2 × n − 1 rows. On row r, print the smaller of r and 2 × n − r stars, starting at column 1. End the line. The width reaches n once, on row n, then falls to 1.',
    viva: [
      ['What happens for n = 1?', 'The growing part has one row and the shrinking part has zero rows left to add. Print one star once.'],
      ['How many trees does Kit need for n = 4?', 'The widths are 1, 2, 3, 4, 3, 2, 1. Adding them gives 16 trees.']
    ],
    quiz: [
      ['What are the row widths for n = 3?', ['1, 2, 3, 2, 1', '1, 2, 3, 3, 2, 1', '1, 3, 5, 3, 1'], 0, 'The width changes by one tree per row. Only the middle strip has three trees.'],
      ['For n = 4, how many trees belong in row 6?', ['6', '4', '2'], 2, 'Count 6 rows from above and 8 − 6 = 2 from below. The smaller count gives two stars.'],
      ['How many rows does Kit plant for n = 5?', ['10', '9', '5'], 1, 'There are five growing rows and four more shrinking rows. They share a single widest row.']
    ],
    pseudo: [
      'Read n and start with row 1.',
      'Finish when row exceeds 2 × n − 1.',
      'Find the width as the smaller of row and 2 × n − row.',
      'Set col to 1 beside the trail.',
      'While col is at most the width, print a star and add 1 to col.',
      'End the strip, increase row by 1 and check the height again.'
    ],
    bridge: [
      ['the number of planting strips', '2 * n - 1'],
      ['the trees that fit in this strip', 'Math.min(row, 2 * n - row)'],
      ['the trail along the left edge', 'col = 1 at the start of each row'],
      ['planting a pine', "System.out.print('*')"]
    ]
  },
  p11: {
    task: 'Print a triangle of n rows using 1 and 0. Start with 1. Alternate across each row and down the first column. Put one space between neighbours.',
    intro: 'Kit tests a triangular panel in the science lab. A 1 means a light is on and a 0 means it is off. Moving one place right or one place down must flip the light.',
    analogy: 'Picture a chessboard with the top-left square lit. Cover the squares to the right of the diagonal. The uncovered rows show 1, then 0 1, then 1 0 1.',
    think: [
      'Put row lights on each row, starting with one light at row 1.',
      'Add row and col. Moving right or down adds 1 to the sum, which changes an even number to odd or an odd number to even.',
      'The first sum is 1 + 1 = 2. We want a 1 there, so add one more to get 3.',
      'Take the remainder after dividing by 2. Odd totals leave 1 and even totals leave 0.',
      'Print a space before each light except the first on its line. End the line after column row.'
    ],
    patterns: [
      'When neighbouring values switch between 0 and 1, try the remainder after dividing by 2.',
      'If the starting value changes each row, include the row number as well as the column.'
    ],
    mistakes: [
      'Using only col makes every line start alike. Include row to alternate the first light.',
      'Without the extra 1, the top light is off. Test the formula at row 1, col 1.'
    ],
    words: [
      ['Binary', 'Using two possible digits, 0 and 1.'],
      ['Alternate', 'Switch between two values on each move.'],
      ['Parity', 'Whether a whole number is even or odd.'],
      ['Remainder', 'What is left after making complete groups. Java uses % to find it.'],
      ['Separator', 'A character between two values. Here it is one space.'],
      ['Java choice', 'The expression col == 1 ? "" : " " gives empty text in the first column and a space in every other column.']
    ],
    exam: 'For each row from 1 through n, visit columns 1 through row. Print (row + col + 1) % 2 with one space between values. Moving right or down changes the sum by one, so the lights alternate. End each row with a line break.',
    viva: [
      ['Why does every row end with 1?', 'At the last light, col equals row. Twice the row number plus 1 is always odd.'],
      ['What happens when n = 1?', 'The only light is 1. There is no space before or after it.']
    ],
    quiz: [
      ['Which lights appear on row 4?', ['1 0 1 0', '0 1 0 1', '1 1 1 1'], 1, 'The first total is 4 + 1 + 1 = 6, so the row starts at 0 and alternates.'],
      ['At row 3 and col 2, what is printed?', ['0', '1', '6'], 0, 'The sum including the extra 1 is 6. Its remainder after division by 2 is 0.'],
      ['How many spaces separate five lights?', ['5', '6', '4'], 2, 'Only lights 2, 3, 4 and 5 need a space before them.']
    ],
    pseudo: [
      'Read n and start row at 1.',
      'Stop if row exceeds n.',
      'Set col to 1 for the new line.',
      'While col is at most row, add a space if col exceeds 1, print the remainder of row + col + 1 divided by 2, then increase col.',
      'End the line, increase row by 1 and repeat the row test.'
    ],
    bridge: [
      ['the number of lights on the line', 'row'],
      ['the light to test', 'col'],
      ['the on or off setting', '(row + col + 1) % 2'],
      ['choosing the gap before a light', 'col == 1 ? "" : " "']
    ]
  },
  p12: {
    task: 'Print n rows of matching numbers. Count from 1 up to the row number on the left and back down to 1 on the right. Leave 2 × (n − row) spaces between the two sides.',
    intro: 'Kit builds two towers on opposite banks of a river. Number the blocks from each outside edge towards the water. The banks grow inwards by one block each per row until they meet.',
    analogy: 'For n = 3, mark six positions. On row 2 the left tower reads 12, the river fills two positions and the right tower reads 21. The final row reads 123321.',
    think: [
      'Visit 2 × n positions on each row. Count positions from 1 on the left.',
      'On row r the left tower fills the first r positions. When col ≤ row, print col.',
      'The right tower fills the last r positions. It starts just after column 2 × n − row.',
      'Count a right block from the far edge. The last column gets 1, the previous one gets 2. The formula is 2 × n − col + 1.',
      'Print one space at every position between the towers. End the line after the final 1.'
    ],
    patterns: [
      'Matching numbers at opposite edges suggest counting from the left on one side and from the right on the other.',
      'If each bank gains one block, the middle gap loses two spaces per row.'
    ],
    mistakes: [
      'Using ≥ for the right tower starts it one place early. Its first column is 2 × n − row + 1.',
      'Dropping a copy of the middle number breaks the pair. The final row for n = 2 is 1221.'
    ],
    words: [
      ['Mirror', 'The same labels read in reverse order on the other side.'],
      ['Gap', 'The run of blank spaces between the towers. Its length becomes zero when the towers meet.'],
      ['Position', 'One block or space. A label such as 10 takes one position in the loop and two printed digits.'],
      ['String', 'Text in Java. In "" + col, joining the number to empty text turns it into text so one print instruction can handle numbers and spaces.'],
      ['Nested choice', 'A test ? yes : no expression chooses a value. Here the no option contains another test to choose between a right block and a space.']
    ],
    exam: 'For each row r, visit 2 × n positions. Print col at positions 1 through r and 2 × n − col + 1 at positions beyond 2 × n − r. Print a space everywhere between them. The gap has 2 × (n − r) spaces and closes on the final row.',
    viva: [
      ['Why count from the right edge?', 'The final block must say 1 on every line. Counting from that edge keeps the two towers matched.'],
      ['Does n = 1 give one number or two?', 'It gives 11. Each tower contributes a 1 and the gap is empty.']
    ],
    quiz: [
      ['For n = 4, how many spaces separate the towers on row 2?', ['2', '6', '4'], 2, 'Eight positions minus two blocks on each bank leaves four spaces.'],
      ['For n = 3 and row = 2, what fills column 5?', ['1', '2', 'A space'], 1, 'The right tower starts at column 5. Counting from the right gives 6 − 5 + 1 = 2.'],
      ['Which final line fits n = 3?', ['123321', '12321', '123123'], 0, 'Both towers reach 3. Reading left to right gives 123 followed by 321.']
    ],
    pseudo: [
      'Read n and start row at 1.',
      'Stop when the row number exceeds n.',
      'Start col at the left edge, position 1.',
      'For each col through 2 × n, print col if col ≤ row, otherwise print 2 × n − col + 1 if col > 2 × n − row, or a space in the gap.',
      'End the line, advance row by 1 and check again.'
    ],
    bridge: [
      ['the full crossing', '2 * n positions'],
      ['a block on the left', 'col <= row'],
      ['a block on the right', 'col > 2 * n - row'],
      ['its label from the far bank', '2 * n - col + 1']
    ]
  },
  p13: {
    task: 'Print n rows of consecutive ticket numbers starting at 1. Row 1 has one ticket, row 2 has two and each next row adds one ticket. Separate numbers with one space.',
    intro: 'Kit hands out carnival tickets from one long roll. The line of visitors grows by one each round. A new line starts a fresh row of people, but the ticket numbers carry on.',
    analogy: 'The first visitor takes ticket 1. Two friends get 2 and 3. The next three visitors get 4, 5 and 6. Who gets 7? The first visitor in row 4.',
    think: [
      'To find any ticket, count the visitors in all earlier rows, then add the position in this row.',
      'Before row 4 there are 1 + 2 + 3 = 6 visitors. Its second visitor gets ticket 6 + 2 = 8.',
      'Before row r, the earlier counts run from 1 to r − 1. Pair a copy of the list with its reverse. Each pair adds to r.',
      'There are r − 1 pairs. Divide their total by 2 to remove the copy. The earlier count is (r − 1) × r / 2.',
      'Add col to that count. Print the result with a space before it only when col is greater than 1.'
    ],
    patterns: [
      'If a sequence continues across line breaks, find how many items were printed before the current line.',
      'When rows grow by one, a sum of consecutive numbers gives that earlier count.'
    ],
    mistakes: [
      'Printing only col restarts the roll at 1. Add the number of earlier visitors.',
      'Dividing before multiplying can lose a fraction in Java. Multiply the two consecutive numbers first so their product is even.'
    ],
    words: [
      ['Consecutive', 'Following one another without a gap, like 7, 8 and 9.'],
      ['Triangular number', 'A total made by adding whole numbers from 1 up to a chosen number. The first three rows total 6.'],
      ['Position', 'The visitor number within one row, starting at 1.'],
      ['Integer division', 'Java division of two int values drops any fractional part. Here the product divides exactly by 2.'],
      ['Java choice', 'In col == 1 ? "" : " ", the first column gets empty text. Later columns get a space before the number.']
    ],
    exam: 'For row r, the first r − 1 rows contain (r − 1) × r / 2 tickets. Add the current column from 1 through r to get the ticket number. Print a single space between neighbours and a line break after each row. The numbers run from 1 through n × (n + 1) / 2.',
    viva: [
      ['Can we use a ticket counter instead?', 'Yes. Start it at 1 and increase it after each ticket. Keep it outside the row loop so it never resets.'],
      ['Why does the formula work on row 1?', 'No visitors came before it. The earlier count is 0 × 1 / 2 = 0, so the first ticket is 1.']
    ],
    quiz: [
      ['Which tickets belong to row 3?', ['1 2 3', '4 5 6', '3 4 5'], 1, 'The first two rows use three tickets. The next three start with 4.'],
      ['What is the first ticket of row 5?', ['5', '10', '11'], 2, 'The first four rows use 1 + 2 + 3 + 4 = 10 tickets. Add 1 for the first person in row 5.'],
      ['Which number resets at the start of every row?', ['Column position', 'Ticket number', 'Total row count'], 0, 'The column starts at 1. The number of people in earlier rows keeps the tickets moving forward.']
    ],
    pseudo: [
      'Read n and begin with row 1.',
      'Stop if row is greater than n.',
      'Count earlier visitors as (row − 1) × row / 2.',
      'Visit columns 1 through row. Before each ticket except the first, print a space. Print the earlier count plus col.',
      'End the line, advance row and check for another group.'
    ],
    bridge: [
      ['visitors in earlier rows', '(row - 1) * row / 2'],
      ['the current visitor in this group', 'col'],
      ['the ticket number', '(row - 1) * row / 2 + col']
    ]
  },
  p14: {
    task: 'Print n rows of capital letters. Start each row at A and add one more letter per row. Write neighbouring letters together. Use n from 1 to 26.',
    intro: 'Kit stamps alphabet beads for necklaces. The shortest necklace gets A. The next gets AB, and the next gets ABC. Each bead’s place tells Kit which letter to stamp.',
    analogy: 'Imagine a dial pointing to A. For the first bead, leave it there. Turn it one click for B and two clicks from A for C. The number of clicks is always one less than the bead position.',
    think: [
      'Give row 1 one bead. Each row uses as many beads as its row number.',
      'Start col at 1 for every necklace. The letter is col − 1 steps from A.',
      'Java adds the steps to the number for A. At col = 3 it adds 2, giving the number for C.',
      'Convert that number to a char to print the letter. Increase col after each bead and end the line when col passes row.'
    ],
    patterns: [
      'Letters that follow the alphabet from left to right suggest moving forward from A by the column position minus one.',
      'If every row begins with A, use a column counter that starts over for each new row.'
    ],
    mistakes: [
      'Adding col directly skips A and begins at B. Subtract 1 so the first bead needs zero clicks.',
      'Printing the arithmetic result gives a number. Convert the result to char before printing the letter.'
    ],
    words: [
      ['Uppercase', 'The capital form of a letter, such as A or B.'],
      ['char', 'A Java type that can hold a single English letter such as A.'],
      ['Character code', 'A number representing a character. The codes for capital A through Z run from 65 through 90 in order.'],
      ['Offset', 'The distance from the starting letter. C is two steps from A, so its offset is 2.'],
      ['Cast', 'An explicit conversion to a type. Putting (char) before a number asks Java to treat it as a character.']
    ],
    exam: 'For each row from 1 to n, visit columns 1 through row. Print the character obtained by adding col − 1 to the code of A and casting the result to char. End the line after the last bead. With n at most 26 the letters stay within A through Z.',
    viva: [
      ['Why can we add a number to A?', 'Java uses a numeric code for each character. The English capital letters occupy consecutive codes.'],
      ['What is the last letter when n = 26?', 'Column 26 is 25 steps from A. It reaches Z.']
    ],
    quiz: [
      ['Which line belongs to necklace 4?', ['ABCD', 'DDDD', 'BCDE'], 0, 'The four positions are zero, one, two and three steps from A.'],
      ['How many steps from A reach the third bead?', ['3', '2', '1'], 1, 'Position 3 uses 3 − 1 = 2 steps, giving C.'],
      ['What makes Java print C instead of its number 67?', ['An extra space', 'A line break', 'A cast to char'], 2, 'The cast turns the numeric result into a character before printing.']
    ],
    pseudo: [
      'Read n and begin at row 1.',
      'Stop when row exceeds n.',
      'Start the necklace at column 1.',
      'For each col through row, print the letter col − 1 steps after A.',
      'End the line, add 1 to row and check for another necklace.'
    ],
    bridge: [
      ['the number of beads needed', 'row'],
      ['clicks from the A stamp', 'col - 1'],
      ['the stamped letter', "(char) ('A' + col - 1)"]
    ]
  },
  p15: {
    task: 'Print n lines of capital letters, with n from 1 to 26. The first line begins at A and has n letters. Remove the last letter each time until only A remains. Leave no spaces.',
    intro: 'Kit sorts alphabet books onto shelves that get shorter towards the floor. Every shelf begins with book A. The rightmost book changes because each shelf holds one fewer book.',
    analogy: 'Start with ABCD on a shelf. Cover the book at the right and you see ABC. Cover the next one to reveal AB. Finally only A is visible.',
    think: [
      'Start row 1 with all n books. By row 3 two books have disappeared from the right.',
      'At row r the shelf holds n − (r − 1) books. This gives the final column n − r + 1.',
      'Count columns from 1. Move col − 1 letters forward from A and convert the result to a Java character.',
      'Print each letter up to the final column. End the line and move down. The last shelf has width 1, so print just A.'
    ],
    patterns: [
      'When each line keeps the start of the previous line, adjust the last column while keeping the same letter rule.',
      'If the first and last widths are n and 1, check whether one place disappears on each row.'
    ],
    mistakes: [
      'Starting each shelf at a later letter would turn ABC into BC. Restart from A to get AB.',
      'Using n − row for the width loses the last shelf. Include the current shelf by adding 1.'
    ],
    words: [
      ['Prefix', 'A beginning portion of a sequence. AB is a prefix of ABC.'],
      ['Offset', 'The number of steps from A. The first shelf position has offset 0.'],
      ['Width', 'The number of books on a shelf. It drops by one on each new row.'],
      ['Character code', 'A number for a symbol. The codes of capital English letters increase by 1 from A to Z.'],
      ['char cast', 'Writing (char) before the result converts a number into the corresponding Java character.']
    ],
    exam: 'Use rows 1 through n. In row r, visit columns 1 through n − r + 1. Convert the code of A plus col − 1 to char and print it. End the line after the last column. Each row keeps the prefix of the previous row up to its new width.',
    viva: [
      ['Why is the letter based on col when row controls the width?', 'The same shelf position always holds the same letter. Row only decides how many positions are available.'],
      ['What happens at the largest input?', 'For n = 26, the first line goes from A to Z, the second ends at Y and the last contains A.']
    ],
    quiz: [
      ['For n = 5, what appears on row 3?', ['CDE', 'ABC', 'ABCDE'], 1, 'Two books have been removed from the right. The first three remain.'],
      ['Which letter is always on the final shelf?', ['A', 'B', 'Z'], 0, 'The last width is 1. The first position is zero steps from A.'],
      ['For n = 4, which rule gives widths 4, 3, 2, 1?', ['row', 'n − row', 'n − row + 1'], 2, 'Row 1 gives 4 − 1 + 1 = 4. Row 4 gives 4 − 4 + 1 = 1.']
    ],
    pseudo: [
      'Read n and set row to 1 for the top shelf.',
      'Finish if row exceeds n.',
      'Begin the shelf at col = 1.',
      'For each col through n − row + 1, print the letter col − 1 steps after A.',
      'End the shelf, increase row by 1 and repeat the height check.'
    ],
    bridge: [
      ['the remaining shelf space', 'n - row + 1'],
      ['starting again with book A', 'col = 1'],
      ['the letter on a book', "(char) ('A' + col - 1)"]
    ]
  },
  p16: {
    task: 'Print n rows of capital letters. Row 1 has A, row 2 has BB and row 3 has CCC. Each row repeats its own letter as many times as its row number. Use 1 to 26 rows.',
    intro: 'Kit stamps badges at a school fair. Every child in the same team gets the same letter. Team A has one child, team B has two and team C has three.',
    analogy: 'Kit picks the stamp once per team. The stamp stays on C while Kit presses it three times. Only after the third badge does Kit change the stamp to D.',
    think: [
      'Number the teams from 1 through n. The current team number is row.',
      'Find the letter by moving row − 1 steps from A. For team 3, two steps lead to C.',
      'Start col at 1 and print the same letter while col is at most row. Increase col after every stamp.',
      'After the last badge, end the line and advance row. The next team gets a new letter and one extra badge.'
    ],
    patterns: [
      'If every item on one line has the same label, choose the label using row.',
      'When the first line uses A, the number of steps from A is one less than the line number.'
    ],
    mistakes: [
      'Using col in the letter calculation gives ABC on row 3. Use row so every badge says C.',
      'Moving row steps from A starts at B. Subtract 1 so the first team gets A.'
    ],
    words: [
      ['Row counter', 'The number of the current team, starting at 1.'],
      ['Column counter', 'The position of a badge within the team.'],
      ['Character code', 'A number representing a symbol. Capital letters A to Z have consecutive codes.'],
      ['Offset', 'How far to move from a starting point. D has offset 3 from A.'],
      ['Cast to char', 'The Java conversion (char) turns a number into the character with that code.']
    ],
    exam: 'For each row r from 1 to n, add r − 1 to the code of A and convert the result to char. Print that letter r times using the inner loop. End the line before increasing r. The last allowed row, 26, uses Z.',
    viva: [
      ['Why use col when the stamp stays the same?', 'It counts how many badges Kit has stamped and tells the loop when to stop.'],
      ['Could we choose the letter once per team?', 'Yes. The value depends only on row, so it stays fixed throughout the inner loop.']
    ],
    quiz: [
      ['Which badges belong to team 4?', ['ABCD', 'DDDD', 'CCCC'], 1, 'Three steps from A give D. Team 4 needs four copies.'],
      ['Kit stamps the second badge in row 3. What letter appears?', ['C', 'B', 'A'], 0, 'The team number is 3. Position 2 changes the badge count but leaves the stamp on C.'],
      ['Why is the last allowed team 26?', ['A needs two positions', 'Java can count only to 26', 'There are 26 capital English letters'], 2, 'Team 26 uses Z. Another step would move beyond the English capitals.']
    ],
    pseudo: [
      'Read n and start at row 1.',
      'Stop if row exceeds n.',
      'Begin the team with col at 1.',
      'While col is at most row, print the letter row − 1 steps from A, then add 1 to col.',
      'End the line, add 1 to row and repeat the team check.'
    ],
    bridge: [
      ['the team number', 'row'],
      ['the badge being stamped', 'col'],
      ['the team letter', "(char) ('A' + row - 1)"],
      ['the last badge in the team', 'col == row']
    ]
  },
  p17: {
    task: 'Print a centred letter pyramid with 1 to 26 rows. Begin each group of letters at A, climb to the letter for that row, then return to A. Print the middle letter once.',
    intro: 'Kit conducts a choir. Each singer holds a letter. The middle singer has the highest letter in that row. Singers equally far to the left and right hold matching letters.',
    analogy: 'For five singers on row 3, give C to the middle singer. Both neighbours get B. The two singers at the ends get A. Read across to hear ABCBA.',
    think: [
      'The centre stays in column n. On row r, print n − r leading spaces before the first singer.',
      'The centre letter is r − 1 steps from A. On row 3 it is C.',
      'Count how far a singer stands from column n. At columns 2 and 4 with n = 3, the distance is 1 on either side.',
      'Subtract that distance from r − 1. Move that many steps from A and convert the number to a character.',
      'Finish at column n + r − 1. End the line there and move to the next row.'
    ],
    patterns: [
      'When letters rise and then fall around one middle letter, use distance from the centre.',
      'When both ends of a row move out by one place, the number of letters grows by two.'
    ],
    mistakes: [
      'Subtracting a signed difference makes the letters keep climbing on the right. Use Math.abs to get the distance on both sides.',
      'Printing the peak twice gives ABCCBA. Visit column n once to get ABCBA.'
    ],
    words: [
      ['Leading space', 'A blank position before the letters start. This centres the narrow rows.'],
      ['Palindrome', 'A sequence that reads the same in either direction, such as ABA.'],
      ['Math.abs', 'Java gives the distance of a number from zero. Both −2 and 2 give 2.'],
      ['Conditional operator', 'The expression test ? first : second selects first when the test is true and second otherwise. Here it chooses a space or a letter.'],
      ['Cast to char', 'Convert the calculated number to its matching letter with (char).']
    ],
    exam: 'For row r, visit columns 1 through n + r − 1. Print spaces for the first n − r positions. At each remaining column, find the distance to column n. Subtract that distance from the middle letter’s code, convert the result to char and print it. This makes a centred palindrome of 2 × r − 1 letters.',
    viva: [
      ['Why is the middle letter always the highest?', 'Its distance from the centre is zero. Every other singer moves back at least one letter.'],
      ['How many spaces come before ABA when n = 4?', 'ABA is row 2. Leave 4 − 2 = 2 spaces to put B in column 4.']
    ],
    quiz: [
      ['What letters appear in row 3, ignoring spaces?', ['ABC', 'ABCCBA', 'ABCBA'], 2, 'Count up to C, sing it once, then return through B to A.'],
      ['With n = 4, which columns are one step from the centre?', ['3 and 5', '2 and 6', '1 and 7'], 0, 'Column 4 is the centre. Its immediate neighbours are 3 and 5.'],
      ['What does Math.abs(3 − 5) give?', ['−2', '2', '8'], 1, 'The difference is −2. Its distance from zero is 2.']
    ],
    pseudo: [
      'Read n and start with row 1.',
      'Finish if row is greater than n.',
      'Visit columns 1 through n + row − 1 from left to right.',
      'At each column, print a space if col ≤ n − row. Otherwise print the letter row − 1 steps from A moved back by the distance from the centre.',
      'End the line, increase row by 1 and return to the row check.'
    ],
    bridge: [
      ['the middle singer’s place', 'n'],
      ['the gap before the first singer', 'n - row spaces'],
      ['the distance from the conductor’s centre mark', 'Math.abs(n - col)'],
      ['the singer’s letter', "(char) ('A' + row - 1 - Math.abs(n - col))"]
    ]
  },
  p18: {
    task: 'Print n rows of capital letters, with n from 1 to 26. Start with the nth letter alone. Begin each new row one letter earlier and end at the same letter. Put one space between letters.',
    intro: 'Kit paints signs for a garden path. Every path ends at the same gate. Each longer route starts one sign earlier, so its first letter changes while the last one stays fixed.',
    analogy: 'For three signs A, B and C, start at the gate C. Walk back one sign to read B C. Walk back again to read A B C.',
    think: [
      'Find the gate letter. It is n − 1 steps from A, so n = 3 ends at C.',
      'A row with r letters must start r − 1 steps before the gate. Subtracting gives a starting position n − r steps from A.',
      'For column col, move another col − 1 steps from that start. The total distance from A is n − r + col − 1.',
      'Print the matching letter. Use one space before every letter except the first in its row.',
      'Stop at col = r after printing the gate letter. End the line and start the next route.'
    ],
    patterns: [
      'If every row ends at the same letter, find that letter first and count backwards to the start.',
      'When row length and column both affect a letter, separate the starting position from the steps along the row.'
    ],
    mistakes: [
      'Starting every route at A gives A, then A B. Work backwards from the fixed gate to find the correct start.',
      'Putting a space before column 1 shifts the whole route. Add a separator only when another letter came before it.'
    ],
    words: [
      ['Suffix', 'An ending part of a sequence. B C is a suffix of A B C.'],
      ['Offset', 'The number of steps forward from A. Zero means A itself.'],
      ['Character code', 'The number used to represent a character. Consecutive capital letters have consecutive codes.'],
      ['Cast to char', 'Java uses (char) to turn the calculated code into a character.'],
      ['Separator', 'Text between two labels. The choice col == 1 ? "" : " " inserts nothing before the first label and one space before later labels.']
    ],
    exam: 'For row r from 1 to n, visit columns 1 through r. Add n − r + col − 1 to the code of A, convert to char and print. Separate adjacent letters by one space. At col = r the offset is always n − 1, so every line ends at the same letter.',
    viva: [
      ['Where does the last row start?', 'When row equals n, the first letter has offset n − n = 0. It starts at A.'],
      ['How would you check n = 1?', 'The first and last sign are both A. The entire output is one A followed by a line break.']
    ],
    quiz: [
      ['For n = 4, which letters are on row 2?', ['C D', 'A B', 'D C'], 0, 'The gate is D. The two-letter route starts one sign earlier at C.'],
      ['For n = 5, what is the last letter of row 3?', ['C', 'E', 'A'], 1, 'All paths lead to the fifth letter, E. Row 3 reads C D E.'],
      ['How many spaces appear between the letters in A B C D?', ['4', '2', '3'], 2, 'There is a gap before B, C and D. The first letter has no gap before it.']
    ],
    pseudo: [
      'Read n and begin with row 1.',
      'Stop if row is larger than n.',
      'Locate the first letter n − row steps from A.',
      'For each col from 1 through row, print a space if col exceeds 1, then print the letter col − 1 steps beyond the first letter.',
      'End the line, increase row by 1 and check the row limit.'
    ],
    bridge: [
      ['the gate letter’s position in the alphabet', 'n'],
      ['steps from A to the first sign', 'n - row'],
      ['steps along this route', 'col - 1'],
      ['the letter on the sign', "(char) ('A' + n - row + col - 1)"]
    ]
  },
  p19: {
    task: 'Print a square of 2 × n rows and 2 × n columns. Start with a full row of stars. Open a gap in the middle, keep the two widest gaps equal, then close it again.',
    intro: 'Kit opens two star-covered curtains at a puppet theatre. Each line records one moment. First the curtains touch. Then each side pulls back one place at a time, pauses and closes.',
    analogy: 'For n = 3, each curtain covers three places, then two, then one. Hold that opening for another line with one place covered per side. Bring the curtains back to two places each and finally three.',
    think: [
      'Each row has 2 × n positions. Imagine counting columns from both walls, starting with 1 at either wall.',
      'Use the smaller count to find the nearer wall. At column 5 of a six-place stage the counts are 5 and 2, so use 2.',
      'While opening, each side covers n − row + 1 places. While closing, each side covers row − n places.',
      'Take the larger of those two results. In each half the useful count is positive and the other is zero or less.',
      'Print a star when the nearer-wall count is at most the covered width. Print a space otherwise. End the line after 2 × n positions.'
    ],
    patterns: [
      'A matching strip on each edge suggests counting columns from the nearer side.',
      'Two narrowest strips in the middle mean the opening and closing parts each include their narrowest row.'
    ],
    mistakes: [
      'Using the smaller of the two curtain widths can give zero or less. Use Math.max for the width and Math.min for the nearer edge.',
      'Removing a middle line loses the pause. For n = 2 the widths per side must be 2, 1, 1, 2.'
    ],
    words: [
      ['Edge count', 'A column number counted from one wall. The place next to a wall counts as 1.'],
      ['Math.min', 'A Java method that returns the smaller of two numbers. It selects the nearer wall here.'],
      ['Math.max', 'A Java method that returns the larger number. It chooses the positive curtain width here.'],
      ['Gap', 'The blank positions left between the two curtains.'],
      ['Conditional operator', 'In test ? first : second, a true test picks the first value and a false test picks the second. Here that means star or space.']
    ],
    exam: 'Visit every position in a square of side 2 × n. The width covered on each side is the larger of n − row + 1 and row − n. Count the column from its nearer edge, starting at 1. Print a star if that count is within the width and a space otherwise. End each row with a line break.',
    viva: [
      ['Why do both middle rows have the same gap?', 'Rows n and n + 1 each cover one position per side. Both leave 2 × n − 2 blank places.'],
      ['Does a gap appear for n = 1?', 'No. Each side covers one position on both rows. The result is a two-by-two square of stars.']
    ],
    quiz: [
      ['For n = 3, how many spaces appear on row 3?', ['2', '4', '6'], 1, 'The stage is six places wide. One star at each edge leaves four spaces.'],
      ['How many rows show the full curtain sequence for n = 4?', ['4', '7', '8'], 2, 'Four rows open the curtains and four close them. The two middle rows show the same gap.'],
      ['At column 6 of a six-place stage, what is the nearer-wall count?', ['1', '0', '6'], 0, 'The rightmost place is the first column counted from the right.']
    ],
    pseudo: [
      'Read n and start at row 1.',
      'Stop when row exceeds 2 × n.',
      'Choose the larger of n − row + 1 and row − n as the width of one curtain.',
      'Visit columns 1 through 2 × n. Print a star if the count from the nearer wall is within the width, otherwise print a space.',
      'End the line, advance row by 1 and repeat the height check.'
    ],
    bridge: [
      ['the stage width', '2 * n'],
      ['the column count from the nearer wall', 'Math.min(col, 2 * n - col + 1)'],
      ['the width of one curtain', 'Math.max(n - row + 1, row - n)']
    ]
  },
  p20: {
    task: 'Print a butterfly 2 × n columns wide and 2 × n − 1 rows tall. Start with one star on each side. Grow both wings until they meet on one full row, then shrink them.',
    intro: 'Kit decorates matching butterfly wings. Start with two stars at the outer tips. Each lower strip gains one star on each side until the wings touch. Below that line, the wings taper back to their tips.',
    analogy: 'For n = 3, draw five strips of six positions. Each wing takes 1, 2, 3, 2 and 1 places in order. The middle strip is the only one with no blank space.',
    think: [
      'Count n rows down to the widest strip and n − 1 rows below it. The total height is 2 × n − 1.',
      'The wing width grows from the top and shrinks towards the bottom. Take the smaller of row and 2 × n − row.',
      'For each of the 2 × n columns, count from the left and from the right. The right count is 2 × n − col + 1.',
      'Choose the smaller column count. If it fits within the wing width, print a star. Otherwise leave one space.',
      'End the line and advance row. On row n, each wing covers n places so they meet exactly once.'
    ],
    patterns: [
      'For top and bottom halves with a single shared middle, count rows from both ends and use the smaller count.',
      'For matching wings, test one position from the left and its partner equally far from the right. Both should give the same symbol.'
    ],
    mistakes: [
      'Using 2 × n rows can repeat the middle or add a blank line. Count the widest strip only once.',
      'The height and width differ by one. Count backwards from 2 × n columns, including the current column, so the rightmost count is 1.'
    ],
    words: [
      ['Symmetry', 'Matching parts on opposite sides. Here the wings match across the centre.'],
      ['Wing width', 'The number of stars on one side of a row.'],
      ['Math.min', 'A Java method that returns the smaller of two numbers. Equal values give that same number.'],
      ['Column count from the edge', 'Number the nearest outer position 1, then count inwards. Both outside tips have count 1.'],
      ['Conditional operator', 'The expression test ? first : second prints the first choice for true and the second for false when used inside print.']
    ],
    exam: 'For 2 × n − 1 rows, set the width of one wing to the smaller of row and 2 × n − row. Visit all 2 × n columns. Print a star when the smaller of col and 2 × n − col + 1 is at most the wing width. Print a space elsewhere. Only row n is full.',
    viva: [
      ['Why does the reverse row count lack the extra 1 in the column rule?', 'Counting from the end gives size − position + 1. The height is 2 × n − 1, so its minus one cancels the extra one.'],
      ['What is the smallest butterfly?', 'At n = 1 the height is 1 and each wing has one star. The only row is **.']
    ],
    quiz: [
      ['For n = 3, which row is completely filled?', ['Row 2', 'Rows 3 and 4', 'Row 3'], 2, 'The third row has three stars on each side. Together they fill all six positions.'],
      ['For n = 4, how many stars are on one wing of row 6?', ['1', '2', '4'], 1, 'Row 6 is second from the bottom. The smaller of 6 and 8 − 6 is 2.'],
      ['For n = 3, what belongs in column 3 of row 2?', ['A space', 'A star', 'A line break'], 0, 'The wing width is 2. Columns 1, 2, 5 and 6 get stars. Columns 3 and 4 stay blank.']
    ],
    pseudo: [
      'Read n and start at the top with row 1.',
      'Stop when row exceeds 2 × n − 1.',
      'Set the wing width to the smaller of row and 2 × n − row.',
      'For every column from 1 through 2 × n, print a star if the nearer edge count is at most the wing width. Otherwise print a space.',
      'End the line, increase row by 1 and check the height again.'
    ],
    bridge: [
      ['the butterfly’s height', '2 * n - 1'],
      ['the width of one wing', 'Math.min(row, 2 * n - row)'],
      ['the count from the nearer wing tip', 'Math.min(col, 2 * n - col + 1)'],
      ['the one strip where the wings meet', 'row == n']
    ]
  },
  p21: {
    task: 'Print a hollow square of side n. Put a star on every edge and a space in every inside position. Keep all n rows exactly n characters wide.',
    intro: 'Kit is framing a picture for the gallery. The top and bottom strips are solid. In the middle rows, the frame touches only the first and last positions.',
    analogy: 'Slide your finger across a framed picture. At the top you touch the frame all the way across. Halfway down you touch the frame, cross the picture and touch the frame again.',
    think: [
      'Draw n rows with n positions in each. Number both rows and columns from 1.',
      'A position touches the top if row equals 1 and the bottom if row equals n.',
      'It touches the left edge if col equals 1 and the right edge if col equals n.',
      'If any edge test passes, print one star. Otherwise print one space to keep the middle open.',
      'End each row after column n. Try n = 3 to see the first square with a hole.'
    ],
    patterns: [
      'Words like “border”, “outline” and “hollow” suggest testing whether a position touches an edge.',
      'When several edges can meet at a position, combine the tests before printing one symbol.'
    ],
    mistakes: [
      'Skipping an inside position pulls the right edge to the left. Print a space for each missing tile.',
      'Printing once for every matching edge doubles the corners. Make one choice per position.'
    ],
    words: [
      ['Border', 'The outside rows and columns of the square.'],
      ['Interior', 'Positions that touch none of the four edges.'],
      ['Equality test', 'Java uses == to ask if two values are equal.'],
      ['Logical OR', 'The Java symbol || joins tests. One true test is enough for the whole choice to be true.'],
      ['Conditional operator', 'In test ? first : second, Java picks the first value for true and the second for false. Here it chooses a star or a space.']
    ],
    exam: 'Visit all n × n positions with two loops. A position is on the border if its row or column is 1 or n. Print one star for a border position and one space for an interior position. End the line after every n characters.',
    viva: [
      ['Why is a square of side 2 completely filled?', 'Every position belongs to the first or last row. A hole needs at least three rows and three columns.'],
      ['How many stars make a frame of side 4?', 'The top and bottom have four each. The middle two rows have two each, giving 4 + 2 + 2 + 4 = 12.']
    ],
    quiz: [
      ['For n = 5, what goes at row 3, column 5?', ['A space', 'A star', 'A line break only'], 1, 'Column 5 is the right edge. Just one matching edge is enough.'],
      ['How many stars should appear when n = 1?', ['4', '0', '1'], 2, 'All four edges meet at the same position. Kit prints once for that position.'],
      ['For n = 4, how many spaces are on row 2?', ['2', '3', '4'], 0, 'The first and last columns are stars. Columns 2 and 3 are spaces.']
    ],
    pseudo: [
      'Read n and begin at row 1.',
      'Finish if row exceeds n.',
      'Start col at 1 on the left.',
      'While col is at most n, print a star if row or col is 1 or n. Otherwise print a space. Increase col by 1.',
      'End the line, increase row by 1 and repeat the height check.'
    ],
    bridge: [
      ['the top and bottom strips', 'row == 1 || row == n'],
      ['the two side strips', 'col == 1 || col == n'],
      ['joining the four edge tests', '||, meaning any one test can pass'],
      ['a gap for the picture', "' ', one space"]
    ]
  },
  p22: {
    task: 'Print a square of numbers with 2 × n − 1 rows and columns. Put 1 in the centre and increase the number by one on each square ring out to n. Separate neighbouring numbers with one space.',
    intro: 'Kit lays a mosaic around a fountain. The centre tile says 1. Its eight neighbours form a square ring of 2s. Every new ring makes the square one tile wider on each side.',
    analogy: 'Imagine a square frame that grows around the fountain. A tile two steps up and one step right fits inside the same frame as a tile two steps up and two steps right. Both need a frame reaching two steps out.',
    think: [
      'Place the fountain at row n, column n. With n − 1 positions on either side, the side length is 2 × n − 1.',
      'Find the vertical distance by subtracting row from n and ignoring the sign. Do the same for col to get the horizontal distance.',
      'A square ring must reach far enough in both directions. The larger distance tells you how far out the ring is.',
      'Add 1 to that distance. The centre has distances 0 and 0, so its number is 1.',
      'Print each number with one space before it except in column 1. End the line after 2 × n − 1 numbers.'
    ],
    patterns: [
      'If every square shares the same centre, measure how far each position is from that centre.',
      'If corners and side tiles on one ring have equal values, use the larger of the two distances.'
    ],
    mistakes: [
      'Adding distances makes corners too large. A diagonal neighbour has distances 1 and 1 and belongs to ring 2. Adding and then increasing by 1 would give 3.',
      'Using n as the side length leaves no room for both halves. Count the centre once and add n − 1 tiles on each side.'
    ],
    words: [
      ['Concentric squares', 'Squares of different sizes that share a centre.'],
      ['Ring', 'One square layer of tiles around the centre.'],
      ['Math.abs', 'Java gives the distance of a number from zero. Both −3 and 3 give 3.'],
      ['Math.max', 'A Java method that selects the larger of two values. If they match, it returns that value.'],
      ['Separator', 'The space between two tile numbers. In col == 1 ? "" : " ", Java chooses empty text for the first column and one space for later columns.']
    ],
    exam: 'Use a square of side 2 × n − 1 with centre (n, n). Find the absolute differences between each position and the centre along the two directions. Print 1 plus the larger difference. This labels the centre 1 and the outer ring n. Separate values by spaces and end each row with a line break.',
    viva: [
      ['Why does the outside ring always contain n?', 'At least one distance there is n − 1. The other cannot be larger, so adding 1 gives n.'],
      ['How does the pattern look for n = 1?', 'The side length is 1. The only tile is the fountain tile labelled 1.']
    ],
    quiz: [
      ['For n = 3, how many numbers are in each row?', ['5', '3', '6'], 0, 'There are two tiles to the left, one centre tile and two to the right.'],
      ['For n = 4, what number goes at row 2, column 5?', ['2', '3', '4'], 1, 'The distances from (4, 4) are 2 and 1. The larger is 2. Add 1 to get 3.'],
      ['Which operation gives the distance to the correct square ring?', ['Add both distances', 'Take the smaller distance', 'Take the larger distance'], 2, 'A square reaches just as far sideways as it does upwards. Use the larger distance to cover both directions.']
    ],
    pseudo: [
      'Read n and work out the side length 2 × n − 1.',
      'Start row at 1 and stop if it exceeds the side length.',
      'Visit every column from 1 through the side length.',
      'At each tile, find both distances from the centre. Print a space if col exceeds 1, then print 1 plus the larger distance.',
      'End the line, increase row by 1 and check the height again.'
    ],
    bridge: [
      ['the fountain position', 'row and col both equal n'],
      ['vertical steps to the fountain', 'Math.abs(n - row)'],
      ['horizontal steps to the fountain', 'Math.abs(n - col)'],
      ['the tile number', '1 + Math.max(Math.abs(n - row), Math.abs(n - col))']
    ]
  },
  p23: {
    task: 'Make an n by n checkerboard using R for red and B for blue. Start with R in the top-left corner. Change colour at each step across or down. Write the letters together.',
    intro: 'This original quilt exercise gives you three questions for reading a pattern. How many rows do you see? How many places are in each row? Which rule picks the symbol at one place?',
    analogy: 'Kit sews a red patch into the top-left corner. The patch on its right is blue. The patch below it is blue too. Move right and then down, and the two colour changes bring you back to red.',
    think: [
      'Count the rows. The quilt is n patches tall, so row goes from 1 through n.',
      'Count the places across. Every row is n patches wide, so col goes from 1 through n each time.',
      'Find the colour rule. At the top left, row + col is 2, an even number. Give every even sum an R.',
      'A move right or down adds 1 to the sum and makes an even sum odd or an odd sum even. Give odd sums a B.',
      'Print one letter per patch. End each line after n letters. Check n = 2 by reading RB above BR.'
    ],
    patterns: [
      'Equal row lengths suggest fixed loop limits. Work out the symbol only after you know the shape.',
      'When horizontal and vertical neighbours always differ, test whether the sum of the two positions is even.'
    ],
    mistakes: [
      'Counting only columns repeats the first row. Include row in the colour rule so the next row starts with the other colour.',
      'An extra space between patches changes the printed width. Print exactly one letter for each position.'
    ],
    words: [
      ['Checkerboard', 'A grid of two colours where neighbours across an edge always differ.'],
      ['Symbol', 'The character printed at a position. R and B are the two symbols here.'],
      ['Parity', 'Whether a whole number is even or odd. An even number divides by 2 with no remainder.'],
      ['Remainder test', 'In Java, (row + col) % 2 == 0 asks if the sum divides into pairs with nothing left.'],
      ['Conditional operator', 'The expression test ? first : second chooses the first value for true and the second for false. The choices here are R and B.']
    ],
    exam: 'First identify the number of rows, the width of each row and the rule for a symbol. For a square checkerboard, run both counters from 1 through n. Print R when row + col is even and B when it is odd. Each horizontal or vertical move changes the sum by one, so neighbouring patches alternate.',
    viva: [
      ['Why do two patches touching only at a corner have the same colour?', 'A diagonal move changes the sum by 2, 0 or −2. Each change keeps the sum even or keeps it odd.'],
      ['How could you start the quilt with blue?', 'Keep the same rows and columns. Swap the two letter choices so an even sum gives B.']
    ],
    quiz: [
      ['What is the width of row 2 when n = 5?', ['2', '4', '5'], 2, 'Every line has the same five positions. Only the starting colour changes.'],
      ['Which patch goes at row 3, column 2?', ['B', 'R', 'A space'], 0, 'The sum is 5, which leaves 1 after division by 2. An odd sum gives B.'],
      ['If the first row is RBR, what is the second?', ['RBR', 'BRB', 'BBB'], 1, 'The patch below each R is B and the patch below B is R.']
    ],
    pseudo: [
      'Read the side length n and start row at 1.',
      'Stop when row exceeds n.',
      'Start the new strip at col = 1.',
      'While col is at most n, print R for an even sum of row and col or B for an odd sum. Add 1 to col.',
      'End the strip, increase row by 1 and repeat the row test.'
    ],
    bridge: [
      ['the side length of the quilt', 'n'],
      ['the patch position', 'row and col'],
      ['checking for a red patch', '(row + col) % 2 == 0'],
      ['choosing the patch colour', "(row + col) % 2 == 0 ? 'R' : 'B'"]
    ]
  },
  p24: {
    task: 'Draw an X on an n by n grid. Print a star on either diagonal and a space everywhere else. If both diagonals meet at one position, print just one star there.',
    intro: 'In this original night-sky exercise, Kit lights two lines of stars from corner to corner. The trick is to find both lines using positions, then decide once whether to light each place.',
    analogy: 'Imagine two strings of lights stretched across a square window. One starts at each top corner. Follow both down one row at a time. With five places across, they share the middle light. With four, they cross between lights.',
    think: [
      'Draw n rows with n positions per row. Keep the spaces so every star stays in its column.',
      'Trace the line from the top left. From (1, 1), move down one and right one at each step. The row and column numbers always match.',
      'Trace the line from the top right. It starts at (1, n). As row increases by 1, col decreases by 1, so their sum stays n + 1.',
      'Join the two tests with OR. If either passes, print one star. If neither passes, print one space.',
      'End the line after column n. Try n = 3 and n = 4 to see a shared centre and a crossing between positions.'
    ],
    patterns: [
      'A diagonal running down and right has equal row and column numbers when it begins at the top left.',
      'For its mirror, look for a fixed sum. Test the two top corners and the middle before drawing the whole shape.'
    ],
    mistakes: [
      'Testing row + col == n shifts the second diagonal left. The top-right corner is (1, n), so the sum must be n + 1.',
      'Two separate print instructions can light the shared centre twice. Combine the tests, then print one symbol for the position.'
    ],
    words: [
      ['Diagonal', 'A line that joins opposite corners of a square.'],
      ['Symmetry', 'Matching positions on opposite sides. Reflecting the first diagonal across the vertical middle gives the other.'],
      ['Overlap', 'A position on both lines. This happens once when n is odd.'],
      ['Logical OR', 'Java uses || to combine tests. The result is true when either test passes, including when both pass.'],
      ['Conditional operator', 'In test ? first : second, a true test chooses the first value. A false test chooses the second. Here that means a star or a blank space.']
    ],
    exam: 'Visit every position of the n by n grid. The first diagonal satisfies row = col. The other satisfies row + col = n + 1. Combine the tests with logical OR and print one star if either holds, or a space otherwise. An odd-sized grid has one shared centre, which is printed once.',
    viva: [
      ['How many stars are there in a five-by-five sky?', 'Each diagonal has five stars. The centre belongs to both, so count it once. That gives 5 + 5 − 1 = 9 stars.'],
      ['Why is there no shared star for even n?', 'A shared star would need twice its row number to equal n + 1. For even n, that sum is odd, so no whole row number works.']
    ],
    quiz: [
      ['For n = 5, which columns light up in row 2?', ['1 and 5', '2 and 4', '2 and 3'], 1, 'Column 2 matches the row. Column 4 makes the sum 6, which is n + 1.'],
      ['How many stars appear in the middle row of a three-by-three sky?', ['3', '2', '1'], 2, 'Both tests pass at (2, 2). One position gets one star.'],
      ['Which test finds the diagonal from the top right?', ['row + col == n + 1', 'row == col', 'row + col == n'], 0, 'The top-right position has row 1 and column n. Moving down and left keeps their sum at n + 1.']
    ],
    pseudo: [
      'Read n and start on row 1.',
      'Stop if row exceeds n.',
      'Begin the current line at col = 1.',
      'Visit each column through n. Print a star if row equals col or their sum equals n + 1. Otherwise print one space.',
      'End the line, add 1 to row and check for another line.'
    ],
    bridge: [
      ['the line from the top left', 'row == col'],
      ['the line from the top right', 'row + col == n + 1'],
      ['one choice for both strings of lights', 'row == col || row + col == n + 1'],
      ['a dark place in the sky', "' ', one space"]
    ]
  }
};
if(typeof module!=='undefined')module.exports=PatternNotes;
