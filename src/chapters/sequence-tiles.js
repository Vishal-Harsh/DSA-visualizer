'use strict';
module.exports=[{
  at:[2,15],
  task:"Find the entry in row r, column c of Pascal’s triangle. Both start at 1. Each edge is 1, and each inside number adds the two just above it.",
  story:["A staircase of choices","Kit takes r − 1 steps down a branching staircase. To land in column c, exactly c − 1 turns must go right. Pip counts the different ways to choose those turns.","route","ways","stair"],
  plan:["Row r means r − 1 steps. Reaching column c requires choosing c − 1 right turns. Counting left turns gives the same number, so choose the smaller count.","Start with one way to choose no turns. For choice i, each old choice has r − i unused steps to add.","Multiply by r − i and divide by i. Each new group was counted i times because any of its i steps could have been added last."],
  term:["Combination","A choice of items where choosing the same items in a different order still counts only once."],
  trap:"Multiply before dividing. Dividing the two factors first can discard a fraction even when the final result is a whole number.",
  approaches:["Adding the two parents recursively can repeat enough work to take O(2^r) time.","Building one triangle layer at a time with a saved row takes O(r²) time and O(r) space. Counting choices jumps straight to the requested entry."],
  time:"O(1 + min(c − 1, r − c)). Each turn in the smaller group costs one update.",
  space:"O(1). Only the count and a few numbers are kept.",
  code:`static int solve(int r, int c) {
    int turns = Math.min(c - 1, r - c); // Count the rarer turn.
    long ways = 1; // A wider number protects the multiplication.
    for (int i = 1; i <= turns; i++) {
        ways = ways * (r - i) / i; // Remove repeated choices.
    }
    return (int) ways; // Entries fit for up to 30 rows.
}`,
  tests:[[[6,3],10,"Choose 2 right turns among 5 steps. There are 5 × 4 ÷ 2 = 10 choices."],[[1,1],1,"There is one way to stay at the top."],[[7,7],1,"Every turn must go right."]],
  limits:"Use whole numbers with row r from 1 to 15 and column c from 1 to r.",
  valid:([r,c])=>r>=1&&r<=15&&c>=1&&c<=r,
  quiz:["How many turns are needed to reach row 5?","4","5","6","We start at row 1, so only four downward moves are needed."]
},{
  at:[2,16],
  task:"Give all the numbers in row r of Pascal’s triangle, from left to right. Row 1 is [1]. Each inner entry adds its two parents in the row above.",
  story:["Bunting for the bakery","Kit hangs one flag for each way to choose toppings from r − 1 jars. Starting with one plain cake, Pip works out the next flag’s number by adding one topping to each choice.","flag","row","flag"],
  plan:["Make r spaces and put 1 in the first. There is just one choice of no toppings.","For position i, take the previous count and multiply by r − i, the number of unused toppings per choice.","Divide by i because the same group of i toppings could be made by adding any one of them last. Continue to the right edge."],
  term:["Binomial coefficient","The number of ways to choose a fixed number of different items from a group. Each entry in Pascal’s triangle counts such choices."],
  trap:"The row number starts at 1 but the Java array starts at 0. The last index in row r is r − 1.",
  approaches:["Constructing every earlier row by adding neighbours takes O(r²) time. Reusing one row saves memory, but calculating each entry from its left neighbour also saves time."],
  time:"O(r). We write exactly r numbers with one calculation per new position.",
  space:"O(1) beyond the O(r) returned row. Only a position and a temporary product are needed.",
  code:`static int[] solve(int r) {
    int[] row = new int[r];
    row[0] = 1; // One way to pick nothing.
    for (int i = 1; i < r; i++) {
        long total = (long) row[i - 1] * (r - i);
        row[i] = (int) (total / i); // Count each choice once.
    }
    return row;
}`,
  tests:[[[6],[1,5,10,10,5,1],"Five options give 5 single choices and 10 pairs. The right half mirrors the left."],[[1],[1],"No other position exists."],[[2],[1,1],"Both entries are edges."]],
  limits:"Choose a whole row number r from 1 to 12.",
  valid:([r])=>r>=1&&r<=12,
  quiz:["Which entry begins every row?","1","The row number","0","There is only one way to choose no items."]
},{
  at:[2,17],
  task:"Return the first n rows of Pascal’s triangle. The top row is [1]. Every later row has one more entry, with 1 at both ends and sums of the two parents inside.",
  story:["The cake stand tower","Kit puts one cake at the top of a triangular display. Pip builds each lower shelf one place wider, gives each end one cake and fills each inner plate with the total on the two plates above it.","plate","tower","plate"],
  plan:["Make space for n rows. At index i give the new row i + 1 places.","Place 1 at both ends, even if the ends share the same place.","For each inner place j, add the values at positions j − 1 and j in the preceding row. Finish the row before starting another."],
  term:["Jagged array","An array of rows where different rows can have different lengths."],
  trap:"Only inner places have two parents. Reading the previous row for an edge can take you outside that row.",
  approaches:["Recomputing each plate from scratch by tracing its ancestors repeats the same additions. Saving each finished row lets both children use the same parent in constant time."],
  time:"O(n²). Row sizes 1 through n add up to n × (n + 1) ÷ 2 places.",
  space:"O(n²) for the returned triangle and O(1) more for loop positions.",
  code:`static int[][] solve(int n) {
    int[][] tower = new int[n][];
    for (int i = 0; i < n; i++) {
        tower[i] = new int[i + 1]; // Each shelf is wider.
        tower[i][0] = 1;
        tower[i][i] = 1;
        for (int j = 1; j < i; j++) {
            tower[i][j] = tower[i - 1][j - 1] + tower[i - 1][j];
        }
    }
    return tower;
}`,
  tests:[[[4],[[1],[1,1],[1,2,1],[1,3,3,1]],"Adding 1 + 2 and 2 + 1 builds the middle of the last shelf."],[[1],[[1]],"The two ends of the first row are the same plate."]],
  limits:"Use a whole number n from 1 to 8.",
  valid:([n])=>n>=1&&n<=8,
  quiz:["How many places are in the row at Java index 3?","4","3","2","Index 0 starts with one place. Three more shelves add three places."]
},{
  at:[2,18],
  task:"Turn a square grid a quarter turn clockwise. Change the original grid directly without creating another grid.",
  story:["The sideways mosaic","Kit swaps matching tiles across the diagonal running from top left to bottom right. Pip then flips each row like a ribbon, so the old top edge becomes the new right edge.","tile","a","tile"],
  plan:["Swap each tile above the main diagonal with its mirror across that diagonal. Rows become columns.","Reverse every new row by swapping its two ends and walking inward.","Check that the old top-left tile reached the top-right corner. Its position changed from (0, 0) to (0, n − 1)."],
  term:["Transpose","Swap the row and column positions of each entry."],
  trap:"Swap only the tiles above the diagonal. Visiting both sides swaps every pair twice, undoing the first swap.",
  approaches:["Writing each original tile at (row, column) to (column, n − 1 − row) in a spare grid costs O(n²) time and space. Swapping then reversing gives that same destination in the original grid."],
  time:"O(n²). Both phases visit at most the n × n cells.",
  space:"O(1). A temporary tile and some positions suffice for both phases.",
  code:`static int[][] solve(int[][] a) {
    int n = a.length;
    for (int r = 0; r < n; r++) {
        for (int c = r + 1; c < n; c++) {
            int tile = a[r][c]; // Mirror across the diagonal.
            a[r][c] = a[c][r];
            a[c][r] = tile;
        }
    }
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n / 2; c++) {
            int other = n - 1 - c; // Flip this row.
            int tile = a[r][c];
            a[r][c] = a[r][other];
            a[r][other] = tile;
        }
    }
    return a;
}`,
  tests:[[[[[1,2,3],[4,5,6],[7,8,9]]],[[7,4,1],[8,5,2],[9,6,3]],"The top row becomes the right column. The centre stays fixed."],[[[[6]]],[[6]],"A one-tile square cannot change."],[[[[1,2],[3,4]]],[[3,1],[4,2]],"Every corner moves clockwise."]],
  limits:"Enter a square grid with 1 to 5 rows and the same number of columns. Use numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=5&&a.every(r=>r.length===a.length&&r.every(x=>Math.abs(x)<=99)),
  quiz:["After transposing, which direction completes a clockwise turn?","Reverse each row","Reverse each column","Transpose again","A column becomes a row after transposing. A left-to-right flip then puts it in clockwise order."]
},{
  at:[2,19],
  task:"For each original zero in a rectangular grid, set its entire row and column to zero. Change the grid in place. Newly written zeros must not spread.",
  story:["The garden sprinkler switches","Each dry flower needs water along its whole row and column. Kit tags the corresponding switches along the top and left edges. Pip waters only the tagged lines, leaving the switches in place until the end.","flower","a","flower"],
  plan:["Remember separately whether the first row and the first column already contain zeros.","For each remaining original zero, write zero into the first spot of its row and the top spot of its column.","Use those marks to clear inner cells. Finally clear the first row or column if its saved yes or no value says to."],
  term:["Marker","A saved value that tells us a later action is needed."],
  trap:"Clearing rows as soon as you find a zero creates false clues. Read the original grid before acting on the marks.",
  approaches:["Reading a complete spare copy prevents false clues but uses O(rows × columns) extra memory.","Separate marker lists reduce that to O(rows + columns). Reusing the first row and column needs only two extra yes or no values."],
  time:"O(rows × columns). We scan the inner grid twice and visit the two edges a fixed number of times.",
  space:"O(1). The grid stores the marks. Only positions and two flags stay outside it.",
  code:`static int[][] solve(int[][] a) {
    int rows = a.length;
    int cols = a[0].length;
    boolean firstRow = false;
    boolean firstCol = false;
    for (int c = 0; c < cols; c++) {
        if (a[0][c] == 0) {
            firstRow = true;
        }
    }
    for (int r = 0; r < rows; r++) {
        if (a[r][0] == 0) {
            firstCol = true;
        }
    }
    for (int r = 1; r < rows; r++) {
        for (int c = 1; c < cols; c++) {
            if (a[r][c] == 0) {
                a[r][0] = 0; // Mark this row.
                a[0][c] = 0; // Mark this column.
            }
        }
    }
    for (int r = 1; r < rows; r++) {
        for (int c = 1; c < cols; c++) {
            if (a[r][0] == 0 || a[0][c] == 0) {
                a[r][c] = 0; // Act on either mark.
            }
        }
    }
    if (firstRow) {
        for (int c = 0; c < cols; c++) {
            a[0][c] = 0;
        }
    }
    if (firstCol) {
        for (int r = 0; r < rows; r++) {
            a[r][0] = 0;
        }
    }
    return a;
}`,
  tests:[[[[[1,2,3],[4,0,6],[7,8,9]]],[[1,0,3],[0,0,0],[7,0,9]],"Only the middle row and column contain the original zero."],[[[[0,3],[2,4]]],[[0,0],[0,4]],"The corner zero clears both first edges. The 4 survives."],[[[[1,2,3]]],[[1,2,3]],"With no zero, no line changes."]],
  limits:"Enter a rectangle with 1 to 4 rows and 1 to 5 columns, using whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=4&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(x=>Math.abs(x)<=99)),
  quiz:["Why save two flags for the first row and column?","They share one corner but may need different decisions.","Both flags always agree.","Every grid has two zeros.","A zero on the top edge away from the corner may clear the first row without clearing the first column."]
}];
