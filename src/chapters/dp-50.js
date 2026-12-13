'use strict';
module.exports=[
{
  at:[16,50],task:"Split the row into consecutive blocks of size 1 through k. Change every value in each block to that block’s largest value. Return the largest possible total.",
  story:["The orchard prize upgrade","Kit packs fruit in trays of up to k. Every fruit earns the prize of the biggest fruit on its tray. Try different final tray lengths and combine each with earlier earnings.","fruit","a","fruit"],
  plan:["Start with zero earnings for no fruit.","For every endpoint extend a final tray backwards up to k positions. Keep the largest value seen.","Multiply the maximum by the tray length and add the best earlier total. Save the highest result."],
  term:["Block","A consecutive group of items used together."],
  trap:"Keep the original row unchanged while trying blocks. A temporary upgrade must not leak into another choice.",
  approaches:["Trying all cuts can take exponential time and O(n) waiting calls. Recording the best for every prefix avoids solving it again. For small k, retaining just the last k answers in a circular row reduces space to O(k)."],
  time:"O(n × k) for n endings and up to k final tray lengths each.",space:"O(n) to keep a best score per prefix.",
  code:`static int solve(int[] a, int k) {
    int[] dp = new int[a.length + 1];
    for (int end = 1; end <= a.length; end++) {
        int largest = 0;
        for (int len = 1; len <= k && len <= end; len++) {
            largest = Math.max(largest, a[end - len]);
            int score = dp[end - len] + largest * len;
            dp[end] = Math.max(dp[end], score);
        }
    }
    return dp[a.length];
}`,
  tests:[[[[1,6,2,5],2],22,"Use [1,6] and [2,5] for 12 + 10."],[[[3,8],1],11,"Every fruit stays alone."]],
  limits:"Use 1 to 9 values from 0 to 99 and k from 1 to the row length.",valid:([a,k])=>a.length>=1&&a.length<=9&&a.every(v=>v>=0&&v<=99)&&k>=1&&k<=a.length,
  quiz:["What total does a tray [1,3,2] earn?","9","6","3","The largest prize 3 is paid three times."]
},
{
  at:[16,51],task:"A stick of length n must be cut at all listed positions. Each cut costs the length of the current piece. Choose the order with the smallest total cost.",
  story:["The carpenter’s measuring bench","Kit marks every cut on a wooden rail. Try one mark as the first cut. Pip measures the whole current piece, then adds the cheapest jobs for both shorter pieces.","mark","cuts","flag"],
  plan:["Sort the marks and include the two endpoints. Neighbouring marks have nothing left to cut between them.","For a larger interval choose each internal mark as the first cut. Pay the distance between its endpoints.","Add the two saved costs on either side and keep the least total. Build up to the full stick."],
  term:["Interval","The piece of wood between a chosen left and right mark."],
  trap:"The cost uses the length before cutting. Subtract the two outside positions, even if the chosen cut is near one end.",
  approaches:["Trying all c! orders of c cuts takes factorial time, which grows by another factor at every extra cut. Saving the cheapest job for each pair of marks avoids retrying orders on the same piece."],
  time:"O(c³) because each of O(c²) intervals tries up to c first cuts.",space:"O(c²) for the table of minimum costs.",
  code:`static int solve(int n, int[] cuts) {
    int m = cuts.length + 2;
    int[] pos = new int[m]; // The first endpoint is zero.
    for (int i = 0; i < cuts.length; i++) {
        pos[i + 1] = cuts[i];
    }
    pos[m - 1] = n;
    Arrays.sort(pos);
    int[][] dp = new int[m][m];
    for (int gap = 2; gap < m; gap++) {
        for (int i = 0; i + gap < m; i++) {
            int j = i + gap;
            dp[i][j] = Integer.MAX_VALUE;
            for (int k = i + 1; k < j; k++) {
                int cost = pos[j] - pos[i] + dp[i][k] + dp[k][j];
                dp[i][j] = Math.min(dp[i][j], cost);
            }
        }
    }
    return dp[0][m - 1];
}`,
  tests:[[[8,[5,2]],13,"Cut at 5 first for 8, then at 2 in the left piece for 5."],[[6,[2]],6,"The only cut costs the full length."]],
  limits:"Choose n from 2 to 99 and 1 to 6 different positions strictly between 0 and n.",valid:([n,a])=>n>=2&&n<=99&&a.length>=1&&a.length<=6&&new Set(a).size===a.length&&a.every(v=>v>0&&v<n),
  quiz:["Cutting a piece from mark 3 to mark 10 costs what?","7","10","3","The current length is 10 − 3."]
},
{
  at:[16,52],task:"Count ways to group an expression with brackets so it becomes true. T and F mean true and false. & requires both true, | needs at least one true and ^ needs exactly one true. Return the count modulo 1000000007.",
  story:["The lantern switch puzzle","Kit groups lantern switches into smaller circuits. Each group has a count of lit and dark arrangements. Try every switch as the last connector and count the arrangements that light the full row.","switch","s","lamp"],
  plan:["Give each single T one true way and each F one false way.","For a longer expression try each operator as the final connection. Multiply the counts for each compatible pair of left and right results.","Add counts to separate true and false tables. Take remainders to keep numbers small and return the full true count."],
  term:["Boolean","A value with two possible states, true or false."],
  trap:"Saving only true counts loses valid groups where a false side helps, such as T ^ F.",
  approaches:["Building every possible grouping takes exponential time and O(n) waiting calls. Store both result counts for each interval once and reuse them for all larger groups."],
  time:"O(n³) for O(n²) intervals of n operands and up to n split points per interval.",space:"O(n²) for two tables of counts.",
  code:`static int solve(String s) {
    int n = (s.length() + 1) / 2;
    long mod = 1000000007;
    long[][] yes = new long[n][n];
    long[][] no = new long[n][n];
    for (int i = 0; i < n; i++) {
        yes[i][i] = s.charAt(2 * i) == 'T' ? 1 : 0;
        no[i][i] = 1 - yes[i][i];
    }
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i + len <= n; i++) {
            int j = i + len - 1;
            for (int k = i; k < j; k++) {
                char op = s.charAt(2 * k + 1);
                long both = yes[i][k] * yes[k + 1][j];
                long neither = no[i][k] * no[k + 1][j];
                long one = yes[i][k] * no[k + 1][j] + no[i][k] * yes[k + 1][j];
                long lit = one; // XOR needs exactly one true side.
                if (op == '&') {
                    lit = both;
                } else if (op == '|') {
                    lit = both + one;
                }
                long dark = both + neither + one - lit;
                yes[i][j] = (yes[i][j] + lit) % mod;
                no[i][j] = (no[i][j] + dark) % mod;
            }
        }
    }
    return (int) yes[0][n - 1];
}`,
  tests:[[['T|F&T'],2,"Both (T|F)&T and T|(F&T) are true."],[['F'],0,"One false operand has no true arrangement."],[['T^T|T'],1,"Only (T^T)|T is true."]],
  limits:"Use 1 to 6 operands T or F, separated by single &, | or ^ operators without spaces.",valid:([s])=>/^[TF]([&|^][TF]){0,5}$/.test(s),
  quiz:["When is XOR true?","Exactly one side is true","Both sides are true","Neither side is true","XOR checks whether the two sides differ."]
}];
