'use strict';
const {graph,directed,adjacency,kahn}=require('./graph-parts.cjs');
module.exports=[
{
  ...graph,at:[15,11],task:"Does a two-way graph contain a cycle? Enter each two-way connection once as a pair. The code builds neighbour lists before walking the graph.",
  story:["The looping woodland trail","Kit records the trail used to reach each campsite. Pip waves at a camp seen earlier. If the trail leads to an old camp other than the one Kit arrived from, a loop has closed.","trail","edges","tree"],
  plan:["Start a queue in each unvisited group. Mark a camp and record the parent it came from.","For each neighbour, add unseen camps to the queue. Ignore the direct path back to the parent.","A different already-seen neighbour closes a loop. Return false only after all groups are checked."],
  term:["Cycle","A route back to its start without simply walking back along the same edge."],
  trap:"Every two-way edge appears twice in the neighbour lists. The return edge to the parent alone is no cycle.",
  approaches:["Removing each edge and checking whether its endpoints stay connected takes O(E × (V + E)) time. Recording parents detects the extra connection during one walk."],
  code:`static boolean solve(int n, int[][] edges) {
${adjacency()}
    int[] parent = new int[n];
    Arrays.fill(parent, -2); // Unseen.
    int[] queue = new int[n];
    for (int start = 0; start < n; start++) {
        if (parent[start] != -2) {
            continue;
        }
        parent[start] = -1; // The first camp has no parent.
        queue[0] = start;
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int u = queue[head];
            for (int j = 0; j < adj[u].length; j++) {
                int v = adj[u][j];
                if (parent[v] == -2) {
                    parent[v] = u;
                    queue[tail++] = v;
                } else if (v != parent[u]) {
                    return true; // A second route closes a loop.
                }
            }
        }
    }
    return false;
}`,
  tests:[[[4,[[0,1],[1,2],[2,0]]],true,"The triangle closes at 0."],[[3,[[0,1],[1,2]]],false,"A line has no route back without reusing an edge."]],
  quiz:["Which visited neighbour may be ignored?","The direct parent","Every visited neighbour","Only vertex 0","The edge to the parent is the one just used to arrive."]
},
{
  ...graph,at:[15,12],task:"Can you divide all places into two groups so every connection joins different groups? Return true if possible.",
  story:["Two colours for the fair","Kit paints the first hut blue. Every hut connected to blue must be gold, and every neighbour of gold must be blue. Pip checks for a bridge with matching colours at its ends.","bridge","edges","house"],
  plan:["Use colour 0 for undecided and 1 or 2 for the two groups. Start each unpainted group with colour 1.","Put newly painted places in a queue. A neighbour must have the other colour, which is 3 minus the current colour.","If a bridge joins matching colours, return false. Otherwise all groups work."],
  term:["Bipartite graph","A graph whose vertices can be split into two groups with no edge inside either group."],
  trap:"A disconnected part can still contain a conflict. Start again at every uncoloured vertex.",
  approaches:["Trying two colours independently at V places gives 2^V assignments, each needing up to E checks. A painted place forces its neighbours’ colours, avoiding those trials."],
  code:`static boolean solve(int n, int[][] edges) {
${adjacency()}
    int[] colour = new int[n];
    int[] queue = new int[n];
    for (int start = 0; start < n; start++) {
        if (colour[start] != 0) {
            continue;
        }
        colour[start] = 1;
        int tail = 1;
        queue[0] = start;
        for (int head = 0; head < tail; head++) {
            int u = queue[head];
            for (int j = 0; j < adj[u].length; j++) {
                int v = adj[u][j];
                if (colour[v] == 0) {
                    colour[v] = 3 - colour[u]; // Choose the other group.
                    queue[tail++] = v;
                } else if (colour[v] == colour[u]) {
                    return false;
                }
            }
        }
    }
    return true;
}`,
  tests:[[[4,[[0,1],[1,2],[2,3],[3,0]]],true,"Alternate 1, 2, 1, 2 around the square."],[[3,[[0,1],[1,2],[2,0]]],false,"Three connected huts in a triangle would need a third colour."]],
  quiz:["What colour should a neighbour of group 2 take?","1","2","0","Every edge must cross the two groups."]
},
{
  ...directed,at:[15,13],task:"Each arrow [u,v] says u must come before v. There are no directed cycles. Build neighbour lists and return any order respecting every arrow.",
  story:["The theatre opening checklist","Kit queues stage jobs that need no earlier work. Each finished job removes one waiting tag from every job depending on it. Pip queues each newly ready job behind the others.","arrow","edges","ticket"],
  plan:["Count incoming arrows for every job. Line up jobs with count zero.","Remove the front job and reduce the incoming count of each job it unlocks.","When a count reaches zero, append that job. The queue doubles as the final order."],
  term:["Topological order","A list of vertices in which every arrow points from an earlier vertex to a later one."],
  trap:"Keep the count of all requirements. One completed job may leave several others unfinished.",
  approaches:["Trying all V! orders takes factorial time and O(V) extra space. Looking for a ready job by repeated scans needs O(V² + E) time. A queue remembers exactly which jobs are ready."],
  code:`static int[] solve(int n, int[][] edges) {
${kahn()}
    return order;
}`,
  tests:[[[4,[[0,2],[1,2],[2,3]]],[0,1,2,3],"Jobs 0 and 1 can swap, but 2 must wait for both."],[[3,[[2,0],[0,1]]],[2,0,1],"Only 2 starts with no incoming arrows."]],
  limits:"Use 1 to 7 jobs from 0 to n − 1. Give up to 9 arrows without any directed cycle.",
  valid:([n,e])=>{if(n<1||n>7||e.length>9||!e.every(r=>r.length===2&&r.every(v=>v>=0&&v<n)))return false;const done=new Set();for(let i=0;i<n;i++){const u=Array.from({length:n},(_,i)=>i).find(x=>!done.has(x)&&e.every(([a,b])=>b!==x||done.has(a)));if(u===undefined)return false;done.add(u)}return true},
  quiz:["Which jobs start in the queue?","Jobs with no incoming arrows","Jobs with no outgoing arrows","Only job 0","An incoming arrow represents an unfinished earlier job."]
},
{
  ...directed,at:[15,14],task:"Does a one-way graph have a cycle, a route that follows arrows and returns to its start? Enter arrows as pairs. The code builds neighbour lists.",
  story:["Untangle the delivery slips","Each parcel waits for any slips pointing to it. Kit clears parcels with no slips and removes their outgoing slips. If the queue empties with parcels still waiting, a loop has trapped the line.","slip","edges","box"],
  plan:["Count incoming arrows and queue the places with none.","Process queued places one by one, removing their outgoing arrows from the counts. Add any place whose count drops to zero.","If fewer than n places entered the queue, the remaining graph contains a cycle. Every remaining place has an earlier place still waiting."],
  term:["Indegree","How many arrows enter a vertex."],
  trap:"A place can be seen from two different paths without a directed cycle. Count unresolved incoming arrows instead.",
  approaches:["Starting a new reachability search from every vertex can take O(V × (V + E)) time. Clearing ready vertices once leaves only cycles and places waiting on them."],
  code:`static boolean solve(int n, int[][] edges) {
${kahn()}
    return tail < n; // Some vertices can never become ready.
}`,
  tests:[[[4,[[0,1],[1,2],[2,1],[2,3]]],true,"1 waits on 2 while 2 waits on 1."],[[3,[[0,1],[0,2],[1,2]]],false,"All arrows point forward in order 0, 1, 2."]],
  quiz:["What if all vertices enter the queue?","There is no cycle","A cycle is guaranteed","The graph must be empty","A cycle would leave at least one incoming arrow at every cycle vertex."]
},
{
  ...directed,at:[15,15],task:"A terminal place has no outgoing arrow. Return all places where every possible path must eventually stop at a terminal place. Use ascending order.",
  story:["The maze exit guarantee","Kit marks each dead end with a safe flag. Walk the arrows backwards and cross out each known-safe route from the map. Pip plants a flag only after every way out is safe.","arrow","edges","flag"],
  plan:["Count each place’s ways out and build lists of arrows pointing back to earlier places.","Queue terminal places. Each safe place removes one uncertain option from its predecessors. Queue a predecessor only after all its options are safe.","Read all places with zero remaining options in numerical order."],
  term:["Terminal vertex","A place with no outgoing edges. A walk stops there."],
  trap:"Having one route to an exit is insufficient if another route leads to a loop.",
  approaches:["Following every route separately can repeat paths exponentially and must stop revisiting cycles. Removing confirmed exits in reverse processes each arrow once."],
  code:`static int[] solve(int n, int[][] edges) {
${kahn(true)}
    int[] safe = new int[tail];
    int size = 0;
    for (int u = 0; u < n; u++) {
        if (need[u] == 0) {
            safe[size++] = u; // All original exits are safe.
        }
    }
    return safe;
}`,
  tests:[[[5,[[0,1],[1,0],[1,2],[2,3]]],[2,3,4],"1 can escape but can also loop through 0. Only 2, 3 and 4 always finish."],[[1,[[0,0]]],[],"A self-loop can run forever."]],
  quiz:["Why is a terminal place safe immediately?","There is no next move","It has no incoming arrows","It must be vertex 0","Every path starting there ends at once."]
}];
