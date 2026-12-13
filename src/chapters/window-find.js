'use strict';
const search={
 limits:"Use 1 to 18 English letters or digits for the text and 1 to 8 for the pattern. Case matters.",
 valid:([text,p])=>/^[A-Za-z0-9]{1,18}$/.test(text)&&/^[A-Za-z0-9]{1,8}$/.test(p)
};
const word={
 limits:"Use 1 to 15 English letters or digits. Case matters.",
 valid:([s])=>/^[A-Za-z0-9]{1,15}$/.test(s)
};
const table=`static int[] borders(String s) {
    int[] lps = new int[s.length()];
    int length = 0;
    for (int i = 1; i < s.length(); i++) {
        while (length > 0 && s.charAt(i) != s.charAt(length)) {
            length = lps[length - 1]; // Try a shorter matching edge.
        }
        if (s.charAt(i) == s.charAt(length)) {
            length++; // This letter extends the match.
        }
        lps[i] = length;
    }
    return lps;
}`;
module.exports=[{
 ...search, at:[18,4],
 task:"Use Rabin–Karp to return every starting position where pattern occurs in text. Positions start at 0. Include overlapping matches and return an empty row if none occur.",
 story:["The sliding stamp inspector","Kit slides a stencil over a printed banner. Pip removes the old left letter’s stamp and rolls in the next right one. When the number matches, Kit lifts the stencil to check every letter.","printed letter","text","letter"],
 plan:["Make a number called a hash for the pattern and first equally long piece. Give earlier letters more weight by multiplying by 31 at each new letter.","For equal hashes compare the actual letters before saving the start. Different words can share a number.","Subtract the departing letter times its weight, move the remaining digits up one power of 31 and add the next letter. Keep remainders small and nonnegative."],
 term:["Rolling hash","A number representing a moving piece of text, updated by removing one letter and adding another."],
 trap:"A matching hash can be a coincidence. Check letters, including overlapping matches.",
 approaches:["Testing m letters at every start in a length n text costs O(nm) time. The rolling number rejects most mismatches in one check."],
 time:"O(n + m) for setup and rolling, plus O(m) for each equal hash checked. The worst case is O(nm) when every window needs checking.",
 space:"O(n) for the places where matches can start. The hash calculations use constant space.",
 code:`static int[] solve(String text, String pattern) {
    int n = text.length();
    int m = pattern.length();
    if (m > n) {
        return new int[0];
    }
    long mod = 1000003;
    long power = 1;
    long want = 0;
    long stamp = 0;
    for (int i = 0; i < m; i++) {
        want = (want * 31 + pattern.charAt(i)) % mod;
        stamp = (stamp * 31 + text.charAt(i)) % mod;
        if (i > 0) {
            power = power * 31 % mod; // Weight of the first letter.
        }
    }
    int[] hits = new int[n];
    int used = 0;
    for (int left = 0; left <= n - m; left++) {
        if (stamp == want) {
            int j = 0;
            while (j < m && text.charAt(left + j) == pattern.charAt(j)) {
                j++;
            }
            if (j == m) {
                hits[used++] = left;
            }
        }
        if (left + m < n) {
            long old = text.charAt(left) * power % mod;
            stamp = (stamp - old + mod) % mod;
            stamp = (stamp * 31 + text.charAt(left + m)) % mod;
        }
    }
    return Arrays.copyOf(hits, used);
}`,
 tests:[[["ababa","aba"],[0,2],"The two matches share their middle a at text position 2."],[["a","ab"],[],"The pattern is longer than the text."]],
 quiz:["After finding a matching number, what is next?","Compare the actual letters","Skip the whole pattern","Stop immediately","Different pieces can produce the same remainder."]
},{
 ...search, at:[18,5],
 task:"Use the Z function to find every occurrence of pattern in text. Return starting positions from 0 in increasing order, including overlaps.",
 story:["The ribbon measuring race","Kit ties a sample ribbon to the front of a long banner using a bright separator. Pip lays a ruler along each stretch that repeats the front, borrowing earlier measurements inside a known matching stretch.","ribbon mark","text","flag"],
 plan:["Join pattern, a unique separator # and text. At each position z counts how many letters match the start of this joined word.","Keep the matching stretch reaching farthest right. Inside it, borrow a previous Z length at the same offset, limited by that stretch’s end. Extend while letters agree.","A Z value equal to the pattern length marks a match. Subtract the pattern and separator lengths to get the original position."],
 term:["Prefix","A piece that begins at the first letter."],
 trap:"The first text letter sits at joined index pattern.length() + 1. Subtract that offset to report text positions.",
 approaches:["Starting each comparison from zero can take O(nm) time. Reusing the known matching stretch avoids checking its interior again."],
 time:"O(n + m). Every position has at most one failed expansion and successful fresh extensions move the right edge forwards.",
 space:"O(n + m). The joined text and its table store one entry per character.",
 code:`static int[] solve(String text, String pattern) {
    String s = pattern + "#" + text;
    int offset = pattern.length() + 1;
    int[] z = new int[s.length()];
    int[] hits = new int[text.length()];
    int used = 0;
    int left = 0;
    int end = 0; // First place beyond the current stretch.
    for (int i = 1; i < s.length(); i++) {
        if (i < end) {
            z[i] = Math.min(end - i, z[i - left]);
        }
        while (i + z[i] < s.length() && s.charAt(z[i]) == s.charAt(i + z[i])) {
            z[i]++;
        }
        if (i + z[i] > end) {
            left = i;
            end = i + z[i];
        }
        if (i >= offset && z[i] == pattern.length()) {
            hits[used++] = i - offset;
        }
    }
    return Arrays.copyOf(hits, used);
}`,
 tests:[[["aaaab","aa"],[0,1,2],"Each pair inside the four a letters matches."],[["paper","pen"],[],"No position matches all three letters."]],
 quiz:["Why insert # between the two words?","To stop a prefix match at the pattern’s end","To reverse the pattern","To count spaces","The separator cannot match a letter from the text."]
},{
 ...search, at:[18,6],
 task:"Use Knuth–Morris–Pratt (KMP) to report all starting positions where pattern matches text. Start at 0 and include overlapping matches.",
 story:["Kit’s key-cutting machine","Kit checks the notches of a long key against a template. If one notch fails, Pip slides the template to reuse matching notches at its ends. The key itself never moves backwards.","notch","text","key"],
 plan:["For each pattern ending, record the longest shorter beginning that is also an ending. This length is called LPS.","Scan the text. On a mismatch, shorten the current matched length using the LPS table until a match is possible or the length reaches zero.","After a complete match save its start. Keep the longest matching edge as the start of a possible overlapping match."],
 term:["LPS","Length of the longest proper prefix that is also a suffix. Proper excludes the whole piece. A suffix ends at its final character."],
 trap:"Resetting the matched length to zero after each full match misses overlaps like aa in aaa.",
 approaches:["Retrying all m pattern letters at every position costs O(nm). A saved matching edge tells us exactly how much of the work can be kept."],
 time:"O(n + m). In the pattern and text scans, every fallback shortens a match that earlier comparisons grew.",
 space:"O(m) for the pattern table, plus O(n) slots for reported matches.",
 code:`static int[] solve(String text, String pattern) {
    int[] lps = borders(pattern);
    int[] hits = new int[text.length()];
    int used = 0;
    int length = 0;
    for (int i = 0; i < text.length(); i++) {
        while (length > 0 && text.charAt(i) != pattern.charAt(length)) {
            length = lps[length - 1]; // Keep the matching edge.
        }
        if (text.charAt(i) == pattern.charAt(length)) {
            length++;
        }
        if (length == pattern.length()) {
            hits[used++] = i - length + 1;
            length = lps[length - 1]; // Allow overlaps.
        }
    }
    return Arrays.copyOf(hits, used);
}
${table}`,
 tests:[[["abababa","aba"],[0,2,4],"The final a of each match starts the next one."],[["abc","aa"],[],"The partial match at 0 never reaches two letters."]],
 quiz:["After matching aba, what can KMP keep?","One letter, a","Two letters, ba","The whole pattern","The last a matches the first a. No longer proper edge matches."]
},{
 ...word, at:[18,7],
 task:"Make the shortest word that reads the same forwards and backwards by adding characters only at the front.",
 story:["Repair the necklace clasp","Kit checks how much of a necklace already mirrors itself from the left clasp. Pip picks up copies of the remaining beads in reverse order and fastens them to the front.","bead","s","gem"],
 plan:["Join the word, a separator # and its reverse. A beginning that matches the end must read the same both ways.","Use a table of longest matching beginnings and endings. On a mismatch shorten the match to its next shorter matching edge. The final length gives the longest mirrored beginning.","Copy the remaining tail in reverse order and put it in front. Keeping as much as possible already mirrored makes the addition shortest."],
 term:["Palindrome","A sequence that reads the same from both ends."],
 trap:"Reverse only the part beyond the longest mirrored beginning. Reversing the full word can add unnecessary letters.",
 approaches:["Test each beginning from longest to shortest by comparing opposite ends. That can take O(n²) time. The matching-edge table reuses earlier comparisons."],
 time:"O(n). The joined word has 2n + 1 letters. Every shortening undoes earlier growth and total growth is linear.",
 space:"O(n). The reverse, joined word, table and answer all grow linearly.",
 code:`static String solve(String s) {
    String reverse = new StringBuilder(s).reverse().toString();
    String joined = s + "#" + reverse;
    int[] lps = borders(joined);
    int keep = lps[joined.length() - 1];
    String front = reverse.substring(0, s.length() - keep);
    return front + s;
}
${table}`,
 tests:[[["abaft"],"tfabaft","Keep aba and add the reverse of ft."],[["noon"],"noon","The complete word already mirrors itself."],[["abc"],"cbabc","Only a is a mirrored beginning."]],
 quiz:["Which part should be as long as possible?","The mirrored beginning","The added front","The first run of equal letters","A longer mirrored beginning leaves fewer letters to copy."]
},{
 ...word, at:[18,8],
 task:"Return the longest beginning of the word that is also its ending, excluding the whole word. The two parts may overlap. Return empty text if none exists.",
 story:["Matching scarf borders","Kit weaves a scarf one colour at a time. Pip tries to extend the matching left and right borders after each stitch. When a colour disagrees, Pip uses a shorter border already marked on the scarf.","stitch","s","tile"],
 plan:["Make a table giving the longest matching edge length at each ending. The first entry is 0 because a single letter has no shorter nonempty edge.","Try to extend the last match with the next letter. If it fails, use the table to try shorter edges until a comparison works or no edge remains.","Return the first letters up to the final recorded length."],
 term:["Proper prefix","An initial piece shorter than the entire word. A proper suffix is a shorter ending piece."],
 trap:"Overlapping edges are allowed. Limiting their length to half the word loses answers such as aaa for aaaa.",
 approaches:["Comparing every possible beginning with its ending separately takes O(n²) time. Remembering shorter matches saves repeated comparisons."],
 time:"O(n). Each character grows the matched length at most once, limiting the total amount it can shrink.",
 space:"O(n). The matching-edge table has one number per character.",
 code:`static String solve(String s) {
    int[] lps = borders(s);
    int length = lps[s.length() - 1];
    return s.substring(0, length); // Exclude the ending index.
}
${table}`,
 tests:[[["abcab"],"ab","Both edges read ab."],[["aaaa"],"aaa","Three letters overlap and still form proper edges."],[["cat"],"","The first and last letters never match a common edge here."]],
 quiz:["Why exclude the whole word?","It would always match itself.","It is never a suffix.","It contains a duplicate.","The word proper requires something shorter than the whole word."]
}];
