'use strict';
const next={
 visuals:{possible:'stack'},
 time:"O(n). Each entry enters and leaves the stack at most once per pass.",space:"O(n). The stack may hold an entire decreasing row.",
 limits:"Use 1 to 10 numbers from 0 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=0&&x<=99)
};
const count={
 visuals:{pending:'stack'},
 limits:"Use 1 to 9 numbers from 1 to 99.",valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>x>=1&&x<=99),
 time:"O(n). Each position is pushed once and popped once per scan.",space:"O(n). The stack holds at most n waiting positions."
};
const totals=`static long total(int[] a, boolean high) {
    Stack<Integer> pending = new Stack<>();
    long sum = 0;
    for (int right = 0; right <= a.length; right++) {
        while (!pending.empty()) {
            int mid = pending.peek();
            if (right < a.length && (high ? a[mid] > a[right] : a[mid] < a[right])) {
                break;
            }
            pending.pop(); // Its span is complete.
            int left = pending.empty() ? -1 : pending.peek();
            long pieces = (long) (mid - left) * (right - mid);
            sum += pieces * a[mid];
        }
        if (right < a.length) {
            pending.push(right);
        }
    }
    return sum;
}`;
module.exports=[{
 ...next,at:[11,14],
 task:"For each number return the nearest larger value on its right. Write −1 when no larger value exists.",
 story:["Lookout towers on the coast","Kit walks backwards along the coast. Pip removes distant towers hidden by a closer tower of equal or greater height. The nearest taller tower is now visible at the top.","tower","a","house"],
 plan:["Start at the right edge with an empty stack.","Pop every value no larger than the current one. A closer value this tall hides it from future positions.","Read the top or −1 if empty, then push the current value."],
 term:["Monotonic stack","A stack kept in sorted order by removing entries that break that order."],
 trap:"Equal values do not qualify. Remove ties too.",
 approaches:["Searching right from every tower may revisit almost the whole row each time, costing O(n²). A stack forgets permanently hidden towers."],
 code:`static int[] solve(int[] a) {
    Stack<Integer> possible = new Stack<>();
    int[] answer = new int[a.length];
    for (int i = a.length - 1; i >= 0; i--) {
        while (!possible.empty() && possible.peek() <= a[i]) {
            possible.pop(); // A closer tower hides this one.
        }
        answer[i] = possible.empty() ? -1 : possible.peek();
        possible.push(a[i]);
    }
    return answer;
}`,
 tests:[[[[2,5,3,7]],[5,7,7,-1],"The 2 sees 5 before 7."],[[[4,4]],[-1,-1],"Tied heights are not larger."]],
 quiz:["For [2, 4, 9], what does 2 see?","4","9","−1","4 is the first larger value encountered."]
},{
 ...next,at:[11,15],
 task:"Around a circle, find the first strictly larger value clockwise from each spot. Return −1 if a full turn finds none.",
 story:["The round garden walk","Kit walks backwards twice around a circular garden. Pip keeps taller trees ready from the previous lap, so even the last tree can look past the entrance.","tree","a","tree"],
 plan:["Pretend there are two copies of the row and visit the positions backwards. Remainder gives the real position.","Pop values no taller than the current tree. Only the nearest taller candidate matters.","On the second backwards lap save each top or −1. Push the current tree for the next position."],
 term:["Circular indexing","After the last index comes index 0 again. Taking a remainder by the length wraps positions."],
 trap:"Do not let a tree match its own copy. Pop all equal heights.",
 approaches:["Trying a complete lap from every tree takes O(n²) time. Two passes with one stack make every wrap available together."],
 code:`static int[] solve(int[] a) {
    int n = a.length;
    int[] answer = new int[n];
    Stack<Integer> possible = new Stack<>();
    for (int step = 2 * n - 1; step >= 0; step--) {
        int i = step % n; // Wrap around the garden.
        while (!possible.empty() && possible.peek() <= a[i]) {
            possible.pop();
        }
        if (step < n) {
            answer[i] = possible.empty() ? -1 : possible.peek();
        }
        possible.push(a[i]);
    }
    return answer;
}`,
 tests:[[[[6,1,3]],[-1,3,6],"The final 3 sees 6 across the entrance."],[[[5]],[-1],"Coming back to oneself is a tie."]],
 quiz:["In a row of length 4, what is wrapped position 6?","2","3","0","6 divided by 4 leaves 2."]
},{
 at:[11,16],visuals:{kept:'stack'},
 task:"Positive asteroids move right, negative ones left, all equally fast. A collision removes the smaller size or both on a tie. Return the survivors in order.",
 story:["The asteroid observatory","Kit guides rocks past a telescope. When a left-moving rock arrives, Pip compares it with the most recent right-moving survivor. A bigger incoming rock keeps flying towards the next survivor.","rock","a","ball"],
 plan:["Keep the survivors so far on a stack.","Only a positive top and a negative arrival can meet. Pop smaller tops until this arrival loses, ties, or can move freely.","Save an arrival only if it survives. Read the stack from bottom to top."],
 term:["Absolute value","The size without the sign. The size of −7 is 7."],
 trap:"A negative followed by a positive moves apart. Opposite signs alone do not guarantee a collision.",
 approaches:["Repeatedly scanning the row after each collision can take O(n²) time. A stack exposes the next possible collision directly."],
 time:"O(n). Each collision destroys at least one rock and each rock can be destroyed once.",space:"O(n). All rocks might survive.",
 code:`static int[] solve(int[] a) {
    Stack<Integer> kept = new Stack<>();
    for (int i = 0; i < a.length; i++) {
        int rock = a[i];
        boolean alive = true;
        while (alive && rock < 0 && !kept.empty() && kept.peek() > 0) {
            int top = kept.peek();
            if (top <= -rock) {
                kept.pop();
            }
            if (top >= -rock) {
                alive = false; // Equal sizes destroy both.
            }
        }
        if (alive) {
            kept.push(rock);
        }
    }
    int[] answer = new int[kept.size()];
    for (int i = answer.length - 1; i >= 0; i--) {
        answer[i] = kept.pop();
    }
    return answer;
}`,
 tests:[[[[3,4,-6,2]],[-6,2],"The −6 survives both collisions and moves away from 2."],[[[5,-5]],[],"Equal rocks both disappear."]],
 limits:"Use 2 to 10 nonzero numbers from −99 to 99.",
 valid:([a])=>a.length>=2&&a.length<=10&&a.every(x=>x!==0&&Math.abs(x)<=99),
 quiz:["Do −4 and 7 meet in that order?","No, they move apart.","Yes, 7 wins.","Yes, −4 wins.","The left rock travels left and the right rock travels right."]
},{
 ...count,at:[11,17],
 task:"Add together the smallest values of all nonempty continuous pieces. Return the remainder after division by 1,000,000,007.",
 story:["The lowest bridge toll","Kit offers each journey the cheapest toll on its route. Pip marks the spans where one toll wins and counts all possible starts and finishes before paying it out in one batch.","toll","a","coin"],
 plan:["Keep positions of increasing tolls. A new lower or equal toll ends the winning span for the top position.","After popping mid, its left boundary is the previous strictly smaller toll or −1. The new right boundary is the first smaller or equal toll or the end.","Multiply the choices of starts and ends by the toll. Flush remaining positions at the end. Take the remainder of the sum."],
 term:["Contribution","The amount one entry adds to the whole answer across all pieces that choose it."],
 trap:"Break ties on only one side. Here the rightmost equal minimum wins each piece once.",
 approaches:["Extending every start while remembering its minimum takes O(n²) time. Count how many pieces each minimum owns instead."],
 code:`static int solve(int[] a) {
    long sum = total(a, false); // Count the low values.
    return (int) (sum % 1000000007);
}
${totals}`,
 tests:[[[[3,1,2]],9,"The three singletons add to 6. Each longer piece adds 1."],[[[2,2]],6,"Three pieces each contribute exactly one 2."]],
 quiz:["With 2 valid starts and 3 valid ends, how many pieces choose this toll?","6","5","3","Each start pairs independently with every end."]
},{
 ...count,at:[11,18],
 task:"For every continuous nonempty piece, find its maximum minus its minimum. Add all these differences.",
 story:["The temperature gap festival","Kit reads a line of daily temperatures. Pip gives each warmest day a red flag and each coldest day a blue one for every period it wins. They subtract the blue total from the red total.","temperature","a","flag"],
 plan:["Add the maximum contributions for all pieces. A decreasing stack holds possible winners until a greater or equal day appears.","Repeat for minima with an increasing stack. Each popped index wins the number of possible starts times possible ends between its two boundaries.","Subtract total minima from total maxima. Equal values go to the rightmost winner."],
 term:["Range","The difference between the largest and smallest values in one piece."],
 trap:"Single days have range zero. Use a long for the totals because many larger pieces can add up.",
 approaches:["Tracking a running minimum and maximum for each start takes O(n²) time. Two contribution scans avoid visiting every piece."],
 code:`static long solve(int[] a) {
    long highs = total(a, true);
    long lows = total(a, false);
    return highs - lows;
}
${totals}`,
 tests:[[[[1,4,2]],8,"The two pairs have ranges 3 and 2. The whole row adds 3."],[[[-2,-2]],0,"Every piece has equal extrema."]],
 limits:"Use 1 to 9 numbers from −99 to 99.",valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>Math.abs(x)<=99),
 quiz:["What is the range of [−3, 2]?","5","−1","2","The largest is 2 and the smallest is −3, so subtracting gives 5."]
}];
