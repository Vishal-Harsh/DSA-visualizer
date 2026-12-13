'use strict';
const {grid,dirs}=require('./graph-parts.cjs');
const dimensions=`    int rows = a.length;
    int cols = a[0].length;
${dirs}
    int[] queue = new int[rows * cols];
    int tail = 0;`;
const wave=(test,visit)=>`    for (int head = 0; head < tail; head++) {
        int row = queue[head] / cols;
        int col = queue[head] % cols;
        for (int d = 0; d < 4; d++) {
            int x = row + dr[d];
            int y = col + dc[d];
            if (x >= 0 && x < rows && y >= 0 && y < cols && ${test}) {
                ${visit}
                queue[tail++] = x * cols + y;
            }
        }
    }`;
module.exports=[
{
  ...grid,at:[15,7],task:"Grid cells hold empty space (0), a fresh orange (1) or a rotten one (2). Each minute rot spreads from all rotten oranges to fresh ones one step up, down, left or right. Return minutes until none stay fresh, or −1 if impossible.",
  story:["The fruit stall clock","Kit places a clock on every rotten orange. Each minute Pip moves the spoilage mark to the next touching fruit. Empty spaces stop the wave. Check which clock was placed last.","orange","a","fruit"],
  plan:["Put every rotten orange into a queue at minute 0. Count the fresh ones.","Give each fresh neighbour one minute more than the orange that reached it. Mark it rotten immediately and add it to the back.","Return the last time if all fresh fruit was reached. Otherwise return −1."],
  term:["Multi-source BFS","A breadth-first search beginning at several places at once. All places at one distance are handled before the next distance."],
  trap:"Spreading from a newly rotten orange in the same minute would make the wave too fast. Its neighbours wait one more minute.",
  approaches:["Rescanning the whole grid each minute can take O((r × c)²) time and O(r × c) space. A queue processes each orange once."],
  code:`static int solve(int[][] a) {
${dimensions}
    int[][] time = new int[rows][cols];
    int fresh = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (a[i][j] == 2) {
                queue[tail++] = i * cols + j; // All sources begin together.
            } else if (a[i][j] == 1) {
                fresh++;
            }
        }
    }
    int minutes = 0;
${wave('a[x][y] == 1',`a[x][y] = 2; // This fruit now has a time.
                fresh--;
                time[x][y] = time[row][col] + 1;
                minutes = time[x][y];`)}
    return fresh == 0 ? minutes : -1;
}`,
  tests:[[[[[2,1,1],[0,1,1]]],3,"The lower-right fruit takes three steps from the source."],[[[[2,0,1]]],-1,"The gap protects a fresh orange."],[[[[0,2]]],0,"Nothing was fresh."]],
  limits:"Use 1 to 4 equal rows and 1 to 5 columns with entries 0, 1 or 2.",valid:([a])=>a.length>=1&&a.length<=4&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(v=>v>=0&&v<=2)),
  quiz:["When do the starting rotten oranges enter the queue?","All at minute zero","One per minute","After the fresh fruit","They spread at the same time from different locations."]
},
{
  ...grid,at:[15,8],task:"For each cell of a binary grid, return the fewest horizontal and vertical steps to a cell containing 1. At least one 1 exists.",
  story:["Find the nearest lantern","Kit lights every lantern marked 1. Their glow moves one square per beat. Pip marks each tile with the first beat when light arrives from any lantern.","lantern","a","lamp"],
  plan:["Give every lantern distance zero and put all lanterns in the same queue. Mark other cells −1 for unknown.","At each queued cell, visit unmarked neighbours one step away. Give them the current distance plus one.","The first visit is the nearest because the queue handles smaller distances first. Return the distance grid."],
  term:["Manhattan distance","The number of horizontal steps plus vertical steps between two cells on an open grid."],
  trap:"A depth-first walk might reach a distant cell by a long route first. A queue expands all sources by distance.",
  approaches:["Measuring every cell against every 1 can take O((r × c)²) time with constant extra space beyond the output. Growing all waves at once avoids repeated measurements."],
  code:`static int[][] solve(int[][] a) {
${dimensions}
    int[][] dist = new int[rows][cols];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (a[i][j] == 1) {
                queue[tail++] = i * cols + j; // Its distance is already zero.
            } else {
                dist[i][j] = -1;
            }
        }
    }
${wave('dist[x][y] == -1','dist[x][y] = dist[row][col] + 1;')}
    return dist;
}`,
  tests:[[[[[1,0,0],[0,0,1]]],[[0,1,1],[1,1,0]],"Every unlit cell has one lantern next door."],[[[[1,0,0]]],[[0,1,2]],"Each step to the right adds one."]],
  limits:"Use 1 to 4 equal rows of 1 to 5 columns. Enter zeros and ones with at least one 1.",
  valid:([a])=>a.length>=1&&a.length<=4&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(v=>v===0||v===1))&&a.some(r=>r.includes(1)),
  quiz:["How far is a cell containing 1 from the nearest 1?","0","1","−1","It already contains the destination."]
},
{
  ...grid,at:[15,9],task:"In a board of O and X, change each surrounded O into X. An O connected to the edge by horizontal or vertical steps through other O cells must stay O.",
  story:["The walled garden","Kit starts at every garden gate on the boundary. Tie a ribbon to each open tile reachable through a gate. Pip fills only the enclosed courtyards, then removes all ribbons.","tile","a","tile"],
  plan:["Mark border O cells with S for safe and put them in a queue.","Walk through four-direction O neighbours, marking them S at once.","Turn every remaining O into X. Restore all S cells to O."],
  term:["Boundary","The outermost rows and columns of the grid."],
  trap:"An O deep inside can still escape through a narrow path to the border. Follow the whole path of connected tiles.",
  approaches:["Searching for a gate separately from every open tile can take O((r × c)²) time and O(r × c) space. Starting at all gates finds every protected cell together."],
  code:`static char[][] solve(char[][] a) {
${dimensions}
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            boolean edge = i == 0 || j == 0 || i == rows - 1 || j == cols - 1;
            if (edge && a[i][j] == 'O') {
                a[i][j] = 'S'; // Safe gate.
                queue[tail++] = i * cols + j;
            }
        }
    }
${wave("a[x][y] == 'O'","a[x][y] = 'S';")}
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            a[i][j] = a[i][j] == 'S' ? 'O' : 'X';
        }
    }
    return a;
}`,
  tests:[[[[['O','X','X'],['X','O','X'],['X','X','X']]],[['O','X','X'],['X','X','X'],['X','X','X']],"The centre touches the gate only diagonally, so it is surrounded."],[[[['O']]],[['O']],"The one tile lies on the border."]],
  limits:"Use 1 to 4 rows with 1 to 5 columns. Enter uppercase O and X as quoted letters.",valid:([a])=>a.length>=1&&a.length<=4&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(v=>v==='O'||v==='X')),
  quiz:["Which O cells are safe?","Those with an O path to a border","All interior cells","Only the four corners","A horizontal or vertical open path to any border protects the region."]
},
{
  ...grid,at:[15,10],task:"Count different island shapes. Land cells marked 1 connect up, down, left or right. Moving an island without turning it gives the same shape. A rotation or reflection may change it.",
  story:["The island stamp album","Kit makes a stamp at the first beach of each island. Mark every other beach by how far it lies from that start. Slide the stamps into an album, keeping one copy of each outline.","beach","a","island"],
  plan:["Use the first land cell in reading order as an island’s origin. Start a queue there and mark visited land as water.","Walk neighbours in the same order on every island. Record each visited cell’s row and column offset from the origin.","Add the complete offset list to a set, which keeps only different lists. Return its size."],
  term:["Relative position","A pair of differences measured from a fixed starting point."],
  trap:"Counting only area merges different shapes. A line of three cells and an L of three cells have different offsets.",
  approaches:["Comparing each shape to all earlier shapes can take O((r × c)²) time. With a set, identical lists share a single entry."],
  time:"O(r × c) expected for bounded coordinate sizes. Every cell is visited once and each recorded offset is hashed once.",
  space:"O(r × c) for the queue and the collection of shape descriptions.",
  code:`static int solve(int[][] a) {
    int rows = a.length;
    int cols = a[0].length;
${dirs}
    HashSet<String> shapes = new HashSet<>();
    int[] queue = new int[rows * cols];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (a[i][j] == 0) {
                continue;
            }
            StringBuilder shape = new StringBuilder();
            queue[0] = i * cols + j;
            int tail = 1;
            a[i][j] = 0;
            for (int head = 0; head < tail; head++) {
                int row = queue[head] / cols;
                int col = queue[head] % cols;
                shape.append(row - i).append(',').append(col - j).append('/');
                for (int d = 0; d < 4; d++) {
                    int x = row + dr[d];
                    int y = col + dc[d];
                    if (x >= 0 && x < rows && y >= 0 && y < cols && a[x][y] == 1) {
                        a[x][y] = 0;
                        queue[tail++] = x * cols + y;
                    }
                }
            }
            shapes.add(shape.toString()); // Equal shapes share an entry.
        }
    }
    return shapes.size();
}`,
  tests:[[[[[1,1,0,1,1],[0,0,0,0,0],[1,0,0,0,0]]],2,"The two horizontal pairs share a shape. The single cell adds another."],[[[[0]]],0,"Water creates no shape."],[[[[1,1,0,1],[0,0,0,1]]],2,"A horizontal and a vertical pair have different directions."]],
  quiz:["Why subtract the starting coordinates?","To ignore the island’s location","To rotate its shape","To count water","Moving an island shifts both coordinates and its origin by the same amount."]
}];
