'use strict';
const {branch}=require('../../compiler/branch.js');
const puzzle=['534678912','672195348','198342567','859761423','426853791','713924856','961537284','287419635','345286179'];
const cells=puzzle.map(s=>s.split(''));
const gaps=(...holes)=>cells.map((row,i)=>row.map((x,j)=>holes.includes(i*9+j)?'.':x));
module.exports=[
branch(18,'Find all routes from the upper left to lower right through cells marked 1. A 0 blocks the way. Move down, left, right or up, without visiting the same square twice in a route.',
 ['The biscuit maze','Kit helps a little mouse reach the biscuit. Pip marks each visited tile, then wipes that mark on the way back so another route can use it.','tile','grid','tile'],
 ['Begin at the top left. Reject a blocked or out-of-bounds square.','Mark this square as blocked just for this path. Explore D, L, R and U in order.','Save the letters when you reach the exit. Reopen the square on the way back.'],
 'Marking a square forever could hide a different route passing through it later.',
 'Checking complete strings of directions wastes work on walls. Stop as soon as a step is impossible.',
 'O(4^(n²) × n²) as a loose bound. Each of at most n² steps offers four directions, and copying a path can cost n².',
 'O(n²) beyond saved routes. The calls and reusable path hold at most one entry per cell.',
 `static String[] solve(int[][] grid) {
    ArrayList<String> out = new ArrayList<>();
    walk(grid, 0, 0, new StringBuilder(), out);
    return out.toArray(new String[0]);
}

static void walk(int[][] grid, int r, int c, StringBuilder path, ArrayList<String> out) {
    int n = grid.length;
    if (r < 0 || c < 0 || r >= n || c >= n || grid[r][c] == 0) {
        return;
    }
    if (r == n - 1 && c == n - 1) {
        out.add(path.toString());
        return;
    }
    grid[r][c] = 0; // Close just for this walk.
    int[] dr = {1, 0, 0, -1};
    int[] dc = {0, -1, 1, 0};
    for (int i = 0; i < 4; i++) {
        path.append("DLRU".charAt(i));
        walk(grid, r + dr[i], c + dc[i], path, out);
        path.setLength(path.length() - 1);
    }
    grid[r][c] = 1;
}`,
 [[[[[1,1],[1,1]]],['DR','RD'],'The mouse can go down first or right first.'],[[[[0,1],[1,1]]],[],'The starting tile is blocked.']],
 ['Why reopen a square?','Other paths might use it','It always leads to the finish','A wall must disappear','The mark belongs only to the current path.'],
 'Use a square grid of 2 or 3 rows. Every cell is 0 or 1.',([a])=>[2,3].includes(a.length)&&a.every(r=>r.length===a.length&&r.every(v=>v===0||v===1))),
branch(19,'Can we colour n vertices using at most m colours so every connected pair has different colours? Edges are pairs of vertex numbers starting at 0.',
 ['The lantern neighbourhood','Kit hangs coloured lamps on houses. Pip checks every connecting path. If two neighbours share a colour, Kit tries a different lamp or visits the previous house again.','house','colour','house'],
 ['Start with every house uncoloured, marked 0.','Try each colour at the next house. Skip colours already used by neighbours.','If the remaining houses cannot be coloured, clear this colour and try another. All houses coloured means success.'],
 'Check both ends of every edge because the connection works in both directions.',
 'Testing all finished colourings wastes time on conflicting neighbours. Reject the conflict immediately.',
 'O(mⁿ × (e + 1) × n) as an upper bound for e edges. Each of n houses has up to m choices, and a check can scan all edges.',
 'O(n) for n colour slots and the active calls.',
 `static boolean solve(int n, int[][] edges, int m) {
    return paint(edges, m, new int[n], 0);
}

static boolean paint(int[][] edges, int m, int[] colour, int house) {
    if (house == colour.length) {
        return true;
    }
    for (int c = 1; c <= m; c++) {
        boolean ok = true;
        for (int i = 0; i < edges.length; i++) {
            int u = edges[i][0];
            int v = edges[i][1];
            if ((u == house && colour[v] == c) || (v == house && colour[u] == c)) {
                ok = false;
                break;
            }
        }
        if (ok) {
            colour[house] = c;
            if (paint(edges, m, colour, house + 1)) {
                return true;
            }
            colour[house] = 0; // Undo this choice.
        }
    }
    return false;
}`,
 [[[3,[[0,1],[1,2]],2],true,'The two end houses may share a colour.'],[[3,[[0,1],[1,2],[2,0]],2],false,'A triangle needs three colours.']],
 ['May unconnected houses have the same colour?','Yes','No','Only if m is 1','The restriction applies only across an edge.'],
 'Use 2 to 4 houses, 1 to 3 colours and 1 to 6 edges [u,v] between different houses.',([n,e,m])=>n>=2&&n<=4&&m>=1&&m<=Math.min(3,n)&&e.length>0&&e.length<=6&&e.every(r=>r.length===2&&r[0]!==r[1]&&r.every(x=>x>=0&&x<n)),{graph:'undirected'}),
branch(20,'Fill the dots in a 9 by 9 Sudoku. Each row, column and 3 by 3 block must contain each digit from 1 through 9 once. Use a puzzle with one solution.',
 ['The number mosaic','Kit repairs a missing tile. Professor Acorn scans across, down and through the little square. If a tile later blocks the repair, Kit lifts it out.','tile','board','tile'],
 ['Walk across the board to find the next dot.','Try digits 1 through 9. Check the row, column and little square before placing one.','Try the remaining cells. If that fails, restore the dot and try the next digit. Keep the first complete solution.'],
 'The small square starts at 3 × (row / 3) and 3 × (column / 3) using whole-number division.',
 'Waiting until the board is full to verify the rules tries many impossible boards. Check all three rules after each choice. Bit sets can make those checks faster.',
 'O(9^b) as a loose bound for b blanks. At each blank there are at most nine choices and the board size is fixed.',
 'O(b + 1) waiting calls. The board itself stores the choices.',
 `static char[][] solve(char[][] board) {
    fill(board, 0);
    return board;
}

static boolean fill(char[][] board, int cell) {
    while (cell < 81 && board[cell / 9][cell % 9] != '.') {
        cell++;
    }
    if (cell == 81) {
        return true;
    }
    int r = cell / 9;
    int c = cell % 9;
    for (char digit = '1'; digit <= '9'; digit++) {
        if (fits(board, r, c, digit)) {
            board[r][c] = digit;
            if (fill(board, cell + 1)) {
                return true;
            }
            board[r][c] = '.'; // Try another tile.
        }
    }
    return false;
}

static boolean fits(char[][] board, int r, int c, char digit) {
    for (int i = 0; i < 9; i++) {
        int row = 3 * (r / 3) + i / 3;
        int col = 3 * (c / 3) + i % 3;
        if (board[r][i] == digit || board[i][c] == digit || board[row][col] == digit) {
            return false;
        }
    }
    return true;
}`,
 [[[gaps(0,1,80)],cells,'The top left corner takes 5, its neighbour 3, and the last cell 9.'],[[gaps(40)],cells,'Only the centre is empty. It needs 5.']],
 ['When must a dot be restored?','When the remaining board fails','After a full solution','Before checking the original clues','The next candidate must start with a fresh blank.'],
 'Edit the example, using "." for up to 5 blanks. Use exactly 9 rows of 9 quoted digits or dots. The puzzle must have one solution.',([a])=>{
  if(a.length!==9||!a.every(r=>r.length===9&&r.every(c=>/^[1-9.]$/.test(c)))||a.flat().filter(c=>c==='.').length>5)return false;
  const rows=Array(9).fill(0),cols=rows.slice(),box=rows.slice(),holes=[];
  for(let r=0;r<9;r++)for(let c=0;c<9;c++){
    const b=3*Math.floor(r/3)+Math.floor(c/3);
    if(a[r][c]==='.'){holes.push([r,c,b]);continue}
    const d=1<<+a[r][c];
    if((rows[r]|cols[c]|box[b])&d)return false;
    rows[r]|=d;cols[c]|=d;box[b]|=d;
  }
  function count(i){
    if(i===holes.length)return 1;
    let n=0;const [r,c,b]=holes[i];
    for(let bit=2;bit<=512&&n<2;bit*=2){
      if((rows[r]|cols[c]|box[b])&bit)continue;
      rows[r]|=bit;cols[c]|=bit;box[b]|=bit;
      n+=count(i+1);
      rows[r]^=bit;cols[c]^=bit;box[b]^=bit;
    }
    return n;
  }
  return count(0)===1;
}),
branch(21,'Insert +, − or * between digits to reach target. You may join digits into longer whole numbers. Only zero itself may start with 0. Keep normal multiplication priority.',
 ['The arithmetic train','Kit couples digit coaches to form numbers. Pip tries three signs at each gap. For a multiplication Pip takes the last amount off the bill and replaces it with the product.','digit','s','train'],
 ['Choose a number by extending the current digits. Stop an extension after a leading zero.','Remember the total and the signed last term. Add or subtract a new term directly.','For multiplication, replace the last term by its product. Save the expression only after using all digits and reaching the target.'],
 'For 1 + 2 × 3, multiplying the entire total gives 9. Only the last term should triple, giving 7.',
 'Evaluating every completed expression from scratch repeats calculations. Keeping the last signed term makes each arithmetic update constant time.',
 'O(n × 4ⁿ) as an upper bound. Each gap can join digits or carry one of three signs. Building a string can cost n steps.',
 'O(n²) beyond answers for the growing strings kept by at most n active calls.',
 `static String[] solve(String s, int target) {
    ArrayList<String> out = new ArrayList<>();
    join(s, 0, target, 0, 0, "", out);
    return out.toArray(new String[0]);
}

static void join(String s, int i, int target, long total, long last, String path, ArrayList<String> out) {
    if (i == s.length()) {
        if (total == target) {
            out.add(path);
        }
        return;
    }
    long value = 0;
    for (int j = i; j < s.length(); j++) {
        if (j > i && s.charAt(i) == '0') {
            break;
        }
        value = value * 10 + s.charAt(j) - '0';
        if (i == 0) {
            join(s, j + 1, target, value, value, "" + value, out);
        } else {
            join(s, j + 1, target, total + value, value, path + "+" + value, out);
            join(s, j + 1, target, total - value, -value, path + "-" + value, out);
            long product = last * value;
            join(s, j + 1, target, total - last + product, product, path + "*" + value, out);
        }
    }
}`,
 [[['123',6],['1+2+3','1*2*3'],'Both legal expressions give 6.'],[['00',0],['0+0','0-0','0*0'],'00 is not a legal number.']],
 ['For 2 − 3 × 4, what signed last term is replaced?','−3','3','−1','The total already includes minus three. Replace it by minus twelve.'],
 'Use 1 to 4 digits and a target from −9999 to 9999.',([s,t])=>/^\d{1,4}$/.test(s)&&Math.abs(t)<=9999)
];
