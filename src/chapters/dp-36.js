'use strict';
const pair={
  time:"O(m × n) because each of m letters in the first word is compared with n letters in the second.",
  space:"O(n) extra space for one row of n + 1 entries.",
  limits:"Use two words, each with 1 to 8 lowercase English letters.",valid:([a,b])=>[a,b].every(s=>/^[a-z]{1,8}$/.test(s)),
  term:["Subsequence","Letters kept in the same order after skipping any number of other letters."]
};
const mirror={
  time:"O(n²) because a word of length n has n × (n + 1) / 2 nonempty intervals to check.",
  space:"O(n) extra space for a row of n results.",
  term:["Palindrome","A string that reads the same in both directions, like level."],
  limits:"Use 1 to 10 lowercase English letters.",valid:([s])=>/^[a-z]{1,10}$/.test(s)
};
const common=`    int[] dp = new int[b.length() + 1];
    for (int i = 1; i <= a.length(); i++) {
        int diagonal = 0;
        for (int j = 1; j <= b.length(); j++) {
            int above = dp[j]; // Save before overwriting.
            if (a.charAt(i - 1) == b.charAt(j - 1)) {
                dp[j] = diagonal + 1; // Keep this shared letter.
            } else {
                dp[j] = Math.max(above, dp[j - 1]); // Skip either side.
            }
            diagonal = above; // Old row, previous column for next step.
        }
    }`;
