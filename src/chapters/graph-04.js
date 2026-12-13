'use strict';
const {grid,dirs}=require('./graph-parts.cjs');
module.exports=[
{
  ...grid,at:[15,4],task:"Count islands in a grid of land (1) and water (0). Land touching by an edge or corner belongs to the same island.",
  story:["Chart the scattered islands","Kit raises a flag at the first uncharted beach. Walk all eight compass directions, including diagonals, to mark every connected beach. A fresh flag means a new island.","beach","a","island"],
  plan:["Scan every position. Start a new island only on unvisited land.","Mark land as water when adding it to the queue. Store each cell as row × width + column.","Take a cell from the front and add all eight unmarked neighbours. Finish the queue before counting another island."],
  term:["Eight neighbours","The cells immediately above, below, beside and diagonally touching a position."],
  trap:"Ignoring diagonal connections can turn one island into two. The walk marks the supplied grid as it explores.",
  approaches:["Searching from each land cell independently can repeat a whole island for every start, taking O((r × c)²) time and O(r × c) space. Marking discoveries prevents repeated walks."],
  code:`static int solve(int[][] a) {
    int rows = a.length;
    int cols = a[0].length;
    int[] queue = new int[rows * cols];
    int islands = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (a[i][j] == 0) {
                continue;
            }
            islands++;
            a[i][j] = 0;
            queue[0] = i * cols + j;
            int tail = 1;
            for (int head = 0; head < tail; head++) {
                int row = queue[head] / cols;
                int col = queue[head] % cols;
                for (int x = Math.max(0, row - 1); x <= Math.min(rows - 1, row + 1); x++) {
                    for (int y = Math.max(0, col - 1); y <= Math.min(cols - 1, col + 1); y++) {
                        if (a[x][y] == 1) {
                            a[x][y] = 0; // Mark at discovery.
                            queue[tail++] = x * cols + y;
                        }
                    }
                }
            }
        }
    }
    return islands;
}`,
  tests:[[[[[1,0,0,1],[0,1,0,0]]],2,"The diagonal pair forms one island. The far corner is separate."],[[[[0,0]]],0,"There is no land."],[[[[1,0],[0,1]]],1,"The two corners touch diagonally."]],
  quiz:["Why mark a cell before adding other neighbours?","To queue each cell once","To remove a whole row","To block diagonals","Several neighbours might reach the same cell before it leaves the queue."]
},
{
  ...grid,at:[15,5],task:"Start at row sr and column sc, counting from 0. Repaint the starting cell and every cell of its original colour connected by steps up, down, left or right. Return the changed image.",
  story:["Pip’s paint spill","Kit tips a paint jar onto one tile. Pip pushes fresh paint across shared edges with the same original colour. Different colours form walls that stop the spill.","tile","a","jar"],
  plan:["Read the original colour. Stop immediately if it already equals the new colour.","Paint the start and add it to a queue. A single position number stores row × width + column.","At each queued tile repaint original-colour neighbours and add them to the back. Stop when paint can spread no farther."],
  term:["Flood fill","Changing one connected region of cells that share a starting value."],
  trap:"If the new colour equals the old one, repainting cannot mark a visit. Return early to avoid revisiting cells forever.",
  approaches:["Scanning the whole image after each spread can take O((r × c)²) time. A queue visits only the repainted region and checks four directions per tile."],
  code:`static int[][] solve(int[][] a, int sr, int sc, int colour) {
    int old = a[sr][sc];
    if (old == colour) {
        return a;
    }
    int rows = a.length;
    int cols = a[0].length;
${dirs}
    int[] queue = new int[rows * cols];
    queue[0] = sr * cols + sc;
    int tail = 1;
    a[sr][sc] = colour;
    for (int head = 0; head < tail; head++) {
        int row = queue[head] / cols;
        int col = queue[head] % cols;
        for (int d = 0; d < 4; d++) {
            int x = row + dr[d];
            int y = col + dc[d];
            if (x >= 0 && x < rows && y >= 0 && y < cols && a[x][y] == old) {
                a[x][y] = colour; // The new colour marks a visit.
                queue[tail++] = x * cols + y;
            }
        }
    }
    return a;
}`,
  tests:[[[[[1,1,0],[1,0,1]],0,0,3],[[3,3,0],[3,0,1]],"The lower-right 1 touches only diagonally."],[[[[2]],0,0,2],[[2]],"The requested colour is already present."]],
  limits:"Use 1 to 4 rows and 1 to 5 columns of colours from 0 to 9. Keep sr and sc inside the image. Use a new colour from 0 to 9.",
  valid:([a,i,j,c])=>a.length>=1&&a.length<=4&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(v=>v>=0&&v<=9))&&i>=0&&j>=0&&i<a.length&&j<a[0].length&&c>=0&&c<=9,
  quiz:["Does paint cross a corner with no shared edge?","No","Always","Only if the colour is 0","Here a move changes just one coordinate at a time."]
},
{
  ...grid,at:[15,6],task:"In a land (1) and sea (0) grid, count land cells that cannot reach the border by walking up, down, left or right on land.",
  story:["The coastal rescue map","Kit starts rescue teams at every coastal land square. Mark every square reachable inland. Pip counts the isolated squares still waiting for a rescue boat.","square","a","island"],
  plan:["Place all border land in one queue and erase those marks from the map.","From each reached square erase its four-direction land neighbours and add them to the queue. Every erased square can escape.","Add up the ones still on the map. Every trapped square adds one, even when several belong to a single group."],
  term:["Enclave","A land square with no path of land to the outside edge."],
  trap:"Start from every side of the map. A land path reaching even one border square allows escape.",
  approaches:["Searching for an exit from each square can take O((r × c)²) time and O(r × c) space. Searching inward from all exits shares that work."],
  code:`static int solve(int[][] a) {
    int rows = a.length;
    int cols = a[0].length;
${dirs}
    int[] queue = new int[rows * cols];
    int tail = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            boolean edge = i == 0 || j == 0 || i == rows - 1 || j == cols - 1;
            if (edge && a[i][j] == 1) {
                a[i][j] = 0; // Already rescued.
                queue[tail++] = i * cols + j;
            }
        }
    }
    for (int head = 0; head < tail; head++) {
        int row = queue[head] / cols;
        int col = queue[head] % cols;
        for (int d = 0; d < 4; d++) {
            int x = row + dr[d];
            int y = col + dc[d];
            if (x >= 0 && x < rows && y >= 0 && y < cols && a[x][y] == 1) {
                a[x][y] = 0;
                queue[tail++] = x * cols + y;
            }
        }
    }
    int count = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            count += a[i][j]; // Only isolated land remains.
        }
    }
    return count;
}`,
  tests:[[[[[1,0,0,0],[0,1,1,0],[0,0,0,0]]],2,"The two middle squares have no edge-sharing path to the coast."],[[[[1,1,1]]],0,"Every square in one row lies on the border."]],
  quiz:["Do two connected trapped squares count once or twice?","Twice","Once","Zero","Each square contributes one to the answer."]
}];
