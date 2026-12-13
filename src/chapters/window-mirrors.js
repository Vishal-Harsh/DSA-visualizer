'use strict';
module.exports=[{
 at:[5,4],
 task:"Count nonempty substrings of a word using only a through j in which at most one letter appears an odd number of times. A substring is one continuous piece.",
 story:["Ten lamps in the workshop","Kit flips the matching lamp when each letter arrives. Pip checks earlier snapshots of the lamps. A stretch qualifies if the two snapshots agree on all lamps or differ on just one.","letter","s","lamp"],
 plan:["Use ten binary digits as switches, one per letter. Store the all-off pattern once before starting.","Flip the current letter’s switch using XOR (^). Equal patterns enclose a piece with only even counts.","Also look up the ten patterns differing by one switch. Add their frequencies and then save this pattern."],
 term:["Parity","Whether a count is even or odd. Adding one toggles between the two."],
 trap:"Count the unchanged pattern too. Zero odd letters is allowed.",
 approaches:["Try all starts and ends while updating letter counts for O(n²) time. Remembering switch patterns counts many starts at once."],
 time:"O(n). Each letter needs eleven lookups for a fixed alphabet of ten letters.",
 space:"O(1) for this alphabet. Only 1024 different patterns exist.",
 code:`static long solve(String s) {
    HashMap<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1); // Start with all switches off.
    int mask = 0;
    long answer = 0;
    for (int i = 0; i < s.length(); i++) {
        int bit = s.charAt(i) - 'a';
        mask ^= 1 << bit; // Toggle one lamp.
        answer += seen.getOrDefault(mask, 0);
        for (int j = 0; j < 10; j++) {
            int other = mask ^ (1 << j);
            answer += seen.getOrDefault(other, 0);
        }
        int old = seen.getOrDefault(mask, 0);
        seen.put(mask, old + 1);
    }
    return answer;
}`,
 tests:[[["abb"],5,"The three singles, bb and abb qualify."],[["abc"],3,"Only the singles work."],[["aa"],3,"The pair has zero odd counts, so it also qualifies."]],
 limits:"Use 1 to 12 lowercase letters from a through j.",
 valid:([s])=>/^[a-j]{1,12}$/.test(s),
 quiz:["How many lamps may differ between two saved patterns?","Zero or one","Exactly two","All ten","Each differing lamp marks one letter with an odd count."]
},{
 at:[5,5],
 task:"Find the longest continuous piece that reads the same in both directions. When several tie, this player returns the first one.",
 story:["Kit’s mirror necklace","Kit slips a spacer between every two letter beads so even and odd necklaces both have centres. Pip reflects known bead matches across the biggest mirror reaching right, then checks beyond the reflection.","bead","s","gem"],
 plan:["Place # around every character, making even-length and odd-length matches share one rule.","At each centre inside a known mirrored region, borrow the match length from its reflected centre, stopping at the known edge.","Expand one pair at a time while both sides agree. Update the farthest right edge. The biggest radius counts the original characters in the answer."],
 term:["Radius","How many places we can walk from the centre in each direction while the two sides match."],
 trap:"Limit the borrowed radius to the known right edge. Anything farther still needs checking.",
 approaches:["Testing every piece by comparing its two ends inwards costs O(n³) time.","Expanding around each centre takes O(n²) time in repeated letters. Manacher’s algorithm reuses mirror matches to avoid repeated comparisons."],
 time:"O(n). Each centre has one stopping check. New successful expansions extend the farthest edge, which moves only forwards.",
 space:"O(n). The spaced string and its radius table have 2n + 1 positions.",
 code:`static String solve(String s) {
    StringBuilder t = new StringBuilder("#");
    for (int i = 0; i < s.length(); i++) {
        t.append(s.charAt(i)).append('#');
    }
    int[] radius = new int[t.length()];
    int centre = 0;
    int edge = 0;
    int best = 0;
    for (int i = 0; i < t.length(); i++) {
        if (i < edge) {
            int mirror = 2 * centre - i;
            radius[i] = Math.min(edge - i, radius[mirror]);
        }
        int left = i - radius[i] - 1;
        int right = i + radius[i] + 1;
        while (left >= 0 && right < t.length() && t.charAt(left) == t.charAt(right)) {
            radius[i]++;
            left--;
            right++;
        }
        if (i + radius[i] > edge) {
            centre = i;
            edge = i + radius[i]; // Extend the known mirror.
        }
        if (radius[i] > radius[best]) {
            best = i;
        }
    }
    int start = (best - radius[best]) / 2; // Remove spacer positions.
    return s.substring(start, start + radius[best]);
}`,
 tests:[[["zabbaq"],"abba","The centre lies between the two b beads."],[["babab"],"babab","The entire necklace is symmetric."],[["xy"],"x","Single beads tie, so take the first."]],
 limits:"Use 1 to 14 English letters or digits. Case matters.",
 valid:([s])=>/^[A-Za-z0-9]{1,14}$/.test(s),
 quiz:["Why include the # spacers?","A centre can lie between letters.","They remove duplicates.","They sort the letters.","An even mirror like aa has its centre between the two letters."]
},{
 at:[5,6],
 task:"For each continuous nonempty piece of the word, subtract the smallest positive letter count from the largest count. Add these differences.",
 story:["The bouquet fair","Kit grows a bouquet one flower at a time. Pip counts the most and least common flower colours actually present and awards the difference in stars. They restart at every flower.","flower","s","flower"],
 plan:["Pick a starting letter and clear the count table.","Extend the end one letter at a time. Increase that letter’s count and find the largest and smallest nonzero counts.","Add their difference. Repeat with every starting position."],
 term:["Positive frequency","How many times a letter appears, considering only letters seen at least once."],
 trap:"Ignore counts of zero. Otherwise a word like aaa would earn stars even though only one colour appears.",
 approaches:["Recounting every piece from scratch takes O(n³) time. Extending one shared count table per start avoids reading earlier letters again."],
 time:"O(n²). Each start and end pair checks the same 26 letters.",
 space:"O(1). The table always has 26 entries.",
 code:`static int solve(String s) {
    int total = 0;
    for (int start = 0; start < s.length(); start++) {
        int[] count = new int[26]; // Fresh bouquet.
        for (int end = start; end < s.length(); end++) {
            int letter = s.charAt(end) - 'a';
            count[letter]++;
            int low = s.length();
            int high = 0;
            for (int i = 0; i < 26; i++) {
                if (count[i] > 0) {
                    low = Math.min(low, count[i]);
                    high = Math.max(high, count[i]);
                }
            }
            total += high - low;
        }
    }
    return total;
}`,
 tests:[[["aab"],1,"Only aab has unequal positive counts, 2 and 1."],[["aaaa"],0,"Each piece has only one colour."],[["abbb"],3,"abb gives 1 and abbb gives 2."]],
 limits:"Use 1 to 8 lowercase English letters.",
 valid:([s])=>/^[a-z]{1,8}$/.test(s),
 quiz:["What is the beauty of abbba?","1","3","2","There are three b letters and two a letters. Their difference is 1."]
}];
