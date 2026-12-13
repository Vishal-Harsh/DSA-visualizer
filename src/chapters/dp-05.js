'use strict';
const roads={
  time:"O(m × n) because every cell in m rows and n columns is visited once.",
  space:"O(n) for a row of n path counts.",
  approaches:["Trying all right and down moves costs up to O(2^(m+n)) time and O(m + n) waiting calls. Recording a count per cell cuts the work to O(m × n) with O(m × n) space. Reusing a single row saves space."]
};
module.exports=[
{
  at:[16,5],task:"Houses form a circle. Choose a set of houses with the largest total money, without choosing neighbours. The first and last houses are neighbours too.",
  story:["The circular house raffle","Kit awards prizes along a circular street. Neighbours cannot both win. Walk the street twice, first leaving out the last door, then leaving out the first. Compare the total prizes.","house","a","house"],
  plan:["A single house can win by itself.","Try two straight walks. Omit the last house on one walk and the first on the other. Every valid choice leaves at least one of these two houses out.","At each door take its amount plus the best before the neighbour, or skip it and keep the previous best. Return the better walk."],
  trap:"A single straight walk would allow both end houses, which touch in a circle.",
  term:["Case split","Breaking one problem into simpler cases that together cover every legal answer."],
  approaches:["Checking each subset takes O(n × 2ⁿ) time and O(n) space. Saving the best at each house in both walks takes O(n) time and space. Only two earlier totals matter."],
  time:"O(n) for two walks of at most n houses.",
  space:"O(1) because each walk carries a fixed set of totals.",
  code:`static int solve(int[] a) {
    int n = a.length;
    if (n == 1) {
        return a[0];
    }
    int firstWalk = walk(a, 0, n - 1); // Leave out the last.
    int secondWalk = walk(a, 1, n); // Leave out the first.
    return Math.max(firstWalk, secondWalk);
}
static int walk(int[] a, int start, int end) {
    int older = 0;
    int best = 0;
    for (int i = start; i < end; i++) {
        int next = Math.max(best, older + a[i]); // Skip or take.
        older = best;
        best = next;
    }
    return best;
}`,
  tests:[[[[7,1,2,8]],9,"The two ends cannot win together. Either 7 + 2 or 1 + 8 gives 9."],[[[6]],6,"One house stands alone."],[[[3,8,6]],8,"In a circle of three, every pair touches."]],
  limits:"Use 1 to 10 amounts from 0 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(v=>v>=0&&v<=99),
  quiz:["Which pair makes a circle different from a straight street?","First and last","First and second","Second and third","Only the two ends gain a new connection."]
},
{
  at:[16,6],task:"Each day offers three activities worth different points. Choose exactly one per day. You cannot repeat yesterday’s activity. Return the most points possible.",
  story:["Kit’s training medals","Kit picks a training badge each day. Move yesterday’s best medals to today’s three stands, avoiding the same stand twice in a row. Add today’s points to each allowed route.","badge","a","star"],
  plan:["Keep three totals, one per final activity. Before day one all are zero.","For each activity today add its points to yesterday’s better total from the other two activities.","Replace yesterday’s row only after all three totals are ready. Take the highest final total."],
  trap:"Updating yesterday’s row too early can count two activities on the same day.",
  term:["State","Information that must be remembered. Here it includes the activity ending a schedule."],
  approaches:["Trying three starts and two choices each following day takes O(2ⁿ) time and O(n) waiting calls. Saving three totals per day takes O(n) time and space. Only the previous day matters."],
  time:"O(n) because each of n days uses three fixed comparisons.",space:"O(1) extra space for two short rows of three scores.",
  code:`static int solve(int[][] a) {
    int[] dp = new int[3]; // Yesterday's best by activity.
    for (int day = 0; day < a.length; day++) {
        int[] today = new int[3];
        today[0] = a[day][0] + Math.max(dp[1], dp[2]);
        today[1] = a[day][1] + Math.max(dp[0], dp[2]);
        today[2] = a[day][2] + Math.max(dp[0], dp[1]);
        dp = today; // All three choices are ready.
    }
    return Math.max(dp[0], Math.max(dp[1], dp[2]));
}`,
  tests:[[[[[9,8,1],[10,1,2]]],18,"Choose the 8 first to leave the 10 available."],[[[[1,7,3]]],7,"Pick the best single activity."]],
  limits:"Use 1 to 6 days with exactly three scores from 0 to 99 per day.",valid:([a])=>a.length>=1&&a.length<=6&&a.every(r=>r.length===3&&r.every(v=>v>=0&&v<=99)),
  quiz:["If Kit chooses activity 1 today, which totals can help?","Yesterday’s 0 and 2","Yesterday’s 1 only","All three","Matching yesterday’s activity is forbidden."]
},
{
  ...roads,at:[16,7],task:"Count the routes across an m by n grid from the top left to the bottom right. Move only right or down, one cell at a time.",
  story:["Deliver letters across town","Kit carries mail along one-way streets. Each corner gets a sign counting routes from home. Add the letters from the north and west to fill the next sign.","street","n","letter"],
  plan:["Give the starting corner one route. Keep one count for each column.","Before updating a cell its saved count comes from above. The updated count just to the left comes from this row.","Add these counts. The final column of the final row now holds all delivery routes."],
  trap:"A single row still has one route. The start contributes one way even when start and finish coincide.",
  term:["Path count","How many different sequences of moves reach a place."],
  approaches:[...roads.approaches,"On a clear grid, every route contains m − 1 downward moves among m + n − 2 moves. Counting arrangements by multiplication and division can take O(min(m, n)) steps with constant space when the numbers fit. The table also works when roads close."],
  code:`static int solve(int m, int n) {
    int[] dp = new int[n];
    dp[0] = 1; // One way down the first column.
    for (int row = 0; row < m; row++) {
        for (int col = 1; col < n; col++) {
            dp[col] += dp[col - 1]; // From above plus from the left.
        }
    }
    return dp[n - 1];
}`,
  tests:[[[3,3],6,"Two right moves and two down moves can be arranged in six orders."],[[1,5],1,"Only moving right is possible."],[[1,1],1,"Staying in the start cell is one route."]],
  limits:"Use 1 to 8 rows and 1 to 8 columns.",valid:([m,n])=>m>=1&&m<=8&&n>=1&&n<=8,
  quiz:["If 2 routes reach the cell above and 3 reach its left neighbour, how many reach this cell?","5","6","3","Every route ends with exactly one of those two moves."]
},
{
  ...roads,at:[16,8],task:"On a grid of open cells (0) and blocked cells (1), count routes from top left to bottom right. Step right or down only and avoid every blocked cell.",
  story:["The flooded island crossing","Kit follows a grid of stepping stones. Flooded stones cannot hold a route marker. Erase the count there, then add the route markers from above and left on each dry stone.","stone","a","island"],
  plan:["Start with one possible route at the first column.","Set the count to zero wherever a stone is blocked, even at the start. On open stones add the count from the left to the saved count from above.","Continue row by row. The final count is zero if no dry route survives."],
  trap:"Skipping a blocked cell without clearing it leaves the previous row’s count in place and lets paths cross water.",
  term:["Obstacle","A blocked cell that contributes zero routes."],
  code:`static int solve(int[][] a) {
    int n = a[0].length;
    int[] dp = new int[n];
    dp[0] = 1; // The first cell can still be blocked.
    for (int row = 0; row < a.length; row++) {
        for (int col = 0; col < n; col++) {
            if (a[row][col] == 1) {
                dp[col] = 0; // No route through this stone.
            } else if (col > 0) {
                dp[col] += dp[col - 1]; // Add arrivals from the left.
            }
        }
    }
    return dp[n - 1];
}`,
  tests:[[[[[0,0,0],[0,1,0],[0,0,0]]],2,"Only the two outer routes avoid the middle."],[[[[1,0]]],0,"The first stone is blocked."],[[[[0]]],1,"One open stone is both start and finish."]],
  limits:"Use 1 to 6 equal rows with 1 to 6 columns of zeros and ones.",valid:([a])=>a.length>=1&&a.length<=6&&a[0].length>=1&&a[0].length<=6&&a.every(r=>r.length===a[0].length&&r.every(v=>v===0||v===1)),
  quiz:["What count should a blocked destination return?","0","1","The count on its left","A route must land on the destination, which is impossible if blocked."]
}];
