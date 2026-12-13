'use strict';
const parts={
 visuals:{parts:'stack'},
 time:"O(n²) worst case. Each of n symbols is scanned once, but repeatedly joining a long piece to a short one can copy up to n characters each time.",
 space:"O(n). The stack holds separate expression pieces whose combined length grows linearly.",
 approaches:["Searching the whole word for each next complete group needs repeated scans. A stack remembers groups directly. For very long expressions, saving a tree of operators and printing once avoids repeated string copying and gives O(n) time."],
 term:["Operand","A value or finished piece used by an operator. Each operator here needs two operands."]
};
const postfix={
 limits:"Enter valid postfix text using 1 to 17 characters from a–z and + - * /.",
 valid:([s])=>{let n=0;return s.length<=17&&[...s].every(c=>/[a-z]/.test(c)?++n>0:'+-*/'.includes(c)&&--n>0)&&n===1}
};
const convert=(prefix,join)=>`static String solve(String s) {
    Stack<String> parts = new Stack<>();
    for (int i = ${prefix?'s.length() - 1; i >= 0; i--':'0; i < s.length(); i++'}) {
        char c = s.charAt(i);
        if (Character.isLetterOrDigit(c)) {
            parts.push(String.valueOf(c));
        } else {
            String ${prefix?'left':'right'} = parts.pop();
            String ${prefix?'right':'left'} = parts.pop();
            String group = ${join};
            parts.push(group); // One new piece replaces the pair.
        }
    }
    return parts.pop();
}`;
module.exports=[{
 ...parts,at:[11,11],
 task:"Convert prefix, with the action first, into postfix, with the action last. Operands are lowercase letters or digits. Use binary operators + - * / ^.",
 story:["The recipe ticket printer","Kit reads the kitchen order backwards, stacking ingredient tickets. Pip combines the two waiting tickets first and stamps the cooking action at the very end.","ticket","s","ticket"],
 plan:["Read right to left. Push each letter or digit.","An operator takes the first popped group as its left side and the next as its right.","Join left, right and operator in that order. Return the single finished group."],
 trap:"Do not reverse the finished pieces. Reading backwards prepares the two operands in the correct popping order.",
 code:convert(true,'left + right + c'),
 tests:[[["*+ab-cd"],"ab+cd-*","Write the two groups ab+ and cd- before the product."],[["/82"],"82/","The slash moves behind both digits."]],
 limits:"Enter valid prefix text using 1 to 17 characters from a–z, digits and + - * / ^.",
 valid:([s])=>{let need=1;return s.length<=17&&[...s].every(c=>need>0&&(/[a-z0-9]/.test(c)?--need>=0:'+-*/^'.includes(c)&&++need>0))&&need===0},
 quiz:["How does -ab look in postfix?","ab-","ba-","-ba","Keep the operand order and move the action behind it."]
},{
 ...parts,...postfix,at:[11,12],
 task:"Convert valid postfix text such as ab+ to fully parenthesized infix such as (a+b). Use lowercase letters and + - * /.",
 story:["A framed number puzzle","Kit lifts two paintings from a pile as an action sign arrives. Pip hangs the sign between them and places a frame around the whole pair. The new frame can join a bigger picture.","painting","s","tile"],
 plan:["Read the expression from the left and push each letter.","For an action, pop the right piece first and the left piece second.","Put the action between the pieces. Surround the result with parentheses and return it to the stack."],
 trap:"The top piece belongs on the right. For ab/ the first item popped is b, the divisor.",
 code:convert(false,'"(" + left + c + right + ")"'),
 tests:[[["abc*-"],"(a-(b*c))","b and c combine first. Their product becomes the right side of subtraction."],[["z"],"z","A single operand needs no frame."]],
 quiz:["What is ab/ in infix?","(a/b)","(b/a)","(ab/)","The final operator takes a as its left value and b as its right."]
},{
 ...parts,...postfix,at:[11,13],
 task:"Convert valid postfix text into prefix, using lowercase letters and the actions + - * /. Move each action before its two complete groups.",
 story:["The conductor’s new train","Kit collects letter coaches in the yard. Each operator is a locomotive. Pip places it in front of two waiting sections, keeping the older section first.","coach","s","train"],
 plan:["Read left to right and push letter coaches.","For each engine, take the right section first and the left one second.","Place the engine before the left and right sections. Push this whole train as one piece."],
 trap:"Moving only the last operator misses the smaller operations inside. Build every group when its operator appears.",
 code:convert(false,'c + left + right'),
 tests:[[["ab-c/"],"/-abc","The left part is -ab and the right part is c."],[["xy+"],"+xy","The engine moves ahead of x and y."]],
 quiz:["Which symbol is first for abc*+ in prefix?","+","*","a","The final plus in postfix combines all the earlier parts."]
}];
