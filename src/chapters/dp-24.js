'use strict';
module.exports=[
{
  at:[16,24],task:"Each item has a value and a weight. Put whole items into a bag of capacity w. Use each item at most once and return the greatest value that fits.",
  story:["Pack the mountain kit","Kit lays out one copy of every supply. For each backpack size, compare leaving the supply behind with packing it beside the best earlier load that still fits.","supply","wt","box"],
  plan:["Write zero value for all empty bag capacities.","For each item, check capacities from w down to its weight. This keeps smaller capacities untouched by the current item.","Keep the larger of the old value and the item value plus the best for the leftover room. Read capacity w."],
  trap:"Updating from small to large could pack a second copy of the same item.",
  term:["0/1 choice","The only allowed copy counts are zero and one."],
  approaches:["Trying every combination takes O(2ⁿ) time and O(n) waiting calls. Saving a row per item needs O(n × w) time and space. Working backwards lets us reuse one row."],
  time:"O(n × w) because each of n supplies checks up to w capacities.",space:"O(w) for the row of best values.",
  code:`static int solve(int[] val, int[] wt, int w) {
    int[] dp = new int[w + 1];
    for (int i = 0; i < wt.length; i++) {
        for (int room = w; room >= wt[i]; room--) {
            int take = val[i] + dp[room - wt[i]];
            dp[room] = Math.max(dp[room], take); // Skip or pack once.
        }
    }
    return dp[w];
}`,
  tests:[[[[6,7,10],[2,3,5],5],13,"The first two supplies fit together and beat the single heavy one."],[[[9],[2],4],9,"There is only one copy."],[[[4],[5],2],0,"Nothing fits."]],
  limits:"Use matching lists of 1 to 7 values and weights from 1 to 20. Choose capacity 1 to 20.",
  valid:([v,t,w])=>v.length===t.length&&v.length>=1&&v.length<=7&&[...v,...t].every(x=>x>=1&&x<=20)&&w>=1&&w<=20,
  quiz:["Why check large capacities first?","To prevent reusing this item","To choose the heaviest item","To sort the weights","The smaller capacity still describes only earlier items."]
},
{
  at:[16,25],task:"Use any number of coins of each given value. Return the fewest coins that pay amount exactly, or −1 if payment is impossible.",
  story:["The lightest coin purse","Kit labels every price with the fewest coins needed. Try each coin as the final payment. Pip checks the label for the money left over and adds one coin.","coin","a","coin"],
  plan:["Zero money needs zero coins. Mark other prices with a number above any possible answer.","Work through prices in increasing order. For each coin that fits, try the saved result for the remaining price plus one.","Keep the minimum. If the final price still has the impossible mark, return −1."],
  trap:"Taking the largest coin first can fail. For [1,3,4] and 6, two 3s beat 4 plus two 1s.",
  term:["Sentinel","A special stored value representing a case such as impossible."],
  approaches:["Trying all payment sequences can branch n ways at each of A steps, taking up to O(nᴬ) time for n above one and O(A) call space. Recording the minimum for each price avoids repeated work."],
  time:"O(n × A) because each of A prices tries n coin values.",space:"O(A) for the price labels.",
  code:`static int solve(int[] a, int amount) {
    int[] dp = new int[amount + 1];
    for (int s = 1; s <= amount; s++) {
        dp[s] = amount + 1; // No valid payment uses this many coins.
        for (int i = 0; i < a.length; i++) {
            if (a[i] <= s) {
                int count = 1 + dp[s - a[i]];
                dp[s] = Math.min(dp[s], count);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
  tests:[[[[1,3,4],6],2,"Use two coins of 3."],[[[2,4],5],-1,"Even values cannot make an odd price."]],
  limits:"Use 1 to 6 different coin values from 1 to 15 and amount from 1 to 20.",valid:([a,t])=>a.length>=1&&a.length<=6&&new Set(a).size===a.length&&a.every(v=>v>=1&&v<=15)&&t>=1&&t<=20,
  quiz:["How many coins pay zero?","0","1","−1","The empty payment is valid and costs no coins."]
},
{
  at:[16,26],task:"Put a plus or minus sign before every given number. Count sign choices that produce target. Return the remainder after division by 1000000007.",
  story:["The sign switchboard","Kit starts every light on plus. Flipping a switch from plus to minus drops the reading by twice its number. Count every way to flip enough switches for the requested reading.","switch","a","lamp"],
  plan:["Add the numbers. Each flipped number x lowers this total by 2x.","Reject targets beyond the possible range or requiring an odd drop. The flipped values must sum to k = (total − target) / 2.","Start with one empty choice. Count ways to make each sum by visiting totals backwards for every number."],
  trap:"Plus zero and minus zero are separate choices. A zero doubles all saved counts.",
  term:["Sign assignment","A choice of either + or − at every position."],
  approaches:["Trying all signs costs O(2ⁿ) time and O(n) waiting calls. A table of counts for each position and sum costs O(n × (k + 1)) time and space. Backward updates need one row."],
  time:"O(n × (k + 1)) for n switches and sums from 0 through k.",space:"O(k + 1) for one row of counts.",
  code:`static int solve(int[] a, int target) {
    int total = 0;
    for (int i = 0; i < a.length; i++) {
        total += a[i];
    }
    if (Math.abs(target) > total || (total - target) % 2 != 0) {
        return 0;
    }
    int k = (total - target) / 2; // Sum carrying minus signs.
    int[] dp = new int[k + 1];
    dp[0] = 1;
    for (int i = 0; i < a.length; i++) {
        for (int s = k; s >= a[i]; s--) {
            dp[s] = (dp[s] + dp[s - a[i]]) % 1000000007;
        }
    }
    return dp[k];
}`,
  tests:[[[[1,1,2],2],2,"Give either 1 a minus sign."],[[[0,0,2],-2],4,"The 2 must be negative. Each zero has two choices."],[[[3],2],0,"The change of 1 is odd."]],
  limits:"Use 1 to 8 numbers from 0 to 6 and target from −30 to 30.",valid:([a,t])=>a.length>=1&&a.length<=8&&a.every(v=>v>=0&&v<=6)&&Math.abs(t)<=30,
  quiz:["Changing +4 into −4 drops the total by how much?","8","4","0","First remove the positive 4, then subtract another 4."]
}];
