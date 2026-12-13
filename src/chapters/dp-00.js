'use strict';
const pair={
  limits:"Use 1 to 10 numbers from 0 to 99.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=0&&x<=99),
  space:"O(1) extra space because only the last two answers and a few counters stay live.",
  time:"O(n) because each of n positions needs a fixed amount of work."
};
module.exports=[
{
  at:[16,0],restricted:true,task:"Learn dynamic programming (DP) with a tile puzzle. How many ways can Kit cover exactly n spaces using tiles of length 1 or 3? Different orders count separately.",
  story:["Build the mosaic footpath","Kit lays a single tile or a long tile at the end of a path. Pip places a sign at each finished length with its number of designs. Reuse those signs to build the next length.","space","n","tile"],
  plan:["Save one way to cover zero spaces. The empty path counts.","At length i, a short last tile leaves i − 1 spaces. A long last tile leaves i − 3 if it fits.","Read both earlier counts and add them. Save the result for this length, then move right until n."],
  trap:"Writing zero ways for the empty path would erase designs that use a single tile to fill the entire path.",
  term:["Dynamic programming","Solve small versions of a problem once, save the answers and use them to build larger answers."],
  approaches:["Trying both last tiles again for every path can take up to O(2ⁿ) time and O(n) space for waiting calls. Saving answers avoids rebuilding the same lengths.","After learning the full table, keep just the three most recent counts and shift them forward. This has the same O(n) time with O(1) extra space."],
  time:"O(n) because each length gets one answer using at most two earlier counts.",
  space:"O(n) for one saved count per length from 0 through n.",
  code:`static int solve(int n) {
    int[] dp = new int[n + 1]; // dp[i] counts designs of length i.
    dp[0] = 1; // One empty path.
    for (int i = 1; i <= n; i++) {
        dp[i] = dp[i - 1]; // Finish with a short tile.
        if (i >= 3) {
            dp[i] += dp[i - 3]; // Finish with a long tile.
        }
    }
    return dp[n];
}`,
  tests:[[[4],3,"Use four short tiles, a long then a short, or a short then a long."],[[0],1,"Leave the path empty."],[[3],2,"Use one long tile or three short tiles."]],
  limits:"Choose a path length from 0 to 15.",valid:([n])=>n>=0&&n<=15,
  quiz:["A long tile ends a path of length 7. Which earlier count helps?","dp[4]","dp[6]","dp[7]","The last tile occupies three spaces, leaving four."]
},
{
  ...pair,at:[16,1],task:"Start on stair 0. Each move climbs one or two steps. How many different sequences of moves reach stair n exactly?",
  story:["The rooftop dance rehearsal","Kit jumps to the rooftop stage. Acorn counts the dances that end with a small hop and those that end with a double hop. Slide both score cards up one step each round.","stair","n","stair"],
  plan:["There is one way to stay at stair 0 and one way to reach stair 1.","A final move into stair i comes from i − 1 or i − 2. Add their counts because a dance has only one last move.","Keep the newest two counts for the next stair. Return the count on reaching n."],
  trap:"Save the sum before moving the two counters. Overwriting an old count first would add the same number twice.",
  term:["Rolling state","The few earlier answers still needed for the next step."],
  approaches:["Trying all possible jumps can take O(2ⁿ) time and O(n) call space. Saving a count for each stair uses O(n) time and O(n) space. Only two earlier answers are needed."],
  code:`static int solve(int n) {
    int older = 1; // Stair 0.
    int ways = 1; // Stair 1.
    for (int i = 2; i <= n; i++) {
        int next = older + ways; // Two possible final moves.
        older = ways;
        ways = next;
    }
    return ways;
}`,
  tests:[[[4],5,"Use four singles, two doubles or one double in any of three places."],[[1],1,"One small hop is enough."],[[2],2,"Take two singles or one double."]],
  limits:"Choose 1 to 45 stairs.",valid:([n])=>n>=1&&n<=45,
  quiz:["Why add the counts for the previous two stairs?","Their final moves are different","They reach different destinations","They are always equal","The two sets cannot overlap because their final moves have different lengths."]
},
{
  ...pair,at:[16,2],task:"A frog starts at step 0 and can jump ahead one or two steps. Pay the positive height difference for each jump, including downhill jumps. Find the least energy to reach the last step.",
  story:["The lily pad battery","Kit holds two energy cards for a frog. Compare a short jump from the nearest lily pad with a leap from the pad before it. Give the frog the cheaper card at every landing.","pad","a","island"],
  plan:["Start with zero energy spent. The first landing has just one possible start.","For each later pad add the height gap to the best cost from each allowed earlier pad.","Save the cheaper total and slide the cards forward. Return the cost on the final pad."],
  trap:"A downhill jump also costs energy. Math.abs makes a negative difference positive and keeps zero unchanged.",
  term:["Absolute difference","The distance between two heights, regardless of which is higher."],
  approaches:["Trying every jump sequence takes up to O(2ⁿ) time and O(n) call space. Keeping n best costs reduces time to O(n). We can forget all but the last two costs."],
  code:`static int solve(int[] a) {
    int twoBack = 0;
    int best = 0; // No cost on the starting pad.
    for (int i = 1; i < a.length; i++) {
        int cost = best + Math.abs(a[i] - a[i - 1]);
        if (i >= 2) {
            int leap = twoBack + Math.abs(a[i] - a[i - 2]);
            cost = Math.min(cost, leap); // Keep the cheaper landing.
        }
        twoBack = best;
        best = cost;
    }
    return best;
}`,
  tests:[[[[8,30,12,10]],6,"Leap from 8 to 12 for 4, then down to 10 for 2."],[[[9]],0,"The frog is already home."],[[[7,2]],5,"The only jump costs 5 even though it goes down."]],
  quiz:["Which cost belongs to a two-step leap?","Earlier best plus the landing height gap","Only the landing height","Sum of all skipped heights","Only the starting and ending heights of this jump affect its extra cost."]
},
{
  at:[16,3],task:"A frog may jump forward from 1 through k steps. Each jump costs the absolute difference between the start and end heights. Find the minimum total from the first step to the last.",
  story:["The frog’s long jump pass","Kit stamps a pass for jumps up to k stones long. At every new stone, Pip measures each allowed jump from behind. Keep the cheapest full route on the stone’s sign.","stone","a","island"],
  plan:["Write zero cost on the first stone.","For stone i, inspect each possible starting stone from max(0, i − k) through i − 1.","Add each stored route cost to its final jump cost. Record the cheapest sum for i and continue to the end."],
  trap:"The maximum jump length is k. Shorter jumps may give a cheaper route, so check them too.",
  term:["Predecessor","An earlier stone from which the frog can jump directly to this one."],
  approaches:["Trying every route costs up to O(kⁿ) time for k above one and O(n) call space. Storing the cheapest cost at each stone avoids repeating routes.","To save memory for small k, keep only the last k costs in a circular row, reusing slots after their last read. That uses O(k) extra space."],
  time:"O(n × min(n, k)) because each of n landings checks at most k earlier stones and never more than n.",
  space:"O(n) for one saved cost per stone.",
  code:`static int solve(int[] a, int k) {
    int[] dp = new int[a.length]; // The first stone costs zero.
    for (int i = 1; i < a.length; i++) {
        dp[i] = Integer.MAX_VALUE; // Larger than any real route.
        int first = Math.max(0, i - k);
        for (int j = first; j < i; j++) {
            int cost = dp[j] + Math.abs(a[i] - a[j]);
            dp[i] = Math.min(dp[i], cost); // Best route seen so far.
        }
    }
    return dp[a.length - 1];
}`,
  tests:[[[[3,20,25,4,6],3],3,"Jump from 3 to 4, then to 6. The height changes add to 3."],[[[3,8,1],1],12,"Every stone must be visited, costing 5 then 7."],[[[5],2],0,"No jump is needed."]],
  limits:"Use 1 to 10 heights from 0 to 99 and k from 1 to 10.",
  valid:([a,k])=>a.length>=1&&a.length<=10&&a.every(v=>v>=0&&v<=99)&&k>=1&&k<=10,
  quiz:["At position 2 with k = 5, which earlier positions are legal?","0 and 1","Only 0","−3 through 1","There are no stones before position 0."]
},
{
  ...pair,at:[16,4],task:"Choose values from a row of nonnegative numbers. Never choose two neighbouring positions. Find the largest total possible.",
  story:["The sleepy jewel trail","Kit collects gems along a trail. Touching one makes its next neighbour fall asleep. At each new gem, compare walking past with collecting it after skipping its neighbour.","gem","a","gem"],
  plan:["Start with a best total of zero for an empty trail.","Skipping the new gem keeps the previous best. Taking it adds its value to the best total before its neighbour.","Keep the larger option. Remember the two latest totals for the next choice."],
  trap:"Always taking the largest gem first can block two gems whose combined value is larger.",
  term:["Nonadjacent","No two chosen indexes differ by one."],
  approaches:["Trying all subsets costs up to O(n × 2ⁿ) time and O(n) space. A table saving the best total through each of n positions takes O(n) time and space. Rolling two totals removes the table."],
  code:`static int solve(int[] a) {
    int older = 0;
    int best = 0;
    for (int i = 0; i < a.length; i++) {
        int take = older + a[i]; // Leave the neighbour alone.
        int next = Math.max(best, take); // Skip or take.
        older = best;
        best = next;
    }
    return best;
}`,
  tests:[[[[5,8,5,1]],10,"The two 5s beat choosing 8 and 1."],[[[0]],0,"There is nothing to gain."],[[[7,9]],9,"Only one of the neighbours can be chosen."]],
  quiz:["If Kit takes index 4, what is the latest index that could also be chosen before it?","2","3","4","Index 3 is the neighbour, so the earlier part ends at 2."]
}];
