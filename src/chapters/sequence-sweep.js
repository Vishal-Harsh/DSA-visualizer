'use strict';
const row={
  limits:"Enter 1 to 10 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)
};
module.exports=[{

  at:[2,11],
  task:"Find the number that appears more than half the time. This problem promises there is one.",
  story:["The school mascot vote","Kit puts the first ballot on a pile. A matching vote joins the pile. Pip pairs a different vote with a vote from the pile and removes both. A fresh pile can start when the old one runs out.","ballot","a","letter"],
  plan:["Start with a count of zero. When it is zero, choose the current number as a possible winner.","Add one to the count for a match. Subtract one for a different number, cancelling a pair of different votes.","Return the remaining candidate. Removing unlike pairs cannot erase a number that outnumbers all the others together."],
  term:["Candidate","A possible answer that may change as more values arrive."],
  trap:"The remaining count is a balance, not the total votes. If a winner is not guaranteed, count that candidate again and check it beats half.",
  approaches:["Count matches for each value by scanning the whole row, taking O(n²) time.","A table of counts takes O(n) expected time and O(n) space. Boyer–Moore voting cancels pairs to keep only one candidate."],
  time:"O(n). Each vote either joins the pile or cancels a vote in a single scan.",
  space:"O(1). A candidate, a balance and a position replace the physical pile.",
  code:`static int solve(int[] a) {
    int candidate = a[0];
    int balance = 0;
    for (int i = 0; i < a.length; i++) {
        if (balance == 0) {
            candidate = a[i]; // Start a fresh pile.
        }
        if (a[i] == candidate) {
            balance++;
        } else {
            balance--; // Cancel two different votes.
        }
    }
    return candidate;
}`,
  tests:[[[[4,2,2,5,2]],2,"The first two votes cancel, as do the next two, leaving 2."],[[[6]],6,"A single vote beats half of one."],[[[-2,3,-2,-2]],-2,"Three of the four votes are for −2."]],
  limits:"Use 1 to 10 numbers from −99 to 99. One number must occupy more than half the row.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)&&a.some(x=>a.filter(y=>y===x).length*2>a.length),
  quiz:["Why can one unlike pair disappear safely?","It removes at most one majority vote.","It always removes two minority votes.","The last entry always wins.","The majority starts ahead of all other votes combined. Losing one on each side preserves that lead."]
},{
  ...row, at:[2,12],
  task:"Return every number strictly larger than all numbers to its right. Keep their original order. Always include the last number.",
  story:["Sunset on Skyline Street","The sun sets on the right. Kit walks from the last rooftop towards the first. Pip marks a roof only when it rises above every roof already passed, so it can see the sunset.","rooftop","a","house"],
  plan:["The rightmost roof always sees the sun. Save it as the current record.","Walk left. Keep a roof only when it beats that record, then update the record.","These records arrived backwards, so reverse their order when writing the answer."],
  term:["Leader","An entry strictly greater than every later entry."],
  trap:"An equally tall roof blocks the view. Use greater than, because an equal height does not beat the record.",
  approaches:["Check all later entries for each roof, taking O(n²) time in a descending row. The highest roof to the right tells us everything needed in one comparison."],
  time:"O(n). A backward scan and a copy of at most n leaders each take linear time.",
  space:"O(n). A temporary row may hold all the leaders before they are copied into the answer.",
  code:`static int[] solve(int[] a) {
    int[] seen = new int[a.length];
    int used = 0;
    for (int i = a.length - 1; i >= 0; i--) {
        if (used == 0 || a[i] > seen[used - 1]) {
            seen[used] = a[i]; // New highest roof so far.
            used++;
        }
    }
    int[] answer = new int[used];
    for (int j = 0; j < used; j++) {
        answer[j] = seen[used - 1 - j]; // Restore street order.
    }
    return answer;
}`,
  tests:[[[[7,4,6,1,3]],[7,6,3],"The 6 blocks 4 and the 3 blocks 1."],[[[5,5]],[5],"Only the rightmost 5 has a clear view."],[[[-2,-4,-7]],[-2,-4,-7],"Every value is greater than everything to its right."]],
  quiz:["Why does the last roof always qualify?","There is nothing to its right.","It is the maximum.","It must be positive.","No later roof is available to block it."]
},{
  at:[2,13],
  task:"Rearrange equal counts of positive and negative numbers so signs alternate, starting positive. Keep each sign’s original order. There are no zeros.",
  story:["The two-colour dance floor","Kit assigns sunny dancers to seats 0, 2, 4 and onward by twos. Pip sends moonlit dancers to seats 1, 3, 5 in their arrival order. Each pair is ready for the opening dance.","dancer","a","star"],
  plan:["Reserve even positions for positive numbers and odd ones for negatives.","Read left to right. Put each number in its sign’s next position, then move that position ahead by two.","Return the new row. Equal counts mean both sets of positions fill exactly."],
  term:["Even index","A position divisible by two. Position 0 counts as even."],
  trap:"Sorting by value changes the order within a sign. Preserve arrivals by scanning once from the front.",
  approaches:["Search ahead for the required sign and shift the intervening entries. This can take O(n²) time.","Splitting positives and negatives into separate lists and weaving them together takes O(n) time. Writing straight to the destination skips both spare lists."],
  time:"O(n). Each of n numbers goes directly into one seat.",
  space:"O(n) for the returned row. Only a fixed number of positions are needed besides the answer.",
  code:`static int[] solve(int[] a) {
    int[] seats = new int[a.length];
    int positive = 0;
    int negative = 1;
    for (int i = 0; i < a.length; i++) {
        if (a[i] > 0) {
            seats[positive] = a[i];
            positive += 2; // Next even seat.
        } else {
            seats[negative] = a[i];
            negative += 2; // Next odd seat.
        }
    }
    return seats;
}`,
  tests:[[[[-2,4,3,-5,-1,7]],[4,-2,3,-5,7,-1],"Positives stay in order 4, 3, 7 and negatives stay −2, −5, −1."],[[[-4,2]],[2,-4],"A single pair still starts positive."]],
  limits:"Use 2 to 10 numbers from −99 to 99. Include equally many positives and negatives, with no zero.",
  valid:([a])=>a.length>=2&&a.length<=10&&a.every(x=>x!==0&&Math.abs(x)<=99)&&a.filter(x=>x>0).length*2===a.length,
  quiz:["Where does the third negative number go?","Index 5","Index 3","Index 6","The first three negative seats are 1, 3 and 5."]
},{
  at:[2,14],
  task:"Read a rectangular grid clockwise in a spiral starting at the top left. Return a row containing each cell exactly once.",
  story:["The spiral tile hunt","Kit follows a trail of tiles across the top, down the right, back along the bottom and up the left. Pip rolls the fence inward after each side, leaving a smaller trail inside.","tile","a","tile"],
  plan:["Mark the top, bottom, left and right edges still unread.","Read the top edge to the right and move it down. Read the right edge downwards and move it left.","If rows remain, read the bottom backwards and move it up. If columns remain, read the left upwards and move it right. Repeat while a rectangle remains."],
  term:["Boundary","The first or last row or column of the part still to visit."],
  trap:"A final single row or column has no opposite side. Recheck the boundaries before walking back to avoid duplicates.",
  approaches:["A walk that marks each visited cell needs O(rows × columns) extra space for marks. Shrinking four edges records the entire unvisited rectangle with four numbers."],
  time:"O(rows × columns). Each cell joins the answer exactly once.",
  space:"O(1) beyond the returned row. The answer itself contains rows × columns values.",
  code:`static int[] solve(int[][] a) {
    int top = 0;
    int bottom = a.length - 1;
    int left = 0;
    int right = a[0].length - 1;
    int[] path = new int[a.length * a[0].length];
    int k = 0;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {
            path[k++] = a[top][c]; // Across the top.
        }
        top++;
        for (int r = top; r <= bottom; r++) {
            path[k++] = a[r][right]; // Down the right.
        }
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) {
                path[k++] = a[bottom][c]; // Back along the bottom.
            }
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) {
                path[k++] = a[r][left]; // Up the left.
            }
            left++;
        }
    }
    return path;
}`,
  tests:[[[[[1,2,3],[4,5,6],[7,8,9]]],[1,2,3,6,9,8,7,4,5],"The outside ring leaves only 5 inside."],[[[[9],[3],[5]]],[9,3,5],"One column leaves no return trip."],[[[[2,6,3]]],[2,6,3],"One row takes only the first walk."]],
  limits:"Enter a rectangle with 1 to 5 rows and 1 to 5 columns. Use whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=5&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(x=>Math.abs(x)<=99)),
  quiz:["When do we move the top boundary down?","Immediately after reading the top row","After reading every row","Only when the grid is square","The next downward walk must skip the top-right corner that was just read."]
}];
