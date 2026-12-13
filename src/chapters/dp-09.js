'use strict';
module.exports=[
{
  at:[16,9],task:"Start anywhere in the top row. Move down one row each time, staying in the same column or moving one column sideways. Find the least sum of visited values on reaching the last row.",
  story:["The falling snowflake","Kit guides a snowflake through rows of clouds. A breeze can send it one place sideways. At each cloud write the cheapest total from the three possible clouds above it.","cloud","a","star"],
  plan:["Copy the top costs because any starting cell is allowed.","For each next cell, add its cost to the smallest reachable cost directly above or diagonally above.","Replace the old row with the new one. The smallest total anywhere in the final row wins."],
  trap:"Never let a missing neighbour count as zero. That would allow a cheaper route from outside the grid.",
  term:["Path sum","The sum of all values touched, including both endpoints."],
  approaches:["Trying each path from c starts across r rows can take O(c × 3ʳ) time and O(r) call space. A full table takes O(r × c) time and space. Saving just two rows uses less memory."],
  time:"O(r × c) because each of r × c cells checks at most three neighbours.",space:"O(c) extra space for the previous and current rows.",
  code:`static int solve(int[][] a) {
    int n = a[0].length;
    int[] dp = Arrays.copyOf(a[0], n); // Start anywhere.
    for (int row = 1; row < a.length; row++) {
        int[] next = new int[n];
        for (int col = 0; col < n; col++) {
            int best = dp[col];
            if (col > 0) {
                best = Math.min(best, dp[col - 1]);
            }
            if (col + 1 < n) {
                best = Math.min(best, dp[col + 1]);
            }
            next[col] = best + a[row][col];
        }
        dp = next; // Move down a row.
    }
    int answer = dp[0];
    for (int col = 1; col < n; col++) {
        answer = Math.min(answer, dp[col]);
    }
    return answer;
}`,
  tests:[[[[[4,2,8],[1,7,5],[6,3,9]]],6,"Move from 2 to 1 to 3."],[[[[8,-4,6]]],-4,"A single row needs only its smallest value."]],
  limits:"Use 1 to 5 rows of equal length with 1 to 5 columns and values from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=5&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(v=>Math.abs(v)<=99)),
  quiz:["Which top cell can start a route?","Any top cell","Only the left one","Only the middle one","The starting column is free, so every top cost is valid."]
},
{
  at:[16,10],task:"A triangle begins with one number. Each next row has one more. From the top, move one row down to the same column or the next column. Find the least possible total to the bottom.",
  story:["The mountain toll gates","Kit checks the lowest mountain gates first. Each higher gate points to two gates below. Pip adds the cheaper remaining toll and writes the full downhill price on the higher gate.","gate","a","house"],
  plan:["The last row has no more moves. Copy its prices.","Work upwards. At each gate add its price to the cheaper of the two totals below it.","Move left to right so both values below are still available. The top price is the cheapest complete trip."],
  trap:"Updating right to left would overwrite the right child before its parent has read it.",
  term:["Bottom-up","Solve the smallest remaining journeys first, then combine their results."],
  approaches:["Trying both directions at every level takes O(2ⁿ) time and O(n) call space for n rows. A complete cost table takes O(n²) time and space. One row can hold the needed costs."],
  time:"O(n²) because n rows contain n × (n + 1) / 2 cells.",space:"O(n) extra space for one row as wide as the triangle’s base.",
  code:`static int solve(int[][] a) {
    int n = a.length;
    int[] dp = Arrays.copyOf(a[n - 1], n); // Base costs.
    for (int row = n - 2; row >= 0; row--) {
        for (int col = 0; col <= row; col++) {
            int below = Math.min(dp[col], dp[col + 1]);
            dp[col] = a[row][col] + below; // Best way down from here.
        }
    }
    return dp[0];
}`,
  tests:[[[[[2],[4,1],[8,3,5]]],6,"Visit 2, 1 and 3."],[[[[-7]]],-7,"The top is also the bottom."]],
  limits:"Use 1 to 6 rows of values from −99 to 99. Start with one value and add one position each row.",valid:([a])=>a.length>=1&&a.length<=6&&a.every((r,i)=>r.length===i+1&&r.every(v=>Math.abs(v)<=99)),
  quiz:["From column 2, which columns are available below?","2 and 3","1 and 2","Only 2","The choices are directly below and one place to the right."]
},
{
  at:[16,11],task:"Two robots start at opposite ends of the top row. Each moves down one row, shifting at most one column left or right. Collect the most cherries by the bottom. Count a shared cell just once.",
  story:["The twin cherry carts","Kit and Pip steer carts through an orchard. At every row, try the possible pairs of cart lanes. Pick a tree clean only once when both carts stop beside it.","tree","a","fruit"],
  plan:["Use a table indexed by both carts’ columns. Begin below the orchard with zero future cherries.","Work upwards. Count the fruit under both carts once per distinct tree. Try all legal next lane pairs and add their best future score.","Save the score for every pair, then move up. Read the top answer for columns 0 and the last column."],
  trap:"Solving each route alone can double-count a tree. The table must remember both carts together.",
  term:["Joint state","One table entry representing both positions on the same row."],
  approaches:["Trying all move pairs takes up to O(9ʳ) time and O(r) waiting calls over r rows. Saving each position pair per row costs O(r × c²) time and space for c columns. Only the next row’s scores are needed."],
  time:"O(r × c²) because each row has c² lane pairs, each checking at most nine moves.",space:"O(c²) for two tables of lane pairs.",
  code:`static int solve(int[][] a) {
    int n = a[0].length;
    int[][] dp = new int[n][n]; // Scores below this row.
    for (int row = a.length - 1; row >= 0; row--) {
        int[][] now = new int[n][n];
        for (int x = 0; x < n; x++) {
            for (int y = 0; y < n; y++) {
                int fruit = a[row][x];
                if (x != y) {
                    fruit += a[row][y]; // Different trees only.
                }
                int best = 0;
                for (int i = Math.max(0, x - 1); i <= Math.min(n - 1, x + 1); i++) {
                    for (int j = Math.max(0, y - 1); j <= Math.min(n - 1, y + 1); j++) {
                        best = Math.max(best, dp[i][j]); // Next pair of lanes.
                    }
                }
                now[x][y] = fruit + best;
            }
        }
        dp = now;
    }
    return dp[0][n - 1]; // Carts start at opposite ends.
}`,
  tests:[[[[[1,0,2],[2,5,1],[4,0,3]]],17,"Take 3 from the ends, then 7 from lanes 0 and 1, then 7 from the ends."],[[[[0,0,0],[0,9,0]]],9,"The middle tree is worth 9 even if both carts stop there."]],
  limits:"Use 2 to 4 equal rows with 2 or 3 columns of 0 to 99 cherries.",valid:([a])=>a.length>=2&&a.length<=4&&a[0].length>=2&&a[0].length<=3&&a.every(r=>r.length===a[0].length&&r.every(v=>v>=0&&v<=99)),
  quiz:["How many move pairs can two carts in middle lanes try?","9","6","3","Each cart has up to three choices, giving three times three pairs."]
},
{
  at:[16,12],task:"Count every square of ones in a grid of zeros and ones. Count different positions and sizes separately, including individual ones.",
  story:["The glowing dance floor","Kit lights up square dance floors. For every glowing corner, Pip measures how large a lit square can end there by checking the neighbours above, left and diagonally above-left.","tile","a","tile"],
  plan:["A zero ends no glowing square. A one can end a square of side 1.","Take the smallest saved side above, left and diagonally above-left. Add one to grow a square because all three regions must fit.","A largest side of s means sizes 1 through s all end here. Add s to the total for each corner."],
  trap:"Keeping only the maximum side misses smaller squares that finish at the same place.",
  term:["Submatrix","A rectangular group of consecutive rows and columns inside a larger grid."],
  approaches:["Trying every corner and size and reading all its cells takes O(r × c × min(r,c)³) time with constant extra space. Storing the largest side per cell takes O(r × c) time and space. One row and one diagonal value suffice."],
  time:"O(r × c) because each of r × c corners takes a fixed number of checks.",space:"O(c) extra space for one row with a zero border.",
  code:`static int solve(int[][] a) {
    int[] dp = new int[a[0].length + 1]; // Zero at the left edge.
    int total = 0;
    for (int row = 0; row < a.length; row++) {
        int diagonal = 0;
        for (int col = 1; col < dp.length; col++) {
            int above = dp[col];
            if (a[row][col - 1] == 0) {
                dp[col] = 0;
            } else {
                dp[col] = 1 + Math.min(diagonal, Math.min(above, dp[col - 1]));
            }
            total += dp[col]; // One square for each possible side.
            diagonal = above; // Keep the old value for the next corner.
        }
    }
    return total;
}`,
  tests:[[[[[1,1,0],[1,1,1]]],6,"Five single tiles and one square of side 2."],[[[[0]]],0,"An unlit tile makes no square."]],
  limits:"Use 1 to 6 equal rows with 1 to 6 columns of zeros and ones.",valid:([a])=>a.length>=1&&a.length<=6&&a[0].length>=1&&a[0].length<=6&&a.every(r=>r.length===a[0].length&&r.every(v=>v===0||v===1)),
  quiz:["A corner has maximum side 3. How much does it add?","3","9","1","Exactly one square of side 1, 2 and 3 ends at this corner."]
}];
