'use strict';
const widest=fruit=>`static int solve(${fruit?'int[] a':'String s, int k'}) {
    HashMap<Integer, Integer> counts = new HashMap<>();
    int left = 0;
    int best = 0;
    for (int right = 0; right < ${fruit?'a.length':'s.length()'}; right++) {
        int id = ${fruit?'a[right]':'s.charAt(right)'};
        counts.put(id, counts.getOrDefault(id, 0) + 1);
        while (counts.size() > ${fruit?'2':'k'}) {
            int old = ${fruit?'a[left]':'s.charAt(left)'};
            int rest = counts.get(old) - 1;
            if (rest == 0) {
                counts.remove(old); // This kind is gone.
            } else {
                counts.put(old, rest);
            }
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`;
module.exports=[{
 at:[10,4],
 task:"Walk right from any fruit tree and take one fruit per tree without skipping. Two baskets each hold only one kind. Find the maximum number of fruits.",
 story:["Two baskets in the orchard","Kit picks one fruit at each tree. When a third kind arrives, Pip returns fruit from the earliest trees until a basket becomes free.","fruit","a","fruit"],
 plan:["Count each fruit type in the stretch from left to right.","If a third type arrives, remove fruit from the left until a type disappears completely.","Record the longest stretch that fits two baskets."],
 term:["Distinct types","Different kinds, ignoring how many copies each has."],
 trap:"An empty basket must release its type. Delete the count when it reaches zero.",
 approaches:["Starting a fresh walk from every tree takes O(n²) time. Keeping the fruit counts lets both ends advance without resetting."],
 time:"O(n). Each fruit is added once and removed at most once.",space:"O(1). Even during repair there are at most three keys.",
 code:widest(true),
 tests:[[[[1,2,1,3,3,1]],4,"The final four fruits are only types 1 and 3."],[[[0]],1,"One basket is enough."]],
 limits:"Enter 1 to 12 tree numbers. For n trees use types 0 to n − 1.",
 valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>x>=0&&x<a.length),
 quiz:["Can we pick [1, 1, 2, 1] with two baskets?","Yes, only two kinds occur.","No, four fruits need four baskets.","Only if the first fruit is skipped.","Each basket can hold any number of the same kind."]
},{
 at:[10,5],
 task:"Find the longest continuous piece containing at most k different characters. Return its length.",
 story:["A sign printer with limited ink","Kit prints a banner with a separate ink pot for each letter. Pip peels letters from the left until the new letter fits within the available k pots.","printed letter","s","jar"],
 plan:["Keep a count per letter and extend the right edge.","While the table has more than k letters, peel off a left letter and remove its key if the count reaches zero.","Measure the repaired piece and keep the best length."],
 term:["Frequency table","A table that records how many copies of each value are in the current piece."],
 trap:"At most k allows fewer. A word of one repeated letter can fill the entire answer even when k is larger.",
 approaches:["Building a fresh table from every start can cost O(n²) time. Updating one table when the edges move avoids that repeated work."],
 time:"O(n) on average. Each character enters and leaves at most once with hash table updates.",
 space:"O(k). At most k + 1 keys exist before the window shrinks.",
 code:widest(false),
 tests:[[["aabaccc",2],4,"aaba and accc both have length 4."],[["bbbb",3],4,"One type is fewer than the allowed three."]],
 limits:"Use 1 to 16 lowercase English letters and k from 1 to 26.",
 valid:([s,k])=>/^[a-z]{1,16}$/.test(s)&&k>=1&&k<=26,
 quiz:["How many different letters are in ababa?","2","5","3","Only a and b need separate ink pots."]
},{
 at:[10,6],
 task:"Change at most k uppercase letters. Find the longest continuous stretch that can become one repeated letter.",
 story:["The flag repainting team","Kit wants one colour across a line of flags. Pip saves paint by keeping the most common colour and repainting only the others. They shorten the line until the paint is enough.","flag","s","flag"],
 plan:["Count each letter while growing the right end.","The cheapest choice keeps the most common letter. Subtract its count from the length to find how many changes are needed.","While this exceeds k, remove a left letter and check again. Record the best legal length."],
 term:["Mode","A value with the highest count. More than one value can tie."],
 trap:"Counting distinct letters is not the cost. AABB has two letters but still needs two changes to become uniform.",
 approaches:["Checking every start and end with letter counts can take O(n²) time. Removing one end updates only one count and finding the largest of 26 is fixed work."],
 time:"O(n). Each edge advances at most n times. Each check scans only 26 counts.",
 space:"O(1). The table always has 26 entries.",
 code:`static int solve(String s, int k) {
    int[] count = new int[26];
    int left = 0;
    int best = 0;
    for (int right = 0; right < s.length(); right++) {
        count[s.charAt(right) - 'A']++;
        while (right - left + 1 - most(count) > k) {
            count[s.charAt(left) - 'A']--;
            left++; // Shorten until affordable.
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}
static int most(int[] count) {
    int high = 0;
    for (int i = 0; i < 26; i++) {
        high = Math.max(high, count[i]);
    }
    return high;
}`,
 tests:[[["AABAB",1],4,"Change the B in AABA to A."],[["ABCD",0],1,"No neighbours agree and no repaint is allowed."]],
 limits:"Use 1 to 12 uppercase English letters. Choose k from 0 to the word length.",
 valid:([s,k])=>/^[A-Z]{1,12}$/.test(s)&&k>=0&&k<=s.length,
 quiz:["How many changes does BBABB need?","1","2","4","Keep the four B flags and change just A."]
},{
 at:[10,7],
 task:"Find the shortest continuous piece of s containing every letter of t, including repeated letters. Order inside the piece is free. Return empty text if there is no match.",
 story:["Packing the smallest gift box","Kit adds letter tiles to a parcel in shelf order. Pip ticks them off a shopping list. Once the order is complete, Kit removes tiles from the left to find the smallest complete parcel.","letter tile","s","tile"],
 plan:["Record how many copies of each letter are needed. Keep a total number of missing tiles.","Add each right letter. If still needed, decrease missing. A negative remaining count means spare copies.","Whenever nothing is missing, record this length and remove the left letter. Stop shrinking only when a required copy is lost."],
 term:["Multiplicity","The number of copies required. If the order is AAB it needs two A tiles."],
 trap:"Removing an extra copy should not make the order incomplete. Restore missing only when the needed count becomes positive.",
 approaches:["Rechecking every start and end with counts takes O(n²) time. Sliding both ends forwards checks only the points where the parcel can get shorter."],
 time:"O(n + m) on average. Build counts for m letters, then insert and remove each of n source letters at most once.",
 space:"O(1) for a fixed English alphabet. The table has at most 52 letter keys, plus the returned text.",
 code:`static String solve(String s, String t) {
    HashMap<Character, Integer> need = new HashMap<>();
    for (int i = 0; i < t.length(); i++) {
        char c = t.charAt(i);
        need.put(c, need.getOrDefault(c, 0) + 1);
    }
    int missing = t.length();
    int left = 0;
    int start = 0;
    int best = s.length() + 1;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        int wanted = need.getOrDefault(c, 0);
        if (wanted > 0) {
            missing--;
        }
        need.put(c, wanted - 1);
        while (missing == 0) {
            if (right - left + 1 < best) {
                start = left;
                best = right - left + 1;
            }
            char old = s.charAt(left);
            need.put(old, need.get(old) + 1);
            if (need.get(old) > 0) {
                missing++; // An essential tile left.
            }
            left++;
        }
    }
    return best > s.length() ? "" : s.substring(start, start + best);
}`,
 tests:[[["XAZBCA","ABC"],"BCA","The final three letters hold each requested tile."],[["AB","AA"],"","One A is missing."],[["BAAC","AA"],"AA","Both copies sit together."]],
 limits:"Use 1 to 16 English letters in s and 1 to 8 in t. Case matters.",
 valid:([s,t])=>/^[a-zA-Z]{1,16}$/.test(s)&&/^[a-zA-Z]{1,8}$/.test(t),
 quiz:["Can CAB cover ABC?","Yes, it has all three letters.","No, C must be last.","Only if another A arrives.","The matching letters may be in any order."]
},{
 at:[10,8],
 task:"Find the shortest continuous piece of s that contains t in order, allowing gaps between matched letters. Break ties by earliest start. Return empty text if none fits.",
 story:["Following station signs","Kit needs station signs in the order printed on a ticket. Pip remembers the latest start that reaches each ticket checkpoint. When Kit sees the last sign, they measure the whole ride.","station sign","s","ticket"],
 plan:["Save a latest starting position for each matched beginning of t. Use −1 when no start exists.","For each station, check target positions backwards. A matching letter can extend the previous match, or start a fresh match for the first letter.","Whenever the last checkpoint can be reached, measure the ride. Keep only strict improvements to preserve the earliest tie."],
 term:["Subsequence","Letters taken in their original order with optional gaps."],
 trap:"Update backwards. Updating forwards can use one station twice when consecutive target letters match.",
 approaches:["Trying each start with a separate forward scan can take O(n²) time. Reusing the best start for each checkpoint helps when the target is short."],
 time:"O(nm). For each of n source letters we visit m target positions.",
 space:"O(m). Only the latest start for each target position is needed besides the result.",
 code:`static String solve(String s, String t) {
    int[] start = new int[t.length()];
    Arrays.fill(start, -1);
    int best = s.length() + 1;
    int from = 0;
    for (int i = 0; i < s.length(); i++) {
        for (int j = t.length() - 1; j >= 0; j--) {
            if (s.charAt(i) == t.charAt(j)) {
                start[j] = j == 0 ? i : start[j - 1];
            }
        }
        int left = start[t.length() - 1];
        if (left >= 0 && i - left + 1 < best) {
            from = left;
            best = i - left + 1;
        }
    }
    return best > s.length() ? "" : s.substring(from, from + best);
}`,
 tests:[[["axbxcaybzc","abc"],"axbxc","Both rides have five stations, so keep the first."],[["cba","abc"],"","The signs appear in the wrong order."],[["a","aa"],"","One sign cannot match twice."]],
 limits:"Use 1 to 18 lowercase English letters in s and 1 to 8 in t.",
 valid:([s,t])=>/^[a-z]{1,18}$/.test(s)&&/^[a-z]{1,8}$/.test(t),
 quiz:["Does acb contain ab as a subsequence?","Yes, skip c.","No, a and b must touch.","No, only equal words count.","The required letters occur in order."]
}];
