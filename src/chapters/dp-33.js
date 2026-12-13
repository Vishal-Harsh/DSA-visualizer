'use strict';
const sequence={
  limits:"Use 1 to 10 values from −99 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99),
  time:"O(n²) because each of n positions checks up to n neighbours across the row.",
  space:"O(n) extra space for two values per position."
};
module.exports=[
{
  at:[16,33],task:"Make the longest chain from the given words. Each new word must add exactly one letter anywhere while keeping older letters in order. Return the number of words in a longest chain.",
  story:["The magical letter press","Kit takes a long label off the press. Cover one letter at a time to reveal a shorter label. If Pip has already printed that label, extend its chain by one.","word","words","letter"],
  plan:["Process words in order of length so every possible shorter word is ready.","For each word, remove one letter at each position in turn. Look up each shorter word in a table keyed by the word itself.","Keep the largest earlier chain plus one, or one for a word standing alone. Track the largest length."],
  term:["Predecessor","A word that becomes the current word by inserting exactly one letter."],
  trap:"Comparing only the first letters misses insertions in the middle. Try all possible removals.",
  approaches:["Trying every chain can branch repeatedly and take exponential time with O(n) waiting calls. Comparing every word pair takes O(n² × L) time and O(n) extra space. Looking up shorter candidates avoids comparing unrelated pairs."],
  time:"O(n × L²) expected for n words of maximum length L. Each of up to L deletions builds and checks up to L letters.",
  space:"O(n + L) extra space for the word table and temporary text.",
  code:`static int solve(String[] words) {
    HashMap<String, Integer> dp = new HashMap<>();
    int longest = 0;
    for (int i = 0; i < words.length; i++) {
        longest = Math.max(longest, words[i].length());
    }
    int answer = 0;
    for (int len = 1; len <= longest; len++) {
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            if (word.length() != len) {
                continue; // Work from shortest to longest.
            }
            int best = 1;
            for (int j = 0; j < len; j++) {
                String shorter = word.substring(0, j) + word.substring(j + 1);
                int chain = dp.getOrDefault(shorter, 0) + 1;
                best = Math.max(best, chain);
            }
            dp.put(word, best);
            answer = Math.max(answer, best);
        }
    }
    return answer;
}`,
  tests:[[[["cat","at","chat","a"]],4,"The chain is a, at, cat, chat."],[[["a","abc"]],1,"Adding two letters in one move is forbidden."]],
  limits:"Use 1 to 7 words, each with 1 to 6 lowercase English letters.",valid:([a])=>a.length>=1&&a.length<=7&&a.every(v=>/^[a-z]{1,6}$/.test(v)),
  quiz:["Can cat become chat in one step?","Yes, add h","No, only end letters count","No, two changes are needed","Adding h after c keeps c, a and t in order."]
},
{
  ...sequence,at:[16,34],task:"Keep a longest subsequence that rises strictly then falls strictly. A pure rise or a pure fall also counts. Return its length.",
  story:["The mountain relay","Kit climbs to each possible flag from the left. Pip measures how far a runner can descend from that flag to the right. Join the two routes at their shared summit.","summit","a","flag"],
  plan:["Moving left to right, record the longest increasing route ending at each hill.","Moving right to left, record the longest decreasing route starting there.","Try every meeting hill. Add both lengths and subtract one for the shared peak. Keep the largest result."],
  term:["Bitonic","Here, a strict climb followed by a strict descent, allowing either side to have no extra hills."],
  trap:"The peak belongs to both lengths. Adding them directly counts it twice.",
  approaches:["Checking each subsequence takes O(n × 2ⁿ) time and O(n) space. Saving two directional lengths avoids enumerating choices. For larger inputs, keeping sorted smallest endings in each direction and using binary search reduces time to O(n log n) with O(n) space."],
  code:`static int solve(int[] a) {
    int n = a.length;
    int[] up = new int[n];
    int[] down = new int[n];
    for (int i = 0; i < n; i++) {
        up[i] = 1;
        for (int j = 0; j < i; j++) {
            if (a[j] < a[i]) {
                up[i] = Math.max(up[i], up[j] + 1);
            }
        }
    }
    int best = 0;
    for (int i = n - 1; i >= 0; i--) {
        down[i] = 1;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[i]) {
                down[i] = Math.max(down[i], down[j] + 1);
            }
        }
        best = Math.max(best, up[i] + down[i] - 1); // One shared peak.
    }
    return best;
}`,
  tests:[[[[1,5,2,6,4,3]],5,"Keep 1, 5, 6, 4, 3."],[[[7,4,1]],3,"A pure descent also counts."],[[[2,2]],1,"Ties cannot form a strict slope."]],
  quiz:["The uphill length is 3 and downhill length 4 at the same summit. How long is the route?","6","7","4","Count the shared summit once, giving 3 + 4 − 1."]
},
{
  ...sequence,at:[16,35],task:"Count the longest strictly increasing subsequences. Two choices of different positions count separately, even when their values match.",
  story:["The climbing team tally","Kit puts two signs at every stair. One shows the longest climb ending there. The other counts routes of that length. Replace a shorter record or add a tied team to the tally.","stair","a","stair"],
  plan:["Each position starts a route of length one in one way.","Look at earlier smaller values. A longer route replaces the length and count. An equal route adds its count.","Find the longest length, then add the counts only at positions reaching it."],
  term:["Tie","Two different routes that reach the same best length."],
  trap:"Reset the count when a strictly longer route appears. Earlier shorter routes no longer qualify. The code uses long for counts that fit in 64 bits. Very large counts need BigInteger.",
  approaches:["Enumerating all routes can take O(n × 2ⁿ) time and O(n) space. Storing a length and count per endpoint avoids this. A tree of best lengths and counts over sorted distinct values can query smaller values and update each entry in O(log n) time, giving O(n log n) overall with O(n) space."],
  code:`static long solve(int[] a) {
    int[] len = new int[a.length];
    long[] ways = new long[a.length];
    int best = 0;
    for (int i = 0; i < a.length; i++) {
        len[i] = 1;
        ways[i] = 1;
        for (int j = 0; j < i; j++) {
            if (a[j] >= a[i]) {
                continue; // A strict rise is needed.
            }
            if (len[j] + 1 > len[i]) {
                len[i] = len[j] + 1;
                ways[i] = ways[j]; // A new record replaces old routes.
            } else if (len[j] + 1 == len[i]) {
                ways[i] += ways[j]; // Add a tie.
            }
        }
        best = Math.max(best, len[i]);
    }
    long total = 0;
    for (int i = 0; i < a.length; i++) {
        if (len[i] == best) {
            total += ways[i];
        }
    }
    return total;
}`,
  tests:[[[[1,4,3,6]],2,"Either 4 or 3 can sit between 1 and 6."],[[[2,2,2]],3,"Each position alone is a longest route."]],
  quiz:["What should a longer route do to the old count?","Replace it","Add to it","Leave it alone","The old count represents shorter routes that no longer qualify."]
}];
