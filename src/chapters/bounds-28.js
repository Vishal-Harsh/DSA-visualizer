'use strict';
const grid={
  diagram:"Search grid",space:"O(1) extra space. Only a fixed set of positions and numbers is kept."
};
module.exports=[
{
  ...grid,at:[4,28],task:"Each row is sorted and each new row starts above the previous row’s final value. Return true if x is in the grid, or false if it is missing.",
  story:["The library shelf shortcut","Kit imagines the shelves as one long ribbon of book numbers. Jump to the middle ribbon position, unwrap it into a shelf and a slot, then check which half can still contain the wanted book.","book","a","book"],
  plan:["Treat every shelf in order as a single sorted row with rows × columns places.","Choose the middle position. Whole-number division by the column count gives the shelf. The remainder gives its slot.","Return true on a match. On a smaller value, move right. On a larger one, move left. Stop with false when no place remains."],
  trap:"Divide by the number of columns. That is how many places fit on each shelf, even for a tall grid.",
  term:["Flat index","The position obtained by reading rows from left to right, one row after another, starting at 0."],
  approaches:["Checking every book takes O(r × c) time and O(1) space for r rows and c columns.","Binary searching each shelf takes O(r × log(c + 1)) time and constant space. Since one shelf ends below the start of the next, we can halve the entire collection in one search."],
  time:"O(log(r × c + 1)) because we keep halving the r × c possible positions.",
  code:`static boolean solve(int[][] a, int x) {
    int cols = a[0].length;
    int low = 0;
    int high = a.length * cols - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        int row = mid / cols; // Number of full shelves passed.
        int col = mid % cols; // Position on this shelf.
        if (a[row][col] == x) {
            return true;
        }
        if (a[row][col] < x) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return false;
}`,
  tests:[[[[[2,5,8],[12,17,19]],17],true,"Flat index 4 points to row 1, column 1."],[[[[3],[6]],5],false,"5 falls in the gap between the shelves."],[[[[4]],4],true,"One shelf and one slot lead straight to the book."]],
  limits:"Use 1 to 5 sorted rows of equal length, 1 to 6 columns. Start each row above the previous row’s last value. Use values and target from −99 to 99.",
  valid:([a,x])=>Math.abs(x)<=99&&a.length>=1&&a.length<=5&&a[0].length>=1&&a[0].length<=6&&a.every((r,j)=>r.length===a[0].length&&(!j||r[0]>a[j-1].at(-1))&&r.every((v,i)=>Math.abs(v)<=99&&(!i||r[i-1]<=v))),
  quiz:["Flat index 7 with 3 columns means which slot?","Row 2, column 1","Row 1, column 2","Row 3, column 1","Two full rows use six spots, leaving offset 1 in row 2."]
},
{
  ...grid,at:[4,29],task:"Values increase or stay equal going right along each row and down each column. Does the grid contain x? Rows may overlap in value.",
  story:["The orchard weight hunt","Kit starts at the top-right fruit crate. A crate that is too heavy blocks the rest of that column. Move left. A crate that is too light rules out its whole row. Step down.","crate","a","fruit"],
  plan:["Begin at the top-right corner. It holds the largest remaining value in its row and the smallest in its column.","If it exceeds x, remove the column by moving left. If it is below x, remove the row by moving down.","Stop on a match. If you leave the grid, no candidate remains."],
  trap:"Combining whole rows into a long list can break sorted order because the next row may start below the previous row’s final value.",
  term:["Staircase search","A walk that rules out one whole row or column at a time."],
  approaches:["A full walk costs O(r × c) time and O(1) space.","Searching each row by halving costs O(r × log(c + 1)) time and O(1) space. Starting in a corner uses both sorting directions and helps when the grid is roughly square."],
  time:"O(r + c) because a move drops one of the r rows or c columns.",
  code:`static boolean solve(int[][] a, int x) {
    int row = 0;
    int col = a[0].length - 1;
    while (row < a.length && col >= 0) {
        int weight = a[row][col];
        if (weight == x) {
            return true;
        }
        if (weight > x) {
            col--; // Everything below is too heavy too.
        } else {
            row++; // Everything to the left is too light too.
        }
    }
    return false; // Out of rows or columns.
}`,
  tests:[[[[[1,4,9],[3,6,10],[7,8,12]],6],true,"Move left from 9, then down from 4 to 6."],[[[[2,7],[4,8]],5],false,"The search falls below the grid."],[[[[9]],3],false,"The first step leaves the only column."]],
  limits:"Use 1 to 5 rows of equal length and 1 to 6 columns. Values must never decrease to the right or down. Use values and x from −99 to 99.",
  valid:([a,x])=>Math.abs(x)<=99&&a.length>=1&&a.length<=5&&a[0].length>=1&&a[0].length<=6&&a.every((r,j)=>r.length===a[0].length&&r.every((v,i)=>Math.abs(v)<=99&&(!i||r[i-1]<=v)&&(!j||a[j-1][i]<=v))),
  quiz:["From the top-right corner, which way when the value is too large?","Left","Down","Up","All values below are at least as large. Discard the column."]
},
{
  ...grid,at:[4,30],task:"In a grid of positive heights, find any cell above all four direct neighbours. Adjacent heights differ and the outside height is −1. Return [row, column] counting from zero.",
  story:["Signal flags in the hills","Kit walks the middle column looking for the tallest hill. If a neighbouring hill to the left or right rises higher, explore that side. Otherwise plant the signal flag here.","hill","a","flag"],
  plan:["Choose the middle column and walk down it to find a maximum. Its vertical neighbours must be lower.","Compare its height with its left and right neighbours. If both are lower, return its coordinates.","A taller side must lead to a peak. Following increases on that side cannot cross back over this lower column. Keep that half and repeat."],
  trap:"Do not compare the diagonal cells. Only horizontal and vertical neighbours count.",
  term:["Coordinates","A pair giving the row first and the column second."],
  approaches:["Comparing up to four neighbours at every cell takes O(r × c) time and O(1) space. A maximum in one column can guide us away from half the grid."],
  time:"O(r × log(c + 1)) because every cut halves c columns and checks the r heights in the middle column.",
  code:`static int[] solve(int[][] a) {
    int low = 0;
    int high = a[0].length - 1;
    while (low <= high) {
        int col = low + (high - low) / 2;
        int row = 0;
        for (int i = 1; i < a.length; i++) {
            if (a[i][col] > a[row][col]) {
                row = i; // Tallest so far in this column.
            }
        }
        int height = a[row][col];
        if (col > 0 && a[row][col - 1] > height) {
            high = col - 1; // Follow a climb to the left.
        } else if (col + 1 < a[0].length && a[row][col + 1] > height) {
            low = col + 1; // Follow a climb to the right.
        } else {
            return new int[]{row, col}; // All four neighbours are lower.
        }
    }
    return new int[]{-1, -1}; // Unreachable for a valid grid.
}`,
  tests:[[[[[1,3,8],[2,5,9],[4,6,7]]],[1,2],"6 leads to the right column, where 9 beats its neighbours."],[[[[2]]],[0,0],"The only hill is above all four outside edges."],[[[[8,3,1]]],[0,0],"The middle hill points left to 8."]],
  limits:"Use 1 to 5 rows of equal length, 1 to 6 columns and heights from 1 to 99. Horizontal and vertical neighbours must differ.",
  valid:([a])=>a.length>=1&&a.length<=5&&a[0].length>=1&&a[0].length<=6&&a.every((r,j)=>r.length===a[0].length&&r.every((v,i)=>v>=1&&v<=99&&(!i||r[i-1]!==v)&&(!j||a[j-1][i]!==v))),
  quiz:["Why pick a column maximum before looking sideways?","Its direct vertical neighbours must be lower","Its row must be sorted","The diagonal cells must be lower","No vertical neighbour can exceed the maximum in that column, and adjacent values differ."]
},
{
  ...grid,at:[4,31],task:"Each row is sorted and the grid contains an odd number of positive values. Find the middle value if all rows were combined in order.",
  story:["The middle coin auction","Kit calls out a trial price. At each sorted coin tray Pip draws a line after the last affordable coin. Find the first price that buys enough coins to reach the middle.","coin","a","coin"],
  plan:["With N coins the middle is number N / 2 + 1 using whole-number division. Try a price between the lowest and highest labels.","In each row, binary search for the first value above the price. Its index counts all affordable coins in that row.","Add those counts. If the total reaches the middle, try a lower price. Otherwise raise the price. The first working price is the median."],
  trap:"Equal prices can push the count past the middle in a single jump. Test whether the count is large enough, even if it is not exactly the middle rank.",
  term:["Median","The middle value in sorted order when the total is odd."],
  approaches:["Copy all N values and sort them. This costs O(N log N) time and O(N) extra space.","Merging sorted rows with a heap, a structure keeping the next smallest item ready, takes O(N × log(r + 1)) time and O(r) space for r rows. Searching by price avoids storing that structure."],
  time:"O(r × log(c + 1) × log(D + 2)) because each halving of price span D uses a binary search across c cells in each of r rows.",
  code:`static int solve(int[][] a) {
    int cols = a[0].length;
    int rank = a.length * cols / 2 + 1;
    int low = a[0][0];
    int high = a[0][cols - 1];
    for (int row = 1; row < a.length; row++) {
        low = Math.min(low, a[row][0]);
        high = Math.max(high, a[row][cols - 1]);
    }
    while (low < high) {
        int price = low + (high - low) / 2;
        int count = 0;
        for (int row = 0; row < a.length; row++) {
            int left = 0;
            int right = cols;
            while (left < right) {
                int mid = left + (right - left) / 2;
                if (a[row][mid] <= price) {
                    left = mid + 1; // Include ties at the trial price.
                } else {
                    right = mid;
                }
            }
            count += left; // Affordable coins in this row.
        }
        if (count >= rank) {
            high = price;
        } else {
            low = price + 1;
        }
    }
    return low;
}`,
  tests:[[[[[1,5,8],[2,4,6],[3,7,9]]],5,"Five coins cost at most 5, while only four cost at most 4."],[[[[1,3,3],[2,3,3],[3,3,9]]],3,"The count jumps from 2 to 8 at price 3."],[[[[7]]],7,"A single coin is its own median."]],
  limits:"Use 1, 3 or 5 rows and 1, 3 or 5 columns. Keep rows sorted and equal in length. Use values from 1 to 99.",
  valid:([a])=>[1,3,5].includes(a.length)&&[1,3,5].includes(a[0].length)&&a.every(r=>r.length===a[0].length&&r.every((v,i)=>v>=1&&v<=99&&(!i||r[i-1]<=v))),
  quiz:["What count is enough for the median of 9 coins?","At least 5","Exactly 4","All 9","The fifth coin is the centre. A price that also buys later ties still reaches it."]
}];
