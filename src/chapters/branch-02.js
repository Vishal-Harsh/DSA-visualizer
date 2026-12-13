'use strict';
const {branch}=require('../../compiler/branch.js');
const sum=(count)=>branch(count?7:6,count?'Count the nonempty subsequences with sum k. Two choices at different positions count separately.':'Does any subsequence add up to k? You may leave out numbers, but keep the original order.',
 count?['The ticket prize draw','Kit picks or skips each numbered ticket. Pip gives one star to every selection whose numbers reach the prize total, even if two tickets look alike.','ticket','a','ticket']:
 ['The exact coin pouch','Kit tries paying with the next coin. If that route fails, Pip puts it back and tries the remaining coins without it. Stop on the first exact payment.','coin','a','coin'],
 ['Keep the next index and the amount still needed.','At zero remaining, this path is a success. If we run out or go below zero, it fails.',
 count?'Add the counts from taking this item and skipping it.':'Try taking the number. If that fails, try skipping it.'],
 'All inputs here are positive. With zeros or negative values, stopping early could miss a solution.',
 'Recomputing each complete selection from scratch takes O(n × 2ⁿ) time. Carry the remaining sum and cut off overshoots. Storing answers by index and remaining sum can reduce the work to O(nk) time with O(nk) memory when k is small.',
 'O(2ⁿ) worst case. Each of n positions branches into two choices.','O(n). At most n choices wait on the current path.',
 `static ${count?'int':'boolean'} solve(int[] a, int k) {
    return visit(a, 0, k);
}

static ${count?'int':'boolean'} visit(int[] a, int i, int left) {
    if (left == 0) {
        return ${count?'1':'true'}; // Exact total.
    }
    if (left < 0 || i == a.length) {
        return ${count?'0':'false'};
    }
    ${count?'int':'boolean'} take = visit(a, i + 1, left - a[i]);
    return take ${count?'+':'||'} visit(a, i + 1, left);
}`,
 count?[[[[1,1,2],2],2,'Choose both ones or the two.'],[[[3,3],3],2,'Either ticket works.'],[[[4],1],0,'The only number is too large.']]:
 [[[[3,9,2],5],true,'Pick 3 and 2, skipping 9.'],[[[6,2],7],false,'Neither single coin nor the pair gives 7.']],
 count?['Why add the two results?','The two groups are disjoint','Only one path can work','All digits are equal','Selections containing this position cannot be in the group that skips it.']:
 ['Can we stop after the first successful branch?','Yes','Only on a sorted list','Never','One example proves existence.'],
 'Enter 1 to 6 numbers and a target, all from 1 to 20.',([a,k])=>a.length>0&&a.length<=6&&[...a,k].every(x=>x>=1&&x<=20));
