'use strict';
const infix=prefix=>`static String solve(String s) {
    Stack<Character> ops = new Stack<>();
    StringBuilder out = new StringBuilder();
    for (int i = ${prefix?'s.length() - 1; i >= 0; i--':'0; i < s.length(); i++'}) {
        char c = s.charAt(i);
        if (Character.isLetterOrDigit(c)) {
            out.append(c); // Values go straight to the banner.
        } else if (c == '${prefix?')':'('}') {
            ops.push(c);
        } else if (c == '${prefix?'(':')'}') {
            while (ops.peek() != '${prefix?')':'('}') {
                out.append((char) ops.pop());
            }
            ops.pop(); // Remove the matching bracket.
        } else {
            while (!ops.empty() && ${prefix?'rank(ops.peek()) > rank(c)':'(rank(ops.peek()) > rank(c) || (rank(ops.peek()) == rank(c) && c != \'^\'))'}) {
                out.append((char) ops.pop());
            }
            ops.push(c);
        }
    }
    while (!ops.empty()) {
        out.append((char) ops.pop());
    }
    return out${prefix?'.reverse()':''}.toString();
}
static int rank(char c) {
    ${prefix?'':`if (c == '^') {
        return 3;
    }
    `}if (c == '*' || c == '/') {
        return 2;
    }
    if (c == '+' || c == '-') {
        return 1;
    }
    return 0; // A bracket blocks the waiting operators.
}`;
const notation={visuals:{ops:'stack'},time:"O(n). Each character is read once and each operator enters and leaves the stack once.",space:"O(n). The waiting operators and the output can grow with the expression."};
module.exports=[{
 ...notation,at:[11,8],
 task:"Convert a valid infix expression such as a+b to postfix ab+. Each value is one digit or lowercase letter. A power ^ comes before multiplication and division, which come before addition and subtraction.",
 story:["The recipe banner","Kit prints ingredient cards straight onto a recipe banner. Pip stacks the waiting actions until their ingredients are ready, then prints each action after its ingredients.","recipe card","s","card"],
 plan:["Walk left to right. Print values and push opening parentheses onto a stack.","Before pushing an operator, print stronger waiting operators and equal ones except for a new power. Powers group from the right.","At a closing mark print back to the opening mark. Discard both marks. Print remaining operators after the walk."],
 term:["Operator","A symbol such as + that describes what to do with two values."],
 trap:"Powers group from the right. In a^b^c compute b^c first, giving abc^^.",
 approaches:["Repeatedly finding and replacing the next operation can take O(n²) time. A stack keeps exactly the operators still waiting."],
 code:infix(false),
 tests:[[["a+b*c"],"abc*+","Multiply b and c before adding a."],[["(a+b)*c"],"ab+c*","The brackets force addition first."],[["a^b^c"],"abc^^","The right power finishes first."]],
 limits:"Use a valid expression of up to 18 characters with a–z, digits, + - * / ^ and parentheses. Values must be single characters.",
 valid:([s])=>{let n=0,want=true;if(!s.length||s.length>18)return false;for(const c of s){if(want&&c==='(')n++;else if(want&&/[a-z0-9]/.test(c))want=false;else if(!want&&c===')'&&n>0)n--;else if(!want&&'+-*/^'.includes(c))want=true;else return false}return !want&&n===0},
 quiz:["What comes last in a+b*c when written in postfix?","+","*","a","Addition combines a with the result of multiplication, so it must wait."]
},{
 ...notation,at:[11,9],
 task:"Convert a valid infix expression such as a+b into prefix +ab. Values are single lowercase letters. Use +, -, *, / and parentheses.",
 story:["The backwards sign workshop","Kit reads the sign from right to left while Pip stacks action tiles. They turn the finished banner around so every action comes before its two values.","tile","s","tile"],
 plan:["Scan backwards. Write letters directly. A closing parenthesis now opens a group for this scan.","Before saving an action, print only stronger actions. An opening parenthesis finishes the current group and discards its matching bracket.","Print the waiting actions and reverse the whole result to get prefix order."],
 term:["Prefix notation","The action comes first, followed by the two pieces it combines."],
 trap:"With this backwards scan keep equal-priority actions waiting. Otherwise a-b-c would incorrectly turn into a-(b-c).",
 approaches:["Rebuilding each parenthesized group as text can copy the same letters repeatedly. One backwards scan and a final reversal keep the work linear."],
 code:infix(true),
 tests:[[["a+b*c"],"+a*bc","The first action combines a with the product of b and c."],[["a-b-c"],"--abc","Subtract b first, then c."],[["(a+b)/c"],"/+abc","The whole sum is the left side of division."]],
 limits:"Use up to 18 characters. Use a–z, + - * / and parentheses. Each value is one letter.",
 valid:([s])=>{let n=0,want=true;if(!s.length||s.length>18)return false;for(const c of s){if(want&&c==='(')n++;else if(want&&/[a-z]/.test(c))want=false;else if(!want&&c===')'&&n>0)n--;else if(!want&&'+-*/'.includes(c))want=true;else return false}return !want&&n===0},
 quiz:["Which symbol comes first for (a+b)*c in prefix?","*","+","a","The product combines the entire left sum with c."]
},{
 at:[11,10],visuals:{parts:'stack'},
 task:"Convert valid prefix text into fully parenthesized infix. Each value is one digit or lowercase letter. Operators + - * / ^ each combine two pieces.",
 story:["Build a boxed equation","Kit unpacks label cards from the right. For each action sign, Pip takes two finished cards from the pile, slips the sign between them and seals the result in one box.","card","s","box"],
 plan:["Read from the right so an operator’s pieces are ready first.","Push each single value. For an operator pop the left piece first and the right piece second.","Place the operator between them and wrap the result in parentheses. Push it as one finished piece."],
 term:["Operand","A value or expression an operator acts on."],
 trap:"Popping the right piece first reverses subtraction. The prefix -ab means (a-b).",
 approaches:["Repeatedly finding complete groups requires many scans. The stack finds groups directly. A tree of operations and one final walk can also avoid copying growing strings."],
 time:"O(n²) worst case. The scan is linear but joining an increasingly long string can repeatedly copy earlier letters.",
 space:"O(n). The stack holds disjoint finished pieces and their brackets.",
 code:`static String solve(String s) {
    Stack<String> parts = new Stack<>();
    for (int i = s.length() - 1; i >= 0; i--) {
        char c = s.charAt(i);
        if (Character.isLetterOrDigit(c)) {
            parts.push(String.valueOf(c));
        } else {
            String left = parts.pop();
            String right = parts.pop();
            String group = "(" + left + c + right + ")";
            parts.push(group); // Store one complete box.
        }
    }
    return parts.pop();
}`,
 tests:[[["-/abc"],"((a/b)-c)","Division forms the left side of subtraction."],[["7"],"7","A lone operand needs no parentheses."]],
 limits:"Use a valid prefix expression with up to 17 characters from a–z, digits and + - * / ^.",
 valid:([s])=>{let need=1;return s.length<=17&&[...s].every(c=>need>0&&(/[a-z0-9]/.test(c)?--need>=0:'+-*/^'.includes(c)&&++need>0))&&need===0},
 quiz:["Reading -ab from the right, which value is popped first?","a","b","The minus sign","b entered first and a now sits on top."]
}];
