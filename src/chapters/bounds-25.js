'use strict';
module.exports=[
{
  at:[4,25],task:"Gas stations have increasing whole-number positions on a road. Add k more stations anywhere, even at fractional positions. Make the longest gap as small as possible. Give the distance within one millionth.",
  story:["The midnight fuel route","Kit drives between stations with a trial fuel range. Place temporary pumps across each long gap. If too many pumps are needed, Pip gives Kit a longer range and they try the route again.","station","a","house"],
  plan:["Measure distances in millionths so the answer is accurate enough. Test a positive range up to the total road span.","For a gap of length g and trial range r, split it into enough equal parts that each is at most r. This takes the rounded-up value of g divided by r, minus one new station.","If at most k new stations are needed, try a shorter range. Extra stations can only help. Return the first working range divided by one million."],
  trap:"A gap exactly twice the range needs just one new station. Counting the far endpoint again would add an extra pump.",
  term:["Precision","How finely we measure. One unit in this search represents 0.000001 of the original distance."],
  approaches:["For each new pump, find the gap with the largest current share. Give it another part and space all its pumps evenly. Scanning n stations each time takes O(n × (k + 1)) time and O(n) space.","A heap keeps the largest share at the front. Updating it after each pump takes O((n + k) × log n) time and O(n) space. Searching by range avoids adding the pumps individually when k is large."],
  time:"O(n × log(1000000 × D + 1)) because we scan n stations for each halving of the scaled road span D × 1000000.",
  space:"O(1) extra space. Count pumps without storing their actual positions.",
  code:`static double solve(int[] a, int k) {
    long scale = 1000000L; // Work in millionths.
    long low = 1;
    long high = (a[a.length - 1] - a[0]) * scale;
    while (low < high) {
        long range = low + (high - low) / 2;
        long pumps = 0;
        for (int i = 1; i < a.length; i++) {
            long gap = (a[i] - a[i - 1]) * scale;
            pumps += (gap - 1) / range; // Rounded-up parts minus one.
        }
        if (pumps <= k) {
            high = range; // This range covers the whole road.
        } else {
            low = range + 1;
        }
    }
    return (double) low / scale; // Undo the scale without losing fractions.
}`,
  tests:[[[[0,1,2,3,4,5,6,7,8,13],1],2.5,"A pump at 10.5 splits the final gap into two stretches of 2.5."],[[[1,2,3,4,5,6,7,8,9,12],0],3,"No new stations means the last gap of 3 stays longest."],[[[0,1,2,3,4,5,6,7,8,9],9],0.5,"One new station in every gap halves all nine distances."]],
  limits:"Use 10 to 12 strictly increasing positions from 0 to 99. Choose 0 to 99 extra stations.",
  valid:([a,k])=>k>=0&&k<=99&&a.length>=10&&a.length<=12&&a.every((v,i)=>v>=0&&v<=99&&(!i||a[i-1]<v)),
  quiz:["A 9 km gap is split into 3 equal parts. How many new pumps are needed?","2","3","4","The start and end already have stations. Add pumps only at 3 and 6 km."]
},
{
  at:[4,26],task:"Split the positive values into exactly k nonempty consecutive groups. Make the largest group sum as small as possible. Return that sum.",
  story:["Cut the birthday cake","Kit must cut a long cake into k pieces along the scored lines. Try a maximum weight and carry each piece as far as possible before cutting. Pip counts plates to see whether the weight limit works.","slice","a","cake"],
  plan:["The heaviest single slice is unavoidable, while the entire cake gives a safe upper limit.","For a trial limit, add slices until the next would exceed it. Then begin another group. This uses as few groups as possible.","If we used at most k groups, try a smaller limit. Extra cuts can make exactly k groups without increasing the largest sum. Otherwise increase the limit."],
  trap:"The order matters. Rearranging the weights could produce groups that cannot be cut from the original cake.",
  term:["Subarray","A consecutive stretch of array positions. A split uses every position exactly once."],
  approaches:["Try every combination of cuts. Checking all possible splits takes up to O(n × 2ⁿ) time and O(n) space.","Storing the best largest sum for each starting stretch and group count reduces repeated work to O(k × n²) time and O(k × n) space. Positive values let us use a single walk to test a limit instead."],
  time:"O(n × log(S + 1)) because one walk of n slices checks each halving of the range up to their sum S.",
  space:"O(1) extra space. Store a running sum and group count with the search limits.",
  code:`static int solve(int[] a, int k) {
    int low = 0;
    int high = 0;
    for (int i = 0; i < a.length; i++) {
        low = Math.max(low, a[i]);
        high += a[i];
    }
    while (low < high) {
        int limit = low + (high - low) / 2;
        int groups = 1;
        int sum = 0;
        for (int i = 0; i < a.length; i++) {
            if (sum + a[i] > limit) {
                groups++; // Cut just before this slice.
                sum = 0;
            }
            sum += a[i];
        }
        if (groups <= k) {
            high = limit; // More cuts can only help.
        } else {
            low = limit + 1;
        }
    }
    return low;
}`,
  tests:[[[[7,2,5,10,8],2],18,"Cut after 5. The sums are 14 and 18. A limit of 17 needs three groups."],[[[2,4,3],1],9,"A single group holds all the values."],[[[2,4,3],3],4,"Three groups leave one value each."]],
  limits:"Use 1 to 10 values from 1 to 99. Choose k from 1 to the number of values.",
  valid:([a,k])=>k>=1&&k<=a.length&&a.length>=1&&a.length<=10&&a.every(v=>v>=1&&v<=99),
  quiz:["Can cutting a positive-sum group of positive numbers in two increase its largest part?","No","Yes, always","Only for odd lengths","Each new part contains fewer positive values, so its sum is smaller."]
},
{
  at:[4,27],diagram:"Lamp grid",task:"Each row of a grid contains zeros followed by ones. Find the first row with the most ones. Rows start at 0. Return −1 if every light is off.",
  story:["Brightest row on Lantern Lane","Kit starts at the top-right lantern. Follow lit lanterns to the left, remembering the winning row. At a dark lantern step down. Only a row that lights one place farther left can take the lead.","lantern","a","lamp"],
  plan:["Keep a shared column marker at the final column and start with no winner.","Each 1 at that marker beats the record. Save the row and move left for an even better record.","A 0 means this row cannot improve the record. Step down without resetting the column. Stop at the left or bottom edge."],
  trap:"On a tie keep the earlier row. Record a winner only when the marker moves farther left.",
  term:["Row-wise sorted","Numbers never decrease while moving right in a row. Each row may start at a different value."],
  approaches:["Counting every cell uses O(r × c) time and O(1) extra space for r rows and c columns.","Binary searching each row for its first 1 uses O(r × log(c + 1)) time with constant space. Keeping a shared record avoids restarting the search in every row."],
  time:"O(r + c) because the marker goes left at most c times and down at most r times.",
  space:"O(1) extra space for the row, column and winning row.",
  code:`static int solve(int[][] a) {
    int col = a[0].length - 1; // One more light would beat the record.
    int best = -1;
    for (int row = 0; row < a.length; row++) {
        while (col >= 0 && a[row][col] == 1) {
            best = row; // A new record.
            col--; // Can this row improve again?
        }
    }
    return best;
}`,
  tests:[[[[[0,0,1],[0,1,1],[0,1,1]]],1,"Rows 1 and 2 each have two lights. Row 1 comes first."],[[[[0],[0]]],-1,"No lantern is on."],[[[[1,1],[0,1]]],0,"No row can beat the first complete row."]],
  limits:"Use 1 to 5 rows of equal length, with 1 to 6 columns. Each row contains only 0 and 1 in sorted order.",
  valid:([a])=>a.length>=1&&a.length<=5&&a[0].length>=1&&a[0].length<=6&&a.every(r=>r.length===a[0].length&&r.every((v,i)=>(v===0||v===1)&&(!i||r[i-1]<=v))),
  quiz:["At a zero, why can we skip the rest of that row on the left?","All earlier cells are also zero","The column always increases","Another row must be all ones","In a sorted binary row, no 1 can appear before a 0."]
}];