module.exports=[
branch(4,'Reverse a stack in place using only recursive calls and stack operations. Enter the plates from bottom to top. The input and output adapters just load and read the stack.',
 ['Plate tower flip','Kit lifts the top plate. Pip reverses the smaller tower. Kit slides the saved plate underneath by lifting and replacing the others one at a time.','plate','stack','plate'],
 ['Pop the top plate and hold it while reversing the rest.','To place it underneath, lift plates until the tower is empty.','Push the saved plate and return each lifted plate in order.'],
 'Pushing the saved plate immediately puts it back on top. Use a second recursive method to reach the bottom.',
 'A spare stack would reverse the plates in O(n) time but violates this exercise’s rules. The call stack remembers them instead.',
 'O(n²). Bottom insertions visit 0, then 1, up to n − 1 other plates.','O(n) for paused calls. The actual reverse method uses no second stack or array.',
 `static Object[] solve(int[] a) {
    Stack<Integer> stack = new Stack<>();
    load(stack, a, 0); // Set up the classroom example.
    reverse(stack);
    return stack.toArray();
}

static void reverse(Stack<Integer> stack) {
    if (stack.isEmpty()) {
        return;
    }
    int plate = stack.pop();
    reverse(stack);
    bottom(stack, plate);
}

static void bottom(Stack<Integer> stack, int plate) {
    if (stack.isEmpty()) {
        stack.push(plate);
        return;
    }
    int saved = stack.pop();
    bottom(stack, plate);
    stack.push(saved);
}

static void load(Stack<Integer> stack, int[] a, int i) {
    if (i < a.length) {
        stack.push(a[i]);
        load(stack, a, i + 1);
    }
}`,
 [[[[3,1,5]],[5,1,3],'The old top 5 becomes the bottom.'],[[[2]],[2],'A lone plate stays where it was.']],
 ['Which plate should end up on the bottom?','The old top','The heaviest plate','The old bottom','Reversal exchanges the roles of the two ends.'],
 'Use 1 to 6 plate numbers from −99 to 99.',([a])=>a.length>0&&a.length<=6&&a.every(v=>Math.abs(v)<=99),{visuals:{stack:'stack'}}),
branch(5,'A subsequence keeps some letters in their original order. List every choice of positions, including the empty choice.',
 ['Letter flag rehearsal','Kit holds up or lowers each letter flag in turn. Pip copies the visible message before they try the next arrangement.','flag','word','flag'],
 ['Start with an empty message and the first flag.','Make one call keeping that letter and one skipping it.','At the end save the message, even when it is empty.'],
 'Picking positions in a new order would make a different kind of problem.',
 'Trying permutations would change the order. Two branches per flag match the allowed choices exactly.',
 'O(n × 2ⁿ) because there are 2ⁿ choices of at most n letters.','O(n²) for the strings held across n waiting calls in the worst case, plus output.',
 `static String[] solve(String word) {
    ArrayList<String> out = new ArrayList<>();
    visit(word, 0, "", out);
    return out.toArray(new String[0]);
}

static void visit(String word, int i, String path, ArrayList<String> out) {
    if (i == word.length()) {
        out.add(path); // Record one message.
        return;
    }
    visit(word, i + 1, path + word.charAt(i), out);
    visit(word, i + 1, path, out);
}`,
 [[['ab'],['ab','a','b',''],'Both, first only, second only, or neither.'],[[''],[''],'An empty line has exactly one choice.']],
 ['Can ba be made from ab this way?','No','Yes','Only by skipping a','A choice cannot rearrange letters.'],
 'Use up to 5 lowercase letters.',([s])=>/^[a-z]{0,5}$/.test(s),{restricted:true}),
sum(false),sum(true),
branch(8,'List all length n strings of zeros and ones without adjacent ones, in dictionary order.',
 ['Lights along a runway','Kit installs lights in a row. Pip tries a dark bulb first and adds a bright one only if the previous bulb is dark.','bulb','s','lamp'],
 ['Start with an empty string.','Always try adding 0 first. Add 1 only at the beginning or after 0.','Save each string at the requested length.'],
 'Starting with 1 would give a different order. Trying both symbols after 1 creates 11.',
 'Generating all 2ⁿ strings and rejecting the bad ones wastes whole branches. Block the second 1 immediately.',
 'O(n × F) where F is the number of valid strings. Each completed string is n symbols long and valid paths grow like Fibonacci numbers.','O(n²) worst case for the growing strings in the active calls, beyond the answers.',
 `static String[] solve(int n) {
    ArrayList<String> out = new ArrayList<>();
    light(n, "", out);
    return out.toArray(new String[0]);
}

static void light(int n, String s, ArrayList<String> out) {
    if (s.length() == n) {
        out.add(s);
        return;
    }
    light(n, s + "0", out);
    if (s.isEmpty() || s.charAt(s.length() - 1) == '0') {
        light(n, s + "1", out);
    }
}`,
 [[[3],['000','001','010','100','101'],'011, 110 and 111 each contain adjacent ones.'],[[1],['0','1'],'One bulb cannot be adjacent to another.']],
 ['What may come after 1?','Only 0','Only 1','Either','A second 1 would be next to it.'],
 'Choose n from 1 to 6.',([n])=>n>=1&&n<=6)
];
