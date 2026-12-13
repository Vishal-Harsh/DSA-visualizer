const DigitNotes = {
  digits: {
    intro: 'How many stamps does Kit need for a parcel label? The number 1002 uses four stamps. Both zeros take a place on the label. We can count those places by taking one digit off the right end at a time.',
    analogy: 'Imagine peeling the last stamp from 1002. The label now reads 100. Peel again to get 10, then 1. One last peel empties the label. Kit has removed four stamps.',
    think: [
      'Take a whole number n from 0 to 5000. Copy it into left and start count at 0.',
      'If the original number is 0, the label has just one stamp. Return 1 now.',
      'For a positive left, count its last digit by adding 1 to count. The value of that digit does not matter.',
      'Divide left by 10 and keep the whole-number part. For example, 1002 becomes 100. The two zeros are still waiting to be counted.',
      'Repeat until left reaches 0. Now it means the label is empty. Return count.'
    ],
    patterns: [
      'If the question asks how many digits a whole number needs, count how many times you can remove a final digit.',
      'If every digit counts equally, you can skip reading its value. One division removes one place.'
    ],
    mistakes: [
      'A loop that runs only for positive values skips the input 0. Handle this single-digit label separately.',
      'Adding another stamp when left reaches 0 overcounts positive inputs. The extra check is only for an original label of 0.'
    ],
    words: [
      ['Digit', 'One symbol from 0 to 9. A number can have several digits.'],
      ['Decimal', 'A way of writing numbers using ten digits. Each place to the left is worth ten times as much.'],
      ['Leading zero', 'An extra zero written before the first nonzero digit. These numbers have no leading zeros.'],
      ['O(d) time', 'The amount of work grows with the number of digits d. Each new digit needs one more pass.'],
      ['O(1) extra space', 'A fixed number of variables is enough for short and long labels alike.'],
      ['Counter', 'A variable that remembers how many times something happened. Here count records stamps.'],
      ['Integer division', 'Java division of two int values drops the fractional part. For a positive number, dividing by 10 removes the last digit.'],
      ['/=', 'Divide the saved value and store the result back. For these whole numbers, left /= 10 means left = left / 10.']
    ],
    exam: 'If n is 0, return 1. Otherwise copy n to left and initialise count to 0. While left is positive, increase count and divide left by 10 using integer division. Each pass removes one digit. For d digits this takes O(d) time and O(1) extra space because only a fixed number of variables is needed.',
    viva: [
      ['Could we count the characters on the label instead?', 'Yes. Converting n to text and reading its length works, including for 0. That creates a text copy with one character per digit. Division avoids the copy.'],
      ['Why does 100 have three digits when two are zero?', 'The loop visits 100, 10 and 1. Both zero stamps are counted before the final 1.']
    ],
    quiz: [
      ['How many stamps does the label 0 need?', ['0', '1', '10'], 1, 'The number zero is written with one digit. The special case returns 1.'],
      ['After one integer division of 407 by 10, what is left?', ['40', '7', '4'], 0, 'Java drops the fractional part of 40.7. The zero in 40 still takes a place.'],
      ['How many passes does the loop make for 5000?', ['1', '3', '4'], 2, 'The positive values are 5000, 500, 50 and 5. The next value is 0 and ends the loop.']
    ],
    pseudo: [
      'Copy n into left and set count to 0.',
      'If n is 0, return 1 immediately.',
      'Check whether left is positive.',
      'If yes, add 1 to count.',
      'Divide left by 10, discard the fraction and repeat the check.',
      'When no digits remain, return count.'
    ],
    bridge: [
      ['the original parcel label', 'n'],
      ['the part still on the parcel', 'left'],
      ['tallying one stamp', 'count++'],
      ['peeling off the rightmost stamp', 'left /= 10']
    ]
  },
  odd: {
    intro: 'Kit spots a line of ladybugs, each carrying one digit. How many carry odd digits? A number such as 312 is even, yet two of its digits, 3 and 1, are odd.',
    analogy: 'Read the ladybugs in 3150 from the right. The 0 walks past. Give a point each to 5, 1 and 3. Kit has three points, even though the whole number ends in 0.',
    think: [
      'Copy n to left and set count to 0. We want a count of individual odd digits, including repeats.',
      'For a positive left, find left % 10. This gives the last digit. For 247 it gives 7.',
      'Divide that digit into pairs. A remainder of 1 means it is odd. Increase count only in that case.',
      'Remove the digit using integer division by 10, whether it was odd or even. Test the next digit if left is still positive.',
      'Return count. For n = 0 the loop is skipped and count stays 0, which is correct because zero is even.'
    ],
    patterns: [
      'A request to count digits with a property needs two actions. Isolate one digit, then test it.',
      'Words like “odd”, “even” or “pairs” suggest checking the remainder after division by 2.'
    ],
    mistakes: [
      'Testing the original number only once tells you about its last digit. Keep removing digits to inspect the rest.',
      'Moving the division inside the odd case makes the loop stick at an even digit. Remove one digit on every pass.'
    ],
    words: [
      ['Odd digit', 'A digit that leaves one spare after making pairs. The odd digits are 1, 3, 5, 7 and 9.'],
      ['Even digit', 'A digit divisible by 2 with no remainder. These digits are 0, 2, 4, 6 and 8.'],
      ['Remainder', 'What is left after making complete groups. The Java operator % finds this number.'],
      ['!=', 'A Java comparison meaning “is different from”. The test != 0 checks for a nonzero result.'],
      ['Condition', 'A question with a true or false answer. Here it decides whether to count a ladybug.'],
      ['O(d) time and O(1) extra space', 'Inspect each of the d digits once and reuse the same small set of variables.'],
      ['Integer division', 'For these whole numbers, left /= 10 removes one digit from the right.']
    ],
    exam: 'Start count at 0 and inspect a copy of n. While the copy is positive, use % 10 to obtain its last digit. Increment count if that digit leaves a nonzero remainder after division by 2. Remove the digit with integer division by 10. The loop visits d digits in O(d) time and uses O(1) extra space.',
    viva: [
      ['Could Kit count the odd symbols in text?', 'Yes. Convert the number to text and check each character against 1, 3, 5, 7 and 9. The numeric method avoids storing the characters.'],
      ['Does 111 contribute one odd digit or three?', 'Three. There are three different positions, and the digit at each position is odd.']
    ],
    quiz: [
      ['How many odd digits are in 2041?', ['0', '2', '1'], 2, 'Only 1 is odd. The 2, 0 and 4 all leave no remainder when divided by 2.'],
      ['What does the first % 10 do for 183?', ['Gives the digit 3', 'Gives 18', 'Counts all three digits'], 0, 'Eighteen groups of ten use 180. The remainder is 3, ready for the odd test.'],
      ['Which action still happens after checking an even digit?', ['Increase count', 'Remove the digit', 'Return immediately'], 1, 'The count stays the same, but Kit must move on to check the next ladybug.']
    ],
    pseudo: [
      'Set left to n and count to 0.',
      'Check whether left is positive.',
      'If yes, take the remainder of left divided by 10.',
      'Add 1 to count only if that digit is odd.',
      'Remove the last digit from left and repeat the check.',
      'When left is 0, return count.'
    ],
    bridge: [
      ['the ladybugs still waiting', 'left'],
      ['the digit on the last ladybug', 'left % 10'],
      ['testing whether that digit is odd', '(left % 10) % 2 != 0'],
      ['one more odd digit spotted', 'count++'],
      ['moving past the checked ladybug', 'left /= 10']
    ]
  },
  reverse: {
    intro: 'Kit takes coaches from the back of a number train and joins them to a new train. Move the last coach first, then the next one. The number on the new train reads backwards.',
    analogy: 'Start with train 102. Coach 2 starts the new train. Attaching coach 0 makes 20, then coach 1 makes 201. The zero between the two coaches keeps its place.',
    think: [
      'Keep the original train in n. Copy it to left and start the reversed number rev at 0.',
      'While left is positive, read the rear coach using left % 10.',
      'Move every digit in rev one place left by multiplying by 10. Add the rear digit in the empty units place.',
      'Remove the coach from left with integer division by 10. Repeat until left is 0.',
      'Return rev as a number. For 1200 the successive values of rev are 0, 0, 2 and 21. Zeros at the front do not change a number’s value.'
    ],
    patterns: [
      'To rebuild a number in reverse order, take digits from the right and attach them to the right of a new number.',
      'If a task asks for an integer, leading zeros disappear. A task asking for an exact sequence of characters could keep them.'
    ],
    mistakes: [
      'Adding the next digit without multiplying by 10 gives a sum. To join 3 to 4, calculate 4 × 10 + 3 = 43.',
      'Skipping every zero breaks 102. Multiply by 10 on every pass, including when the digit being added is 0.'
    ],
    words: [
      ['Integer', 'A whole number with no fractional part. In this exercise all inputs are between 0 and 5000.'],
      ['Units place', 'The rightmost position in a whole number. In 42 it holds 2.'],
      ['Remainder', 'What is left after division into whole groups. In Java left % 10 finds the units digit.'],
      ['Append', 'Attach something at the end. Multiplying by 10 and adding a digit appends it to a decimal number.'],
      ['Leading zero', 'A zero before the first nonzero digit. It adds no value to an integer.'],
      ['O(d) time and O(1) extra space', 'A train of d digits takes one pass per digit. Two working numbers hold the changing values.'],
      ['Integer division', 'Dividing two Java int values drops the fractional part. The update left /= 10 removes the rear digit.']
    ],
    exam: 'Copy n to left and set rev to 0. While left is positive, update rev to rev × 10 + left % 10. Remove the last digit of left using integer division by 10. Return rev. The multiplication makes room for each new digit. For d digits the time is O(d) and the extra space is O(1).',
    viva: [
      ['Can we reverse the digits as text?', 'Yes. Reverse the characters and convert the result back to a number to remove leading zeros. The arithmetic solution saves the memory for a copy of the digits.'],
      ['Can a reversed answer be larger than 5000?', 'Yes. For example, 4999 becomes 9994. The limit applies to the input. Every reversed answer here fits in a Java int.']
    ],
    quiz: [
      ['If rev is 32 and the next coach is 7, what is the new rev?', ['327', '39', '732'], 0, 'Move 32 one place left to make 320. Add 7 to get 327.'],
      ['What integer comes back for 1200?', ['1200', '2100', '21'], 2, 'The two rear zeros are read first. They leave rev at 0 until 2 and then 1 arrive.'],
      ['What is the reverse of 1002?', ['21', '2001', '2100'], 1, 'The values of rev are 2, 20, 200 and 2001. Both middle zeros matter.']
    ],
    pseudo: [
      'Copy n to left and start rev at 0.',
      'Check whether any positive part of left remains.',
      'If yes, multiply rev by 10 and add the final digit of left.',
      'Remove that digit from left and repeat the check.',
      'When left reaches 0, return rev.'
    ],
    bridge: [
      ['the remaining train', 'left'],
      ['the coach at the rear', 'left % 10'],
      ['the new train with that coach attached', 'rev = rev * 10 + left % 10'],
      ['uncoupling the rear coach', 'left /= 10']
    ]
  },
  palin: {
    intro: 'A palindrome reads the same forwards and backwards. Kit lines up numbered lanterns by a lake. Compare the lanterns read from the left with their reflections read from the right. Does the order match?',
    analogy: 'Stand by the lanterns 1, 2, 2, 1 and read from either end. Both readings give 1221. Change the last lantern to 3. Now one direction gives 1223 and the other gives 3221.',
    think: [
      'Keep n unchanged for the final comparison. Put a working copy in left and start rev at 0.',
      'For a positive left, read the rightmost digit with left % 10.',
      'Attach it to rev by multiplying rev by 10 and adding the digit. Remove the digit from left by dividing by 10.',
      'For 1221 the reflection grows through 1, 12, 122 and 1221. Wait until every digit has been read.',
      'Compare n with rev and return true if they match. For 0 the loop is skipped. Both values are 0, so it also passes.'
    ],
    patterns: [
      'When a question mentions reading the same from either end, compare the original order with its reverse.',
      'If the first and last digits match, keep checking. A middle pair can still disagree.'
    ],
    mistakes: [
      'Dividing n itself by 10 loses the original value. Remove digits from left so n is available for the final comparison.',
      'Comparing only the outer digits accepts 1231 by mistake. Its reverse is 1321, so the middle pair fails.'
    ],
    words: [
      ['Palindrome', 'A sequence that is unchanged when read in reverse order. Both 7 and 1001 are palindromes.'],
      ['Working copy', 'A separate value you can change while keeping the original available.'],
      ['Remainder', 'For a whole number here, left % 10 gives the final digit.'],
      ['Reverse', 'The number built by reading digits from the last to the first.'],
      ['Equality test', 'The Java expression n == rev asks whether two numbers have the same value.'],
      ['O(d) time and O(1) extra space', 'Building the reflection takes one step per digit. The number of variables stays fixed as the digit count d grows.'],
      ['Boolean', 'A result that is either true or false. Here true means the two readings match.']
    ],
    exam: 'Preserve n and reverse a copy digit by digit. Each time, multiply rev by 10, add the final digit and remove that digit from the copy. Return whether n equals rev. Equal readings mean the number is a palindrome. This takes O(d) time for d digits and O(1) extra space.',
    viva: [
      ['Could Kit compare both ends directly?', 'Yes. Convert the number to text, compare the first and last characters and move inward until a mismatch or the middle. This can stop early, but the text copy takes space for d characters.'],
      ['Can a positive number ending in zero pass?', 'No. Its reverse loses that zero at the front and has fewer digits. Zero itself passes because it contains just one digit.']
    ],
    quiz: [
      ['Which number reads the same in both directions?', ['1201', '1221', '1122'], 1, 'Reversing 1221 gives 1221. The other two reverse to 1021 and 2211.'],
      ['Which variable still holds the original number at the end?', ['left', 'rev', 'n'], 2, 'The loop changes left and builds rev. It leaves n untouched for the final check.'],
      ['What does the method return for 1010?', ['false', 'true', '101'], 0, 'The reversed number is 101. Comparing 1010 with 101 gives false. The method returns the comparison.']
    ],
    pseudo: [
      'Keep n, copy it to left and set rev to 0.',
      'Check whether left is greater than 0.',
      'If yes, attach the last digit of left to rev.',
      'Divide left by 10, keep its whole part and go back to the check.',
      'After all digits are read, return whether n equals rev.'
    ],
    bridge: [
      ['the original lantern order', 'n'],
      ['the lanterns still to read', 'left'],
      ['building the reflected order', 'rev = rev * 10 + left % 10'],
      ['checking whether the readings match', 'n == rev']
    ]
  },
  largest: {
    intro: 'Kit checks surfboards on the beach. Each board has one digit painted on it. To find the largest digit, Kit only needs to remember the highest label seen so far.',
    analogy: 'Read the boards in 2842 from the right. First remember 2, then replace it with 4 and then 8. The last 2 cannot beat 8, so Kit keeps 8.',
    think: [
      'Copy n into left. Start best at 0 because every digit is at least 0.',
      'If left is positive, use left % 10 to read the next surfboard label from the right.',
      'Compare that digit with best. Keep the larger value. If they match, the saved number stays the same.',
      'Remove the checked digit using integer division by 10. Repeat until left is 0.',
      'Return best. When the input is 0 there is no loop pass. The initial 0 already gives the correct largest digit.'
    ],
    patterns: [
      'When the task asks for the highest value, keep the best candidate and compare each new item with it.',
      'When the items are digits of one number, separate a single digit with % 10 before comparing.'
    ],
    mistakes: [
      'Comparing best with the whole remaining number can give an answer above 9. Compare with left % 10.',
      'Replacing best on every pass can forget a larger digit. Use Math.max so the saved value can only stay the same or increase.'
    ],
    words: [
      ['Maximum', 'The greatest value in a collection. Several boards may share that value.'],
      ['Digit', 'A single decimal symbol from 0 to 9. The largest digit of 40 is 4.'],
      ['Remainder', 'The amount left after forming equal groups. The remainder after dividing by 10 gives the final digit.'],
      ['Math.max', 'A Java method that returns the larger of two numbers. For equal inputs it returns their common value.'],
      ['Running maximum', 'The largest value seen up to the current step. The variable best holds it here.'],
      ['O(d) time and O(1) extra space', 'For a positive input, checking d labels takes d comparisons and uses the same few variables throughout.'],
      ['Integer division', 'Dividing a positive Java int by 10 and keeping the whole part removes its final digit.']
    ],
    exam: 'Start best at 0 and set left to n. While left is positive, replace best with the larger of best and left % 10, then remove the digit using integer division by 10. After each comparison best holds the largest digit inspected. Return best. The time is O(d) for d digits and the extra space is O(1).',
    viva: [
      ['Could Kit arrange the labels in order first?', 'Yes. Collecting and sorting the digits puts the largest at one end. One scan finds it directly and avoids storing a separate list.'],
      ['Could Kit stop as soon as a 9 appears?', 'Yes. No decimal digit can beat 9. The displayed loop checks every digit so you can watch best stay at 9.']
    ],
    quiz: [
      ['What is the largest digit of 4053?', ['4053', '4', '5'], 2, 'The digits from the right are 3, 5, 0 and 4. Nothing after 5 beats it.'],
      ['If best is 7 and the next label is also 7, what happens?', ['best becomes 14', 'best stays 7', 'best becomes 0'], 1, 'Math.max chooses the larger value. Equal values both give the same 7.'],
      ['Why is 0 a safe starting value?', ['No digit is below 0', 'Every number contains 0', '0 is the largest digit'], 0, 'All digits are between 0 and 9. The first larger digit replaces 0, and the input 0 is already handled.']
    ],
    pseudo: [
      'Copy n to left and set best to 0.',
      'Check whether left is positive.',
      'If yes, keep the larger of best and the final digit of left.',
      'Remove the final digit and check left again.',
      'Once left is 0, return best.'
    ],
    bridge: [
      ['the highest board number so far', 'best'],
      ['the label being inspected', 'left % 10'],
      ['keeping the higher label', 'best = Math.max(best, left % 10)'],
      ['passing the checked board', 'left /= 10']
    ]
  }
};
if(typeof module!=='undefined')module.exports=DigitNotes;
