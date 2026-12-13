'use strict';
const area=`static int area(int[] height) {
    Stack<Integer> pending = new Stack<>();
    int best = 0;
    for (int right = 0; right <= height.length; right++) {
        while (!pending.empty() && (right == height.length || height[pending.peek()] >= height[right])) {
            int mid = pending.pop(); // This height has found its right edge.
            int left = pending.empty() ? -1 : pending.peek();
            int width = right - left - 1;
            best = Math.max(best, height[mid] * width);
        }
        if (right < height.length) {
            pending.push(right);
        }
    }
    return best;
}`;
module.exports=[{
 at:[11,24],visuals:{pending:'stack'},
 task:"Bars stand next to each other, each one unit wide. Return the largest rectangular area that fits entirely inside the bars.",
 story:["The billboard workshop","Kit tries hanging a rectangular sign beneath a skyline of posts. Pip stacks posts by increasing height. A shorter post tells Kit exactly where a taller sign must stop.","post","height","house"],
 plan:["Keep a stack of positions with increasing heights.","When a shorter or equal bar arrives, pop taller or equal positions. For each, the new stack top gives the closest shorter bar on the left.","Multiply height by the width between the boundaries. At the end finish every remaining position and keep the largest area."],
 term:["Histogram","A row of bars whose heights show values."],
 trap:"The two boundary bars lie outside the rectangle. Width is right minus left minus one.",
 approaches:["Trying every pair of ends while remembering the lowest bar takes O(n²) time. The stack finds each useful width when the first blocking bar arrives."],
 time:"O(n). Each bar is pushed and popped once.",space:"O(n). A steadily increasing skyline keeps all positions waiting.",
 code:`static int solve(int[] height) {
    return area(height);
}
${area}`,
 tests:[[[[2,4,5,1]],8,"The middle two posts support a sign of height 4 and width 2."],[[[3,3,3]],9,"Equal posts allow a sign across all three."],[[[0]],0,"No positive height fits."]],
 limits:"Use 1 to 10 heights from 0 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=0&&x<=99),
 quiz:["If the blocking positions are 1 and 5, how many bars fit between?","3","4","5","The included positions are 2, 3 and 4."]
},{
 at:[11,25],visuals:{pending:'stack'},
 task:"Find the area of the largest rectangle of only ones inside a grid of zeros and ones. Sides must follow the rows and columns.",
 story:["A patch of green tiles","Kit adds one floor row at a time. Pip stacks a green tile onto each column for a 1 and clears it for a 0. Kit finds the biggest unbroken green rug ending on this row.","tile","a","tile"],
 plan:["Remember the number of consecutive ones ending at each column on this row. Zero resets that height.","Treat those counts as bars. Keep increasing bar positions on a stack. Pop a bar at its next shorter or equal neighbour to measure its available width.","Compare the best area across all rows. Every rectangle ends on some row."],
 term:["Area","Width multiplied by height. For a grid it counts the cells covered."],
 trap:"Clear a column at a zero. Keeping the old height would let a rectangle jump over a hole.",
 approaches:["Trying every pair of rows and columns gives many candidate rectangles. Row heights reuse the previous row, and the stack tests each limiting height once."],
 time:"O(rows × columns). Each row updates the heights once and pushes and pops each column once.",
 space:"O(columns). One height per column and one stack are reused.",
 code:`static int solve(int[][] a) {
    int[] height = new int[a[0].length];
    int best = 0;
    for (int r = 0; r < a.length; r++) {
        for (int c = 0; c < height.length; c++) {
            height[c] = a[r][c] == 0 ? 0 : height[c] + 1;
        }
        best = Math.max(best, area(height)); // Rectangles ending here.
    }
    return best;
}
${area}`,
 tests:[[[[[1,1,0],[1,1,1],[0,1,1]]],4,"Either two-by-two green corner gives area 4."],[[[[0,0]]],0,"There are no green tiles."]],
 limits:"Use a rectangular grid with 1 to 5 rows and columns containing only 0 or 1.",
 valid:([a])=>a.length>=1&&a.length<=5&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(x=>x===0||x===1)),
 quiz:["If the height was 3 and this cell is 0, what is its new height?","0","3","4","A zero breaks the vertical run of ones."]
},{
 at:[11,26],visuals:{days:'stack'},
 task:"For each day count consecutive days ending today whose prices are all no more than today’s. Include today.",
 story:["The market’s record board","Kit hangs the new daily price. Pip takes down older signs with equal or lower prices. The nearest taller sign marks the point beyond which today’s streak cannot reach.","price","a","coin"],
 plan:["Store day positions with decreasing prices.","Pop days priced no higher than today. The remaining top is the nearest earlier price strictly higher than today.","Subtract that day’s index from today’s index. Use −1 if none remains. Push today for future checks."],
 term:["Span","The length of the unbroken run up to and including today."],
 trap:"Equal prices count in the run. Stop only at a strictly higher one.",
 approaches:["Walking backwards separately for every day takes O(n²) time in a rising market. A removed price can never block a later day before today would, so its sign can stay down."],
 time:"O(n). Each day enters and leaves the stack at most once.",space:"O(n). Falling prices can leave all days on the stack.",
 code:`static int[] solve(int[] a) {
    Stack<Integer> days = new Stack<>();
    int[] span = new int[a.length];
    for (int i = 0; i < a.length; i++) {
        while (!days.empty() && a[days.peek()] <= a[i]) {
            days.pop();
        }
        int higher = days.empty() ? -1 : days.peek();
        span[i] = i - higher; // Today is included.
        days.push(i);
    }
    return span;
}`,
 tests:[[[[9,4,6,6,10]],[1,1,2,3,5],"The second 6 includes the earlier 6 and 4. The 10 includes every day."],[[[7,5,3]],[1,1,1],"Yesterday is always higher."]],
 limits:"Use 1 to 12 prices from 1 to 99.",valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>x>=1&&x<=99),
 quiz:["What span does the first day always have?","1","0","It depends on the price","Today counts and no earlier day exists."]
},{
 at:[11,27],
 task:"At a party, a celebrity is known by everyone else and knows nobody else. In grid a, a[i][j] is 1 when person i knows person j. Return the celebrity’s index or −1.",
 story:["A mystery guest at the party","Kit holds one guest’s invitation. When that guest recognises the next guest, Pip replaces the invitation. Otherwise the newcomer is ruled out. Kit checks the final name against the guest book.","invitation","a","letter"],
 plan:["Start with guest 0 as the possible celebrity.","Compare the current candidate with the next guest. If the candidate knows that guest, replace the candidate. Otherwise the guest cannot be known by everyone.","Check that the surviving candidate knows no other guest and every other guest knows the candidate."],
 term:["Elimination","Discarding an option after finding one fact that rules it out."],
 trap:"The last remaining candidate can still fail. Verify both directions, skipping the person’s own position.",
 approaches:["Checking every guest against every other guest costs O(n²) time. Each comparison can rule out one candidate, leaving only one full check."],
 time:"O(n) checks on the given grid. Each of the two scans visits at most n guests.",space:"O(1) beyond the input. One guest number and a position suffice.",
 code:`static int solve(int[][] a) {
    int candidate = 0;
    for (int i = 1; i < a.length; i++) {
        if (a[candidate][i] == 1) {
            candidate = i; // The old candidate knows someone.
        }
    }
    for (int i = 0; i < a.length; i++) {
        if (i == candidate) {
            continue;
        }
        if (a[candidate][i] == 1 || a[i][candidate] == 0) {
            return -1; // A required fact is missing.
        }
    }
    return candidate;
}`,
 tests:[[[[[0,1,0],[0,0,0],[1,1,0]]],1,"Guests 0 and 2 know guest 1, who knows neither."],[[[[0,1],[1,0]]],-1,"Both guests know someone."]],
 limits:"Use a square grid with 1 to 6 rows of zeros and ones. All diagonal entries must be zero.",
 valid:([a])=>a.length>=1&&a.length<=6&&a.every((r,i)=>r.length===a.length&&r[i]===0&&r.every(x=>x===0||x===1)),
 quiz:["If guest A knows guest B, who is ruled out immediately?","A","B","Both","A celebrity knows nobody else. Knowing B rules out A."]
}];
