'use strict';
const {graph,adjacency}=require('./graph-parts.cjs');
module.exports=[
{
  ...graph,at:[15,0],restricted:true,task:"Practise graphs with a trail map. Each place is a vertex and each two-way trail is an edge [u,v]. Return how many trails touch each place, starting at place 0.",
  story:["The village signposts","Kit plants a sign at every village. Walk each trail and paint one new arrow on both endpoint signs. A village with no trail keeps its blank sign.","trail","edges","house"],
  plan:["Make a zero counter for each vertex.","For each edge increase both endpoints’ counts because the trail runs both ways.","Read the resulting degrees in village order, including zero counts."],
  term:["Degree","The number of edges meeting a vertex in this two-way graph."],
  trap:"Counting only the first endpoint would treat a two-way trail as a one-way street.",
  approaches:["Searching E trails separately for each of V villages costs O(V × E) time. Counting both ends as each trail arrives visits the input once."],
  time:"O(V + E) to create V counters and visit E trails.",space:"O(V) for the answer and O(1) additional space.",
  code:`static int[] solve(int n, int[][] edges) {
    int[] degree = new int[n];
    for (int i = 0; i < edges.length; i++) {
        int u = edges[i][0];
        int v = edges[i][1];
        degree[u]++; // One arrow at the first end.
        degree[v]++; // A return arrow at the other end.
    }
    return degree;
}`,
  tests:[[[4,[[0,1],[0,2],[2,3]]],[2,1,2,1],"Villages 0 and 2 touch two trails each."],[[2,[]],[0,0],"Neither village has a trail."]],
  quiz:["How much does one two-way edge add to the total degree?","2","1","0","Both endpoints gain one trail."]
},
{
  ...graph,at:[15,1],task:"Visit every vertex of a connected two-way graph from 0. Return two rows, depth-first order then breadth-first order. Use neighbours in the input order. Different neighbour orders can give different valid walks.",
  story:["Two routes through the maze","Kit follows one corridor until stuck, then returns to the previous fork. Pip explores the same maze by lining up every room one step away before visiting more distant rooms.","corridor","edges","flag"],
  plan:["Build an ordered list of neighbours for every room. Each edge adds both directions.","For depth-first search (DFS), keep the active path in a stack. Visit a fresh neighbour or retreat when none remain.","For breadth-first search (BFS), put room 0 into a queue. Remove the oldest room and add unseen neighbours at the back. Mark rooms immediately on entry."],
  term:["Traversal","Visiting places by following links. A stack takes the newest arrival first. A queue takes the oldest first."],
  trap:"Use fresh visit marks for the second walk. Otherwise DFS has already marked every room.",
  approaches:["Scanning every edge again at each room takes O(V × E) time. Building neighbour lists once uses O(V + E) memory and avoids looking at unrelated corridors."],
  time:"O(V + E) because both walks inspect each room and each direction of each corridor once.",
  code:`static int[][] solve(int n, int[][] edges) {
${adjacency()}
    int[] dfs = new int[n];
    int[] stack = new int[n];
    int[] next = new int[n]; // Next neighbour to try at each fork.
    boolean[] seen = new boolean[n];
    int top = 0;
    stack[0] = 0;
    dfs[0] = 0;
    seen[0] = true;
    int used = 1;
    while (top >= 0) {
        int u = stack[top];
        if (next[u] == adj[u].length) {
            top--; // Return to the previous fork.
        } else {
            int v = adj[u][next[u]++];
            if (!seen[v]) {
                seen[v] = true;
                dfs[used++] = v;
                stack[++top] = v; // Go deeper.
            }
        }
    }
    int[] bfs = new int[n]; // Also acts as our queue.
    seen = new boolean[n];
    seen[0] = true;
    bfs[0] = 0;
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        int u = bfs[head];
        for (int j = 0; j < adj[u].length; j++) {
            int v = adj[u][j];
            if (!seen[v]) {
                seen[v] = true;
                bfs[tail++] = v; // Join the back of the line.
            }
        }
    }
    return new int[][]{dfs, bfs};
}`,
  tests:[[[5,[[0,1],[0,2],[1,3],[2,4]]],[[0,1,3,2,4],[0,1,2,3,4]],"DFS visits 3 before 2. BFS visits both direct neighbours first."],[[2,[[0,1]]],[[0,1],[0,1]],"There is just one corridor."]],
  limits:"Use 2 to 7 rooms numbered from 0 to n − 1 and 1 to 9 two-way corridors. Every room must be reachable from 0.",
  valid:([n,e])=>{if(n<2||n>7||e.length<1||e.length>9||!e.every(r=>r.length===2&&r[0]!==r[1]&&r.every(v=>v>=0&&v<n)))return false;const s=new Set([0]);for(let i=0;i<n;i++)for(const [u,v] of e)if(s.has(u)||s.has(v))s.add(u).add(v);return s.size===n;},
  quiz:["Which walk visits every room one step away before rooms two steps away?","BFS","DFS","Neither","The queue holds all earlier arrivals ahead of new rooms."]
},
{
  ...graph,at:[15,2],task:"Count the connected groups of vertices in a two-way graph. A vertex with no edges is a group by itself.",
  story:["The island mail fleet","Kit takes a boat to one unvisited island. Follow every bridge reachable from there. Only when that whole group has mail does Kit pay for another boat trip.","bridge","edges","island"],
  plan:["Build two-way neighbour lists and begin with no places marked.","Each unseen starting place begins a new component. Count it once and add that place to a queue.","Remove the front place and add all its unmarked neighbours. Mark them at once. Continue until every place has been reached."],
  term:["Connected component","A group where every pair can reach each other and there is no connection to outside places."],
  trap:"Scanning edges alone misses islands with no bridges. Check every vertex as a possible starting point.",
  approaches:["Starting a fresh walk from every island can take O(V × (V + E)) time with O(V + E) space. Sharing visit marks finishes each component only once."],
  code:`static int solve(int n, int[][] edges) {
${adjacency()}
    boolean[] seen = new boolean[n];
    int[] queue = new int[n];
    int groups = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) {
            continue;
        }
        groups++;
        seen[start] = true;
        queue[0] = start;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int u = queue[head];
            for (int j = 0; j < adj[u].length; j++) {
                int v = adj[u][j];
                if (!seen[v]) {
                    seen[v] = true;
                    queue[tail++] = v;
                }
            }
        }
    }
    return groups;
}`,
  tests:[[[6,[[0,1],[1,2],[3,4]]],3,"The groups are {0,1,2}, {3,4} and {5}."],[[3,[[0,1],[1,2],[2,0]]],1,"All three islands connect."],[[2,[]],2,"Each island needs its own boat."]],
  quiz:["When do we add one to the component count?","At an unseen starting vertex","At every edge","At every queue removal","One new start explores exactly one complete group."]
},
{
  at:[15,3],graph:'matrix',task:"In a square city table adj, a 1 means a direct road and 0 means none. Roads go both ways. Count groups of cities connected by direct or indirect roads.",
  story:["Colour the province atlas","Kit opens a road chart at an unpainted city. Follow each marked road to paint every city in reach. Pip opens a new paint jar only for the next unpainted city.","road","adj","jar"],
  plan:["Check each city. If it is unmarked, add one province.","Put the city on a stack and mark it. Remove the latest city and scan its row of roads.","Mark and add every new neighbour. When the stack empties, this province is complete."],
  term:["Adjacency matrix","A square table where row u and column v describe the link between u and v."],
  trap:"A city’s link to itself does not create another province. Mark it before scanning its row.",
  approaches:["Computing reachability between every pair by trying every intermediate city takes O(n³) time and O(n²) memory. A single walk per province needs just the city marks and stack."],
  time:"O(n²) because each of n cities has one row of n road entries to inspect.",space:"O(n) extra space for marks and a stack.",
  code:`static int solve(int[][] adj) {
    int n = adj.length;
    boolean[] seen = new boolean[n];
    int[] stack = new int[n];
    int groups = 0;
    for (int i = 0; i < n; i++) {
        if (seen[i]) {
            continue;
        }
        groups++;
        int size = 1;
        stack[0] = i;
        seen[i] = true;
        while (size > 0) {
            int u = stack[--size];
            for (int v = 0; v < n; v++) {
                if (adj[u][v] == 1 && !seen[v]) {
                    seen[v] = true;
                    stack[size++] = v;
                }
            }
        }
    }
    return groups;
}`,
  tests:[[[[[1,1,0],[1,1,0],[0,0,1]]],2,"Cities 0 and 1 share roads. City 2 is separate."],[[[[1]]],1,"A single city is one province."]],
  limits:"Use a 1 to 5 square grid of 0 and 1. Put 1 on the diagonal and use the same value for each pair in both directions.",
  valid:([a])=>a.length>=1&&a.length<=5&&a.every((r,i)=>r.length===a.length&&r[i]===1&&r.every((v,j)=>(v===0||v===1)&&a[j][i]===v)),
  quiz:["If A reaches B and B reaches C, how many provinces contain them?","1","2","3","A can travel through B to reach C."]
}];
