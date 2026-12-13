'use strict';
// One moving-pair scan is used after fixing one or two front values.
function groups(four){
  const scan=`int left = ${four?'j':'i'} + 1;
int right = a.length - 1;
while (left < right) {
    int sum = a[i] + ${four?'a[j] + ':''}a[left] + a[right];
    if (sum < ${four?'target':'0'}) {
        left++; // Try a larger pair.
    } else if (sum > ${four?'target':'0'}) {
        right--; // Try a smaller pair.
    } else {
        if (used == matches.length) {
            matches = Arrays.copyOf(matches, 2 * used); // Make room.
        }
        matches[used] = new int[]{a[i], ${four?'a[j], ':''}a[left], a[right]};
        used++;
        left++;
        right--;
        while (left < right && a[left] == a[left - 1]) {
            left++; // Skip copies of this match.
        }
    }
}`;
  const body=four?`for (int j = i + 1; j < a.length - 2; j++) {
    if (j > i + 1 && a[j] == a[j - 1]) {
        continue;
    }
    ${scan.replaceAll('\n','\n    ')}
}`:scan;
  return `static int[][] solve(int[] a${four?', int target':''}) {
    Arrays.sort(a); // A larger index now means an equal or larger value.
    int[][] matches = new int[1][];
    int used = 0;
    for (int i = 0; i < a.length - ${four?3:2}; i++) {
        if (i > 0 && a[i] == a[i - 1]) {
            continue; // Already tried this starting value.
        }
        ${body.replaceAll('\n','\n        ')}
    }
    return Arrays.copyOf(matches, used); // Keep only filled rows.
}`;
}
module.exports=[{
  at:[2,20],
  task:"Find two different positions whose values add up to target. Positions start at 0. Exactly one pair works. You may give the positions in either order.",
  story:["Kit’s exact-change shopping trip","Kit wants two items that use every coin in the purse. Pip writes each price and shelf number on a card. For each new price, Kit looks for a card with the exact amount still needed.","price","a","coin"],
  plan:["Start with an empty lookup table. It will remember a position for each earlier value.","Subtract the current value from target. If the missing amount is in the table, return its saved position and the current position.","Otherwise add the current value and its position to the table. Repeat with the next item."],
  term:["Hash map","A table that looks up a saved value by a key. Here a price is the key and its shelf position is the saved value."],
  trap:"Look up the partner before saving this item. Otherwise an item worth half the target could match itself.",
  approaches:["Trying every pair takes O(n²) time and O(1) extra space.","Sorting values with their original positions lets two ends move inward in O(n log n) total time. Remembering earlier prices avoids the sort."],
  time:"O(n) on average. There is one scan, with a few hash map operations per item that usually cost constant time each.",
  space:"O(n). Up to n different prices can need saved positions.",
  code:`static int[] solve(int[] a, int target) {
    HashMap<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < a.length; i++) {
        int need = target - a[i]; // Find the missing price.
        if (seen.containsKey(need)) {
            int partner = seen.get(need);
            return new int[]{partner, i};
        }
        seen.put(a[i], i); // Record only after checking.
    }
    return new int[0]; // The promised pair prevents this.
}`,
  tests:[[[[4,8,1,6],7],[2,3],"Shelf 2 costs 1 and shelf 3 costs 6."],[[[5,5],10],[0,1],"The same price appears on two different shelves."],[[[-3,1,7],4],[0,2],"A negative value works too because −3 + 7 = 4."]],
  limits:"Use 2 to 10 numbers from −99 to 99. Pick an integer target with exactly one matching pair of positions.",
  valid:([a,t])=>a.length>=2&&a.length<=10&&a.every(x=>Math.abs(x)<=99)&&a.reduce((n,x,i)=>n+a.slice(i+1).filter(y=>x+y===t).length,0)===1,
  quiz:["For target 13 and current price 8, what do we look up?","5","8","21","The earlier item must cost 13 − 8 = 5."]
},{
  at:[2,21],
  task:"Find every different triple of numbers that adds to zero. Each triple uses three different positions. Repeated values are allowed when enough copies exist.",
  story:["Balance the balloon basket","Kit pins one weight to a basket. Pip tests the lightest and heaviest remaining weights together. A negative tag gives lift. They trade one end at a time until the basket floats level.","weight","a","ball"],
  plan:["Sort the numbers. Hold one starting number still, skipping later copies of that start.","Place a finger just after the start and one at the far end. If the total is negative move the left finger right. If positive move the right finger left.","At zero, record the triple and move both fingers inward. Skip extra copies of the same left value because the matching right value would also be the same."],
  term:["Two pointers","Two positions that move through a row. Sorted values tell us which position can improve the total."],
  trap:"Skip repeated starting values, but still allow equal values inside a triple. Three zeros at different positions are a valid match.",
  approaches:["Three loops check O(n³) triples and need a way to filter duplicate answers.","Fixing a start and remembering seen partners in a hash table gives O(n²) expected time. Sorting makes duplicates neighbours, so we can skip them without a separate table of answers."],
  time:"O(n²). There are up to n starts, each with a linear inward scan. Sorting costs O(n log n) on average. Doubling the result array keeps its total copying proportional to the number of matches.",
  space:"O(k + log n) for k saved triples, including the growing answer and typical sorting stack. The pair scan alone uses constant space.",
  code:groups(false),
  tests:[[[[-2,0,1,1,2]],[[-2,0,2],[-2,1,1]],"The two 1s are different positions, so they can balance −2."],[[[0,0,0,0]],[[0,0,0]],"All choices have the same values. Save just one triple."],[[[1,3]],[],"There are fewer than three positions."]],
  limits:"Enter 1 to 9 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>Math.abs(x)<=99),
  quiz:["If the sorted triple totals −4, which move might reach zero?","Move left to a larger value","Move right to a smaller value","Keep both positions still","The current left value cannot reach zero even with the largest remaining right value."]
},{
  at:[2,22],
  task:"List every different group of four values adding to target. Use four distinct positions within a group. The same position may be used again in another group.",
  story:["The four-gem vault","Kit fits two gems into a combination lock. Pip slides the remaining two dials along a sorted tray of gems, trying a larger or smaller total until the vault opens at the target.","gem","a","gem"],
  plan:["Sort the values. Lock in a first position i, then a second position j after it. Skip repeated choices at each level.","Start the other two positions just after j and at the end. A low total needs a bigger left value. A high total needs a smaller right value.","Save each exact group. Move both ends inward and step over extra copies of the left value so the group cannot repeat."],
  term:["Quadruplet","A group of four entries. Here two groups count as the same if they contain the same four values with the same repeats."],
  trap:"Skip the second fixed value only if it is a repeated choice for this same first position. The very first j after i can equal a[i].",
  approaches:["Four loops inspect O(n⁴) groups and still need duplicate checks.","After fixing two numbers, a table of seen partners can find the others in O(n³) expected time. Sorting lets the moving pair avoid a separate table and skip repeated values in place."],
  time:"O(n³). Up to n² fixed pairs each use a scan of at most n entries. Growing the answer by doubling costs linear time in the total matches.",
  space:"O(k + log n) for k saved groups and the usual sorting call stack. The moving positions themselves use fixed space.",
  code:groups(true),
  tests:[[[[1,0,-1,0,-2,2],0],[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]],"Three different sets of four positions give different groups with total 0."],[[[2,2,2,2,2],8],[[2,2,2,2]],"There are enough copies to use 2 four times, but only one different group."],[[[1,2,3,4],5],[],"The only group totals 10."]],
  limits:"Use 1 to 9 numbers from −99 to 99. Enter a whole target from −999 to 999.",
  valid:([a,t])=>a.length>=1&&a.length<=9&&a.every(x=>Math.abs(x)<=99)&&Math.abs(t)<=999,
  quiz:["Why start the left moving position at j + 1?","To avoid using either fixed position again","To skip all equal numbers","To force a positive sum","Positions i and j are already in the group. Both moving positions must come after j."]
},{
  at:[2,23],
  task:"Sort a row containing only 0, 1 and 2. Change the row directly without using a copy.",
  story:["Three flags at the harbour","Kit sends boats with flag 0 to the left dock and flag 2 to the right dock. Boats with flag 1 wait in the middle. Pip checks each new arrival from the right before waving it through.","flag","a","flag"],
  plan:["Keep zeros before low, ones from low up to but excluding mid, and twos after high. The unknown part runs from mid through high.","For 0, swap into low and advance low and mid. For 1, advance only mid.","For 2, swap with high and shrink high. Check the new mid value again. Stop once no unknown positions remain."],
  term:["Dutch national flag algorithm","A way to split a row into three groups by growing two ends and a middle group."],
  trap:"After sending a 2 right, do not advance mid. The replacement came from the unchecked region and might be a 0.",
  approaches:["A general comparison sort typically takes O(n log n) time.","Counting zeros, ones and twos then rewriting the row costs O(n) time and O(1) space. This approach places each group while scanning, avoiding a separate rewrite."],
  time:"O(n). Each step shrinks the unknown region by one position.",
  space:"O(1). Three positions and one spare flag are enough.",
  code:`static int[] solve(int[] a) {
    int low = 0;
    int mid = 0;
    int high = a.length - 1;
    while (mid <= high) {
        if (a[mid] == 0) {
            swap(a, low, mid);
            low++;
            mid++;
        } else if (a[mid] == 1) {
            mid++; // Already in the middle group.
        } else {
            swap(a, mid, high);
            high--; // Inspect the new arrival at mid next.
        }
    }
    return a;
}
static void swap(int[] a, int i, int j) {
    int spare = a[i];
    a[i] = a[j];
    a[j] = spare;
}`,
  tests:[[[[2,1,0,2,0]],[0,0,1,2,2],"The first swap brings a 0 from the far right. Check it straight away."],[[[2,2]],[2,2],"The right edge shrinks until the unknown part is empty."],[[[1]],[1],"A single 1 is already in place."]],
  limits:"Use 1 to 10 numbers. Each must be 0, 1 or 2.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=0&&x<=2),
  quiz:["If mid equals high, is the scan finished?","No, one unknown value remains.","Yes, the ends have met.","Only for an even length.","Both ends of the unknown region are included, so one more check is needed."]
}];
