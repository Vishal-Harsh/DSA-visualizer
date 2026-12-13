'use strict';
const row={
  limits:"Enter 1 to 10 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)
};
module.exports=[{

  at:[2,0],
  task:"Find the first position of target in a row of numbers. Count from 0. Return −1 if no position matches.",
  story:["Find the lost suitcase","Kit walks along the baggage belt reading the number on each case. Pip rings a bell at the first matching tag so Kit can stop straight away.","suitcase","a","box"],
  plan:["Start at position 0.","If the number matches, give back its position immediately. Otherwise try the next one.","If you reach the end without a match, report −1."],
  term:["Linear search","Looking at items in order, one at a time."],
  trap:"Returning −1 after the first mismatch skips later positions. Wait until the entire search ends.",
  approaches:["Checking all n cases and storing every matching position costs O(n) time and up to O(n) space. Walking in order means the first match is enough."],
  time:"O(n) if the target is missing or last because we check every item. O(1) for a match at the front.",
  space:"O(1). Only one position changes as we walk.",
  code:`static int solve(int[] a, int target) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == target) {
            return i; // This is the first match.
        }
    }
    return -1; // Every case has been checked.
}`,
  tests:[[[[8,5,7,5],5],1,"The first 5 sits at position 1. Ignore the later one."],[[[4,-2],3],-1,"Neither label matches 3."],[[[0],0],0,"A match at the first spot returns 0."]],
  limits:"Use 1 to 10 numbers and a target, all whole numbers from −99 to 99.",
  valid:([a,target])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)&&Math.abs(target)<=99,
  quiz:["Can a larger value tell us to stop?","No, the row may be unsorted.","Yes, for every row.","Yes, if target is positive.","The target could appear immediately after a larger value."]
},{
  ...row, at:[2,1],
  task:"Find the largest value in a nonempty row of numbers. Ties are allowed.",
  story:["The tallest sunflower contest","Kit holds a ribbon at the height of the first sunflower. Each time a taller flower appears, Pip raises the ribbon to that flower’s tip.","flower","a","flower"],
  plan:["Take the first number as the best so far.","Check each remaining number and replace the best only if it is larger.","Return the best value once every number has had a turn."],
  term:["Running maximum","The biggest number seen up to this point."],
  trap:"Starting the answer at 0 fails if every value is negative. Start with an actual item.",
  approaches:["Sorting the row first typically takes O(n log n) time just to read the last number. A running maximum skips ordering the rest."],
  time:"O(n). There are n − 1 comparisons because even the very last value might win.",
  space:"O(1). Only the current record and position are extra.",
  code:`static int solve(int[] a) {
    int best = a[0]; // Start with a real value.
    for (int i = 1; i < a.length; i++) {
        if (a[i] > best) {
            best = a[i]; // Raise the ribbon.
        }
    }
    return best;
}`,
  tests:[[[[4,8,3,8]],8,"Both tallest flowers have height 8."],[[[-8,-3,-7]],-3,"Among negative numbers the one nearest zero is largest."],[[[2]],2,"One value wins without a comparison."]],
  quiz:["What should best contain after checking [3, 7, 1]?","7","1","3","The final 1 cannot lower the record of 7."]
},{
  ...row, at:[2,2],
  task:"Return the second largest distinct number. Repeated copies of the winner do not count. Return −1 if there is no runner-up.",
  story:["Two podiums at the fair","Kit hands the gold flag to the highest score. When a higher score arrives, Pip moves yesterday’s winner to the silver podium. A tie for gold leaves silver alone.","score","a","flag"],
  plan:["Put the first score in first place and leave second place unclaimed.","A new high pushes the old high into second. A lower score takes second only if that place is empty or smaller.","Ignore ties for first. At the end, return the second score or −1 if that place stayed empty."],
  term:["Distinct","Different in value. Three copies of 8 give one distinct value."],
  trap:"The number −1 might be a real score. Use a yes or no variable to remember whether second place exists.",
  approaches:["Sorting and searching backward past ties typically costs O(n log n) time.","Two scans can find the maximum and then the biggest smaller number in O(n) time and O(1) space. Keeping both records together saves one scan."],
  time:"O(n). Each score needs only a few comparisons during one scan.",
  space:"O(1). Two scores, a position and a yes or no flag are enough.",
  code:`static int solve(int[] a) {
    int first = a[0];
    int second = 0;
    boolean found = false; // Silver is still empty.
    for (int i = 1; i < a.length; i++) {
        if (a[i] > first) {
            second = first; // Move gold to silver.
            first = a[i];
            found = true;
        } else if (a[i] < first && (!found || a[i] > second)) {
            second = a[i];
            found = true;
        }
    }
    return found ? second : -1;
}`,
  tests:[[[[4,9,9,6]],6,"The tie at 9 leaves 6 in second place."],[[[7,7]],-1,"Only one distinct score exists."],[[[-5,-8,-2]],-5,"When −2 wins, −5 moves to silver."]],
  quiz:["What happens to first when a new high appears?","Its old value moves into second.","It is discarded.","It is added to second.","The former maximum beats every score except the new winner."]
},{
  at:[2,3],
  task:"In a row containing only 0 and 1, return the length of the longest unbroken run of 1s.",
  story:["Lights along the garden path","Kit counts bright lamps in a row. A dark lamp sends the count back to zero. Pip keeps a separate ribbon as long as the longest bright stretch.","lamp","a","lamp"],
  plan:["Start both the current length and record at 0.","A 1 extends the current length. A 0 breaks the stretch and resets its length.","Compare with the record after each lamp. Return the record, even if the final lamp is dark."],
  term:["Consecutive","Side by side without a gap."],
  trap:"Reset only the current length. Resetting the record would lose a longer stretch from earlier.",
  approaches:["Try every starting position and scan until a 0. A row of all 1s makes this O(n²) time. Remember the current length to avoid recounting the same lamps."],
  time:"O(n). We look at each lamp exactly once.",
  space:"O(1). The index and two counters do not grow in number.",
  code:`static int solve(int[] a) {
    int run = 0;
    int best = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i] == 1) {
            run++; // Extend this bright stretch.
        } else {
            run = 0; // A gap ends this stretch.
        }
        best = Math.max(best, run); // Keep the longer one.
    }
    return best;
}`,
  tests:[[[[1,1,0,1,1,1,0]],3,"The second bright stretch beats the first."],[[[0,0]],0,"No bright lamps means no run."],[[[1,1,1,1]],4,"A run can end at the last position."]],
  limits:"Use 1 to 12 entries, each either 0 or 1.",
  valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>x===0||x===1),
  quiz:["What are run and best just after reading [1, 1, 0]?","0 and 2","2 and 0","0 and 0","The 0 ends the current stretch, but the record survives."]
}];
