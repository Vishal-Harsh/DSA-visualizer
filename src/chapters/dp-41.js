'use strict';
const pair={
  time:"O(m × n) because each of m source letters meets n target letters.",
  limits:"Use two words, each with 1 to 8 lowercase English letters.",valid:([a,b])=>[a,b].every(s=>/^[a-z]{1,8}$/.test(s))
};
module.exports=[
{
  ...pair,at:[16,41],task:"Build a shortest word containing both given words in their original letter order. Each original word can skip letters in the result. Return any shortest answer.",
  story:["The shared train schedule","Kit merges two railway routes. When the final stops agree, attach just one coach for both routes. Otherwise attach a coach from the side that preserves more earlier shared stops.","stop","a","train"],
  plan:["Build a table of longest shared lengths for every pair of prefixes. Match equal letters or skip one side.","Walk backwards through the table. Equal ends need one copy. Otherwise take a final letter from the side whose removal preserves the larger common length.","Include all remaining letters from either side. Reverse the collected letters to restore travel order."],
  term:["Supersequence","A sequence long enough to contain both inputs in their own order, allowing skips."],
  trap:"A common letter can be used once only when doing so preserves both orders.",
  approaches:["Trying every interleaving takes exponential time and O(m + n) call space. Saving the shared lengths lets the backwards walk pick one best route directly."],
  space:"O(m × n) for the shared-length table and O(m + n) for the result.",
  code:`static String solve(String a, String b) {
    int m = a.length();
    int n = b.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (a.charAt(i - 1) == b.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    StringBuilder route = new StringBuilder();
    while (m > 0 || n > 0) {
        if (m > 0 && n > 0 && a.charAt(m - 1) == b.charAt(n - 1)) {
            route.append(a.charAt(m - 1)); // One coach for both.
            m--;
            n--;
        } else if (n == 0 || (m > 0 && dp[m - 1][n] >= dp[m][n - 1])) {
            route.append(a.charAt(m - 1));
            m--;
        } else {
            route.append(b.charAt(n - 1));
            n--;
        }
    }
    return route.reverse().toString();
}`,
  tests:[[['ab','bc'],'abc',"A shared b lets both routes fit in three stops."],[['cat','cat'],'cat',"Every stop can be shared."],[['a','b'],'ba',"The tie rule in this program builds ba. The answer ab is valid too."]],
  quiz:["Two routes of lengths 3 and 4 share a longest ordered part of length 2. How short can the merged route be?","5","7","2","Use each of the two shared stops once, giving 3 + 4 − 2."]
},
{
  ...pair,at:[16,42],task:"How many choices of positions in s spell t in order? Count different positions separately. Return the remainder after division by 1000000007.",
  story:["Collect matching postmarks","Kit scans a postcard one letter at a time. Count the ways to stamp each beginning of the target word. When the next letter fits, copy the ways for the shorter beginning into this count.","letter","s","letter"],
  plan:["There is one way to spell an empty target by choosing nothing.","Visit each source letter once. Walk backwards over target lengths. A match lets every shorter result grow into a new choice.","Keep existing counts for skipping this source letter and add the new choices. Return the count for the complete target."],
  term:["Prefix","The first letters of a word, starting with its first position."],
  trap:"Walking forwards could use a single occurrence of a letter twice.",
  approaches:["Trying all subsequences can cost O(m × 2ᵐ) time and O(m) space. Storing counts for all prefix pairs takes O(m × n) time and space. Reverse updates need only one row."],
  space:"O(n) for counts indexed by target length.",
  code:`static int solve(String s, String t) {
    int[] dp = new int[t.length() + 1];
    dp[0] = 1; // The empty target.
    for (int i = 0; i < s.length(); i++) {
        for (int j = t.length(); j >= 1; j--) {
            if (s.charAt(i) == t.charAt(j - 1)) {
                dp[j] = (dp[j] + dp[j - 1]) % 1000000007;
            }
        }
    }
    return dp[t.length()];
}`,
  tests:[[['aaa','aa'],3,"Pick positions 0 and 1, 0 and 2, or 1 and 2."],[['a','aa'],0,"One letter cannot fill two positions."]],
  quiz:["If the current source letter differs, what happens to that target count?","It stays unchanged","It resets to zero","It doubles","Skipping the new letter preserves every older choice."]
},
{
  ...pair,at:[16,43],task:"Change a into b using single-letter insertions, deletions and replacements. Find the fewest edits.",
  story:["Pip’s spelling repair desk","Kit slides two name tags past the repair desk. Keep matching letters for free. Otherwise compare the cost of inserting, erasing or swapping out one letter and stamp the cheapest bill.","letter","a","letter"],
  plan:["An empty starting word needs one insertion per target letter. An empty target needs every source letter deleted.","If the final letters match, copy the cost before both letters.","Otherwise compare deleting from the source, inserting a target letter or replacing one letter. Add one to the cheapest earlier cost."],
  term:["Edit distance","The smallest number of allowed changes between two words."],
  trap:"A replacement changes one letter for a cost of one. Charging both deletion and insertion can overestimate the cost.",
  approaches:["Trying every edit recursively can take O(3^(m+n)) time and O(m + n) waiting calls. A table of prefix costs takes O(m × n) time and space. One row and a saved diagonal suffice."],
  space:"O(n) for one row of target prefix costs.",
  code:`static int solve(String a, String b) {
    int[] dp = new int[b.length() + 1];
    for (int j = 0; j <= b.length(); j++) {
        dp[j] = j; // Insert into an empty word.
    }
    for (int i = 1; i <= a.length(); i++) {
        int diagonal = dp[0];
        dp[0] = i; // Delete to reach an empty word.
        for (int j = 1; j <= b.length(); j++) {
            int above = dp[j];
            if (a.charAt(i - 1) == b.charAt(j - 1)) {
                dp[j] = diagonal; // Keep the matching letter.
            } else {
                int shorter = Math.min(above, dp[j - 1]); // Delete or insert.
                dp[j] = 1 + Math.min(diagonal, shorter); // Or replace.
            }
            diagonal = above;
        }
    }
    return dp[b.length()];
}`,
  tests:[[['cat','coat'],1,"Insert o after c."],[['sun','sun'],0,"No change needed."],[['hat','it'],2,"Delete h and replace a with i."]],
  quiz:["What does the old diagonal represent?","Both final letters removed","Only the target shortened","Both words empty","Moving one row and column back shortens both prefixes by one."]
}];
