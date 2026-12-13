'use strict';
module.exports=[{
  at:[5,0],
  task:"In a balanced string of parentheses, remove the outside pair of each smallest complete group. A group ends as soon as all its opening marks have been closed.",
  story:["Unwrapping the gift train","Kit opens one box at a time. Pip discards the shipping carton around each delivery but keeps the marks for every smaller gift box inside.","box mark","s","box"],
  plan:["Count how many boxes are currently open.","Keep an opening mark only if a box is already open. Then increase the count.","For a closing mark decrease the count first. Keep the mark only if a box still surrounds it."],
  term:["Depth","How many opening marks are still waiting for a closing mark."],
  trap:"Cutting off just the first and last marks fails when more than one outer box arrives.",
  approaches:["You could collect each group separately and then trim both ends. Testing depth writes just the inside marks in one pass without storing all the groups."],
  time:"O(n). Every mark is read once and appended at most once.",
  space:"O(n) for the answer being built. The open count alone needs constant space.",
  code:`static String solve(String s) {
    int depth = 0;
    StringBuilder kept = new StringBuilder();
    for (int i = 0; i < s.length(); i++) {
        char mark = s.charAt(i);
        if (mark == '(') {
            if (depth > 0) {
                kept.append(mark); // Inside another box.
            }
            depth++;
        } else {
            depth--;
            if (depth > 0) {
                kept.append(mark); // Still inside another box.
            }
        }
    }
    return kept.toString();
}`,
  tests:[[["(()())(())"],"()()()","The first delivery contains two pairs and the second has one."],[["()()"],"","Both boxes are empty."]],
  limits:"Use 2 to 20 balanced parentheses, for example (())().",
  valid:([s])=>{let d=0;return s.length>=2&&s.length<=20&&/^[()]+$/.test(s)&&[...s].every(c=>(d+=c==='('?1:-1)>=0)&&d===0},
  quiz:["When is an opening mark an outer one?","Depth is 0 before it opens.","Depth is 2 before it opens.","It follows any closing mark.","An outer box has no box around it."]
},{
  at:[5,1],
  task:"Find the most pairs of parentheses open at any one time in a balanced expression. Ignore digits and arithmetic signs.",
  story:["The deepest theatre curtain","Kit steps through stage curtains as the show unfolds. Each opening curtain takes Kit a layer deeper. Each closing curtain brings Kit back. Pip records the deepest layer visited.","stage cue","s","ticket"],
  plan:["Set the current depth and record to zero.","Increase depth at an opening mark and update the record. Decrease depth at a closing mark.","Ignore all other symbols and return the record."],
  term:["Nesting","One matching pair sitting inside another pair."],
  trap:"The final depth of a balanced expression is always zero. Save the highest depth during the walk.",
  approaches:["A stack storing each opening mark takes O(n) space. Only its size matters here, so one counter replaces all those marks."],
  time:"O(n). Read each symbol of the expression once.",
  space:"O(1). A depth, a record and a position are enough.",
  code:`static int solve(String s) {
    int depth = 0;
    int best = 0;
    for (int i = 0; i < s.length(); i++) {
        char cue = s.charAt(i);
        if (cue == '(') {
            depth++;
            best = Math.max(best, depth); // Record the deepest visit.
        } else if (cue == ')') {
            depth--;
        }
    }
    return best;
}`,
  tests:[[["(3+(2*(5)))"],3,"Three pairs surround the 5."],[["1+7"],0,"No curtain opens."],[["(2)+(4)"],1,"Two separate pairs never overlap."]],
  limits:"Use 1 to 24 digits, + − * / and balanced parentheses. Type minus as -.",
  valid:([s])=>{let d=0;return s.length>=1&&s.length<=24&&/^[0-9()+*\/-]+$/.test(s)&&[...s].every(c=>(d+=c==='('?1:c===')'?-1:0)>=0)&&d===0},
  quiz:["How deep is (1)+(2)?","1","2","0","The first pair closes before the next opens."]
},{
  at:[5,2],
  task:"Read a valid Roman numeral from I to MMMCMXCIX and return its ordinary number. I, V, X, L, C, D and M mean 1, 5, 10, 50, 100, 500 and 1000.",
  story:["The Roman coin count","Kit lays out coins from right to left. If a small coin stands immediately before a larger one, Pip takes its value away. Otherwise Pip adds it to the purse.","coin","s","coin"],
  plan:["Read from right to left, starting with a right neighbour worth 0.","Look up the current symbol. Subtract its value if smaller than its right neighbour, otherwise add it.","Remember the current value as the neighbour for the next step."],
  term:["Subtractive notation","A small symbol placed before a larger one takes value away. IV means 5 minus 1."],
  trap:"Do not subtract equal symbols. III means 1 + 1 + 1.",
  approaches:["Checking all six special pairs explicitly takes linear time. Comparing adjacent values handles them with one rule because the numeral is guaranteed valid."],
  time:"O(n). Each of n symbols is looked up among just seven possibilities.",
  space:"O(1). The table has seven values regardless of the input.",
  code:`static int solve(String s) {
    String symbols = "IVXLCDM";
    int[] values = {1, 5, 10, 50, 100, 500, 1000};
    int right = 0;
    int sum = 0;
    for (int i = s.length() - 1; i >= 0; i--) {
        int pos = symbols.indexOf(s.charAt(i));
        int coin = values[pos];
        if (coin < right) {
            sum -= coin; // IV takes one away from five.
        } else {
            sum += coin;
        }
        right = coin;
    }
    return sum;
}`,
  tests:[[["XLIV"],44,"XL means 40 and IV means 4."],[["III"],3,"Equal symbols all add."],[["MCM"],1900,"CM adds 900 to the first thousand."]],
  limits:"Use one valid uppercase Roman numeral from I to MMMCMXCIX (1 to 3999).",
  valid:([s])=>s.length>0&&/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s),
  quiz:["What does IX mean?","9","11","6","I before X subtracts one from ten."]
},{
  at:[5,3],
  task:"Skip leading spaces, accept one optional + or - sign and read consecutive digits. Stop at the first other character. Return 0 if no digits were read. Limit the result to the Java int range.",
  story:["The damaged price label","Kit brushes spaces off a price tag and checks its sign. Pip slides each digit into a counter until the label becomes unreadable. A safety catch stops the counter at its limit.","label character","s","ticket"],
  plan:["Move past spaces and read at most one sign.","Start at zero. For each digit multiply the old amount by ten and add the digit. Stop at the first other symbol.","Use a wider long for the calculation. If the signed result crosses an int limit, return that limit immediately."],
  term:["Clamp","Keep a value between two limits. A Java int runs from −2147483648 through 2147483647."],
  trap:"An int may overflow before a range check. Use long for the next digit and check after every addition.",
  approaches:["Parsing the whole label as one number fails on trailing letters. Reading just the digit run also lets us stop before even a long number could overflow."],
  time:"O(n). At most n characters are examined in order.",
  space:"O(1). Only a position, a sign and a few numbers are stored.",
  code:`static int solve(String s) {
    int i = 0;
    while (i < s.length() && s.charAt(i) == ' ') {
        i++; // Skip leading spaces only.
    }
    int sign = 1;
    if (i < s.length() && (s.charAt(i) == '+' || s.charAt(i) == '-')) {
        if (s.charAt(i) == '-') {
            sign = -1;
        }
        i++;
    }
    long number = 0;
    while (i < s.length()) {
        char ch = s.charAt(i);
        if (ch < '0' || ch > '9') {
            break;
        }
        number = number * 10 + (ch - '0'); // Add one digit.
        if (sign * number > Integer.MAX_VALUE) {
            return Integer.MAX_VALUE;
        }
        if (sign * number < Integer.MIN_VALUE) {
            return Integer.MIN_VALUE;
        }
        i++;
    }
    return (int) (sign * number);
}`,
  tests:[[["  -031x4"],-31,"The x stops the number before 4."],[["words 7"],0,"The first non-space character is a letter."],[["-9999999999"],-2147483648,"The value is below the smallest int."],[["2147483648"],2147483647,"The number is one above the upper limit."]],
  limits:"Use up to 25 English letters, digits, spaces, dots and signs (+ or -). Empty input is allowed.",
  valid:([s])=>s.length<=25&&/^[a-zA-Z0-9 .+-]*$/.test(s),
  quiz:["What does +12.7 give?","12","13","127","The dot ends the digit run. There is no rounding."]
}];
