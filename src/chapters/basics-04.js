'use strict';

module.exports = [
  {
    at:[0,63],diagram:"Letter boxes",
    task:"Reverse the given array of letters in place, using a fixed amount of extra memory. The sheet expects the changed array itself. Here solve also returns that same array to display it.",
    story:["The backwards station sign","Kit and Pip take opposite ends of a sign. Kit holds one tile while Pip swaps in its far partner. They step towards the centre until the whole sign reads backwards.","tile","s","letter"],
    plan:["Point left at zero and right at the last position. These letters need to trade places.","Save the left letter before overwriting it. Copy the right letter to the left and put the saved letter on the right.","Move both markers inward. Stop when they meet or cross. Every letter outside them is already in its final position."],
    trap:"Copying the right letter onto the left before saving the original left letter loses it forever. Use one temporary char.",
    term:["In place","Changing the supplied array directly without creating a second array for the result."],
    approaches:["Reading backwards into a new array takes O(n) time and O(n) space. Swapping opposite positions keeps linear time while removing that second array."],
    time:"O(n) because each of the n letters moves at most once.",
    space:"O(1) because the same two indices and one temporary character serve every swap.",
    code:`static char[] solve(char[] s) {
    int left = 0;
    int right = s.length - 1;
    while (left < right) {
        char saved = s[left]; // Keep the first tile safe.
        s[left] = s[right];
        s[right] = saved; // Finish the exchange.
        left++;
        right--;
    }
    return s; // Show the changed input.
}`,
    tests:[[[Array.from("Train")],Array.from("niarT"),"Swap T with n and r with i. The middle a stays where it is."],[[["Q"]],["Q"],"The two positions already meet. No swap is needed."],[[["a","B"]],["B","a"],"One swap reverses two letters without changing their case."]],
    limits:"Use an array of 1 to 10 individual English letters, each in double quotes.",
    valid:([s])=>s.length>=1&&s.length<=10&&s.every(c=>/^[A-Za-z]$/.test(c)),
    quiz:["When two markers meet on one letter, what should happen?","Stop","Start over","Create another array","The middle letter already belongs in the middle."]
  },
  {
    at:[0,64],diagram:"Opposite letters",
    task:"Return true if the word reads exactly the same forwards and backwards. Uppercase and lowercase letters are different.",
    story:["The mirror bridge","Kit starts at one end of a bridge of lettered stones. Pip starts at the other. They may step inward together only when the two stones match.","stone","s","tile"],
    plan:["Choose opposite ends of the word. Retrieve each letter with charAt.","Return false as soon as a pair differs. One mismatch proves the two reading directions disagree.","When a pair matches, move the ends inward. If they meet or cross, every required pair matched."],
    trap:"Check the letters with their original case. A and a are different characters in this problem.",
    term:["Palindrome","A sequence whose positions match their mirror positions, such as level."],
    approaches:["Building a reversed copy and comparing it takes O(n) work and O(n) extra space. Opposite markers compare the same pairs without a copy and can stop at the first mismatch."],
    time:"O(n) because at most half the length in pairs needs checking.",
    space:"O(1) because the method stores just two positions.",
    code:`static boolean solve(String s) {
    int left = 0;
    int right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) {
            return false; // One mismatched bridge stone is enough.
        }
        left++;
        right--;
    }
    return true; // Every pair matched.
}`,
    tests:[[["level"],true,"The outer l pair matches, followed by the two e letters. The middle v matches itself."],[["abca"],false,"The outer pair matches but b differs from c."],[["Aa"],false,"Capital A differs from lowercase a."],[["x"],true,"One letter always reads the same both ways."]],
    limits:"Enter 1 to 12 English letters. The case matters.",
    valid:([s])=>/^[A-Za-z]{1,12}$/.test(s),
    quiz:["Which pair comes after positions 0 and 5 match?","1 and 4","0 and 4","2 and 3","Move each marker in by exactly one."]
  },
  {
    at:[0,65],diagram:"Digit strip",
    task:"Choose consecutive digits from s to make the largest odd number. Return the result as text without leading zeros. Return an empty string if no odd digit exists.",
    story:["The lucky raffle strip","Kit trims even digits off the right edge of a raffle strip until an odd digit shows. Pip clips blank zero tickets from the front and keeps every ticket between the cuts.","ticket","s","ticket"],
    plan:["An odd number must end with 1, 3, 5, 7 or 9. Scan backwards to the last such digit. If none appears, return empty text.","Move past the leading zeros. Leave any zeros inside the chosen range untouched.","Slice from the first nonzero digit through the final odd digit. This gives the longest permitted value. Cutting either end further cannot increase its value."],
    trap:"Java’s substring leaves out its second endpoint. Pass end + 1 to keep the last odd digit.",
    term:["Substring","A continuous part of a string. Removing digits from its middle would break continuity."],
    approaches:["There are O(n²) substrings. Copying and comparing every one can take O(n³) time. Only the final odd digit and the leading zeros matter, so we can locate the answer with two scans."],
    time:"O(n) because both scans and copying the answer each visit at most n positions.",
    space:"O(1) extra for the positions, plus up to O(n) characters in the returned string.",
    code:`static String solve(String s) {
    int end = s.length() - 1;
    while (end >= 0) {
        int digit = s.charAt(end) - '0'; // Convert one character to its value.
        if (digit % 2 == 1) {
            break; // Keep this odd ending.
        }
        end--;
    }
    if (end < 0) {
        return ""; // No odd number exists.
    }
    int start = 0;
    while (s.charAt(start) == '0') {
        start++; // Remove only leading zeros.
    }
    return s.substring(start, end + 1);
}`,
    tests:[[["0027038"],"2703","Remove the even 8 and the two starting zeros. The internal zero remains."],[["0246"],"","Every possible final digit is even."],[["0009"],"9","One nonzero digit remains."]],
    limits:"Enter 1 to 16 digits. Leading zeros are allowed.",
    valid:([s])=>/^[0-9]{1,16}$/.test(s),
    quiz:["Which part of 0041702 is the largest odd number?","417","41","00417","The last possible odd ending is 7. The two initial zeros must be dropped."]
  },
  {
    at:[0,66],diagram:"Word columns",
    task:"Find the longest starting text shared by every word. Return an empty string when their first letters already differ.",
    story:["The shared street sign","Kit lines up street names underneath each other. Pip paints the next letter on a shared sign only if every street still has that same letter in the column.","name","words","letter"],
    plan:["Use the first word as the reference. Inspect its letters in order from the start.","At each position check every other word. A word ending here or a different letter stops the shared prefix.","Return the part before the stopping position. If every reference letter matched, the whole first word is shared."],
    trap:"A shorter word may end before the reference does. Check its length before reading the letter.",
    term:["Prefix","An unbroken beginning of a word. Both ca and cat are prefixes of catch."],
    approaches:["Trying shorter and shorter prefixes and rechecking them may cost O(n × m²) for n words of length up to m. Checking one column at a time never rereads earlier matching columns."],
    time:"O(S) where S counts all input letters. Each compared column reads each word’s letter at most once plus the stopping check.",
    space:"O(1) extra for positions and one letter, excluding the returned prefix.",
    code:`static String solve(String[] words) {
    String first = words[0];
    for (int i = 0; i < first.length(); i++) {
        char letter = first.charAt(i); // Test the next column.
        for (int j = 1; j < words.length; j++) {
            String word = words[j];
            if (i == word.length() || word.charAt(i) != letter) {
                return first.substring(0, i); // Keep only confirmed columns.
            }
        }
    }
    return first;
}`,
    tests:[[[["star","stamp","stand"]],"sta","All three share s, t and a. The next letters r, m and n disagree."],[[["sun","sea","moon"]],"","The first column already differs."],[[["river","ri"]],"ri","The second word runs out after two shared letters."],[[["rain"]],"rain","With one word every letter is common."]],
    limits:"Use an array of 1 to 5 words in double quotes. Each word must contain 1 to 10 lowercase English letters.",
    valid:([a])=>a.length>=1&&a.length<=5&&a.every(s=>/^[a-z]{1,10}$/.test(s)),
    quiz:["What prefix do car, card and cart share?","car","ca","ar","The first three letters match. The word car ends there."]
  }
];
