'use strict';
const {graph,directed,adjacency}=require('./graph-parts.cjs');
function critical(bridges){
  return `static ${bridges?'int[][]':'int[]'} solve(int n, int[][] edges) {
${adjacency({ids:true})}
    int[] tin = new int[n]; // Discovery times. Zero means unseen.
    int[] low = new int[n]; // Earliest discovery reachable by a back edge.
    int[] next = new int[n];
    int[] incoming = new int[n];
    Arrays.fill(incoming, -1);
    int[] stack = new int[n];${bridges?`
    int[][] found = new int[n][];
    int count = 0;`:`
    int[] children = new int[n];
    boolean[] cut = new boolean[n];`}
    int clock = 0;
    for (int start = 0; start < n; start++) {
        if (tin[start] != 0) {
            continue;
        }
        int top = 0;
        stack[0] = start;
        tin[start] = ++clock;
        low[start] = tin[start];
        while (top >= 0) {
            int u = stack[top];
            if (next[u] < adj[u].length) {
                int e = adj[u][next[u]++];
                if (e == incoming[u]) {
                    continue; // Ignore only the edge used to arrive.
                }
                int v = edges[e][0] == u ? edges[e][1] : edges[e][0];
                if (tin[v] == 0) {${bridges?'':`
                    children[u]++;`}
                    incoming[v] = e;
                    tin[v] = ++clock;
                    low[v] = tin[v];
                    stack[++top] = v; // Explore this child first.
                } else {
                    low[u] = Math.min(low[u], tin[v]); // An alternate link.
                }
            } else {
                top--; // All neighbours are finished.
                if (top >= 0) {
                    int parent = stack[top];
                    low[parent] = Math.min(low[parent], low[u]);${bridges?`
                    if (low[u] > tin[parent]) {
                        found[count++] = edges[incoming[u]]; // No way around.
                    }`:`
                    if (parent != start && low[u] >= tin[parent]) {
                        cut[parent] = true;
                    }
                } else if (children[start] >= 2) {
                    cut[start] = true; // Separate branches meet only here.`}
                }
            }
        }
    }${bridges?`
    return Arrays.copyOf(found, count);`:`
    int[] result = new int[n];
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (cut[i]) {
            result[count++] = i;
        }
    }
    return count == 0 ? new int[]{-1} : Arrays.copyOf(result, count);`}
}`;
}
module.exports=[
{
  ...directed,at:[15,43],task:"In a graph of one-way arrows, count groups where every pair of vertices can reach each other. Enter arrows as pairs. Build lists for the original and reversed directions.",
  story:["The round-trip post office","Kit follows one-way mail routes, stamping each station only after all outgoing work finishes. Pip flips every arrow and starts from the latest stamp. A return delivery now reveals one whole round-trip group.","arrow","edges","letter"],
  term:["Strongly connected component","A maximal group where every member can reach every other member following the arrows."],
  plan:["Use a depth-first walk, following one branch completely before returning. Save each vertex only when it finishes.","Reverse every arrow. Take the latest finished unvisited vertex first. Its reversed walk stays within its group because incoming groups in the original order have already been handled.","Mark every reached vertex and add one group. Continue in reverse finishing order."],
  trap:"Recording arrival order can merge separate groups. Record a vertex only when its walk finishes.",
  approaches:["Searching from every vertex takes O(V × (V + E)) time and may need O(V²) stored reachability answers. Kosaraju’s algorithm needs only two full graph walks."],
  code:`static int solve(int n, int[][] edges) {
${adjacency({directed:true})}
${adjacency({directed:true,reverse:true,name:'back',degree:'in',offset:'slot'})}
    int[] order = new int[n];
    int[] next = new int[n];
    int[] stack = new int[n];
    boolean[] seen = new boolean[n];
    int used = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) {
            continue;
        }
        seen[start] = true;
        int top = 0;
        stack[0] = start;
        while (top >= 0) {
            int u = stack[top];
            if (next[u] == adj[u].length) {
                order[used++] = u; // Stamp only on finishing.
                top--;
            } else {
                int v = adj[u][next[u]++];
                if (!seen[v]) {
                    seen[v] = true;
                    stack[++top] = v;
                }
            }
        }
    }
    seen = new boolean[n];
    int groups = 0;
    while (used > 0) {
        int start = order[--used];
        if (seen[start]) {
            continue;
        }
        groups++;
        seen[start] = true;
        int size = 1;
        stack[0] = start;
        while (size > 0) {
            int u = stack[--size];
            for (int j = 0; j < back[u].length; j++) {
                int v = back[u][j]; // Follow a reversed arrow.
                if (!seen[v]) {
                    seen[v] = true;
                    stack[size++] = v;
                }
            }
        }
    }
    return groups;
}`,
  tests:[[[5,[[0,1],[1,0],[1,2],[2,3],[3,2],[3,4]]],3,"The round-trip groups are {0,1}, {2,3} and {4}."],[[3,[[0,1],[1,2],[2,0]]],1,"Following the cycle connects every pair both ways."],[[2,[]],2,"Each isolated station is its own group."]],
  quiz:["When is a vertex added to the first walk’s order?","After finishing all its neighbours","Before leaving the start","Only on a cycle","The second walk depends on completion times."]
},
{
  ...graph,at:[15,44],task:"In a connected two-way graph, return every edge whose removal disconnects the graph. Any order of the returned pairs is valid.",
  story:["The bridge inspector’s notebook","Kit numbers islands on arrival and explores one branch at a time. At each return Pip asks whether a side trail reaches the parent island or an earlier one. If none does, mark the only crossing.","crossing","edges","island"],
  term:["Bridge","An edge whose removal breaks a connected group into more groups."],
  plan:["Assign each newly visited vertex its discovery number tin. Initialise low to that number. It records the earliest visit reachable by descending the branch and taking a different edge back.","Follow unseen neighbours with a stack. For a visited neighbour other than the incoming edge, lower the current low using its discovery number.","When returning from child u, pass its low to the parent. If low[u] exceeds the parent’s discovery number, this child cannot reach the parent or earlier vertices by another route. Report that edge."],
  trap:"Use a strict greater-than test. An alternate path reaching the parent itself is enough to avoid needing this edge.",
  approaches:["Removing every road in turn and checking connectivity takes O(E × (V + E)) time with O(V + E) space. Passing the earliest reachable discovery number upward finds all bridges during one depth-first walk."],
  code:critical(true),
  tests:[[[4,[[0,1],[1,2],[2,0],[2,3]]],[[2,3]],"Only the final island lacks a second route."],[[3,[[0,1],[1,2],[2,0]]],[],"After removing any triangle edge the remaining route still connects everyone."],[[3,[[0,1],[1,2]]],[[1,2],[0,1]],"Both links are bridges. The deeper one finishes first."]],
  limits:"Use 2 to 7 connected places numbered 0 through n − 1. Enter up to 9 different pairs of distinct places.",
  valid:([n,e])=>{if(n<2||n>7||e.length>9||!e.every(r=>r.length===2&&r[0]!==r[1]&&r.every(v=>v>=0&&v<n))||new Set(e.map(([x,y])=>Math.min(x,y)*n+Math.max(x,y))).size!==e.length)return false;const seen=new Set([0]);for(let i=0;i<n;i++)for(const [x,y] of e)if(seen.has(x)||seen.has(y))seen.add(x).add(y);return seen.size===n},
  quiz:["Is an edge on a triangle a bridge?","No","Always","Only if visited first","The two other sides provide a path around it."]
},
{
  ...graph,at:[15,45],task:"Find all vertices whose removal, with their incident edges, increases the number of connected groups. Return them in ascending order, or [−1] if none exist. A graph may already be disconnected.",
  story:["The hillside transfer hubs","Kit follows hillside paths one branch at a time. Pip circles each transfer hub that a lower branch cannot bypass. At the first station count separate outgoing exploration branches.","path","edges","house"],
  term:["Articulation point","A vertex whose removal creates more connected components than before."],
  plan:["Visit each group by depth-first search. Record discovery time tin and the earliest discovery low reachable from each branch by another edge.","When a child finishes, update its parent. A non-root parent is essential when this child cannot reach a place earlier than that parent without it.","A walk’s first vertex is essential only if it started at least two separate child branches. Read the marks in vertex order."],
  trap:"Use greater than or equal for a non-root. A return path reaching only the parent cannot help if the parent itself disappears.",
  approaches:["Removing each vertex and recounting groups takes O(V × (V + E)) time and O(V + E) space. Reusing discovery and return information checks every vertex in one walk."],
  code:critical(false),
  tests:[[[5,[[0,1],[1,2],[2,0],[1,3],[3,4]]],[1,3],"Removing either 1 or 3 cuts off the tail."],[[3,[[0,1],[1,2],[2,0]]],[-1],"A triangle stays connected after any single removal."],[[4,[[0,1],[0,2],[3,3]]],[0],"The root has two branches. A separate self-loop adds no critical vertex."]],
  limits:"Use 1 to 7 places numbered from 0 to n − 1. Enter up to 9 two-way pairs, including self-loops if desired.",
  valid:([n,e])=>n>=1&&n<=7&&e.length<=9&&e.every(r=>r.length===2&&r.every(v=>v>=0&&v<n)),
  quiz:["How many separate search children make a root critical?","At least two","Only one","Zero","Two different branches would be separated by removing their common root."]
}];
