'use strict';
module.exports=[{
 at:[18,0],
 task:"Reverse the order of the words. Keep each word’s letters in their original order. Use one space between words and none at the ends.",
 story:["The backwards mail train","Kit unloads the last mail coach first. Pip reads the word on that coach from left to right and couples it to the outgoing train with a single gap.","label","s","train"],
 plan:["Begin at the end and skip spaces.","Save the end of a word. Move left to its start and copy the whole word in its original order.","Put one space before each word except the first. Repeat until there are no words left."],
 term:["Word boundary","A space or the edge of the string that marks where a word starts or ends."],
 trap:"Reversing every letter changes the spelling. Only reverse the order in which you copy words.",
 approaches:["Splitting into a list of words works in linear time but keeps every word separately. A backward scan writes straight to the answer."],
 time:"O(n). Each character is scanned once and copied at most once.",
 space:"O(n) to build the answer and O(1) for the scan positions.",
 code:`static String solve(String s) {
    StringBuilder answer = new StringBuilder();
    int end = s.length();
    while (end > 0) {
        if (s.charAt(end - 1) == ' ') {
            end--; // Step over one gap.
            continue;
        }
        int start = end - 1;
        while (start > 0 && s.charAt(start - 1) != ' ') {
            start--;
        }
        if (answer.length() > 0) {
            answer.append(' ');
        }
        answer.append(s.substring(start, end)); // Keep the spelling.
        end = start;
    }
    return answer.toString();
}`,
 tests:[[["  go  east 9 "],"9 east go","The spaces are trimmed and each label stays readable."],[["Kit"],"Kit","One coach needs no reordering."]],
 limits:"Use up to 24 English letters, digits and spaces with at least one word.",
 valid:([s])=>/^[a-zA-Z0-9 ]{1,24}$/.test(s)&&s.trim().length>0,
 quiz:["What does red fox become?","fox red","xof der","der xof","Move fox in front of red without changing either word."]
},{
 at:[18,1],
 task:"Flip the fewest parentheses to make a balanced string. A flip changes ( to ) or ) to (. Return −1 if this is impossible.",
 story:["The folding gate repair","Kit pairs each closing gate with a waiting opening gate. Pip flips a closing gate that has no partner. At the end, every two spare openings need one more flip.","gate","s","house"],
 plan:["An odd length cannot split into pairs. Reject it.","Track unclosed openings. When a closing mark appears with none available, flip it into an opening and count one repair.","Every two leftover openings need one closing mark. Add half the remaining count."],
 term:["Balanced","Every closing mark has an earlier unused opening, and no opening is left over."],
 trap:"Counting only how many of each symbol exist misses order. The string )( needs two flips.",
 approaches:["Trying to flip every possible selection costs exponential time. A closing mark with no partner forces a repair in that prefix, so fix it immediately."],
 time:"O(n). One left-to-right scan detects all forced repairs.",
 space:"O(1). Two counters and one position are enough.",
 code:`static int solve(String s) {
    if (s.length() % 2 != 0) {
        return -1;
    }
    int open = 0;
    int flips = 0;
    for (int i = 0; i < s.length(); i++) {
        if (s.charAt(i) == '(') {
            open++;
        } else if (open > 0) {
            open--; // Close a waiting opening.
        } else {
            flips++;
            open++; // Turn this closing into an opening.
        }
    }
    return flips + open / 2;
}`,
 tests:[[[")("],2,"Both marks must turn around."],[["(()"],-1,"Three gates cannot make complete pairs."],[["(())"],0,"Every opening already has a matching closing."]],
 limits:"Enter 1 to 20 characters using only ( and ).",
 valid:([s])=>/^[()]{1,20}$/.test(s),
 quiz:["How many flips does (((( need?","2","1","4","Turn two openings into closings to form (())."]
},{
 at:[18,2],
 task:"Start the sequence with the text 1. Each new term describes each run of identical digits in the previous term by its count followed by the digit. Return term n.",
 story:["Pip’s parade announcer","Kit leads numbered floats past a microphone. Pip points to each group of identical neighbours and calls out its size followed by the float number. The announcement becomes tomorrow’s parade.","float","term","train"],
 plan:["Start with the single digit 1.","Find the end of each group of equal neighbours. Append the group size and then the digit to a fresh message.","After the entire message is read, use the new description as the next term. Repeat until term n."],
 term:["Run","A block of equal neighbours that ends when the digit changes or the text ends."],
 trap:"Read only neighbours as a group. Two 1s separated by 2 must be announced separately.",
 approaches:["Repeatedly adding to an immutable string copies earlier digits many times. A StringBuilder is an editable string that appends without rebuilding the whole message each time."],
 time:"O(T), where T is the combined length of the first n terms. Every generated digit is read or written a fixed number of times.",
 space:"O(L), where L is the longest term. Only the current message and the next one are needed.",
 code:`static String solve(int n) {
    String term = "1";
    for (int step = 2; step <= n; step++) {
        StringBuilder next = new StringBuilder();
        int i = 0;
        while (i < term.length()) {
            int end = i + 1;
            while (end < term.length() && term.charAt(i) == term.charAt(end)) {
                end++;
            }
            next.append(end - i); // Say how many.
            next.append(term.charAt(i)); // Say which digit.
            i = end;
        }
        term = next.toString();
    }
    return term;
}`,
 tests:[[[5],"111221","Term 4 is 1211. Read one 1, one 2, then two 1s."],[[1],"1","The starting message needs no changes."]],
 limits:"Pick n from 1 to 9.",
 valid:([n])=>n>=1&&n<=9,
 quiz:["How do we describe 2221?","3211","2311","2221","There are three 2s and then one 1."]
},{
 at:[18,3], restricted:true,
 task:"Practise string hashing. Turn a lowercase word into a small number. Start at 0, multiply by 31, add the letter value (a = 1 through z = 26), then take the remainder after division by 101 for every letter.",
 story:["The library stamp wheel","Kit feeds letter tiles into a stamp wheel with 101 settings. Pip turns the dial according to each letter and wraps it back around after setting 100. The final stamp helps sort the books.","tile","s","letter"],
 plan:["Start the stamp at 0.","Convert each letter to its place in the alphabet. Multiply the old stamp by 31 and add the new place.","Keep just the remainder after division by 101, then move to the next letter."],
 term:["Hash collision","When two different inputs produce the same small number."],
 trap:"Matching stamps do not prove equal words. Compare the original letters before declaring a match.",
 approaches:["Adding the letter values alone ignores order, so ab and ba match. Multiplying the previous stamp first gives earlier letters different weights."],
 time:"O(n). One stamp update is made per letter.",
 space:"O(1). Only a stamp, a letter value and an index are kept.",
 code:`static int solve(String s) {
    int stamp = 0;
    for (int i = 0; i < s.length(); i++) {
        int value = s.charAt(i) - 'a' + 1;
        stamp = (stamp * 31 + value) % 101; // Stay within 0 to 100.
    }
    return stamp;
}`,
 tests:[[["ab"],33,"Start at 1, then use 1 × 31 + 2."],[["ba"],63,"Changing the order gives 2 × 31 + 1."],[["zz"],24,"832 leaves 24 after division by 101."]],
 limits:"Use 1 to 16 lowercase English letters.",
 valid:([s])=>/^[a-z]{1,16}$/.test(s),
 quiz:["Can two different words have the same stamp?","Yes, only 101 stamps exist.","No, every word has a unique stamp.","Only words of length one can collide.","There are far more possible words than stamp numbers."]
}];
