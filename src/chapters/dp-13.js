'use strict';
const prices={
  limits:"Use 1 to 10 daily prices from 0 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(v=>v>=0&&v<=99),
  time:"O(n) because one walk of n days does a fixed amount of work each day.",
  space:"O(1) extra space for a fixed number of totals."
};
module.exports=[
{
  ...prices,at:[16,13],task:"Buy one share and sell it on a later day, at most once. Return the largest profit, or zero if no trade helps.",
  story:["The one-use market pass","Kit can trade one fruit crate. Pip keeps the cheapest price seen on earlier market days. At each stall Kit checks today’s selling price against that card.","price","a","fruit"],
  plan:["Start with the first price and zero profit.","Try selling today using the cheapest earlier price. Keep the largest profit so far.","Only then update the cheapest price for future sales. Return the best profit."],
  trap:"A low price after the sale cannot pay for an earlier purchase. Keep the days in order.",
  term:["Profit","Selling price minus purchase price."],
  approaches:["Trying every earlier purchase for each sale takes O(n²) time and O(1) space. A saved minimum makes each sale a single subtraction."],
  code:`static int solve(int[] a) {
    int cheapest = a[0];
    int best = 0; // We can always skip trading.
    for (int i = 1; i < a.length; i++) {
        int profit = a[i] - cheapest;
        best = Math.max(best, profit);
        cheapest = Math.min(cheapest, a[i]); // For later sales.
    }
    return best;
}`,
  tests:[[[[8,2,6,1,3]],4,"Buy at 2 and sell at 6. The later price 1 cannot be used earlier."],[[[7,5,2]],0,"Every possible trade loses money."],[[[4]],0,"There is no later day."]],
  quiz:["When selling today, which price gives the best profit?","Cheapest earlier price","Highest earlier price","Cheapest future price","The sale amount is fixed, so minimise the earlier cost."]
},
{
  ...prices,at:[16,14],task:"Trade as often as you wish, holding at most one share. You may sell and buy again on the same day. Return the greatest total profit.",
  story:["Catch the rising kite","Kit buys a kite before an uphill breeze and sells as the price rises. Collect each rise in a purse. Leave the kite on the shelf through every price drop.","price","a","coin"],
  plan:["Compare each price to yesterday’s.","Take every positive change. Skip a zero or a drop.","Add the gains. Several consecutive rises give exactly the profit of one longer trade."],
  trap:"Adding a negative day would force a loss even though selling earlier was allowed.",
  term:["Greedy choice","Taking a useful local move immediately. Here rises add independently because trades have no fee or limit."],
  approaches:["Trying all buy, sell and wait choices takes exponential time and O(n) waiting calls. Recording the best profit with and without a share uses O(n) time and O(n) table space. Adding positive rises needs just a total."],
  code:`static int solve(int[] a) {
    int profit = 0;
    for (int i = 1; i < a.length; i++) {
        int change = a[i] - a[i - 1];
        if (change > 0) {
            profit += change; // Collect only upward moves.
        }
    }
    return profit;
}`,
  tests:[[[[4,7,2,5,9]],10,"Take gains of 3, 3 and 4."],[[[3,3,1]],0,"No day has a gain."]],
  quiz:["For prices 2, 4, 7, adding both rises equals what?","7 − 2","7 + 4","4 − 2","The middle price is added once and subtracted once, so it cancels."]
},
{
  ...prices,at:[16,15],task:"Complete at most two trades. Sell a share before buying again. Trades can touch on the same day. Find the maximum profit.",
  story:["Two golden sale tickets","Kit has two sale tickets. At four market windows Pip records the best cash after a first purchase, first sale, second purchase and second sale. Update each window when today offers a better deal.","price","a","ticket"],
  plan:["Buying subtracts the daily price. Selling adds it. Start with zero profit and a possible purchase on day one.","At each window keep the old cash or perform that window’s action using the previous window’s cash.","Read the final sale total. A zero-gain trade can stand for an unused ticket."],
  trap:"Buying the second share must spend from the first sale. Counting two purchases at once would break the holding rule.",
  term:["Transaction","One purchase followed by one sale."],
  approaches:["Checking all choices of four days takes O(n⁴) time and constant space. Saving best one-trade profits on both sides of every cut uses O(n) time and space. Four live amounts remove those tables."],
  code:`static int solve(int[] a) {
    int buy1 = -a[0];
    int sell1 = 0;
    int buy2 = -a[0];
    int sell2 = 0;
    for (int i = 1; i < a.length; i++) {
        buy1 = Math.max(buy1, -a[i]);
        sell1 = Math.max(sell1, buy1 + a[i]);
        buy2 = Math.max(buy2, sell1 - a[i]); // Spend earlier earnings.
        sell2 = Math.max(sell2, buy2 + a[i]);
    }
    return sell2; // No share left in hand.
}`,
  tests:[[[[1,5,2,8,1,3]],10,"The best two gains are 4 and 6. The last gain of 2 is smaller."],[[[5,2]],0,"Using neither ticket is allowed."]],
  quiz:["Which amount pays for a second purchase?","Cash after the first sale","The second sale","Tomorrow’s price","We need to sell the first share before buying again."]
}];
