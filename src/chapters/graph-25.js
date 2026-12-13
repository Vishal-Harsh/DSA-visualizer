'use strict';
const {grid,dirs,minimax,dijkstra,weighted}=require('./graph-parts.cjs');
module.exports=[
{
  ...grid,at:[15,25],task:"Travel through open cells (1) in a grid with walls (0). Move up, down, left or right. Find the fewest moves from [sr,sc] to [tr,tc], or −1 if unreachable. Coordinates start at 0.",
  story:["The garden maze sprint","Kit leaves the start gate and marks each reachable path tile with the first second it can be reached. Move outwards one layer at a time until the finish gate appears.","tile","a","tile"],
  plan:["Write zero at the starting square and −1 everywhere else. Queue the start.","Visit open neighbours in four directions, recording one more move than the current distance. Mark them before adding them to the queue.","Stop upon taking the destination from the queue. No longer path could arrive earlier. Return −1 if it never arrives."],
  term:["Breadth-first search","Exploring all squares at one distance before squares one step farther away."],
  trap:"Distance counts moves. Starting and finishing at the same square costs zero.",
  approaches:["Trying every simple path can branch four ways at each step, taking exponential time. A queue with visit marks explores each open cell once."],
  code:`static int solve(int[][] a, int sr, int sc, int tr, int tc) {
    int rows = a.length;
    int cols = a[0].length;
${dirs}
    int[][] dist = new int[rows][cols];
    for (int i = 0; i < rows; i++) {
        Arrays.fill(dist[i], -1);
    }
    dist[sr][sc] = 0;
    int[] queue = new int[rows * cols];
    queue[0] = sr * cols + sc;
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        int row = queue[head] / cols;
        int col = queue[head] % cols;
        if (row == tr && col == tc) {
            return dist[row][col];
        }
        for (int d = 0; d < 4; d++) {
            int x = row + dr[d];
            int y = col + dc[d];
            if (x >= 0 && x < rows && y >= 0 && y < cols && a[x][y] == 1 && dist[x][y] < 0) {
                dist[x][y] = dist[row][col] + 1;
                queue[tail++] = x * cols + y;
            }
        }
    }
    return -1;
}`,
  tests:[[[[[1,0,1],[1,1,1]],0,0,0,2],4,"Go down, right twice and up around the wall."],[[[[1,0,1]],0,0,0,2],-1,"The wall blocks the only row."],[[[[1]],0,0,0,0],0,"Both gates coincide."]],
  limits:"Use 1 to 4 equal rows of 1 to 5 columns of 0 and 1. Both coordinates must point to 1.",
  valid:([a,x,y,u,v])=>a.length>=1&&a.length<=4&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(t=>t===0||t===1))&&a[x]?.[y]===1&&a[u]?.[v]===1,
  quiz:["Why does the first visit give the fewest moves?","All moves cost one and nearer layers go first","Walls cost less","Diagonal moves are allowed","The queue finishes each distance before the next one."]
},
{
  at:[15,26],diagram:"Height map",task:"Walk from the top left to the bottom right by horizontal or vertical steps. The effort is the largest single height change along your path. Return the smallest possible effort.",
  story:["The gentlest mountain pass","Kit chooses a trail for a little cart. Record the steepest ledge crossed on each route. Pip takes the route card with the gentlest worst ledge and tests the next four steps.","ledge","a","stair"],
  plan:["Mark the starting effort as zero. Put the easiest known route first in a priority queue.","For each step take the larger of the current effort and the absolute height change. Improve the neighbour if this is smaller than its record.","Stop when the destination leaves the queue. A path’s worst ledge cannot get smaller by walking farther."],
  term:["Bottleneck","The hardest single step controlling a whole route. A queue entry stores effort × cell count + cell index."],
  trap:"Adding height changes measures total work. Here only the worst step matters.",
  approaches:["Trying all paths takes exponential time. Binary searching the permitted step height with a reachability walk takes O(N × log(H + 1)) time and O(N) space for N cells and maximum height H. A priority queue uses one guided search independent of H."],
  time:"O(N log(N + 1)) because N cells have at most four edges each and queue changes take logarithmic time.",space:"O(N) for the effort table and waiting routes.",
  code:minimax(),
  tests:[[[[[1,2,2],[3,8,2],[5,3,5]]],2,"Take heights 1, 3, 5, 3, 5. No change exceeds 2."],[[[[8]]],0,"The hiker makes no steps."]],
  limits:"Use 1 to 4 equal rows and 1 to 4 columns of heights from 1 to 99.",valid:([a])=>a.length>=1&&a.length<=4&&a[0].length>=1&&a[0].length<=4&&a.every(r=>r.length===a[0].length&&r.every(v=>v>=1&&v<=99)),
  quiz:["A path changes height by 2, 5 and 1. What effort does it need?","5","8","1","Choose the largest change."]
},
{
  at:[15,27],graph:'directed',task:"Each flight [u,v,price] goes one way. Find the cheapest fare from src to dst with at most k intermediate stops. Return −1 if there is no such trip.",
  story:["The flight coupon limit","Kit gets one flight coupon per round. Copy yesterday’s cheapest fares onto a fresh board, then try each ticket using only yesterday’s board. Pip prevents spending two coupons in one round.","flight","edges","ticket"],
  term:["Intermediate stop","A city between departure and arrival. A trip with k stops takes k + 1 flights."],
  plan:["Start with zero cost at src and a large value elsewhere.","Repeat k + 1 rounds. Copy the old fares to allow shorter trips. Add just one flight from an old fare and keep any improvement.","Read the destination. A still-unknown cost means no trip meets the limit."],
  trap:"Updating one board in place can let the next flight use a fare discovered this round, adding too many flights.",
  approaches:["Trying all routes branches at every city and can take exponential time. Saving the best fare for each flight count needs O(k × V) storage. Two fare boards suffice."],
  time:"O((k + 1) × (V + E)) for a copy of V fares and a scan of E flights each round.",space:"O(V) for two fare boards.",
  code:`static int solve(int n, int[][] edges, int src, int dst, int k) {
    int[] dist = new int[n];
    Arrays.fill(dist, 1000000000);
    dist[src] = 0;
    for (int round = 0; round <= k; round++) {
        int[] next = Arrays.copyOf(dist, n); // Keep shorter routes too.
        for (int i = 0; i < edges.length; i++) {
            int u = edges[i][0];
            int v = edges[i][1];
            int fare = dist[u] + edges[i][2]; // Read only the old board.
            next[v] = Math.min(next[v], fare);
        }
        dist = next;
    }
    return dist[dst] == 1000000000 ? -1 : dist[dst];
}`,
  tests:[[[3,[[0,1,3],[1,2,4],[0,2,9]],0,2,1],7,"Changing planes at 1 saves 2."],[[3,[[0,1,3],[1,2,4]],0,2,0],-1,"There is no direct flight."]],
  limits:"Use 2 to 7 cities from 0 to n − 1 and up to 9 flights costing 1 to 99. Pick different source and destination cities and k from 0 through n − 1.",
  valid:([n,e,s,t,k])=>n>=2&&n<=7&&s>=0&&s<n&&t>=0&&t<n&&s!==t&&k>=0&&k<n&&e.length<=9&&e.every(r=>r.length===3&&r[0]!==r[1]&&r[0]>=0&&r[0]<n&&r[1]>=0&&r[1]<n&&r[2]>=1&&r[2]<=99),
  quiz:["How many flights are possible with two stops?","At most 3","At most 2","At most 1","Three flights have two cities between start and destination."]
},
{
  at:[15,28],diagram:"Number states",task:"On each step multiply the current number by one value from a, then keep the remainder after division by 100000. Find the fewest steps from start to end or return −1 if impossible.",
  story:["The five-digit clock dial","Kit turns a dial by tapping multiplier buttons. Only the last five digits remain. Pip puts each fresh reading in a queue with its tap count, skipping numbers already marked.","button","a","key"],
  plan:["Treat each possible reading as a vertex. Add the start to a queue at distance zero.","For each reading try every multiplier and take the remainder. Store only previously unseen readings with one more tap.","The first visit to end is shortest because all taps cost one step. An empty queue means the target is unreachable."],
  term:["Implicit graph","A set of possible moves generated only when needed. Here each multiplier gives an outgoing arrow."],
  trap:"Two different products may give the same remainder. Mark the remainder as visited to avoid repeating a cycle.",
  approaches:["Exploring all button sequences without remembering readings can loop forever. An explicit graph of all 100000 × n moves also wastes memory. Generate each reading’s neighbours only when needed."],
  time:"O(100000 × n) expected at worst because each of 100000 readings tries n multipliers using a lookup table.",space:"O(100000) for distances and the queue in the worst case.",
  code:`static int solve(int[] a, int start, int end) {
    HashMap<Integer, Integer> dist = new HashMap<>();
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    dist.put(start, 0);
    queue.add(start);
    while (!queue.isEmpty()) {
        int u = queue.remove();
        int steps = dist.get(u);
        if (u == end) {
            return steps;
        }
        for (int i = 0; i < a.length; i++) {
            int v = (u * a[i]) % 100000; // Keep five digits.
            if (!dist.containsKey(v)) {
                dist.put(v, steps + 1);
                queue.add(v);
            }
        }
    }
    return -1;
}`,
  tests:[[[[2,3],2,12],2,"Use ×2 then ×3."],[[[1],4,9],-1,"The only button leaves 4 unchanged."],[[[2],50001,2],1,"100002 leaves a remainder of 2."]],
  limits:"Use 1 to 4 multipliers from 1 to 10000 and start and end from 1 to 99999. Choose a short search that visits at most 40 readings.",
  valid:([a,s,t])=>{if(a.length<1||a.length>4||a.some(v=>v<1||v>10000)||s<1||t<1||s>=100000||t>=100000)return false;const seen=new Set([s]);for(const x of seen){if(x===t)return true;for(const k of a)seen.add(x*k%100000);if(seen.size>40)return false}return true},
  quiz:["What happens if start already equals end?","Return 0","Return 1","Return −1","No button press is required."]
},
{
  ...weighted,at:[15,29],task:"Each road [u,v,time] joins two places in both directions and has positive time. Count shortest routes from 0 to n − 1 in this connected map. Return the count modulo 1000000007.",
  story:["The fastest parade routes","Kit times each parade route. At a new record erase the old tally. When another route arrives at exactly the record time, Pip adds its teams to the count.","road","edges","flag"],
  plan:["Start with one route of time zero at 0. Each queue entry stores time × n + vertex.","Visit the quickest waiting arrival. A shorter time replaces the neighbour’s time and copies the current route count. A tie adds that count.","All roads take positive time so every earlier contributor is processed before its destination. Read the final tally."],
  trap:"Do not add old routes when the time improves. They are slower and no longer qualify. Use long for large travel times.",
  approaches:["Enumerating all simple routes may require factorial time. Keeping the minimum time and its count together processes equally quick routes without tracing each one separately."],
  code:`static int solve(int n, int[][] edges) {
${dijkstra({count:true})}
    return ways[n - 1];
}`,
  tests:[[[4,[[0,1,1],[0,2,2],[1,3,3],[2,3,2]]],2,"Both routes take four minutes."],[[2,[[0,1,5]]],1,"Only one road connects the two places."]],
  limits:"Use 1 to 7 connected places numbered from 0 to n − 1. Give up to 9 different roads [u,v,time] with time from 1 to 99.",
  valid:([n,e])=>{if(n<1||n>7||e.length>9||!e.every(r=>r.length===3&&r[0]!==r[1]&&r[0]>=0&&r[0]<n&&r[1]>=0&&r[1]<n&&r[2]>=1&&r[2]<=99)||new Set(e.map(([x,y])=>Math.min(x,y)*n+Math.max(x,y))).size!==e.length)return false;const seen=new Set([0]);for(let i=0;i<n;i++)for(const [a,b] of e)if(seen.has(a)||seen.has(b))seen.add(a).add(b);return seen.size===n},
  quiz:["Which discovery adds to an existing count?","A route with the same best time","A slower route","A strictly faster route","Tied routes all qualify, while faster discoveries replace the old record."]
}];
