'use strict';
module.exports=[
{
  at:[16,47],task:"Matrix i has a[i − 1] rows and a[i] columns, starting with matrix 1. Keep the matrix order and find the fewest individual multiplications needed by choosing where to group them.",
  story:["The photo printing lab","Kit connects photo filters in order. A large intermediate image takes more work. Try every joint as the final connection and write the cheapest printing cost for each stretch.","dimension","a","tile"],
  plan:["One matrix needs zero multiplications. Consider groups of two matrices first, then longer groups.","Split between k and k + 1. Add both saved costs and the cost of joining the two resulting matrices.","Keep the cheapest split. Joining an r by c matrix with a c by d matrix needs r × c × d multiplications."],
  term:["Matrix","A rectangular table with rows and columns. A product keeps the left table’s rows and the right table’s columns."],
  trap:"The dimension array has one more entry than the number of matrices.",
  approaches:["Trying every grouping recursively takes exponential time with O(n) waiting calls. A table computes each group only once and reuses it for longer chains."],
  time:"O(n³) because O(n²) consecutive groups each try up to n split points.",space:"O(n²) for one entry per possible endpoint pair.",
  code:`static int solve(int[] a) {
    int n = a.length - 1; // Number of matrices.
    int[][] dp = new int[n + 1][n + 1];
    for (int len = 2; len <= n; len++) {
        for (int i = 1; i + len - 1 <= n; i++) {
            int j = i + len - 1;
            dp[i][j] = Integer.MAX_VALUE;
            for (int k = i; k < j; k++) {
                int join = a[i - 1] * a[k] * a[j];
                int cost = dp[i][k] + dp[k + 1][j] + join;
                dp[i][j] = Math.min(dp[i][j], cost);
            }
        }
    }
    return dp[1][n];
}`,
  tests:[[[[2,4,3,5]],54,"Do the first pair for 24, then join for 30. The other order costs 100."],[[[3,5]],0,"One matrix requires no multiplication."]],
  limits:"Use 2 to 8 dimensions from 1 to 30.",valid:([a])=>a.length>=2&&a.length<=8&&a.every(v=>v>=1&&v<=30),
  quiz:["What shape comes from multiplying 2 by 4 with 4 by 3?","2 by 3","4 by 4","2 by 4","The middle dimensions match and the two outer dimensions remain."]
},
{
  at:[16,48],task:"Pop all balloons. Each pop earns the product of its value and its two current neighbours. A missing neighbour has value 1. Return the largest total.",
  story:["The balloon prize booth","Kit reserves a final balloon between two prize posts. Pop everything to its left and right, then collect the last prize between those fixed posts. Try a different final balloon to improve the score.","balloon","a","ball"],
  plan:["Add permanent posts of value 1 at both ends.","For each interval try balloon k as the last one popped inside it. This keeps both outside neighbours fixed for the final prize.","Combine the best smaller left and right scores with that prize. Keep the greatest total and grow to longer intervals."],
  term:["Open interval","The items strictly between two chosen boundaries. The boundary balloons stay in place."],
  trap:"Choosing the first balloon changes the neighbours of later pops. Choosing the last keeps the two smaller problems independent.",
  approaches:["Trying all popping orders explores n! orders, the product of whole numbers from 1 to n, with O(n) depth. Saving the best for each interval avoids repeating smaller games."],
  time:"O(n³) because O(n²) intervals each try up to n last balloons.",space:"O(n²) for best scores between each pair of posts.",
  code:`static int solve(int[] a) {
    int n = a.length;
    int[] b = new int[n + 2];
    b[0] = 1;
    b[n + 1] = 1;
    for (int i = 0; i < n; i++) {
        b[i + 1] = a[i]; // Copy between the posts.
    }
    int[][] dp = new int[n + 2][n + 2];
    for (int gap = 2; gap <= n + 1; gap++) {
        for (int i = 0; i + gap <= n + 1; i++) {
            int j = i + gap;
            for (int k = i + 1; k < j; k++) {
                int last = b[i] * b[k] * b[j];
                int score = dp[i][k] + dp[k][j] + last;
                dp[i][j] = Math.max(dp[i][j], score);
            }
        }
    }
    return dp[0][n + 1];
}`,
  tests:[[[[3,1,5]],35,"Pop 1 for 15, 3 for 15 and 5 for 5."],[[[4]],4,"The two posts give 1 × 4 × 1."]],
  limits:"Use 1 to 7 balloon values from 1 to 15.",valid:([a])=>a.length>=1&&a.length<=7&&a.every(v=>v>=1&&v<=15),
  quiz:["Why choose a last pop in an interval?","Its outside neighbours are known","It must be the largest value","It makes earlier pops worthless","Only the two interval boundaries remain beside the last balloon."]
},
{
  at:[16,49],task:"Cut the word into consecutive pieces so every piece reads the same both ways. Return the smallest number of cuts.",
  story:["Mirror labels at the bakery","Kit cuts a strip of lettered biscuits into mirror words. Check each possible last piece. A matching pair of edges can enclose a shorter mirror word. Keep the fewest pieces on each tray.","biscuit","s","cake"],
  plan:["An empty strip needs zero pieces. Extend the right end one letter at a time.","A piece is a palindrome when its ends match and its middle is empty, one letter, or a known palindrome.","For every valid ending piece, add one to the best earlier piece count. Return the final number of pieces minus one."],
  term:["Palindrome","A word unchanged when read backwards."],
  trap:"A strip in one piece needs zero cuts. Count the gaps between pieces.",
  approaches:["Trying every cut pattern takes exponential time and O(n) call space. Checking each possible last piece from scratch takes O(n³) time and O(n) storage. Saving palindrome results removes the repeated scans."],
  time:"O(n²) because each end checks every earlier start once.",space:"O(n²) for the palindrome table and O(n) for piece counts.",
  code:`static int solve(String s) {
    int n = s.length();
    boolean[][] pal = new boolean[n][n];
    int[] pieces = new int[n + 1];
    for (int j = 0; j < n; j++) {
        pieces[j + 1] = j + 1; // Single letters always work.
        for (int i = 0; i <= j; i++) {
            boolean middle = j - i < 2 || pal[i + 1][j - 1];
            pal[i][j] = s.charAt(i) == s.charAt(j) && middle;
            if (pal[i][j]) {
                pieces[j + 1] = Math.min(pieces[j + 1], pieces[i] + 1);
            }
        }
    }
    return pieces[n] - 1; // Gaps between pieces.
}`,
  tests:[[['aab'],1,"Cut between aa and b."],[['aba'],0,"The whole word already works."],[['abc'],2,"Each letter needs its own piece."]],
  limits:"Use 1 to 9 lowercase English letters.",valid:([s])=>/^[a-z]{1,9}$/.test(s),
  quiz:["Three mirror pieces need how many cuts?","2","3","1","There is one cut between each successive pair of pieces."]
}];
