'use strict';
const row={
  limits:"Enter 1 to 10 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)
};
module.exports=[{

  ...row, at:[2,4],
  task:"Move every number one place left. The first number wraps to the last place. Change the original array directly. This player returns the same array to show the result.",
  story:["A turn on the carousel","Kit lifts the first toy horse off the carousel. Pip moves each waiting horse one step forward into the open spot. Kit lowers the saved horse into the final seat.","toy horse","a","train"],
  plan:["Save the first value before it disappears.","Starting at the front, fill each spot from the spot just to its right.","Place the saved value into the last spot."],
  term:["In place","Changing the original row using only a small amount of extra memory."],
  trap:"Walking backwards would overwrite a value before the next step can read it. Fill from left to right.",
  approaches:["Copying the shifted values to a spare row costs O(n) time and O(n) space. One saved value is enough because each other value moves to an earlier position."],
  time:"O(n). We move n − 1 neighbours and fill one final spot.",
  space:"O(1). Only the first value and an index are saved.",
  code:`static int[] solve(int[] a) {
    int first = a[0]; // Lift out the first rider.
    for (int i = 1; i < a.length; i++) {
        a[i - 1] = a[i]; // Move into the gap on the left.
    }
    a[a.length - 1] = first;
    return a; // Show the changed row.
}`,
  tests:[[[[4,6,8,3]],[6,8,3,4],"The front value 4 wraps to the end."],[[[-3]],[-3],"There is only one seat."]],
  quiz:["Which value must we save before shifting left?","The first","The last","The middle","The first write removes the original front value."]
},{
  at:[2,5],
  task:"Turn the row left by k places, where k is zero or positive. Numbers that pass the front come back at the end in their old order.",
  story:["The train yard turntable","Kit sends the leading coaches to a turntable to reverse their order. Pip reverses the rest. Turning the whole train around swaps the two groups and puts each group back in its original order.","coach","a","train"],
  plan:["Remove complete turns by taking the remainder when k is divided by the row length.","Reverse the first k items. Reverse the rest separately.","Reverse the whole row. Both groups now read forwards again in swapped positions."],
  term:["Remainder","What is left after complete groups are taken away. In Java, 7 % 5 is 2."],
  trap:"The first k positions end at k − 1. Starting the second group there would include the same coach twice.",
  approaches:["Shifting one position at a time costs O(nk) time and O(1) extra space.","Writing each value to a spare row at its wrapped position reduces time to O(n) but costs O(n) memory. Three reversals reuse the original row."],
  time:"O(n). Together the first two reversals touch n items, and the final reversal touches n more.",
  space:"O(1). Each reversal swaps with one saved value and two positions.",
  code:`static int[] solve(int[] a, int k) {
    k = k % a.length; // Full turns change nothing.
    if (k == 0) {
        return a;
    }
    reverse(a, 0, k - 1);
    reverse(a, k, a.length - 1);
    reverse(a, 0, a.length - 1); // Exchange the two groups.
    return a;
}
static void reverse(int[] a, int left, int right) {
    while (left < right) {
        int spare = a[left];
        a[left] = a[right];
        a[right] = spare;
        left++;
        right--;
    }
}`,
  tests:[[[[1,2,3,4,5],2],[3,4,5,1,2],"The front two end up at the back in the order 1, 2."],[[[7,2,1],7],[2,1,7],"Seven steps are two full turns and one extra step."],[[[3,4],0],[3,4],"Zero steps leave both values alone."]],
  limits:"Use 1 to 10 numbers from −99 to 99 and a whole k from 0 to 999.",
  valid:([a,k])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)&&k>=0&&k<=999,
  quiz:["For 4 coaches, how many places left does k = 10 really mean?","2","4","6","10 contains two complete turns of 4 and two extra places."]
},{
  ...row, at:[2,6],
  task:"Move every zero to the back of the original row. Keep the nonzero numbers in the same order without making another array.",
  story:["The empty jar express","Kit slides each filled jar into the next open space on a shelf. Pip brings empty jars back to fill all the spaces that remain on the right.","jar","a","jar"],
  plan:["Point to the first free place for a nonzero number.","Read left to right. Copy each nonzero number to the free place and move that place one step right.","Write zeros into all remaining spaces."],
  term:["Stable order","Items in a group remain in the same relative order as before."],
  trap:"Swapping a zero with the last number can move a later jar ahead of an earlier one. Write the filled jars in order.",
  approaches:["Repeatedly exchanging a zero with a nonzero neighbour can take O(n²) time when many zeros lead the row.","Collecting nonzero values in a new row takes O(n) time and space. The next free place never passes the reading position, so the original row can hold the result."],
  time:"O(n). One scan reads n numbers and the final fill writes at most n zeros.",
  space:"O(1). Two positions suffice and the row is reused.",
  code:`static int[] solve(int[] a) {
    int write = 0; // Next home for a filled jar.
    for (int read = 0; read < a.length; read++) {
        if (a[read] != 0) {
            a[write] = a[read];
            write++;
        }
    }
    while (write < a.length) {
        a[write] = 0; // All remaining jars are empty.
        write++;
    }
    return a;
}`,
  tests:[[[[0,4,0,-1,6]],[4,-1,6,0,0],"The sequence 4, −1, 6 keeps its order."],[[[0,0]],[0,0],"No jar is filled, so the entire row gets zeros."],[[[5,8]],[5,8],"There is no empty space to fill."]],
  quiz:["Why is a write safe while the scan is running?","write never passes read.","Every input has a zero.","Every jar has a unique value.","Each read leads to at most one write, so unread positions are safe."]
},{
  at:[2,7],
  task:"Given an already sorted row, move one copy of each different number to the front in order. Return the count k. Only the first k positions are checked.",
  story:["One ticket per guest","Kit scans sorted ticket numbers at a gate. Pip stamps the first ticket for each guest and slides it into a growing row of admitted guests. Extra copies get no stamp.","ticket","a","ticket"],
  plan:["Keep the first number and set the number kept to 1.","Compare each next number with the last one kept. Write a new number into the next free position and increase the count.","Return that count. Anything past the kept part can stay where it is."],
  term:["Duplicate","Another copy of a value already seen."],
  trap:"Only sorted input puts all copies together. On [2, 1, 2] the later 2 would look new.",
  approaches:["Searching the entire kept part for each number can take O(n²) time. A separate set can remember values in O(n) extra space. Sorted order makes the last kept number enough."],
  time:"O(n). We compare each later value with one previous value.",
  space:"O(1). The count doubles as the next free position.",
  code:`static int solve(int[] a) {
    int k = 1; // Keep the first ticket.
    for (int i = 1; i < a.length; i++) {
        if (a[i] != a[k - 1]) {
            a[k] = a[i]; // A new guest.
            k++;
        }
    }
    return k; // Only positions 0 through k - 1 matter.
}`,
  tests:[[[[1,1,3,3,3,6]],3,"The first three positions become [1, 3, 6]. Ignore the rest."],[[[4,4,4]],1,"Keep one copy of 4."],[[[-2,0,5,7]],4,"Each value gets its own place."]],
  limits:"Use 1 to 10 numbers from −99 to 99 in increasing order. Ties are fine.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every((x,i)=>Math.abs(x)<=99&&(!i||x>=a[i-1])),
  quiz:["What matters after the method returns k = 2?","The first two entries","The last two entries","All unused entries must be 0","Only the first k entries hold the promised result."]
}];
