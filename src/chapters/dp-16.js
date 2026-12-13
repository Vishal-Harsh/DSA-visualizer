'use strict';
module.exports=[
{
  at:[16,16],task:"Make at most k purchases followed by sales. Sell before buying another share. A sale and the next purchase can share a day. Return the maximum profit.",
  story:["Kit’s coupon booklet","Kit spends a coupon on each sale. For each possible coupon budget, keep a purse with a share and one without. Every market day Kit checks whether buying or selling improves either purse.","price","a","book"],
  plan:["Use one pair of amounts for each budget from 1 through k. The no-share amounts start at zero.","Buying for trade t spends from the no-share amount for t − 1. Selling adds the price to the holding amount for t.","Keep old values whenever waiting pays more. Return the no-share amount for k trades."],
  trap:"A starting holding value of zero would give away a free share. Subtract the first price to initialise it.",
  term:["Trade budget","An upper limit on completed purchases and sales."],
  approaches:["Trying every possible trade schedule takes exponential time and O(n) waiting calls. A table by day and budget needs O(n × k) time and space. Reuse the budget row because only current balances matter."],
  time:"O(n × (k + 1)) because each of n days updates k budgets.",space:"O(k + 1) for two arrays of balances.",
  code:`static int solve(int[] a, int k) {
    int[] hold = new int[k + 1];
    int[] cash = new int[k + 1];
    for (int t = 1; t <= k; t++) {
        hold[t] = -a[0]; // Purchase on the first day.
    }
    for (int i = 1; i < a.length; i++) {
        for (int t = 1; t <= k; t++) {
            hold[t] = Math.max(hold[t], cash[t - 1] - a[i]);
            cash[t] = Math.max(cash[t], hold[t] + a[i]);
        }
    }
    return cash[k];
}`,
  tests:[[[[3,7,1,6],2],9,"Profit 4 then 5."],[[[3,7,1,6],1],5,"Only the better trade fits."],[[[1,9],0],0,"No coupons allow no sales."]],
  limits:"Give 1 to 10 prices from 0 to 99 and k from 0 to 6.",valid:([a,k])=>a.length>=1&&a.length<=10&&a.every(v=>v>=0&&v<=99)&&k>=0&&k<=6,
  quiz:["Why does the purchase for trade t use cash[t − 1]?","It starts one more trade","It ends the current trade","It ignores the price","The purchase follows at most t − 1 finished trades."]
},
{
  at:[16,17],task:"Trade any number of times while holding at most one share. Pay one fee per completed purchase and sale. Return the largest profit after fees.",
  story:["The gemstone booth toll","Kit buys and sells gems at the fair. Each time a gem leaves the booth, Pip takes one toll coin payment. Sometimes waiting beats paying another fee for a small gain.","price","a","gem"],
  plan:["Start with zero cash or a share bought at the first price.","For each day compare waiting with selling the old holding and paying the fee. Separately compare holding with buying using yesterday’s cash.","Keep the better balance in each case. Finish with cash and no share."],
  trap:"Charge once per complete trade. Subtracting the fee from both buy and sale would charge twice.",
  term:["Holding balance","Best cash left after choosing to end the day with one share."],
  approaches:["Trying buy, sell and wait schedules takes exponential time and O(n) waiting calls. Saving two answers per day takes O(n) time and space. Carry forward only yesterday’s balances."],
  time:"O(n) because each day uses two comparisons.",space:"O(1) extra space for the balances.",
  code:`static int solve(int[] a, int fee) {
    int cash = 0;
    int hold = -a[0];
    for (int i = 1; i < a.length; i++) {
        int oldCash = cash;
        cash = Math.max(cash, hold + a[i] - fee); // Pay on sale.
        hold = Math.max(hold, oldCash - a[i]); // Buy or keep.
    }
    return cash;
}`,
  tests:[[[[1,5,4,8],2],5,"One trade from 1 to 8 pays a single fee. Two separate trades give only 4."],[[[2,4],3],0,"The gain cannot cover the fee."]],
  limits:"Use 1 to 10 prices from 0 to 99 and a fee from 0 to 99.",valid:([a,f])=>a.length>=1&&a.length<=10&&a.every(v=>v>=0&&v<=99)&&f>=0&&f<=99,
  quiz:["Buying at 3 and selling at 9 with fee 2 earns what?","4","6","2","Subtract both the purchase cost and one fee from 9."]
},
{
  at:[16,18],task:"Trade as often as desired with at most one share in hand. After selling, wait one full day before buying again. What is the greatest possible profit?",
  story:["The resting market cart","Kit’s cart needs a day in the shed after each sale. Move yesterday’s sold cart into the resting area. Only a cart already rested yesterday may carry a new purchase today.","price","a","box"],
  plan:["Track three endings for a day. We can hold a share, have just sold or have rested without a share.","Buy only from yesterday’s rested balance. Sell only from yesterday’s holding. To rest, keep resting or recover from yesterday’s sale.","Use the better of resting and selling at the end."],
  trap:"Using today’s newly rested balance to buy immediately would skip the full waiting day.",
  term:["Cooldown","A required pause between selling and the next allowed purchase."],
  approaches:["Trying every schedule costs exponential time and O(n) waiting calls. Three saved balances per day take O(n) time and space. Remembering just yesterday removes the table."],
  time:"O(n) for three fixed updates each day.",space:"O(1) extra space for three balances and temporary values.",
  code:`static int solve(int[] a) {
    int hold = -a[0];
    int sold = 0;
    int rest = 0;
    for (int i = 1; i < a.length; i++) {
        int nextHold = Math.max(hold, rest - a[i]); // Only rested cash can buy.
        int nextSold = hold + a[i];
        rest = Math.max(rest, sold); // Yesterday's sale finishes its wait.
        hold = nextHold;
        sold = nextSold;
    }
    return Math.max(rest, sold);
}`,
  tests:[[[[1,2,3,0,2]],3,"Buy at 1, sell at 2, wait at 3, then buy at 0 and sell at 2."],[[[2,6,1,4]],4,"Selling at 6 blocks buying at 1."],[[[3]],0,"A single day allows no gain."]],
  limits:"Use 1 to 10 prices from 0 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(v=>v>=0&&v<=99),
  quiz:["After selling on Monday, when is the earliest next purchase?","Wednesday","Tuesday","Monday","Tuesday must pass entirely before buying again."]
}];
