const ArrayNotes = {
  sum: {
    intro: 'Kit drives a cart past a row of coin purses. Each purse shows how many coins it contains. Adding its number to the cart total tells us how many coins Kit has collected so far.',
    analogy: 'Three purses hold 4, 2 and 4 coins. The cart starts at 0, then holds 4, 6 and finally 10. Both purses marked 4 contribute to the total.',
    think: [
      'Keep the purse amounts in an array called arr. An index is a position. Java counts positions from 0, so the first amount is arr[0].',
      'Start i at 0 and sum at 0. Before we visit any purses, the cart is empty.',
      'Check whether i is less than arr.length. For three purses, the valid positions are 0, 1 and 2.',
      'Add arr[i] to sum. Increase i by 1 to move to the next purse, then test again.',
      'When i equals the length, every amount has been added exactly once. Return sum.'
    ],
    patterns: [
      'Words like “total”, “altogether” or “combined value” suggest keeping a running sum.',
      'If every position contributes once, one trip from left to right is enough. The order of the values can stay as it is.'
    ],
    mistakes: [
      'Adding i gives a sum of positions. Use arr[i] to add the amount in that position.',
      'Putting sum = 0 inside the loop empties the cart at each stop. Set the starting total once before the loop.'
    ],
    words: [
      ['Array', 'A row of numbered slots. A Java int array holds a whole number in each slot.'],
      ['Zero-based index', 'The first position is 0. If there are n items, the last position is n − 1.'],
      ['Length', 'The number of items. In Java arr.length gives this number.'],
      ['Running sum', 'The total of all amounts visited so far.'],
      ['+=', 'Add the value on the right to the saved value on the left. Here sum += arr[i] updates the total.'],
      ['O(n) time and O(1) extra space', 'For n purses the loop does n additions and keeps just a position and a total.']
    ],
    exam: 'Initialise sum and i to 0. While i is less than the array length, add arr[i] to sum and increment i. Before each check, sum contains the total of the first i elements. Return sum after the loop. One scan takes O(n) time and O(1) extra space.',
    viva: [
      ['Could we begin with the first amount instead of zero?', 'Yes, because this array has at least one item. Set sum to arr[0] and begin at i = 1 so the first amount is counted once.'],
      ['Would a table of running totals help?', 'It helps when we need many totals for parts of the same array. For one grand total, a single variable saves the memory for that table.']
    ],
    quiz: [
      ['What is the total for [4, 2, 4]?', ['6', '10', '3'], 1, 'Each purse counts once. Add 4 + 2 + 4 to get 10.'],
      ['In [6, 3, 8], which amount is arr[1]?', ['6', '8', '3'], 2, 'Index 0 holds 6. The next position, index 1, holds 3.'],
      ['For the single purse [7], what is i just after adding 7 and moving on?', ['1', '0', '7'], 0, 'The position moves from 0 to 1. This equals the length, so the loop stops with sum = 7.']
    ],
    pseudo: [
      'Read the purse amounts into arr.',
      'Set sum and i to 0.',
      'Check whether i is less than the length.',
      'If yes, add the amount at position i to sum.',
      'Increase i by 1 and return to the check.',
      'When the check says no, return sum.'
    ],
    bridge: [
      ['the row of purses', 'arr'],
      ['the next purse position', 'i'],
      ['the amount inside that purse', 'arr[i]'],
      ['putting those coins in the cart', 'sum += arr[i]'],
      ['driving to the next stop', 'i++']
    ]
  },
  oddArray: {
    intro: 'Kit earns one point for each sports ball marked with an odd number. A ball marked 9 scores one point, just like a ball marked 3. The job is to count qualifying balls.',
    analogy: 'Put balls 3, 8, 3 and 5 on a bench. Kit earns a point for the first 3, passes 8 and earns one point each for the second 3 and the 5. The score is 3.',
    think: [
      'Read the ball labels as an array arr. Java starts its index at 0, so arr[0] is the first ball and arr[1] is the second if it exists.',
      'Set i and count to 0. The first records our position and the second records points.',
      'While i is less than arr.length, check arr[i] % 2. The remainder is zero when the number divides evenly into pairs.',
      'If the remainder is different from zero, increase count by exactly 1.',
      'Increase i for every ball, even one that earns no point. Check the new position and return count when the bench ends.'
    ],
    patterns: [
      'For “how many values satisfy this rule?”, check each value and add one point when it passes.',
      'When a question mentions odd and even numbers, divide by 2 and examine the remainder.'
    ],
    mistakes: [
      'Testing i % 2 checks the position. A ball at index 0 can still have an odd label. Test arr[i] instead.',
      'Adding the label itself turns the score into a sum of odd numbers. Use count++ so each odd ball adds only one.'
    ],
    words: [
      ['Array', 'A collection of values stored in numbered positions. Each entry here is one ball label.'],
      ['Zero-based index', 'A position counted from 0. The final ball is at index arr.length − 1.'],
      ['Remainder', 'What is left after division into whole groups. Java uses % to find it.'],
      ['Odd number', 'An integer that cannot be divided evenly by 2.'],
      ['!=', 'Java reads this comparison as “is different from”.'],
      ['O(n) time and O(1) extra space', 'The loop tests n labels once each, using a fixed number of counters.']
    ],
    exam: 'Start count at 0. For every valid index i, increase count by 1 when arr[i] % 2 != 0. Advance i after every test and return count at the end. Repeated odd values count separately. The scan takes O(n) time and O(1) extra space.',
    viva: [
      ['Could Kit collect the odd balls first?', 'Yes. Keeping each odd label in a new list and reading the list size gives the same result. A counter saves that extra storage.'],
      ['Why does the position move even after an even ball?', 'A failed test means this ball earns no point. Staying at the same position would test it forever.']
    ],
    quiz: [
      ['For [5, 5, 2], how many points does Kit earn?', ['2', '1', '10'], 0, 'Two different balls carry 5. Each earns one point.'],
      ['Which test checks the number on the current ball?', ['i % 2 != 0', 'arr[i] % 2 != 0', 'count % 2 != 0'], 1, 'Only arr[i] gives the label. The other expressions test the position or the score.'],
      ['What does Kit return for [2, 6, 8]?', ['3', '16', '0'], 2, 'Every label divides evenly by 2. The starting score stays at zero.']
    ],
    pseudo: [
      'Read the ball labels into arr.',
      'Begin with i = 0 and count = 0.',
      'Check whether i is below the length.',
      'If a ball remains, add 1 to count only when its label is odd.',
      'Move to the next ball and repeat the position check.',
      'After all balls have been checked, return count.'
    ],
    bridge: [
      ['the number printed on a ball', 'arr[i]'],
      ['the odd label test', 'arr[i] % 2 != 0'],
      ['one point earned', 'count++'],
      ['moving along the bench', 'i++']
    ]
  },
  sorted: {
    intro: 'Kit is crossing numbered stepping stones. A step to the same number is safe. So is a step to a bigger number. A single step down means the row fails the test.',
    analogy: 'Walk along 2, 2, 5, 4. The first step stays level, then the numbers rise from 2 to 5. The drop from 5 to 4 tells Kit to stop.',
    think: [
      'Java counts array positions from 0. A comparison needs two stones, so start i at 1. The first pair is arr[0] and arr[1] if a second stone exists.',
      'Check that i is less than arr.length before reading the pair. A single stone needs no comparisons.',
      'Compare the previous value arr[i − 1] with the current value arr[i]. If the previous value is greater, return false immediately.',
      'Equal or rising values pass. Increase i by 1 to test the next pair.',
      'If the loop finishes without finding a drop, return true. This also covers a single stone.'
    ],
    patterns: [
      'A question asking whether something is already in order can often be answered by comparing neighbours.',
      'If one broken rule settles the answer, return as soon as you find that first failure.'
    ],
    mistakes: [
      'Starting at i = 0 would ask for arr[−1], outside the array. Start with the second position, i = 1.',
      'Rejecting equal values would fail [2, 2, 5]. Use > to reject only a drop.'
    ],
    words: [
      ['Zero-based index', 'A position counted from 0. Index 1 means the second stone.'],
      ['Adjacent', 'Next to each other. The entries at i − 1 and i are adjacent.'],
      ['Nondecreasing', 'Each number is at least as large as the one before it. Repeated values are allowed.'],
      ['Boolean', 'A value that is either true or false. Here true means the array is in order.'],
      ['Early return', 'End the method as soon as the answer is known, even when more items remain.'],
      ['Worst case', 'The input that needs the most work. A sorted array requires all n − 1 comparisons.']
    ],
    exam: 'Start i at 1 and compare each element with its predecessor. Return false as soon as arr[i − 1] > arr[i]. If every adjacent pair passes, return true. The worst case takes O(n) time for n − 1 comparisons and O(1) extra space for a fixed number of variables.',
    viva: [
      ['Why are neighbouring pairs enough?', 'If the first value is at most the second and the second is at most the third, the first is also at most the third. The same chain reaches the last stone.'],
      ['Could we sort a copy and compare it with the original?', 'Yes, but the copy needs extra storage and sorting does extra work. Checking neighbours preserves the original and can stop at the first drop.']
    ],
    quiz: [
      ['Does [3, 3, 6] pass?', ['No, because 3 repeats', 'Only if 6 repeats', 'Yes'], 2, 'The first step stays level and the second rises. There is no drop.'],
      ['For [1, 4, 2, 8], which pair proves the order fails?', ['4 and 2', '1 and 4', '2 and 8'], 0, 'The earlier value 4 is greater than 2. The method can return false before it checks 8.'],
      ['What does the method return for [7]?', ['false', 'true', '7'], 1, 'One stone cannot have a drop. The first position check fails, so the method returns true.']
    ],
    pseudo: [
      'Read the stones into arr and set i to 1.',
      'Check whether i is below the length.',
      'If a pair exists, return false when the previous stone is greater than the current stone.',
      'For a level or rising step, increase i by 1 and repeat the check.',
      'Return true when all pairs have passed.'
    ],
    bridge: [
      ['the first step with a neighbour', 'i = 1'],
      ['the stone just behind Kit', 'arr[i - 1]'],
      ['the current stone', 'arr[i]'],
      ['a step down', 'arr[i - 1] > arr[i]'],
      ['stopping at the first drop', 'return false']
    ]
  },
  flip: {
    intro: 'Kit needs to reverse the order of a row of portraits. The first portrait belongs at the far right, the last at the far left. Each swap puts two portraits in their final places.',
    analogy: 'A gallery wall shows portraits 4, 7, 2, 9. Kit swaps the outside pair to get 9, 7, 2, 4. Swapping the inside pair finishes the wall as 9, 2, 7, 4.',
    think: [
      'An array starts at index 0. Set left to 0 and right to arr.length − 1, the final valid index.',
      'Check whether left is smaller than right. If they meet, only a middle portrait remains. If they cross, all pairs are done.',
      'Store the left portrait number in temp before changing its slot.',
      'Copy the right portrait number into the left slot, then put the saved number into the right slot. This completes one swap.',
      'Add 1 to left and subtract 1 from right. Repeat the check using the smaller section between them.',
      'Return the same array. The values are now in reverse order, with any middle portrait left in place.'
    ],
    patterns: [
      'If the first item must exchange places with the last, try moving inward from both ends.',
      'When a task asks for changes in place, keep only enough temporary storage for the current swap.'
    ],
    mistakes: [
      'Overwriting the left value before saving it can leave two copies of the right value. Copy the original left value into temp first.',
      'Continuing after the positions cross undoes earlier swaps. Keep going only while left < right.'
    ],
    words: [
      ['Zero-based index', 'Java numbers the first slot 0. A wall of four portraits has indices 0, 1, 2 and 3.'],
      ['Two pointers', 'Two positions tracked together. Here left and right are integer indices moving towards each other.'],
      ['Swap', 'Exchange the values stored in two positions.'],
      ['Temporary variable', 'A place to save one value while another takes its old slot. Here it is called temp.'],
      ['In place', 'Change the existing array while using only a fixed amount of extra memory.'],
      ['--', 'Reduce a number by 1. The instruction right-- moves the right index one place left.']
    ],
    exam: 'Place left at 0 and right at the last array index. While left < right, swap the two values using temp, increase left and decrease right. Return the modified array. At most half as many swaps as elements are needed, giving O(n) time and O(1) extra space.',
    viva: [
      ['What happens on a wall with five portraits?', 'Two swaps exchange the two outside pairs. Both indices then reach position 2, the middle portrait, so the loop ends.'],
      ['Could Kit use another wall?', 'Yes. Copy the last portrait to the first position of a new array and work backwards through the original. That keeps the original order available but needs room for n extra values.']
    ],
    quiz: [
      ['For [4, 7, 2, 9], which indices are swapped first?', ['0 and 3', '1 and 4', '0 and 4'], 0, 'The first index is 0 and the last is length minus 1, which is 3.'],
      ['Why store arr[left] in temp?', ['To count swaps', 'To keep the left value safe', 'To shorten the array'], 1, 'The next assignment overwrites the left slot. Its old value must still be available for the right slot.'],
      ['Which portrait stays in its original position in [8, 3, 6]?', ['8', '6', '3'], 2, 'After swapping 8 and 6, both indices reach the middle. The result is [6, 3, 8].']
    ],
    pseudo: [
      'Set left to 0 and right to the array length minus 1.',
      'Check whether left is less than right.',
      'If yes, save the left value in temp.',
      'Copy the right value into the left slot.',
      'Put the saved value into the right slot.',
      'Move both positions one step inward and repeat the check.',
      'When the positions meet or cross, return arr.'
    ],
    bridge: [
      ['the two ends of the unfinished wall', 'left and right'],
      ['the portrait held aside', 'temp = arr[left]'],
      ['moving the right portrait to the left', 'arr[left] = arr[right]'],
      ['putting down the saved portrait', 'arr[right] = temp'],
      ['moving one step inward from each side', 'left++ and right--']
    ]
  }
};
if(typeof module!=='undefined')module.exports=ArrayNotes;
