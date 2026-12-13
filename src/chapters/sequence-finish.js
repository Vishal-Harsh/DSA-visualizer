'use strict';
const countPairs=twice=>`static ${twice?'int':'long'} solve(int[] a) {
    int[] spare = new int[a.length];
    return ${twice?'(int) ':''}count(a, spare, 0, a.length - 1);
}
static long count(int[] a, int[] spare, int left, int right) {
    if (left >= right) {
        return 0; // A pair needs two entries.
    }
    int mid = left + (right - left) / 2;
    long pairs = count(a, spare, left, mid);
    pairs += count(a, spare, mid + 1, right);
    ${twice?`int stop = mid + 1;
    for (int p = left; p <= mid; p++) {
        while (stop <= right && a[p] > 2L * a[stop]) {
            stop++; // Extend the run of qualifying right values.
        }
        pairs += stop - (mid + 1);
    }
    `:''}int i = left;
    int j = mid + 1;
    for (int k = left; k <= right; k++) {
        if (j > right || (i <= mid && a[i] <= a[j])) {
            spare[k] = a[i];
            i++;
        } else {
            ${twice?'':`pairs += mid - i + 1; // All remaining left entries are bigger.
            `}spare[k] = a[j];
            j++;
        }
    }
    for (int k = left; k <= right; k++) {
        a[k] = spare[k]; // Prepare this sorted half for its parent.
    }
    return pairs;
}`;
const row={
  limits:"Use 1 to 9 numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>Math.abs(x)<=99)
};
module.exports=[{
  ...row, at:[2,28],
  task:"Count pairs of positions i before j where the earlier number is larger. Equal numbers do not count. This solution sorts the input while counting.",
  story:["The out-of-order parade","Kit splits a parade of numbered floats into smaller lanes. When a lower number from the right lane rolls ahead of the left lane, Pip counts all the waiting floats it passes in one go.","float","a","train"],
  plan:["Split the row in half. Recursively count pairs within each half, leaving the two halves sorted.","Merge from the fronts. When the right front is strictly smaller, it beats every remaining left entry. Add their count together.","Copy the merged section back. Every pair is either inside one half or crosses the split, so each is counted just once."],
  term:["Inversion","Two positions in the wrong order, with the larger value earlier."],
  trap:"On a tie, take the left value first. Counting ties as inversions would give a nonzero result for [3, 3].",
  approaches:["Two nested loops compare every pair in O(n²) time and O(1) space. Sorting halves while we count lets one comparison stand in for many pairs."],
  time:"O(n log n). Each merging level does O(n) work. Dividing into halves creates about log₂ n levels.",
  space:"O(n). All merges share one spare row. The waiting calls add O(log n) space.",
  code:countPairs(false),
  tests:[[[[4,1,3,2]],4,"The 4 beats three later numbers and the 3 beats 2."],[[[2,2,3]],0,"Equal or increasing values are already in order."],[[[3,2,1]],3,"All three pairs are inverted."]],
  quiz:["If left has [4, 6, 8] remaining and right starts at 3, how many pairs does 3 add?","3","1","0","All three earlier values are larger than 3."]
},{
  ...row, at:[2,29],
  task:"Count pairs of positions i before j where the earlier value is strictly greater than twice the later value. This solution sorts the input while counting.",
  story:["The double-height challenge","Kit divides a row of trees into two groves and arranges each by height. Pip holds a measuring pole twice the height of each right-hand tree. Kit counts how far along that line each earlier tree clears the pole.","tree","a","tree"],
  plan:["Count pairs inside each half first. This leaves each half sorted.","For each left entry, advance a marker along the right half while twice the right value is smaller. Add the number of right entries before the marker. A larger left value keeps all earlier matches.","Merge the two halves using ordinary value order. This prepares the next comparison without confusing the double test with sorting."],
  term:["Cross pair","Two positions with one in the earlier half and one in the later half."],
  trap:"Double using 2L in Java. Doubling a large int without widening it can wrap around and give the wrong comparison.",
  approaches:["Trying every pair takes O(n²) time. A sorted right half groups all valid partners at its front. The left values also rise, so the marker never needs to move back."],
  time:"O(n log n). Each split level counts and merges in linear time. Halving creates about log₂ n levels.",
  space:"O(n). The spare merge row dominates the O(log n) waiting calls.",
  code:countPairs(true),
  tests:[[[[5,2,1,3]],2,"The 5 beats twice 2 and twice 1. The 2 only ties twice 1."],[[[2,1]],0,"Equality fails the strict test."],[[[-3,-2]],1,"−3 is greater than −4, which is twice −2."]],
  quiz:["Do 8 followed by 4 make a reverse pair?","No, 8 equals twice 4.","Yes, 8 is larger than 4.","Yes, both are positive.","The question requires strictly more than twice the later value."]
},{
  at:[2,30],
  task:"Return the greatest product of any nonempty continuous piece of the array. Multiply the numbers in that piece together.",
  story:["The sign-flipping prize trail","Each game stall multiplies a prize by its ticket number. Kit tracks the biggest prize ending here. Pip holds onto the most negative prize too, because a negative ticket could turn it into the winner.","ticket","a","ticket"],
  plan:["Start the highest and lowest products ending here, and the overall record, at the first number.","At each new value consider starting fresh, multiplying the old high, or multiplying the old low. Keep both the largest and the smallest of those three results.","Update the record with the new high. Starting fresh also handles the first value after a zero."],
  term:["Product","The result of multiplication. For example, −3 times −2 gives 6."],
  trap:"Compute both extensions before changing either record. The old low can become the new high when a negative number arrives.",
  approaches:["Rebuilding every product for every start and end takes O(n³) time.","Extending one running product per start cuts that to O(n²). The highest and lowest previous products contain everything a new factor needs, so one scan suffices."],
  time:"O(n). Each entry needs two multiplications and a fixed number of comparisons.",
  space:"O(1). A small fixed set of products and a position suffice.",
  code:`static int solve(int[] a) {
    int high = a[0];
    int low = a[0];
    int best = high;
    for (int i = 1; i < a.length; i++) {
        int fromHigh = high * a[i];
        int fromLow = low * a[i]; // A negative can flip the order.
        high = Math.max(a[i], Math.max(fromHigh, fromLow));
        low = Math.min(a[i], Math.min(fromHigh, fromLow));
        best = Math.max(best, high);
    }
    return best;
}`,
  tests:[[[[-2,3,-4,1]],24,"The old low of −6 becomes +24 after multiplying by −4."],[[[-5,0,-2]],0,"The zero breaks the two negative factors apart."],[[[-3]],-3,"The only allowed piece is the one number itself."]],
  limits:"Use 1 to 9 numbers from −9 to 9 so every product fits a Java int.",
  valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>Math.abs(x)<=9),
  quiz:["Why keep the smallest product as well as the largest?","A negative multiplier reverses their order.","The answer must be negative.","The smallest value always wins.","For example, multiplying −8 by −2 gives 16, while multiplying 3 by −2 gives −6."]
},{
  at:[2,31],
  task:"Merge two sorted rows into the first row. The first row ends with one spare zero per entry in the second row. Earlier zeros can be real data. Use no extra array.",
  story:["The bookcase with spare slots","Kit has a sorted shelf with empty slots at the right. Pip brings a sorted stack of extra books. They compare the two largest remaining labels and slide the larger book into the last open slot.","book","a","book"],
  plan:["Subtract the length of b from the length of a to find how many entries in a are real. Point to the last real entry of each row and the final output slot.","Place the larger remaining value into the output slot. Move that row’s position and the output slot left by one.","If a runs out, copy the rest of b. Once b runs out, all remaining entries of a are already correctly placed."],
  term:["Buffer","Extra room reserved for use later. Here the last few positions of a are the buffer."],
  trap:"Do not search for the first zero to find the spare slots. A real zero may be part of the sorted data.",
  approaches:["Merging into a third row takes O(n + m) time but needs O(n + m) extra storage. Inserting each value at the front can repeatedly shift a whole row. Working backwards fills open slots without overwriting unread values."],
  time:"O(n + m). Each step places one of the n and m real entries.",
  space:"O(1). Only three positions are needed and the first row holds the answer.",
  code:`static int[] solve(int[] a, int[] b) {
    int i = a.length - b.length - 1; // Last real value in a.
    int j = b.length - 1;
    int write = a.length - 1;
    while (j >= 0) {
        if (i >= 0 && a[i] > b[j]) {
            a[write] = a[i];
            i--;
        } else {
            a[write] = b[j]; // Also works if a is empty.
            j--;
        }
        write--;
    }
    return a;
}`,
  tests:[[[[1,5,8,0,0],[2,7]],[1,2,5,7,8],"Start by moving the 8 into the last open position."],[[[-2,0,0],[-1]],[-2,-1,0],"The middle zero in the input was a real value."],[[[4,0,0],[1,2]],[1,2,4],"After 4 moves to the end, both remaining books come from b."]],
  limits:"Use two sorted rows with 1 to 5 real numbers each, from −99 to 99. Append one extra zero to a for each number in b.",
  valid:([a,b])=>b.length>=1&&b.length<=5&&a.length>b.length&&a.length-b.length<=5&&a.slice(-b.length).every(x=>x===0)&&[a.slice(0,-b.length),b].every(r=>r.every((x,i)=>Math.abs(x)<=99&&(!i||x>=r[i-1]))),
  quiz:["Why can we stop when b is empty?","The unread prefix of a is already in its final place.","Every value has been copied twice.","Zeros are always the largest values.","When b runs out, the last unread position of a is exactly the last unfilled output position."]
}];