module.exports=[
{
  ...pair,at:[16,36],task:"Find the length of the longest string that can be read in order inside both words. You may skip letters.",
  story:["The secret pen pal code","Kit and Pip compare two letters. Circle matching characters on both pages in reading order. When two disagree, compare the best codes that skip one side.","letter","a","letter"],
  plan:["An empty prefix, the first zero letters, shares nothing. Start a row of zeros.","Matching final letters extend the earlier answer with both ends removed. Use the saved diagonal plus one.","On a mismatch take the better count from skipping one end. Read the final slot."],
  trap:"A mismatch does not erase earlier matches. Skips are allowed.",
  approaches:["Trying all subsequences of the first word takes O(2ᵐ × (m + n)) time and O(m) extra space. Saving every pair of prefix lengths uses O(m × n) time and space. Carry only the last row and diagonal."],
  code:`static int solve(String a, String b) {
${common}
    return dp[b.length()];
}`,
  tests:[[['planet','plate'],4,"Keep p, l, a, t in that order."],[['cat','dog'],0,"No letters match."]],
  quiz:["Which old cell extends a matching pair?","The previous diagonal","The current cell","The final answer","The diagonal removes one letter from each prefix."]
},
{
  ...pair,at:[16,37],task:"Find the length of the longest uninterrupted block of letters appearing in both words.",
  story:["Matching train car names","Kit slides two strips of lettered carriages past each other. Join a matching pair to the previous linked carriages. A mismatch uncouples the chain, so keep the longest run seen.","carriage","a","train"],
  term:["Substring","A continuous section of a word with no gaps."],
  plan:["Start a table row of zeros. Each position records a run ending at the current two letters.","On a match add one to the previous diagonal. On a mismatch set the run to zero.","Visit columns backwards to keep the old diagonal available. Remember the largest run anywhere."],
  trap:"The longest match can finish early. Returning only the bottom-right entry would miss it.",
  approaches:["Trying every pair of starting positions and extending until a mismatch costs O(m × n × min(m,n)) time and O(1) space. Saving previous matches avoids recounting them. Walking each diagonal separately can keep the same O(m × n) time in constant space."],
  code:`static int solve(String a, String b) {
    int[] dp = new int[b.length() + 1];
    int best = 0;
    for (int i = 1; i <= a.length(); i++) {
        for (int j = b.length(); j >= 1; j--) {
            if (a.charAt(i - 1) == b.charAt(j - 1)) {
                dp[j] = dp[j - 1] + 1; // Extend a continuous match.
                best = Math.max(best, dp[j]);
            } else {
                dp[j] = 0; // The chain breaks here.
            }
        }
    }
    return best;
}`,
  tests:[[['stone','tonic'],3,"The shared block is ton."],[['abc','ac'],1,"Skipping b would break the block."],[['red','sky'],0,"There is no matching block."]],
  quiz:["What happens to a run when its next letters differ?","It resets to zero","It keeps growing","It skips one letter","A substring cannot contain gaps."]
},
{
  ...mirror,at:[16,38],task:"Keep some letters in order to make the longest sequence that reads the same forwards and backwards. Return its length.",
  story:["The mirror bead necklace","Kit builds a necklace from the centre outwards. Matching beads can guard both ends of a shorter necklace. If they clash, try leaving out one end at a time.","bead","s","gem"],
  plan:["Move the left endpoint backwards. One bead alone gives length one.","For each later right endpoint, matching letters wrap two more beads around the best inside result.","If ends differ, keep the better length after dropping one end. Save the old inside result for the next pair."],
  trap:"Two equal adjacent letters enclose an empty middle of length zero. They still make a pair.",
  approaches:["Trying all subsets takes O(n × 2ⁿ) time and O(n) space. Storing the best answer for each interval costs O(n²) time and space. A rolling row keeps the previous left endpoint available."],
  code:`static int solve(String s) {
    int n = s.length();
    int[] dp = new int[n];
    for (int i = n - 1; i >= 0; i--) {
        dp[i] = 1; // One letter.
        int inside = 0;
        for (int j = i + 1; j < n; j++) {
            int old = dp[j];
            if (s.charAt(i) == s.charAt(j)) {
                dp[j] = inside + 2;
            } else {
                dp[j] = Math.max(old, dp[j - 1]); // Skip one end.
            }
            inside = old;
        }
    }
    return dp[n - 1];
}`,
  tests:[[['bbab'],3,"Keep bbb or bab."],[['x'],1,"One letter mirrors itself."],[['aa'],2,"The middle can be empty."]],
  quiz:["What does a pair of equal ends add to the inner length?","2","1","0","Both matching ends can be kept."]
},
{
  ...mirror,at:[16,39],task:"Insert letters anywhere without removing any original letters. Find the fewest insertions needed to make a palindrome.",
  story:["Fix the mirror marquee","Kit repairs a sign so its letters match from both ends. Equal letters need no work. Otherwise fit a new matching tile beside one end and pay for the cheaper remaining repair.","tile","s","tile"],
  plan:["A single letter or an empty middle needs zero additions.","When endpoints match, use the inside repair cost unchanged.","When they differ, insert a partner for either endpoint. Add one to the cheaper cost with that endpoint handled."],
  trap:"An insertion does not replace an existing letter. Every original letter must stay in order.",
  approaches:["Trying both repairs recursively takes up to O(2ⁿ) time and O(n) waiting calls. A table of intervals costs O(n²) time and space. Reusing one row lowers memory."],
  code:`static int solve(String s) {
    int n = s.length();
    int[] dp = new int[n]; // Single letters cost nothing.
    for (int i = n - 2; i >= 0; i--) {
        int inside = 0;
        for (int j = i + 1; j < n; j++) {
            int old = dp[j];
            if (s.charAt(i) == s.charAt(j)) {
                dp[j] = inside; // Endpoints already match.
            } else {
                dp[j] = 1 + Math.min(old, dp[j - 1]);
            }
            inside = old;
        }
    }
    return dp[n - 1];
}`,
  tests:[[['abca'],1,"Insert b after c to make abcba."],[['level'],0,"The sign already mirrors itself."],[['abc'],2,"Add ba at the end to form abcba."]],
  quiz:["When the outside letters already match, what extra cost do they add?","0","1","2","Only the inside needs attention."]
},
{
  ...pair,at:[16,40],task:"Turn a into b using only single-letter insertions and deletions. Find the fewest operations.",
  story:["Retitle the school play","Kit wants to reuse as many letter cards as possible. Mark the longest ordered line of cards both titles share. Take away the leftovers and add the missing cards in their places.","card","a","card"],
  plan:["Letters left untouched must appear in order in both titles.","Find their longest possible length by comparing prefixes. Extend on a match and skip one side on a mismatch.","Delete the first title’s unkept letters and insert the second title’s missing ones. Add both counts."],
  trap:"Changing a letter costs two operations here. Remove the old one and insert its replacement.",
  approaches:["Trying every group of letters to keep costs O(2ᵐ × (m + n)) time and O(m) space. A table of shared prefix answers takes O(m × n) time and space. Reuse just the previous row."],
  code:`static int solve(String a, String b) {
${common}
    int kept = dp[b.length()];
    int removed = a.length() - kept;
    int added = b.length() - kept;
    return removed + added;
}`,
  tests:[[['coat','boat'],2,"Keep oat, remove c and insert b."],[['kite','kite'],0,"The title is unchanged."]],
  quiz:["Keeping one more shared letter saves how many edits?","2","1","0","It avoids both a deletion and an insertion."]
}];
