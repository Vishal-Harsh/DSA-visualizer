'use strict';
const subset={
  limits:"Use 1 to 8 values from 1 to 9.",valid:([a])=>a.length>=1&&a.length<=8&&a.every(v=>v>=1&&v<=9),
  approaches:["Trying all take-or-skip choices takes O(2ⁿ) time with O(n) waiting calls. Saving an answer for each item and total up to T costs O(n × (T + 1)) time and space. Keeping one row removes the item dimension."],
  time:"O(n × (T + 1)) because each of n items checks up to T + 1 possible totals.",
  space:"O(T + 1) extra space for one row up to target T."
};
const total=`    int total = 0;
    for (int i = 0; i < a.length; i++) {
        total += a[i];
    }`;
const possible=`    boolean[] dp = new boolean[target + 1];
    dp[0] = true; // An empty choice makes zero.
    for (int i = 0; i < a.length; i++) {
        for (int s = target; s >= a[i]; s--) {
            dp[s] = dp[s] || dp[s - a[i]]; // Skip or take once.
        }
    }`;
const count=`    int[] dp = new int[k + 1];
    dp[0] = 1; // One empty choice.
    for (int i = 0; i < a.length; i++) {
        for (int s = k; s >= a[i]; s--) {
            dp[s] = (dp[s] + dp[s - a[i]]) % 1000000007;
        }
    }
    return dp[k];
}`;
module.exports=[
{
  ...subset,at:[16,19],task:"Can some of the positive numbers add to target? Use each position at most once. Choosing nothing makes zero.",
  story:["The exact postage puzzle","Kit checks a strip of different stamps. Light the zero lamp first. For each new stamp, move from high totals to low and light every total that can now pay the postage.","stamp","a","letter"],
  plan:["Create one yes-or-no mark per sum up to the target. Start with only zero marked.","Read each stamp once. For sum s, keep a mark already present or add one if s minus this stamp was reachable.","Visit sums backwards so each stamp is used at most once. Read the target mark."],
  trap:"Moving forward could reach 6 with a single stamp of 3 by using its fresh mark twice.",
  term:["Subset","Any choice of input positions, including none. They need not be neighbours."],
  code:`static boolean solve(int[] a, int target) {
${possible}
    return dp[target];
}`,
  tests:[[[[3,5,7],8],true,"3 and 5 pay exactly 8."],[[[3],6],false,"One stamp cannot be used twice."],[[[4],0],true,"Take no stamps."]],
  limits:"Use 1 to 8 values from 1 to 9 and a target from 0 to 24.",valid:([a,t])=>a.length>=1&&a.length<=8&&a.every(v=>v>=1&&v<=9)&&t>=0&&t<=24,
  quiz:["Which sum starts reachable?","0","1","Every sum","The empty subset has sum zero."]
},
{
  ...subset,at:[16,20],task:"Divide all positive numbers between two groups so their sums match. Can it be done?",
  story:["Balance the picnic baskets","Kit weighs every snack and halves the total. Fill one basket to that mark using selected packets. Pip places all leftovers into the second basket.","packet","a","box"],
  plan:["Add the weights. An odd total cannot split equally.","Make the target T half the total. Mark zero reachable. For each packet visit sums backwards and add new marks using that packet once.","If T is marked, the leftover weight is also T. Return that mark."],
  trap:"Equal sums can use different numbers of items. Do not require equal group sizes.",
  term:["Partition","A split into groups that uses every item exactly once."],
  code:`static boolean solve(int[] a) {
${total}
    if (total % 2 != 0) {
        return false; // Two equal whole sums must add to an even total.
    }
    int target = total / 2;
${possible}
    return dp[target];
}`,
  tests:[[[[1,2,3,6]],true,"The 6 balances all three smaller items."],[[[2,3]],false,"Five is odd."],[[[2,2,6]],false,"Half is 5, but every item is even."]],
  quiz:["If one basket gets half the total, what remains?","The other half","Zero","One item","The two groups together must use every packet."]
},
{
  ...subset,at:[16,21],task:"Put every positive value into one of two groups. Return the smallest possible difference between their sums, ignoring the sign.",
  story:["Steady the ferry deck","Kit puts cargo on two sides of a ferry. Start at half the load and step down until a weight can be packed exactly. Pip sends the remaining load to the other side.","load","a","box"],
  plan:["The lighter side weighs at most T, half the total rounded down.","Mark zero possible and update reachable sums backwards for each package.","Start at T and find the largest reachable sum s. The other side weighs total − s, so the difference is total − 2s."],
  trap:"Half the total may be impossible to pack. Search downward for the nearest reachable weight.",
  term:["Absolute difference","The larger sum minus the smaller sum."],
  code:`static int solve(int[] a) {
${total}
    int target = total / 2;
${possible}
    int s = target;
    while (!dp[s]) {
        s--; // Zero is always possible.
    }
    return total - 2 * s;
}`,
  tests:[[[[2,3,6]],1,"Weights 5 and 6 are just one apart."],[[[8]],8,"The only weight sits on one side."],[[[1,4,5]],0,"Two loads of 5 balance perfectly."]],
  quiz:["Why only search up to half the total?","The smaller side never exceeds half","Larger sums cannot exist","Only half the items matter","Each split can be described by naming its lighter group."]
},
{
  ...subset,at:[16,22],task:"How many choices of input positions sum to k? Use each position at most once. Return the remainder after division by 1000000007.",
  story:["The gift ticket counter","Kit sells gift bags with an exact ticket price. At each price tag, add the old ways to fill a bag and the ways to finish one with today’s ticket. Identical prices can be on different tickets.","ticket","a","ticket"],
  plan:["Keep counts up to T = k. The empty selection gives one way to make zero.","Process one ticket at a time, visiting totals backwards. Add the old count for s minus the price to the count for s.","Keep the remainder after each addition. Return the count for k."],
  trap:"A yes-or-no table loses information when two different choices reach the same sum.",
  term:["Modulo","Keeping the remainder after division to bound the size of large counts."],
  code:`static int solve(int[] a, int k) {
${count}`,
  tests:[[[[1,2,2,3],4],2,"Take 1 and 3, or both 2s."],[[[3,3],3],2,"Either ticket can be chosen."],[[[5],2],0,"No ticket fits."]],
  limits:"Use 1 to 8 numbers from 1 to 9 and k from 1 to 24.",valid:([a,k])=>a.length>=1&&a.length<=8&&a.every(x=>x>=1&&x<=9)&&k>=1&&k<=24,
  quiz:["When skip and take both work, how are their counts combined?","Add","Multiply","Choose the larger","The two groups of choices are separate because only one includes this ticket."]
},
{
  ...subset,at:[16,23],task:"Put all values into labelled groups A and B. Count ways to make sum A minus sum B equal diff, at least zero. Return the count modulo 1000000007.",
  story:["Two teams and a handicap","Kit gives each points card to Team A or Team B. Pip calculates the score Team B needs so A wins by exactly diff. Count every selection that gives B that score.","card","a","card"],
  plan:["Since total = A + B and diff = A − B, twice B equals total − diff.","Return zero if that difference is negative or odd. Otherwise the target T is half of it.","Count subsets reaching T. Each card can stay with A or go to B. Update totals backwards so each card is assigned once."],
  trap:"A zero card still has two destinations. It doubles every existing count, including the count for zero.",
  term:["Labelled groups","A and B have separate identities. Choosing B fixes every remaining card in A."],
  code:`static int solve(int[] a, int diff) {
${total}
    int twiceB = total - diff;
    if (twiceB < 0 || twiceB % 2 != 0) {
        return 0; // Impossible smaller score.
    }
    int k = twiceB / 2;
${count}`,
  tests:[[[[1,1,2,3],1],3,"B needs 3. Take the 3 by itself or pair either 1 with 2."],[[[0,2],2],2,"The zero can go to either team."],[[[2,4],3],0,"Twice the smaller score would be 3."]],
  limits:"Use 1 to 8 numbers from 0 to 9 and diff from 0 to 30.",valid:([a,d])=>a.length>=1&&a.length<=8&&a.every(x=>x>=0&&x<=9)&&d>=0&&d<=30,
  quiz:["If the total is 10 and the gap is 4, what must B score?","3","6","7","Subtracting 4 leaves twice B, so B must be 3."]
}];
