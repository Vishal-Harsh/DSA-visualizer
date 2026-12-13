'use strict';
const {graph,directed,adjacency,kahn}=require('./graph-parts.cjs');
const courses={
  ...directed,reverse:true,
  limits:"Use 1 to 7 courses from 0 to n − 1 and up to 9 different pairs [course, required course].",
  valid:([n,e])=>n>=1&&n<=7&&e.length<=9&&e.every(r=>r.length===2&&r.every(v=>v>=0&&v<n))&&new Set(e.map(r=>r.join(','))).size===e.length
};
module.exports=[
{
  ...courses,at:[15,16],task:"Each pair [a,b] means course b is required before a. Can all n courses be completed?",
  story:["Unlock every classroom","Kit tests classroom keys. A completed lesson removes one lock from every room it opens. Pip counts the rooms that finally have no locks. Can Kit open the whole school?","lock","edges","key"],
  term:["Prerequisite","A course that must be completed before another one can start."],
  plan:["Draw each link from the required course to the waiting course. Count the locks on each room.","Queue rooms with no locks. Finishing one removes a lock from each waiting room and releases new rooms.","All courses are possible exactly when n rooms become ready."],
  trap:"The input gives the waiting course first, so build each arrow from the second number to the first.",
  approaches:["Trying all n! schedules takes factorial time. Rechecking every course repeatedly takes O(n² + E) time with stored requirements. One queue processes only newly available rooms."],
  code:`static boolean solve(int n, int[][] edges) {
${kahn(true)}
    return tail == n; // Every course became available.
}`,
  tests:[[[4,[[2,0],[2,1],[3,2]]],true,"Finish 0 and 1, then 2, then 3."],[[2,[[0,1],[1,0]]],false,"Each course waits for the other."]],
  quiz:["What does [2,0] mean?","Finish 0 before 2","Finish 2 before 0","Choose either course","The second entry is the prerequisite."]
},
{
  ...courses,at:[15,17],task:"Each pair [a,b] requires course b before course a. Return one order to finish all n courses, or an empty array if none exists.",
  story:["Print the graduation timetable","Kit prints courses with no waiting slips. When a course is printed, tear off its slips from later courses. Pip appends every newly cleared course to the timetable.","slip","edges","book"],
  term:["Topological sort","An ordering that puts each requirement ahead of the work that needs it."],
  plan:["Count every course’s requirements and list which courses depend on each one.","Start a queue with all courses that have no requirements. Finish the front course and append courses whose final requirement disappears.","Return the queue order if it contains all courses. An unfinished cycle requires an empty result."],
  trap:"A partly printed timetable is invalid. Check the number of printed courses before returning it.",
  approaches:["Testing every permutation takes factorial time and O(n) order space. Counting remaining requirements produces a valid order directly without trying alternatives."],
  code:`static int[] solve(int n, int[][] edges) {
${kahn(true)}
    if (tail < n) {
        return new int[0]; // Some requirements form a loop.
    }
    return order;
}`,
  tests:[[[3,[[0,2],[1,0]]],[2,0,1],"2 unlocks 0 and 0 unlocks 1."],[[3,[[1,0],[0,1]]],[],"Course 2 is free but the other two are stuck."],[[2,[]],[0,1],"Either order is valid. This queue starts at course 0."]],
  quiz:["When two courses have no remaining requirements, which one is allowed first?","Either","Only the lower number","Only the higher number","Both are ready. The queue chooses one valid order."]
},
{
  at:[15,18],task:"Words are already sorted in an unknown alphabet using the first k lowercase English letters. Return any possible alphabet order, or an empty string if the list contradicts itself.",
  story:["Decode the moon library","Kit checks neighbouring titles. The first different letters reveal which letter card must stand ahead of another. Pip queues the cards with no unfinished rules and builds the moon alphabet.","title","words","letter"],
  term:["Prefix","A beginning of a word. A shorter word comes before any longer word starting with that whole shorter word."],
  plan:["Compare each adjacent pair until the first difference. Add that one ordering rule. Reject a longer word placed before its own prefix.","Count rules pointing to each letter. Queue every letter with no unfinished rule, including unseen letters.","Read each queued letter and remove its outgoing rules. If all k letters appear, return that order. Otherwise a cycle makes it impossible."],
  trap:"Later differences cannot give extra rules. The first disagreement already decides word order.",
  approaches:["Testing all k! alphabets against the words takes factorial time. Using only the first disagreement gives a smaller graph of necessary rules."],
  time:"O(L + k²) for L input letters and a k by k table of possible rules.",space:"O(k²) for the rule table plus O(k) for counts and queue.",
  code:`static String solve(String[] words, int k) {
    boolean[][] before = new boolean[k][k];
    int[] need = new int[k];
    for (int i = 1; i < words.length; i++) {
        String a = words[i - 1];
        String b = words[i];
        int j = 0;
        while (j < a.length() && j < b.length() && a.charAt(j) == b.charAt(j)) {
            j++;
        }
        if (j == b.length() && j < a.length()) {
            return ""; // Longer word before its prefix.
        }
        if (j < a.length() && j < b.length()) {
            int u = a.charAt(j) - 'a';
            int v = b.charAt(j) - 'a';
            if (!before[u][v]) {
                before[u][v] = true;
                need[v]++;
            }
        }
    }
    int[] queue = new int[k];
    int tail = 0;
    for (int i = 0; i < k; i++) {
        if (need[i] == 0) {
            queue[tail++] = i;
        }
    }
    StringBuilder answer = new StringBuilder();
    for (int head = 0; head < tail; head++) {
        int u = queue[head];
        answer.append((char) ('a' + u));
        for (int v = 0; v < k; v++) {
            if (before[u][v]) {
                need[v]--;
                if (need[v] == 0) {
                    queue[tail++] = v;
                }
            }
        }
    }
    return tail == k ? answer.toString() : "";
}`,
  tests:[[[["bb","ba","ac","cc"],3],"bac","The first two titles give b before a. The last two give a before c."],[[["aba","ab"],2],"","The longer title wrongly precedes its prefix."],[[["a","b","a"],2],"","Each letter is required before the other."]],
  limits:"Use k from 1 to 6 and 1 to 7 words of 1 to 6 letters from the first k lowercase English letters.",
  valid:([a,k])=>k>=1&&k<=6&&a.length>=1&&a.length<=7&&a.every(s=>/^[a-z]{1,6}$/.test(s)&&[...s].every(c=>c.charCodeAt(0)-97<k)),
  quiz:["Comparing ab and ac gives which rule?","b before c","a before b","a before c","The first letter matches. Only the next pair decides the order."]
},
{
  ...directed,at:[15,19],task:"Each [u,v,w] is a one-way link of length w. No directed cycle exists. Return shortest distances from 0, using −1 for unreachable places.",
  story:["Downhill parcel network","Kit sends parcels along one-way mountain paths. Wait until all earlier stations have reported before sending a parcel onwards. Pip keeps only the smallest mileage written at each station.","path","edges","box"],
  term:["Relaxation","Trying a route through the current place and updating a neighbour if the new route is shorter."],
  plan:["List outgoing edge indexes and count incoming paths. Queue all stations with none.","Set distance to 0 at the start and −1 everywhere else. Process each outgoing route from a reached station and keep the cheaper distance.","Release a station after its final incoming path is checked. Even unreachable stations must release their arrows."],
  trap:"Never add a weight to −1. It marks a place that has no known route.",
  approaches:["Trying every route may take exponential time. Repeatedly checking every edge up to V − 1 times takes O(V × E) time. Handling stations only after all predecessors makes one pass sufficient."],
  code:`static int[] solve(int n, int[][] edges) {
${adjacency({directed:true,ids:true})}
    int[] dist = new int[n];
    Arrays.fill(dist, -1);
    dist[0] = 0;
    int[] need = new int[n];
    for (int i = 0; i < edges.length; i++) {
        need[edges[i][1]]++;
    }
    int[] queue = new int[n];
    int tail = 0;
    for (int i = 0; i < n; i++) {
        if (need[i] == 0) {
            queue[tail++] = i;
        }
    }
    for (int head = 0; head < tail; head++) {
        int u = queue[head];
        for (int j = 0; j < adj[u].length; j++) {
            int e = adj[u][j];
            int v = edges[e][1];
            if (dist[u] >= 0) {
                int next = dist[u] + edges[e][2];
                if (dist[v] < 0 || next < dist[v]) {
                    dist[v] = next;
                }
            }
            need[v]--;
            if (need[v] == 0) {
                queue[tail++] = v;
            }
        }
    }
    return dist;
}`,
  tests:[[[4,[[0,1,8],[0,2,2],[2,1,3],[1,3,4]]],[0,5,2,9],"Going through 2 improves the path to 1 and then to 3."],[[3,[[1,2,5]]],[0,-1,-1],"No path leaves 0."]],
  limits:"Use 1 to 7 vertices from 0 to n − 1 and up to 9 triples [u,v,w] with weights 1 to 99. No directed cycles.",
  valid:([n,e])=>{if(n<1||n>7||e.length>9||!e.every(([u,v,w,...r])=>!r.length&&u>=0&&u<n&&v>=0&&v<n&&w>=1&&w<=99))return false;const done=new Set();for(let i=0;i<n;i++){const u=Array.from({length:n},(_,i)=>i).find(x=>!done.has(x)&&e.every(([a,b])=>b!==x||done.has(a)));if(u===undefined)return false;done.add(u)}return true},
  quiz:["Why wait until a station’s incoming arrows are checked?","All possible earlier improvements are then known","All routes weigh one","The station may move","Each earlier station has already sent its best possible distance."]
},
{
  ...graph,at:[15,20],task:"Each two-way edge takes exactly one step. Return the fewest steps from 0 to every vertex. Use −1 where no path exists.",
  story:["The one-minute train map","Kit boards a train at station 0. Every link takes a minute. Mark all stations one stop away before travelling farther. The first ticket stamp at a station shows its fastest arrival.","link","edges","train"],
  plan:["Build two-way lists. Set the distance of station 0 to zero and all others to −1.","Use a queue. Each time a station leaves the front, give every unreached neighbour one more than its distance.","Add those neighbours to the back. The queue explores increasing distances, so the first discovery is final."],
  term:["Breadth-first search","A walk that visits nearer layers before farther ones."],
  trap:"A path with fewer links is faster here only because every link has the same cost.",
  approaches:["Trying every route can take exponential time. Rechecking all edges V − 1 times takes O(V × E) time. A queue needs only one visit per station for unit lengths."],
  code:`static int[] solve(int n, int[][] edges) {
${adjacency()}
    int[] dist = new int[n];
    Arrays.fill(dist, -1);
    dist[0] = 0;
    int[] queue = new int[n];
    queue[0] = 0;
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        int u = queue[head];
        for (int j = 0; j < adj[u].length; j++) {
            int v = adj[u][j];
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                queue[tail++] = v;
            }
        }
    }
    return dist;
}`,
  tests:[[[5,[[0,1],[1,2],[2,3],[0,3]]],[0,1,2,1,-1],"Station 3 is a direct stop. Station 4 is isolated."],[[2,[[1,0]]],[0,1],"A two-way connection works in reverse."]],
  quiz:["From a station at distance 3, what stamp goes on a fresh neighbour?","4","3","1","One more link costs one more step."]
}];
