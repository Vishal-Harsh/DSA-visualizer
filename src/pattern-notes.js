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
  }
};
if(typeof module!=='undefined')module.exports=PatternNotes;
