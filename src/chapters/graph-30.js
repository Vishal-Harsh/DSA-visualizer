'use strict';
const {directed,weighted,dijkstra,minimax}=require('./graph-parts.cjs');
const floyd=`    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (dist[i][k] >= 0 && dist[k][j] >= 0) {
                    int via = dist[i][k] + dist[k][j];
                    if (dist[i][j] < 0 || via < dist[i][j]) {
                        dist[i][j] = via; // Use this intermediate city.
                    }
                }
            }
        }
    }`;
module.exports=[
{
  ...directed,at:[15,30],task:"One-way roads [u,v,w] may have negative costs. Find shortest distances from source and use 1000000000 for unreachable places. Return [−1] if the graph contains any negative-cost cycle.",
  story:["The travelling refund ledger","Kit checks fares with discounts. Carry yesterday’s prices to a fresh page and try every road. Pip also starts a trial ledger from every city to catch discount loops anywhere on the map.","road","edges","coin"],
  plan:["Give the source distance 0 and other cities a large placeholder. Start a separate cycle check with zero at every city.","For each round copy the previous row. Try each edge as one additional step. Update the price only from reachable cities.","A route without repeated cities uses at most n − 1 edges. If the separate check still improves on round n, a negative cycle exists. Otherwise return the source distances."],
  term:["Negative cycle","A loop whose costs add to a negative number. Travelling it repeatedly keeps lowering the total."],
  trap:"The large placeholder is not a real price. Adding negative values to it could falsely reach an isolated place.",
  approaches:["Trying every route can loop forever when a refund cycle exists. Bellman–Ford limits path lengths and uses a final improvement test. A version concerned only with reachable cycles can omit the separate ledger."],
  time:"O(V × (V + E)) here because V rounds copy V prices and scan E arrows. In-place updates can avoid the copies with sufficiently wide totals.",
  space:"O(V) extra space for old and new price rows.",
  code:`static int[] solve(int n, int[][] edges, int source) {
    int[] dist = new int[n];
    Arrays.fill(dist, 1000000000);
    dist[source] = 0;
    int[] probe = new int[n]; // Check cycles starting anywhere.
    for (int round = 1; round <= n; round++) {
        int[] next = Arrays.copyOf(dist, n);
        int[] check = Arrays.copyOf(probe, n);
        for (int i = 0; i < edges.length; i++) {
            int u = edges[i][0];
            int v = edges[i][1];
            int w = edges[i][2];
            if (dist[u] != 1000000000) {
                next[v] = Math.min(next[v], dist[u] + w);
            }
            if (probe[u] + w < check[v]) {
                if (round == n) {
                    return new int[]{-1}; // A negative loop remains.
                }
                check[v] = probe[u] + w;
            }
        }
        dist = next;
        probe = check;
    }
    return dist;
}`,
  tests:[[[4,[[0,1,5],[1,2,-3],[0,2,8]],0],[0,5,2,1000000000],"The discount brings city 2 down to 2. City 3 is isolated."],[[3,[[1,2,2],[2,1,-3]],0],[-1],"The separate ledger detects the cycle costing −1 even away from the source."]],
  limits:"Use 1 to 6 cities from 0 to n − 1, a valid source and up to 8 triples [u,v,w] with cost from −99 to 99.",
  valid:([n,e,s])=>n>=1&&n<=6&&s>=0&&s<n&&e.length<=8&&e.every(r=>r.length===3&&r[0]>=0&&r[0]<n&&r[1]>=0&&r[1]<n&&Math.abs(r[2])<=99),
  quiz:["Why is an improvement on round n special?","A cheaper path needed a repeated vertex","All edges must be positive","The source changed","A simple path among n vertices uses at most n − 1 edges. A beneficial repetition implies a negative loop."]
},
{
  at:[15,31],graph:'directedMatrix',task:"An entry adj[i][j] is a direct one-way cost, or −1 if missing. Find the cheapest cost between every ordered pair of places. Leave unreachable entries at −1.",
  story:["The station fare atlas","Kit opens a map of direct trips. Allow one new transfer station at a time. Pip compares each old ticket with the price of going through this station and stamps the cheaper fare.","fare","adj","ticket"],
  plan:["Copy direct costs and set each trip to itself to zero.","Choose a transfer k. For every start and finish, check that both trips to and from k exist.","If going through k creates a route or reduces its cost, update that pair. Repeat for every transfer."],
  term:["Intermediate vertex","A place used between departure and arrival."],
  trap:"The transfer loop must be outermost so each new round can use all earlier allowed transfers. Never add a missing cost.",
  approaches:["Trying all possible routes between each pair can grow factorially. Repeating a shortest-path search from each source can help sparse maps. For a dense cost table, Floyd–Warshall directly updates every pair."],
  time:"O(n³) for n transfers and n² ordered pairs per transfer.",space:"O(n²) for the output copy. Updating the supplied table directly would use constant extra space.",
  code:`static int[][] solve(int[][] adj) {
    int n = adj.length;
    int[][] dist = new int[n][];
    for (int i = 0; i < n; i++) {
        dist[i] = Arrays.copyOf(adj[i], n);
        dist[i][i] = 0;
    }
${floyd}
    return dist;
}`,
  tests:[[[[[0,2,9],[-1,0,3],[-1,-1,0]]],[[0,2,5],[-1,0,3],[-1,-1,0]],"The fare from 0 to 2 drops from 9 to 5 through 1."],[[[[0,-1],[-1,0]]],[[0,-1],[-1,0]],"No routes can be added."]],
  limits:"Use a square table of 1 to 5 places. Use −1 for a missing edge or a fare from 0 to 99.",
  valid:([a])=>a.length>=1&&a.length<=5&&a.every(r=>r.length===a.length&&r.every(x=>x>=-1&&x<=99)),
  quiz:["If the trip to k costs −1, what should happen?","Skip this detour","Subtract one","Make it free","Here −1 represents a missing edge."]
},
{
  at:[15,32],graph:'undirected',task:"Roads [u,v,w] work both ways. Find the city with the fewest other cities reachable within limit, counting multi-road trips. On a tie return the largest city number.",
  story:["The quietest village holiday","Kit draws the cheapest trips between villages on a board. Circle every destination a visitor can reach within the travel budget. Choose the village with the fewest circles, preferring later labels.","road","edges","house"],
  plan:["Set both directions for each road and zero for staying home.","Allow every city as a transfer in turn. Update a route if both parts exist and the detour improves its fare.","Count other cities costing at most limit. Scan city numbers upwards and replace the winner even on a tie."],
  term:["Threshold","An allowed upper limit. Exactly meeting it is enough."],
  trap:"An indirect road trip can cost less than the direct road. Count after finding all shortest paths.",
  approaches:["Trying all paths for each city can take factorial time. Repeating a priority-queue search per city helps sparse networks. A single Floyd–Warshall table gives all costs in a dense graph."],
  time:"O(n³) for n intermediate cities and n² pairs. Counting destinations takes another O(n²).",space:"O(n²) for all pairwise costs.",
  code:`static int solve(int n, int[][] edges, int limit) {
    int[][] dist = new int[n][n];
    for (int i = 0; i < n; i++) {
        Arrays.fill(dist[i], -1);
        dist[i][i] = 0;
    }
    for (int e = 0; e < edges.length; e++) {
        int u = edges[e][0];
        int v = edges[e][1];
        dist[u][v] = edges[e][2];
        dist[v][u] = edges[e][2];
    }
${floyd}
    int best = n;
    int city = 0;
    for (int i = 0; i < n; i++) {
        int count = 0;
        for (int j = 0; j < n; j++) {
            if (i != j && dist[i][j] >= 0 && dist[i][j] <= limit) {
                count++;
            }
        }
        if (count <= best) {
            best = count;
            city = i; // A tie favours the larger index.
        }
    }
    return city;
}`,
  tests:[[[4,[[0,1,2],[1,2,1],[2,3,4]],3],3,"City 3 reaches nobody else within 3."],[[3,[[0,1,1],[1,2,1]],2],2,"Every city can reach the other two, so choose 2."]],
  limits:"Use 2 to 5 cities numbered 0 through n − 1. Give 1 to 8 unique roads [u,v,w] with u < v, costs and limit from 1 to 99.",
  valid:([n,e,t])=>n>=2&&n<=5&&t>=1&&t<=99&&e.length>=1&&e.length<=8&&e.every(r=>r.length===3&&r[0]>=0&&r[0]<r[1]&&r[1]<n&&r[2]>=1&&r[2]<=99)&&new Set(e.map(([x,y])=>x*n+y)).size===e.length,
  quiz:["What if two cities have the same smallest count?","Choose the larger index","Choose the smaller index","Add the counts","The tie rule favours the later city."]
},
{
  ...weighted,at:[15,33],graph:'directed',base:1,task:"A signal starts at source among places 1 through n. A directed link [u,v,w] takes w time. Each receiver immediately forwards the signal. Return the time until all receive it, or −1 if any are unreachable.",
  story:["The village bell relay","Kit sends a chime down one-way wires. Each receiving bell rings at its earliest arrival and forwards the sound. Pip listens for the final bell that starts to ring.","wire","edges","lamp"],
  plan:["Assign zero to the starting bell and a large waiting time elsewhere. Store waiting events as time × (n + 1) + bell.","Remove the earliest arrival and try all outgoing links. Queue only improved times.","If any bell remains unreachable return −1. Otherwise the largest first-arrival time is when everyone has heard."],
  trap:"Bells can ring at the same time. Adding all arrival times would overcount the delay.",
  approaches:["Checking every transmission for n − 1 rounds costs O(n × E) time. With nonnegative times, the earliest pending signal can be handled first using a priority queue."],
  code:`static int solve(int n, int[][] edges, int source) {
${dijkstra({signal:true})}
    int delay = 0;
    for (int i = 1; i <= n; i++) {
        if (dist[i] == 1000000000) {
            return -1; // One bell never rings.
        }
        delay = Math.max(delay, dist[i]);
    }
    return delay;
}`,
  tests:[[[4,[[2,1,2],[2,3,1],[3,4,3]],2],4,"Bell 4 rings last at time 1 + 3."],[[2,[[1,2,1]],2],-1,"The wire cannot carry a signal from 2 to 1."]],
  limits:"Use 2 to 7 bells numbered 1 to n, a valid source and 1 to 9 triples [u,v,w] with times from 0 to 99.",
  valid:([n,e,s])=>n>=2&&n<=7&&s>=1&&s<=n&&e.length>=1&&e.length<=9&&e.every(r=>r.length===3&&r[0]!==r[1]&&r[0]>=1&&r[0]<=n&&r[1]>=1&&r[1]<=n&&r[2]>=0&&r[2]<=99),
  quiz:["Earliest arrivals are 0, 3 and 4. What is the delay?","4","7","3","The last first-arrival happens at time 4."]
},
{
  at:[15,34],diagram:"Elevation grid",task:"Water reaches height t at time t. Swim instantly between neighbouring submerged cells horizontally or vertically. Find the earliest time to go from the top left to the bottom right.",
  story:["The rising lagoon","Kit waits until the first sandbank is underwater. Pip lists nearby crossings by their opening times. Visit the route with the earliest possible opening and test the next banks.","bank","a","island"],
  plan:["Start at the height of the first cell. A priority queue takes the earliest opening first and stores time × cell count + cell index.","To reach a neighbour, wait until both the current route and the new cell are underwater. Use the larger of the two times.","Keep earlier arrivals only. Once the finish is removed from the queue, no later candidate can give an earlier swim."],
  term:["Elevation","A cell’s height, which is also the earliest water level permitting entry."],
  trap:"The start also needs water. Its height can control the entire answer.",
  approaches:["Flooding again at every one of n² heights takes O(n⁴) time and O(n²) space. Halving the tested heights cuts this to O(n² log n). A priority queue grows a single search in opening order."],
  time:"O(n² log(n + 1)) because n² cells have at most four neighbours each and the queue updates take logarithmic time.",space:"O(n²) for waiting crossings and earliest arrival times.",
  code:minimax(true),
  tests:[[[[[0,2],[1,3]]],3,"The destination needs water at height 3."],[[[[3,1],[2,0]]],3,"The first cell keeps Kit waiting."],[[[[0]]],0,"Start and finish are already underwater."]],
  limits:"Use an n by n grid with n from 1 to 4. Include every height from 0 to n² − 1 once.",
  valid:([a])=>a.length>=1&&a.length<=4&&a.every(r=>r.length===a.length&&r.every(v=>v>=0&&v<a.length*a.length))&&new Set(a.flat()).size===a.length*a.length,
  quiz:["A route crosses heights 2, 8, 3. When does it open?","8","13","5","The tallest bank is the last one to go underwater."]
}];
