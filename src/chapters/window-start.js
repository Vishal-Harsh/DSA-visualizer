'use strict';
module.exports=[{
 at:[10,0], restricted:true,
 task:"Practise a sliding window. Find the greatest sum of exactly k neighbouring numbers.",
 story:["A sliding picnic tray","Kit places a tray over k snack baskets. Pip removes the basket slipping off the left and adds the one entering on the right. They keep the heaviest tray total.","basket","a","fruit"],
 plan:["Add the first k values. Save this sum as the initial record.","Advance one place. Subtract the outgoing value and add the incoming one.","Check the record after every move. Return the largest total."],
 term:["Window","The continuous part of a row between two positions. Sliding means moving those positions along the row."],
 trap:"Start the record with the first real sum. Zero could incorrectly beat a row of negative sums.",
 approaches:["Adding all k values again for each start costs O(nk) time. Two updates reuse the overlapping part."],
 time:"O(n). Every number enters the tray once and leaves at most once.",space:"O(1). Only a few positions and sums are stored.",
 code:`static int solve(int[] a, int k) {
    int sum = 0;
    for (int i = 0; i < k; i++) {
        sum += a[i];
    }
    int best = sum;
    for (int right = k; right < a.length; right++) {
        sum -= a[right - k]; // Remove the old left edge.
        sum += a[right]; // Include the new right edge.
        best = Math.max(best, sum);
    }
    return best;
}`,
 tests:[[[[3,1,7,2],2],9,"The tray sums are 4, 8 and 9."],[[[-5,-2],1],-2,"The best single entry is negative."]],
 limits:"Use 1 to 10 numbers from −99 to 99 and k from 1 to the row length.",
 valid:([a,k])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)&&k>=1&&k<=a.length,
 quiz:["For k = 3 and new right position 5, what leaves?","Position 2","Position 3","Position 5","The old tray held positions 2, 3 and 4."]
},{
 at:[10,1],
 task:"Choose exactly k cards. Every pick must come from the current left or right end. Maximize the total score.",
 story:["The two-ended card game","Kit takes k cards from the left. Pip trades the last of those cards for the rightmost card, then keeps trading one at a time to test every split.","card","a","card"],
 plan:["Add the first k scores and save this result.","Exchange one left pick for the next available right pick. Update the total and the record.","Continue until all k picks come from the right. This covers every possible mix of ends."],
 term:["Split","How many cards come from each end. Their counts must add to k."],
 trap:"Choosing whichever end looks larger now can hide a valuable card just behind the smaller end.",
 approaches:["Trying both choices at every step gives up to 2^k paths. Only how many came from each end affects the sum, giving k + 1 splits."],
 time:"O(k). Compute one total and update it k times.",space:"O(1). We track only a sum, a record and positions.",
 code:`static int solve(int[] a, int k) {
    int sum = 0;
    for (int i = 0; i < k; i++) {
        sum += a[i];
    }
    int best = sum;
    for (int take = 1; take <= k; take++) {
        sum -= a[k - take]; // Undo one left pick.
        sum += a[a.length - take]; // Take one more from the right.
        best = Math.max(best, sum);
    }
    return best;
}`,
 tests:[[[[8,1,5,9],2],17,"Taking opposite ends gives 8 + 9."],[[[2,9,1],3],12,"Every legal split takes the whole row."]],
 limits:"Use 1 to 10 card scores from 1 to 99. Choose k from 1 to the row length.",
 valid:([a,k])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=99)&&k>=1&&k<=a.length,
 quiz:["How many splits are there for k = 3?","4","3","8","The right count can be 0, 1, 2 or 3."]
},{
 at:[10,2],
 task:"Find the length of the longest continuous part of a lowercase word with no repeated letter.",
 story:["The unique badge club","Kit admits one letter badge at a time. If a badge is already inside, Pip moves the gate past its earlier wearer. The longest guest line wins.","badge","s","letter"],
 plan:["Begin with an empty line and remember the latest position of each letter.","When a repeat arrives, move the left edge beyond its old position if it is still in the line.","Record the new position and update the longest length."],
 term:["Last occurrence","The most recent position of a value."],
 trap:"An old copy outside the current line is harmless. Never move the left edge backwards.",
 approaches:["Restarting the scan at every letter can repeatedly check the same neighbours. Remembering positions lets the left edge jump straight past a repeat."],
 time:"O(n). Every new letter needs one direct lookup and a few updates.",space:"O(1). The lowercase alphabet needs 26 saved positions.",
 code:`static int solve(String s) {
    int[] after = new int[26];
    int left = 0;
    int best = 0;
    for (int right = 0; right < s.length(); right++) {
        int id = s.charAt(right) - 'a';
        left = Math.max(left, after[id]); // Never move back.
        after[id] = right + 1; // Position after this copy.
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
 tests:[[["abcaef"],5,"bcaef has five different letters."],[["abba"],2,"The final a appeared before the current window. The gate stays put."],[["aaa"],1,"Only one copy fits."]],
 limits:"Use 1 to 18 lowercase English letters.",
 valid:([s])=>/^[a-z]{1,18}$/.test(s),
 quiz:["Why store position plus one?","It is where a repeat must move the gate.","It counts all copies.","It sorts the letters.","The position immediately after the earlier letter excludes that copy."]
},{
 at:[10,3],
 task:"Change at most k zeros to ones. Find the longest run of ones you can make in a binary row.",
 story:["The spare battery crew","Kit tests a strip of lamps. Every dark lamp needs a spare battery. If the strip needs too many batteries, Pip moves its left end forward until the repairs fit the budget.","lamp","a","lamp"],
 plan:["Grow a continuous strip by one lamp. Count dark lamps inside.","If more than k are dark, move the left end forward, returning any battery that leaves.","Once affordable, compare the length with the best so far."],
 term:["Budget","The most resources allowed. Here it is the number of zeros we may flip."],
 trap:"Use a loop to shrink. Removing a bright lamp does not reduce the battery count.",
 approaches:["Trying every possible start and extending until the budget breaks can take O(n²) time. Reuse the dark count as the left edge moves."],
 time:"O(n). Both edges only advance, each at most n times.",space:"O(1). No copy of the lamps is needed.",
 code:`static int solve(int[] a, int k) {
    int left = 0;
    int dark = 0;
    int best = 0;
    for (int right = 0; right < a.length; right++) {
        if (a[right] == 0) {
            dark++;
        }
        while (dark > k) {
            if (a[left] == 0) {
                dark--; // Return a battery.
            }
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
 tests:[[[[1,0,1,1,0,1],1],4,"One repair lights the first four or last four lamps."],[[[0,0],0],0,"No lamp can be fixed."],[[[1,1],2],2,"Spending the entire budget is optional."]],
 limits:"Use 1 to 12 zeros or ones. Choose k from 0 to the row length.",
 valid:([a,k])=>a.length>=1&&a.length<=12&&a.every(x=>x===0||x===1)&&k>=0&&k<=a.length,
 quiz:["How many flips does [1, 0, 0, 1] need to become all ones?","2","1","4","Each of the two zeros needs one flip."]
}];
