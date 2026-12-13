'use strict';
module.exports=[
{
  at:[16,27],task:"Count different combinations of coins that make amount exactly. Coin values are distinct. Reuse any coin type and ignore order. Return the remainder after division by 1000000007.",
  story:["The change jar collection","Kit opens one jar of coins at a time. Walk the price labels from low to high, adding the ways that use another coin from this jar. Pip keeps each collection in one fixed order.","jar","a","jar"],
  plan:["One empty collection makes zero.","Process coin types in the outer loop. For each, walk totals upwards so the same type can be used again.","Add the count for total minus coin to the count already present. Read the final price."],
  trap:"Looping over prices first would count the same coins in different orders.",
  term:["Combination","A choice where the order of selected items does not matter."],
  approaches:["Trying every quantity of every type takes up to O((A + 1)ⁿ) time and O(n) waiting calls for n types. A table of coin types and prices costs O(n × A) time and space. One row keeps only current counts."],
  time:"O(n × A) for n coin types and A prices.",space:"O(A) for counts from 0 to amount A.",
  code:`static int solve(int[] a, int amount) {
    int[] dp = new int[amount + 1];
    dp[0] = 1;
    for (int i = 0; i < a.length; i++) {
        for (int s = a[i]; s <= amount; s++) {
            dp[s] = (dp[s] + dp[s - a[i]]) % 1000000007; // Allow reuse.
        }
    }
    return dp[amount];
}`,
  tests:[[[[1,2,3],4],4,"Use four 1s, two 1s and a 2, two 2s, or a 1 and a 3."],[[[4],3],0,"No coin fits."]],
  limits:"Use 1 to 6 distinct coin values from 1 to 20 and amount from 1 to 20.",valid:([a,t])=>a.length>=1&&a.length<=6&&new Set(a).size===a.length&&a.every(v=>v>=1&&v<=20)&&t>=1&&t<=20,
  quiz:["How many combinations do 1 + 2 and 2 + 1 represent?","1","2","3","They use identical coin counts."]
},
{
  at:[16,28],task:"Each supply type has a value and weight. Pack as many whole copies as you want while staying within capacity w. Return the maximum value.",
  story:["The endless supply depot","Kit packs an expedition crate from shelves that never run empty. For each larger crate size, reuse the best smaller load and add another copy from the current shelf.","supply","wt","box"],
  plan:["Begin with zero value at every capacity.","For each type visit capacities from its weight upwards. The smaller capacity may already contain this type.","Compare keeping the old load with adding this type to the best remaining space. Return the value at capacity w."],
  trap:"A backwards walk would allow only one copy per supply type.",
  term:["Unbounded","There is no limit on copies of an item, although the total weight must still fit."],
  approaches:["Trying each possible quantity per type takes up to O((w + 1)ⁿ) time and O(n) waiting calls. Saving results by type and capacity takes O(n × w) time and space. Forward updates share one row."],
  time:"O(n × w) for n types and w capacities.",space:"O(w) for one row of values.",
  code:`static int solve(int[] val, int[] wt, int w) {
    int[] dp = new int[w + 1];
    for (int i = 0; i < wt.length; i++) {
        for (int room = wt[i]; room <= w; room++) {
            int take = val[i] + dp[room - wt[i]]; // Reuse this type.
            dp[room] = Math.max(dp[room], take);
        }
    }
    return dp[w];
}`,
  tests:[[[[5,7],[2,3],6],15,"Three copies of weight 2 beat two copies of weight 3."],[[[4],[7],5],0,"Even one copy is too heavy."]],
  limits:"Use matching lists of 1 to 7 values and weights from 1 to 20. Use capacity 1 to 20.",valid:([v,t,w])=>v.length===t.length&&v.length>=1&&v.length<=7&&[...v,...t].every(x=>x>=1&&x<=20)&&w>=1&&w<=20,
  quiz:["What makes a second copy possible?","Reading an updated smaller capacity","Sorting weights","Visiting capacities backwards","An earlier capacity in the same row may already hold this type."]
},
{
  at:[16,29],task:"A rod has length equal to the number of prices. The first price is for length 1, the second for length 2, continuing up to the full rod. Cut into whole lengths or leave it intact. Find the highest sale total.",
  story:["Kit’s ribbon workshop","Kit pulls a ribbon through a cutting guide. Try a final piece of every length and add its price to the best sale already marked for the leftover ribbon.","piece","price","tile"],
  plan:["A ribbon of length zero earns zero.","For each length, try every piece size up to that length. Add its price to the best earnings for the rest.","Keep the largest total, including the price for selling the entire length as one piece."],
  trap:"A length of 1 uses price[0]. Subtract one from every piece length before reading its price.",
  term:["Recurrence","A rule that computes a larger answer using previously solved smaller answers."],
  approaches:["Trying all ways to cut at the n − 1 gaps requires exponentially many choices and O(n) waiting calls. Saving the best price for each length avoids repeating the same remaining rod."],
  time:"O(n²) because the lengths try n × (n + 1) / 2 possible final pieces.",
  space:"O(n) to store one best price per length.",
  code:`static int solve(int[] price) {
    int n = price.length;
    int[] dp = new int[n + 1];
    for (int len = 1; len <= n; len++) {
        for (int piece = 1; piece <= len; piece++) {
            int sale = price[piece - 1] + dp[len - piece];
            dp[len] = Math.max(dp[len], sale); // Best sale for this length.
        }
    }
    return dp[n];
}`,
  tests:[[[[2,6,7,8]],12,"Two lengths of 2 earn 6 each."],[[[5]],5,"The only piece is already whole."],[[[1,3,8]],8,"Selling all three units together is best."]],
  limits:"Use 1 to 10 prices from 1 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(v=>v>=1&&v<=99),
  quiz:["Which array entry prices a piece of length 3?","price[2]","price[3]","price[1]","Length 1 starts at position 0."]
}];
