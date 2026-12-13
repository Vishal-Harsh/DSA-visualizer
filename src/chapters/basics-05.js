'use strict';

module.exports = [
  {
    at:[0,67],diagram:"Linked letter positions",
    task:"Can each letter in s be renamed consistently to produce t? Distinct letters must have distinct replacements. A letter may keep its name.",
    story:["The secret alphabet club","Kit and Pip read two coded letters side by side. They stamp each symbol with its latest meeting number. Two symbols can be partners only if they were last seen together.","symbol","s","letter"],
    plan:["Make a table for each word with one slot per letter. Zero means no previous visit. Subtract 'a' to turn a lowercase letter into a slot from 0 through 25.","At each position compare the stored stamps for the two letters. Equal stamps mean both are new or both were seen together last time.","If the stamps differ, return false. Otherwise record the same new stamp for both. Matching every pair proves the renaming works in both directions."],
    trap:"Checking just one direction could allow two different letters to turn into a single letter. Comparing both histories prevents this.",
    term:["One-to-one mapping","Each original letter has one consistent partner, and each partner belongs to only one original letter."],
    approaches:["Comparing every pair of positions for matching repeat patterns takes O(n²) work. Two small last-seen tables let us check the same rule in one pass."],
    time:"O(n) because each of the n letter pairs needs a fixed number of table reads and writes.",
    space:"O(1) because the two tables always have 26 positions each.",
    code:`static boolean solve(String s, String t) {
    int[] left = new int[26];
    int[] right = new int[26];
    for (int i = 0; i < s.length(); i++) {
        int a = s.charAt(i) - 'a';
        int b = t.charAt(i) - 'a';
        if (left[a] != right[b]) {
            return false; // The two histories disagree.
        }
        left[a] = i + 1; // Reserve stamp zero for unseen letters.
        right[b] = i + 1;
    }
    return true;
}`,
    tests:[[["moon","seed"],true,"The two o letters always match e. The other partners are m with s and n with d."],[["ab","cc"],false,"The second c was already assigned to a."],[["aa","xy"],false,"The same a cannot turn into both x and y."]],
    limits:"Enter two equal-length words, each with 1 to 10 lowercase English letters.",
    valid:([s,t])=>s.length===t.length&&/^[a-z]{1,10}$/.test(s)&&/^[a-z]{1,10}$/.test(t),
    quiz:["Why does each stamp use i + 1?","Zero must mean unseen","The first letter is always a","The last position must be skipped","Writing zero for the first visit would make it indistinguishable from no visit."]
  },
  {
    at:[0,68],diagram:"Circular word and match lengths",
    task:"Can s become goal by moving the first letter to the end zero or more times? Every letter must stay in circular order.",
    story:["The carousel banner","Kit watches lettered horses pass the gate twice. Pip holds a target banner. When a horse breaks the match, Pip slides the banner so the horses can continue forward.","horse","s","train"],
    plan:["Check that the lengths match. Imagine two copies of s in a row. Every rotation starts somewhere in the first copy and finishes within the two copies.","Make a fallback table for goal. At each position save the length of the longest shorter beginning that also ends there. For abab, the last entry is 2 because ab appears at both ends.","Scan two laps of s with a counter for matched letters. On a mismatch fall back to the saved shorter length and retry the same horse. A full match proves a rotation exists."],
    trap:"A match in two laps is useful only when lengths agree. A rotation cannot add or remove any letters.",
    term:["KMP search","A search named after Knuth, Morris and Pratt. It reuses matching beginnings of a pattern to avoid reading earlier text again."],
    approaches:["Try every rotation and compare every letter in O(n²) time. Searching inside two copies by testing each start can still take quadratic time. A fallback table lets the search continue without going backwards in the text."],
    time:"O(n) because both the table builder and the search advance a position or shorten a match that previously grew. There can be only a linear number of such shortenings.",
    space:"O(n) for one fallback length per target letter. The remainder operator lets us read a second lap without copying the word.",
    code:`static boolean solve(String s, String goal) {
    int n = s.length();
    if (goal.length() != n) {
        return false; // The carousel never changes size.
    }
    int[] back = new int[n];
    int matched = 0;
    for (int i = 1; i < n; i++) {
        char c = goal.charAt(i);
        while (matched > 0 && goal.charAt(matched) != c) {
            matched = back[matched - 1]; // Try a shorter shared end.
        }
        if (goal.charAt(matched) == c) {
            matched++;
        }
        back[i] = matched; // Save this reusable beginning.
    }
    matched = 0;
    for (int i = 0; i < 2 * n; i++) {
        char c = s.charAt(i % n); // Wrap to the start on lap two.
        while (matched > 0 && goal.charAt(matched) != c) {
            matched = back[matched - 1]; // Keep the compatible letters.
        }
        if (goal.charAt(matched) == c) {
            matched++;
        }
        if (matched == n) {
            return true; // The entire banner lines up.
        }
    }
    return false;
}`,
    tests:[[["abcd","cdab"],true,"The second lap supplies a and b after the first lap’s c and d."],[["aaba","aaab"],true,"The answer starts at the final a. Overlapping a letters can be reused."],[["abc","acb"],false,"The order changes. No lap has adjacent a and c."],[["a","aa"],false,"Different lengths cannot be rotations."],[["kit","kit"],true,"Zero shifts are allowed."]],
    limits:"Enter two words of 1 to 9 lowercase English letters each.",
    valid:([s,t])=>/^[a-z]{1,9}$/.test(s)&&/^[a-z]{1,9}$/.test(t),
    quiz:["Why is one extra lap sufficient?","Every starting point occurs in the first lap","Only two shifts are legal","The target contains no repeats","A full-length match starting at the last horse ends before the second lap finishes."]
  },
  {
    at:[0,69],diagram:"Letter inventory",
    task:"Determine whether t can be formed by rearranging all the letters of s. Use each occurrence exactly once.",
    story:["Pip’s letterpress workshop","Kit takes apart one printed word and puts each letter tile into its own tray. Pip builds the second word from these trays. A missing tile stops the printing press.","tile","s","tile"],
    plan:["Compare lengths first. A rearrangement must use the same number of tiles.","Give each lowercase letter one of 26 trays using its distance from 'a'. Count the tiles from s.","For each letter of t take one tile. An empty tray means false. If every request succeeds, equal lengths guarantee that no tile is left over."],
    trap:"A set forgets repeated copies. Equal sets of letters do not guarantee equal letter counts.",
    term:["Anagram","A word formed by rearranging all letters of another word, preserving every letter count."],
    approaches:["Searching for and crossing off each letter can take O(n²) work. Sorting both words takes O(n log n) time. Fixed letter trays count and match every copy in linear time."],
    time:"O(n) for equal words of length n because there are two scans. Different lengths fail immediately.",
    space:"O(1) because there are always just 26 lowercase English letter counts.",
    code:`static boolean solve(String s, String t) {
    if (s.length() != t.length()) {
        return false; // Every tile must be used.
    }
    int[] trays = new int[26];
    for (int i = 0; i < s.length(); i++) {
        int slot = s.charAt(i) - 'a';
        trays[slot]++; // Add one tile of this letter.
    }
    for (int i = 0; i < t.length(); i++) {
        int slot = t.charAt(i) - 'a';
        if (trays[slot] == 0) {
            return false; // This letter is unavailable.
        }
        trays[slot]--;
    }
    return true;
}`,
    tests:[[["care","race"],true,"One of each letter a, c, e and r is available."],[["aab","abb"],false,"The second b has no tile left to take."],[["a","aa"],false,"Different lengths make a complete rearrangement impossible."]],
    limits:"Enter two words of 1 to 12 lowercase English letters each.",
    valid:([s,t])=>/^[a-z]{1,12}$/.test(s)&&/^[a-z]{1,12}$/.test(t),
    quiz:["Why is comparing just the distinct letters insufficient?","Copies can occur different numbers of times","The letters must stay in order","All vowels are ignored","A pair like aab and abb has the same two letters but different counts."]
  },
  {
    at:[0,70],diagram:"Letter scoreboard",
    task:"Return each different lowercase letter exactly once. Order the letters from most frequent to least frequent. Put tied letters in alphabetical order.",
    story:["The alphabet award parade","Kit counts cheers for each letter float. Pip lines up the different floats and lets a float move ahead when it has more cheers or wins an alphabetical tie.","float","line","train"],
    plan:["Count letters using 26 slots. On each first appearance, reserve a place in the parade.","Build the line of different letters in their first-appearance order. Take the next float and compare it with the already ordered part.","Slide earlier floats right while they have fewer cheers, or equal cheers and a later letter. Place the new float into the gap."],
    trap:"The output keeps a single copy of each letter. Counts decide the order.",
    term:["Tie-breaker","A second rule for ordering items when the first rule gives equal results. Here the alphabet settles ties."],
    approaches:["Recounting a letter at every input position takes O(n²) time. Counting once and ordering only the distinct letters limits sorting to at most 26 items."],
    time:"O(n) because reading n letters is linear and sorting at most 26 distinct letters takes a fixed number of comparisons.",
    space:"O(1) because the counters and the result each need at most 26 positions.",
    code:`static char[] solve(String s) {
    int[] count = new int[26];
    char[] seen = new char[26];
    int size = 0;
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (count[c - 'a'] == 0) {
            seen[size++] = c; // Record this letter just once.
        }
        count[c - 'a']++;
    }
    char[] line = new char[size];
    for (int i = 0; i < size; i++) {
        char c = seen[i];
        int votes = count[c - 'a'];
        int j = i;
        while (j > 0) {
            char prev = line[j - 1];
            int ahead = count[prev - 'a'];
            if (ahead > votes || (ahead == votes && prev < c)) {
                break; // The earlier float deserves its place.
            }
            line[j] = prev; // Make room for c.
            j--;
        }
        line[j] = c;
    }
    return line;
}`,
    tests:[[["cabbacb"],["b","a","c"],"Three votes put b first. Both a and c have two votes, so a goes before c."],[["zzz"],["z"],"A repeated letter still gets only one float."],[["cab"],["a","b","c"],"All the counts tie, so the entire line uses alphabetical order."]],
    limits:"Enter 1 to 10 lowercase English letters.",
    valid:([s])=>/^[a-z]{1,10}$/.test(s),
    quiz:["Which letter comes first when z appears three times and a appears twice?","z","a","Both share first place","The higher count wins before alphabetical order is considered."]
  }
];
