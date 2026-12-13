'use strict';
module.exports=[{
 at:[11,19],visuals:{kept:'stack'},bounds:{kept:[0,'size']},
 task:"Delete exactly k digits from a nonnegative number without rearranging the remaining digits. Return the smallest possible number as text, removing leading zeros. Use 0 if nothing remains.",
 story:["The ticket price eraser","Kit lays digit tiles on a counter. When a smaller digit arrives, Pip erases larger tiles immediately before it while erasers remain. Any spare erasers trim the tail.","digit","s","tile"],
 plan:["Read digits left to right. While a smaller digit could replace a larger last digit, delete that last digit if the budget permits.","Keep the new digit. If deletions remain after scanning, remove that many from the end.","Skip leading zeros. Return 0 for an empty answer."],
 term:["Greedy deletion","Choosing the earliest useful deletion because a smaller earlier digit outweighs any later improvement."],
 trap:"Keep equal digits while scanning. Spending a deletion on a tie may leave a larger digit in front of a later small one.",
 approaches:["Trying every choice of deleted positions grows exponentially. Repeatedly scanning for the first drop costs O(nk). A stack keeps the place where the next drop can happen."],
 time:"O(n). Each digit enters and leaves the stack at most once.",space:"O(n). An array stores the kept digits.",
 code:`static String solve(String s, int k) {
    char[] kept = new char[s.length()];
    int size = 0;
    for (int i = 0; i < s.length(); i++) {
        char digit = s.charAt(i);
        while (k > 0 && size > 0 && kept[size - 1] > digit) {
            size--;
            k--;
        }
        kept[size++] = digit;
    }
    size -= k; // Trim any unused deletions from the back.
    int start = 0;
    while (start < size && kept[start] == '0') {
        start++;
    }
    if (start == size) {
        return "0";
    }
    return String.valueOf(kept).substring(start, size);
}`,
 tests:[[["14321",2],"121","Remove 4 and 3 as smaller digits arrive."],[["1020",1],"20","Removing 1 leaves 020."],[["8",1],"0","No digits survive."]],
 limits:"Use 1 to 14 digits with no leading zero except 0 itself. Choose k from 1 to the digit count.",
 valid:([s,k])=>/^(0|[1-9][0-9]{0,13})$/.test(s)&&k>=1&&k<=s.length,
 quiz:["Where should a spare deletion go in 1234?","At the last digit","At the first digit","At the second digit","Keeping the smallest early digits gives 123."]
},{
 at:[11,20],visuals:{possible:'stack'},
 task:"For each entry return the nearest strictly smaller value on its right. Use −1 if none exists.",
 story:["The smaller stepping stone","Kit searches for the next lower stone down the path. Walking backwards, Pip removes distant stones from the candidate pile whenever a closer stone is just as low or lower.","stone","a","island"],
 plan:["Start at the right end with an empty stack.","Remove candidates greater than or equal to the current value. Those candidates will be hidden by this closer, lower value.","Save the top remaining value or −1. Push this entry for earlier positions."],
 term:["Candidate","A value that might become an answer for an earlier position."],
 trap:"Keep the nearest smaller value. The smallest value of the entire remaining row may be much farther away.",
 approaches:["A separate search from every position can take O(n²) time. The stack removes candidates once they can never win."],
 time:"O(n). Every value is pushed once and popped at most once.",space:"O(n). All positions may remain candidates.",
 code:`static int[] solve(int[] a) {
    Stack<Integer> possible = new Stack<>();
    int[] answer = new int[a.length];
    for (int i = a.length - 1; i >= 0; i--) {
        while (!possible.empty() && possible.peek() >= a[i]) {
            possible.pop();
        }
        answer[i] = possible.empty() ? -1 : possible.peek();
        possible.push(a[i]); // New closest candidate.
    }
    return answer;
}`,
 tests:[[[[7,9,5,2]],[5,5,2,-1],"The first smaller value after 7 is 5, even though 2 is lower."],[[[3,3]],[-1,-1],"Ties do not count."]],
 limits:"Use 1 to 10 numbers from −99 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99),
 quiz:["Before answering for 6, what happens to a top candidate of 6?","Remove it","Return it","Add both values","Equal values fail a strictly smaller test."]
},{
 at:[11,21],visuals:{pile:'stack',mins:'stack'},bounds:{pile:[0,'size'],mins:[0,'size']},
 task:"Build a stack with constant-time push, pop, top and getMin. Top reads the latest item and getMin reads the smallest. Push and pop give null.",
 story:["A tower of price labels","Kit stacks gifts. Alongside each new gift Pip posts a tiny label showing the lowest price anywhere up to that level. Lifting off a gift reveals the old label again.","gift","pile","box"],
 plan:["Keep one pile of values and one matching pile of minima.","On push record the smaller of the new value and the old minimum. Pop shortens both piles.","Read the highest slot of the requested pile for top or getMin."],
 term:["Running minimum","The smallest value from the bottom through one level."],
 trap:"A single saved minimum cannot recover the previous one after a pop. Keep a record for each level, including ties.",
 approaches:["Searching the stack for every getMin takes O(n) time. A second minimum record at each level makes every query immediate."],
 time:"O(1) per operation after reserving storage. A batch of n operations takes O(n).",space:"O(n). The values and their matching minimum records each use one row.",
 code:`static Object[] solve(String[] ops, int[][] nums) {
    Object[] answer = new Object[ops.length];
    int[] pile = new int[ops.length];
    int[] mins = new int[ops.length];
    int size = 0;
    for (int i = 0; i < ops.length; i++) {
        if (ops[i].equals("push")) {
            int x = nums[i][0];
            pile[size] = x;
            mins[size] = size == 0 ? x : Math.min(x, mins[size - 1]);
            size++;
        } else if (ops[i].equals("pop")) {
            size--; // Drop both top records.
        } else if (ops[i].equals("top")) {
            answer[i] = pile[size - 1];
        } else {
            answer[i] = mins[size - 1];
        }
    }
    return answer;
}`,
 tests:[[[["push","push","getMin","pop","top","getMin"],[[8],[3],[],[],[],[]]],[null,null,3,null,8,8],"Removing 3 restores the previous minimum 8."],[[["push","push","pop","getMin"],[[5],[5],[],[]]],[null,null,null,5],"A second copy of 5 survives."]],
 limits:"Use 1 to 12 commands push, pop, top or getMin. Pair push with [value] from −99 to 99 and all others with []. Only push may be used on an empty pile.",
 valid:([ops,nums])=>{let n=0;return ops.length>=1&&ops.length<=12&&ops.length===nums.length&&ops.every((x,i)=>x==='push'?nums[i].length===1&&Math.abs(nums[i][0])<=99&&++n>0:nums[i].length===0&&n>0&&(x==='top'||x==='getMin'||(x==='pop'&&--n>=0)))},
 quiz:["For the pile [4, 2, 8], what are top and getMin?","8 and 2","2 and 8","4 and 2","The latest value is 8 while the smallest is 2."]
},{
 at:[11,22],visuals:{line:'deque'},
 task:"A window of k adjacent numbers slides one position right at a time. Return its largest number after every full window.",
 story:["The moving camera","Kit pans a camera across a row of towers. Pip keeps visible candidates in a two-ended line. Old towers leave at the front and a new tall tower hides shorter ones at the back.","tower","a","house"],
 plan:["Store positions so the front can expire once it leaves the window.","Before adding a new position, remove shorter or equal towers at the back. The new one lasts longer and is at least as tall.","Insert at the back. When k entries have arrived, the front gives the answer."],
 term:["Deque","A double-ended queue. We can add or remove at either end."],
 trap:"Save indices instead of just heights. Equal heights at different positions leave at different times.",
 approaches:["Checking every window from scratch takes O(nk) time. A heap can manage candidates in logarithmic time. Keeping only useful positions in order gives linear time."],
 time:"O(n). Each position enters once and leaves at most once.",space:"O(k) for at most k candidates, plus the output.",
 code:`static int[] solve(int[] a, int k) {
    Deque<Integer> line = new ArrayDeque<>();
    int[] answer = new int[a.length - k + 1];
    for (int i = 0; i < a.length; i++) {
        if (!line.isEmpty() && line.peekFirst() <= i - k) {
            line.removeFirst(); // Outside the camera.
        }
        while (!line.isEmpty() && a[line.peekLast()] <= a[i]) {
            line.removeLast();
        }
        line.addLast(i);
        if (i >= k - 1) {
            answer[i - k + 1] = a[line.peekFirst()];
        }
    }
    return answer;
}`,
 tests:[[[[5,2,4,1,6],3],[5,4,6],"After 5 expires the window [2, 4, 1] is led by 4."],[[[4,1],1],[4,1],"A one-cell window returns each value."]],
 limits:"Use 1 to 12 numbers from −99 to 99 and k from 1 to the row length.",
 valid:([a,k])=>a.length>=1&&a.length<=12&&a.every(x=>Math.abs(x)<=99)&&k>=1&&k<=a.length,
 quiz:["Which end holds the largest live tower?","Front","Back","Neither","The queue keeps heights decreasing from front to back."]
},{
 at:[11,23],
 task:"Each bar has width one and a nonnegative height. Find how many units of rainwater can stay between the bars.",
 story:["A rainy rooftop rescue","Kit measures walls from the left while Pip measures from the right. They fill a dip only on the side with the lower known wall, because the opposite wall is already high enough.","wall","a","house"],
 plan:["Place a marker at each end. Remember the tallest wall seen on each side.","Move from the side with the lower known wall. Update that wall if the next bar is higher.","Add the difference between the updated wall and this bar. Move inward until every bar has been visited."],
 term:["Water level","At a bar, the lower of the tallest walls to its left and right limits the water."],
 trap:"A tall wall on just one side does not hold water. The lower side determines the safe fill.",
 approaches:["Searching left and right from every bar costs O(n²) time. Saving maximum heights per position gives O(n) time and O(n) space. Moving the lower side keeps only two heights."],
 time:"O(n). Every bar is processed by one of the two markers.",space:"O(1). Two positions, two heights and the total are enough.",
 code:`static long solve(int[] a) {
    int left = 0;
    int right = a.length - 1;
    int west = 0;
    int east = 0;
    long water = 0;
    while (left <= right) {
        if (west <= east) {
            west = Math.max(west, a[left]);
            water += west - a[left];
            left++;
        } else {
            east = Math.max(east, a[right]);
            water += east - a[right];
            right--;
        }
    }
    return water;
}`,
 tests:[[[[3,0,2,0,4]],7,"The three dips hold 3, 1 and 3 units."],[[[1,2,3]],0,"The slope has no enclosed dip."]],
 limits:"Use 1 to 12 heights from 0 to 99.",valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>x>=0&&x<=99),
 quiz:["How much water sits above the middle of [4, 1, 3]?","2","3","1","The lower wall sets level 3. The middle bar already occupies 1 unit."]
}];
