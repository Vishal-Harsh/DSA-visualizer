'use strict';
const row={
  limits:"Enter 1 to 10 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)
};
module.exports=[{

  ...row, at:[2,24],
  task:"Find the largest possible sum of a nonempty group of neighbours. Return its sum. Skipping over numbers inside a group is not allowed.",
  story:["A profitable stretch of shops","Kit wants to visit one unbroken stretch of market stalls. Some stalls cost coins and others give rewards. At each shop Kit decides to extend the trip or start fresh, while Pip remembers the best profit.","stall","a","coin"],
  plan:["Start with the first number as both the best sum ending here and the overall record.","At each later number, either start with that number alone or extend the best sum ending just before it. Keep the larger result.","Update the overall record. The best group must end somewhere, so the largest of these ending sums is the answer."],
  term:["Subarray","One continuous piece of an array. Its entries are neighbours in their original order."],
  trap:"Starting the record at 0 permits an empty trip. For all negative values, the least negative item has to win.",
  approaches:["Trying every start and end and adding the group from scratch takes O(n³) time.","Extending a running sum from every start reduces this to O(n²). Kadane’s algorithm keeps only the best previous ending because adding the same number preserves the order of sums."],
  time:"O(n). Each new stall needs two comparisons and one addition.",
  space:"O(1). Only two sums and a position are kept.",
  code:`static int solve(int[] a) {
    int ending = a[0];
    int best = a[0];
    for (int i = 1; i < a.length; i++) {
        ending = Math.max(a[i], ending + a[i]); // Restart or extend.
        best = Math.max(best, ending); // Keep the record.
    }
    return best;
}`,
  tests:[[[[-4,3,-1,5,-8,2]],7,"The winning stretch [3, −1, 5] keeps the small loss to connect two gains."],[[[-8,-2,-5]],-2,"A one-stall loss of 2 is the best allowed trip."],[[[0]],0,"One zero is a valid nonempty group."]],
  quiz:["When the previous ending sum is negative, what helps the next item?","Start a new group there","Always extend the old group","Skip that item inside the group","Adding a negative previous sum would make the next total smaller."]
},{
  ...row, at:[2,25],
  task:"Reorder the numbers in place to get the very next arrangement in dictionary order. If this is already the last arrangement, return to the first.",
  story:["The next combination lock","Kit tries to raise a line of numbered dials by the smallest possible amount without changing the available numbers. Pip exchanges a dial near the right end and turns the remaining dials into their lowest order.","dial","a","key"],
  plan:["Scan from the right for the last position with a larger neighbour on its right. Everything beyond it is already in descending order, allowing ties.","If found, swap that position with the rightmost value strictly bigger than it. That gives the smallest possible increase while keeping earlier positions fixed.","Reverse the descending tail to make it as small as possible. If no increase was possible, reverse the entire row."],
  term:["Dictionary order","Compare two rows at the first position where they differ. The row with the smaller number there comes first."],
  trap:"Swapping with an equal value does not increase the arrangement. Search for a strictly larger replacement.",
  approaches:["Generating all arrangements may produce n! rows, where n! is the product of the whole numbers from 1 to n.","After increasing the rightmost possible position you could sort the tail in O(n log n) time. The tail is already descending, so reversing it is enough."],
  time:"O(n). The two backward searches and a reversal each touch at most n numbers.",
  space:"O(1). Swapping and reversing require only fixed-size local variables.",
  code:`static int[] solve(int[] a) {
    int pivot = a.length - 2;
    while (pivot >= 0 && a[pivot] >= a[pivot + 1]) {
        pivot--; // Skip the largest possible tail.
    }
    if (pivot >= 0) {
        int j = a.length - 1;
        while (a[j] <= a[pivot]) {
            j--;
        }
        swap(a, pivot, j); // Make the smallest increase.
    }
    int left = pivot + 1;
    int right = a.length - 1;
    while (left < right) {
        swap(a, left, right); // Minimise the tail.
        left++;
        right--;
    }
    return a;
}
static void swap(int[] a, int i, int j) {
    int spare = a[i];
    a[i] = a[j];
    a[j] = spare;
}`,
  tests:[[[[1,3,5,4,2]],[1,4,2,3,5],"Raise 3 to 4, then reverse [5, 3, 2]."],[[[3,2,1]],[1,2,3],"The last arrangement wraps to the first."],[[[1,5,1]],[5,1,1],"The final 1 is equal, so only 5 can replace the first 1."]],
  quiz:["Why search from the right?","To leave as many early values unchanged as possible","To pick the largest starting value","To avoid using duplicates","Changing an earlier position would jump past closer arrangements."]
},{
  at:[2,26],
  task:"Find every number that appears strictly more than one third of the time. Return the different winners in any order. There may be none.",
  story:["Two spaces on the council","Kit sorts ballots into two piles with different names. When a third name arrives and both piles are occupied, Pip removes a vote from each pile together with the new ballot. Kit recounts the finalists before awarding seats.","ballot","a","letter"],
  plan:["At most two numbers can each beat one third. Keep two possible winners with counts starting at zero.","Add a matching vote, fill an empty pile, or cancel three different votes. Each cancelled group removes at most one vote from any winner.","Count the two candidates again in the original row. Keep only those with more than n ÷ 3 votes."],
  term:["Cancellation","Discarding a group that cannot erase all votes for a true winner."],
  trap:"Survivors can still fall short. Always count the finalists again and use a strict greater-than check.",
  approaches:["Counting each entry with a fresh scan costs O(n²) time.","A hash map of all vote counts takes O(n) expected time and up to O(n) space. Cancelling different triples leaves at most two candidates to verify."],
  time:"O(n). Two full scans use constant work per ballot.",
  space:"O(1). There are only two candidate names, two counts and at most two answers.",
  code:`static int[] solve(int[] a) {
    int x = 0;
    int y = 1; // Keep the two names different.
    int cx = 0;
    int cy = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i] == x) {
            cx++;
        } else if (a[i] == y) {
            cy++;
        } else if (cx == 0) {
            x = a[i];
            cx = 1;
        } else if (cy == 0) {
            y = a[i];
            cy = 1;
        } else {
            cx--; // Remove a triple with different names.
            cy--;
        }
    }
    cx = 0;
    cy = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i] == x) {
            cx++; // Count real votes.
        } else if (a[i] == y) {
            cy++;
        }
    }
    int[] winners = new int[2];
    int used = 0;
    if (cx > a.length / 3) {
        winners[used++] = x;
    }
    if (cy > a.length / 3) {
        winners[used++] = y;
    }
    return Arrays.copyOf(winners, used);
}`,
  tests:[[[[4,7,4,7,9]],[4,7],"Both 4 and 7 appear twice, more than one third of five."],[[[3,4,5]],[],"Each gets exactly one third, which falls short."],[[[0,0,0,1]],[0],"The value 0 also counts as a possible winner."]],
  limits:"Use 2 to 10 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=2&&a.length<=10&&a.every(x=>Math.abs(x)<=99),
  quiz:["Why can at most two numbers win?","Three winners would need more than all the votes.","Only the first two numbers count.","The row has even length.","Three shares each strictly above one third add to more than one whole."]
},{
  at:[2,27],
  task:"A row should contain each number from 1 to n once. One number appears twice and another is missing. Return [repeated, missing] without changing the row.",
  story:["A mix-up at the ticket desk","Kit compares printed ticket numbers with the guest list. Pip checks two totals, the numbers themselves and their squares. The two differences reveal which ticket was printed twice and which guest needs a replacement.","ticket","a","ticket"],
  plan:["Call the repeated value A and the missing value B. Subtract the expected total from the real total to find A − B. All other values cancel.","Repeat with squares. A² − B² equals (A − B) × (A + B), so dividing the second difference by the first gives A + B.","Add the sum and the difference to get 2A. Halve it, then subtract the difference from A to get B."],
  term:["Square","A number multiplied by itself. For example, the square of 5 is 25."],
  trap:"Use long numbers before multiplying. A square such as 100000 × 100000 is too large for a Java int.",
  approaches:["Checking every possible ticket with a fresh scan costs O(n²) time.","A table of counts solves this in O(n) time and O(n) extra space. Two differences give both unknowns with no table and no changes to the row."],
  time:"O(n). One loop visits each actual ticket and expected ticket number once.",
  space:"O(1). A fixed number of totals replaces a list of ticket counts.",
  code:`static int[] solve(int[] a) {
    long diff = 0;
    long squares = 0;
    for (int i = 0; i < a.length; i++) {
        long actual = a[i];
        long expected = i + 1;
        diff += actual - expected; // A minus B.
        squares += actual * actual - expected * expected;
    }
    long sum = squares / diff; // A plus B.
    int repeated = (int) ((sum + diff) / 2);
    int missing = (int) (repeated - diff);
    return new int[]{repeated, missing};
}`,
  tests:[[[[4,1,2,2]],[2,3],"The difference is −1 and the square difference is −5. The two unknowns add to 5."],[[[2,2]],[2,1],"The smallest possible row can still have a repeated ticket."],[[[1,1,2]],[1,3],"Write the repeated 1 first even though the missing 3 is larger."]],
  limits:"Use 2 to 10 numbers. For length n use 1 through n with one value repeated twice and one missing.",
  valid:([a])=>a.length>=2&&a.length<=10&&new Set(a).size===a.length-1&&a.every(x=>x>=1&&x<=a.length),
  quiz:["Why is dividing by diff safe here?","The repeated and missing numbers differ.","All numbers are even.","The array is sorted.","A ticket cannot be both present twice and missing, so A − B cannot be 0."]
}];
