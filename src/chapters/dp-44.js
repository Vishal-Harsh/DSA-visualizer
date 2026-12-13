'use strict';
module.exports=[
{
  at:[16,44],task:"Match all of text s to pattern p. A question mark matches exactly one character. A star matches any number of characters, including none. Other characters must match themselves.",
  story:["The costume pattern curtain","Kit pulls a patterned curtain over a row of letter cards. A question mark hides one card. A stretchy star can cover nothing or stretch across one more card. Check whether the whole row fits.","card","s","card"],
  plan:["Two empty beginnings match. An empty text can match only leading stars.","At a star try ignoring that star or extending it over one more letter.","For a normal letter or question mark, require a single match and a matching earlier diagonal. Check both complete inputs."],
  term:["Wildcard","A pattern symbol that can stand for different text."],
  trap:"A star can match zero letters. The empty text may still match a row of stars.",
  approaches:["Branching at every star can take exponential time and O(m + n) call space. Saving each prefix pair takes O(m × n) time and space. One row carries the same information."],
  time:"O((m + 1) × (n + 1)) for prefixes including the empty ones of m text letters and n pattern symbols.",space:"O(n + 1) for a row of matching results.",
  code:`static boolean solve(String s, String p) {
    boolean[] dp = new boolean[p.length() + 1];
    dp[0] = true;
    for (int j = 1; j <= p.length(); j++) {
        dp[j] = dp[j - 1] && p.charAt(j - 1) == '*';
    }
    for (int i = 1; i <= s.length(); i++) {
        boolean diagonal = dp[0];
        dp[0] = false; // Empty pattern cannot fit nonempty text.
        for (int j = 1; j <= p.length(); j++) {
            boolean old = dp[j];
            char c = p.charAt(j - 1);
            if (c == '*') {
                dp[j] = dp[j - 1] || old; // Skip or stretch.
            } else {
                dp[j] = diagonal && (c == '?' || c == s.charAt(i - 1));
            }
            diagonal = old;
        }
    }
    return dp[p.length()];
}`,
  tests:[[['cabin','c*?n'],true,"The star covers ab and the question mark covers i."],[['','*'],true,"The star covers nothing."],[['a','a?'],false,"No second character is available."]],
  limits:"Use 0 to 8 lowercase letters for the text. The pattern allows up to 8 lowercase letters, stars or question marks.",valid:([s,p])=>/^[a-z]{0,8}$/.test(s)&&/^[a-z?*]{0,8}$/.test(p),
  quiz:["Which wildcard can match no characters?","*","?","Both","Only a star may shrink to nothing."]
},
{
  at:[16,45],task:"Can s be split entirely into words from the given dictionary? Each word may be used more than once.",
  story:["The runaway sign printer","Kit’s printer lost its spaces. Place a flag after every letter where a complete line of dictionary words can end. Start a new word only beside an existing flag.","letter","s","flag"],
  plan:["Flag position zero. An empty beginning already needs no repairs.","From each flagged start test every dictionary word against the next letters. Flag the new end on a match.","The final flag tells us whether the entire line can be repaired."],
  term:["Segmentation","Splitting text into complete pieces without leaving gaps."],
  trap:"Taking the longest word first can lead to a dead end. Keep every possible ending.",
  approaches:["Trying all spaces gives up to 2^(n−1) choices and O(n) waiting calls. Saving reachable ends skips repeated work. For large dictionaries, a trie, a tree sharing common beginnings, can check up to L letters at each start in O(n × L) time after building it."],
  time:"O(n × d × L) because each of n starts can check d words of at most L letters.",space:"O(n) for the flags. The code compares letters without copying text.",
  code:`static boolean solve(String s, String[] words) {
    boolean[] dp = new boolean[s.length() + 1];
    dp[0] = true;
    for (int i = 0; i < s.length(); i++) {
        if (!dp[i]) {
            continue; // No complete words end here.
        }
        for (int j = 0; j < words.length; j++) {
            String word = words[j];
            int end = i + word.length();
            if (end > s.length()) {
                continue;
            }
            int k = 0;
            while (k < word.length() && s.charAt(i + k) == word.charAt(k)) {
                k++;
            }
            if (k == word.length()) {
                dp[end] = true; // The whole word fits.
            }
        }
    }
    return dp[s.length()];
}`,
  tests:[[['catcat',['cat','ca']],true,"Use cat twice."],[['cart',['car','art']],false,"The leftover t has no dictionary entry."]],
  limits:"Use 1 to 10 lowercase letters and 1 to 5 different lowercase words, each 1 to 6 letters.",valid:([s,a])=>/^[a-z]{1,10}$/.test(s)&&a.length>=1&&a.length<=5&&new Set(a).size===a.length&&a.every(w=>/^[a-z]{1,6}$/.test(w)),
  quiz:["May a matched word start after an unmarked prefix?","No","Only when short","Yes","The letters before a new word must already be fully covered."]
},
{
  at:[16,46],task:"Count all nonempty subsequences reading the same in both directions. Different positions count separately, even if the selected text is identical.",
  story:["The mirror ticket draw","Kit draws letters from a ticket strip. Pip counts mirror words that leave off the first or last ticket. If the ends match, clip them around every inner mirror word and count the pair itself.","ticket","s","ticket"],
  plan:["Each single ticket makes one palindrome. Consider longer intervals by moving the left end backwards.","Add counts obtained by skipping either end. For different letters subtract the inner count because it was added twice.","For equal letters, wrapping every inner word cancels that subtraction and the matching pair adds one more."],
  term:["Overlap","A shared group counted in both totals. Here it consists of choices using neither endpoint."],
  trap:"Equal letters at separate positions are separate choices. The word aa contributes two singles and one pair.",
  approaches:["Testing every selection takes O(n × 2ⁿ) time and O(n) space. Keeping all interval counts takes O(n²) time and space. A saved diagonal lets us use one row."],
  time:"O(n²) because each pair of endpoints requires a fixed number of additions.",space:"O(n) for one row of counts.",
  code:`static int solve(String s) {
    int n = s.length();
    int[] dp = new int[n];
    for (int i = n - 1; i >= 0; i--) {
        dp[i] = 1; // A single letter.
        int inner = 0;
        for (int j = i + 1; j < n; j++) {
            int old = dp[j];
            int sum = old + dp[j - 1];
            if (s.charAt(i) == s.charAt(j)) {
                dp[j] = sum + 1; // Wrapping cancels overlap. Add the pair.
            } else {
                dp[j] = sum - inner; // Remove duplicates.
            }
            inner = old;
        }
    }
    return dp[n - 1];
}`,
  tests:[[['aba'],5,"Three single letters, aa and aba."],[['aaa'],7,"Every nonempty selection works."],[['ab'],2,"Only the single letters match themselves."]],
  limits:"Use 1 to 10 lowercase letters.",valid:([s])=>/^[a-z]{1,10}$/.test(s),
  quiz:["When the ends differ, why subtract the inner count?","It was counted twice","Inner words are invalid","The final answer must be even","Both ways of skipping an end include every choice that skips both."]
}];
