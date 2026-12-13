'use strict';
const {graph,dsu,init,union}=require('./graph-parts.cjs');
module.exports=[
{
  ...graph,...union,at:[15,35],restricted:true,task:"Before finding a minimum spanning tree, test a proposed set of bridges. Does it connect every island once into a tree with no loop? A minimum spanning tree is the cheapest such network when bridges have prices.",
  story:["Inspect the island bridges","Kit carries n island flags. Each bridge linking separate crews lets Pip fold one flag away. A bridge inside one crew closes a loop. Check for exactly one crew at the end.","bridge","edges","island"],
  plan:["A tree on n places needs n − 1 bridges. Reject a different count.","Give each island a parent pointing to itself. Follow parents to find each group leader. Join smaller groups beneath larger ones.","Reject a join within one group because it creates a loop. After n − 1 successful joins, only one connected group remains."],
  term:["Spanning tree","A collection of links reaching every vertex without a cycle."],
  trap:"Counting bridges alone cannot prove a tree. A triangle plus an isolated island also has three bridges for four islands.",
  approaches:["Checking reachability for each proposed bridge may take O(E × (n + E)) time. A single breadth-first walk plus an edge count takes O(n + E) time and storage. The group approach below also supports checking links one at a time as they arrive."],
  code:`static boolean solve(int n, int[][] edges) {
    if (edges.length != n - 1) {
        return false; // Wrong number of links.
    }
${init}
    for (int i = 0; i < edges.length; i++) {
        if (!join(parent, size, edges[i][0], edges[i][1])) {
            return false; // A loop leaves another island isolated.
        }
    }
    return true;
}
${dsu}`,
  tests:[[[4,[[0,1],[1,2],[1,3]]],true,"Every bridge joins separate groups and all four islands meet."],[[4,[[0,1],[1,2],[2,0]]],false,"The loop leaves island 3 unreachable."],[[1,[]],true,"A single island needs no bridge."]],
  quiz:["How many edges does a tree with 6 vertices need?","5","6","7","Starting from six groups, five successful joins leave one."]
},
{
  ...union,at:[15,36],diagram:"Group leaders",task:"Manage n groups starting with one member each. In [type,u,v], 1 joins by rank, 2 joins by size and 3 asks if the members are together. Return null for setup and each join, then true or false per query.",
  story:["The club badge exchange","Kit gives every student a separate badge. Merge clubs by choosing a leader using either badge depth or group size. Pip follows the badge links to see whether two students now share a leader.","action","ops","card"],
  plan:["Keep parent, group size and rank for each member. A rank bounds how many links might be needed to reach the leader.","Follow links to the leader and shorten the path. To query, compare leaders. To merge, attach the lower rank or smaller size under the other leader.","Update both size and rank so either joining rule works next. Record an answer for each instruction."],
  term:["Path compression","Redirecting a member toward the group leader to speed up future searches."],
  trap:"Joining a group to itself must do nothing. Adding the group size again would double-count its members.",
  approaches:["Relabelling every member after each merge can cost O(n) per operation. A parent forest links just two leaders. Following a leader path also shortens it for future queries."],
  time:"O(n) for setup. With one standard balancing rule, q operations cost O(q × α(n)) overall, where α grows extremely slowly. A safe bound for mixed rules here is O(q × n).",
  space:"O(n) for parent, rank and size plus the O(q) result list.",
  code:`static Boolean[] solve(int n, int[][] ops) {
${init}
    int[] rank = new int[n];
    Boolean[] result = new Boolean[ops.length + 1]; // Setup gives null.
    for (int i = 0; i < ops.length; i++) {
        int type = ops[i][0];
        int x = root(parent, ops[i][1]);
        int y = root(parent, ops[i][2]);
        if (type == 3) {
            result[i + 1] = x == y; // Same leader means same club.
        } else if (x != y) {
            boolean swap = type == 1 ? rank[x] < rank[y] : size[x] < size[y];
            if (swap) {
                int temp = x;
                x = y;
                y = temp;
            }
            parent[y] = x;
            size[x] += size[y];
            rank[x] = Math.max(rank[x], rank[y] + 1);
        }
    }
    return result;
}
${dsu.split('\nstatic boolean join')[0]}`,
  tests:[[[4,[[1,0,1],[2,1,2],[3,0,2],[3,0,3]]],[null,null,null,true,false],"Two joins link 0 and 2, while 3 is still alone."],[[1,[[3,0,0]]],[null,true],"Each member shares a leader with itself."]],
  limits:"Use 1 to 8 members numbered 0 through n − 1 and 1 to 10 triples [type,u,v]. Type 1 joins by rank, 2 joins by size and 3 checks membership.",
  valid:([n,a])=>n>=1&&n<=8&&a.length>=1&&a.length<=10&&a.every(r=>r.length===3&&r[0]>=1&&r[0]<=3&&r[1]>=0&&r[1]<n&&r[2]>=0&&r[2]<n),
  quiz:["How can a query tell that two members are together?","Their leaders match","Their sizes match","Their rank numbers match","Different groups can have equal sizes or ranks. The leader identifies the group."]
},
{
  ...graph,at:[15,37],task:"Connect all places using the smallest total road weight without cycles. Enter each road [u,v,w] once, using the same two-way links as the original neighbour lists. The graph is connected.",
  story:["The village road auction","Kit sorts road bids by price. Pip checks whether the next bid links two separate villages or groups. Pay only for bridges that join groups, stopping when all villages can travel together.","bid","edges","coin"],
  term:["Kruskal’s algorithm","A method that accepts the cheapest remaining link between different connected groups."],
  plan:["Sort edges by cost. Encode weight × edge count + index to keep the original edge number when sorting.","Each vertex starts as its own group. Join two leaders only if they differ. The cheapest crossing link can replace a more expensive crossing in any connecting tree.","Add the chosen costs until n − 1 joins connect every place. Return that total."],
  trap:"The cheapest n − 1 roads may form a loop. Check the groups before paying.",
  approaches:["Trying every subset of E edges takes exponentially many checks. Repeated graph walks to reject cycles can take O(E × (V + E)) time. Shortening parent paths gives fast group checks after sorting."],
  time:"O(E log(E + 1)) because sorting E roads dominates the near-constant group operations on a connected graph.",space:"O(V + E) for the leaders, group sizes and sorted bids.",
  code:`static int solve(int n, int[][] edges) {
${init}
    int m = edges.length;
    long[] bids = new long[m];
    for (int i = 0; i < m; i++) {
        bids[i] = (long) edges[i][2] * m + i;
    }
    Arrays.sort(bids);
    int total = 0;
    int used = 0;
    for (int i = 0; i < m && used < n - 1; i++) {
        int e = (int) (bids[i] % m);
        if (join(parent, size, edges[e][0], edges[e][1])) {
            total += edges[e][2]; // Pay only for a new connection.
            used++;
        }
    }
    return total;
}
${dsu}`,
  tests:[[[4,[[0,1,1],[0,2,2],[1,2,3],[2,3,6]]],9,"Pay 1, 2 and 6. The price-3 road would make a triangle."],[[2,[[0,1,8]]],8,"One road is required."]],
  limits:"Use 2 to 7 connected vertices from 0 through n − 1. Give up to 9 road triples [u,v,w] with weights from 1 to 99.",
  valid:([n,e])=>{if(n<2||n>7||e.length>9||!e.every(r=>r.length===3&&r[0]!==r[1]&&r[0]>=0&&r[0]<n&&r[1]>=0&&r[1]<n&&r[2]>=1&&r[2]<=99))return false;const seen=new Set([0]);for(let i=0;i<n;i++)for(const [x,y] of e)if(seen.has(x)||seen.has(y))seen.add(x).add(y);return seen.size===n},
  quiz:["When should the cheapest available bid be skipped?","Both endpoints already share a group","The road cost is odd","The road touches vertex 0","It would close a cycle without connecting another group."]
},
{
  ...graph,...union,at:[15,38],task:"One operation moves a two-way cable from one pair of computers to another. Find the fewest moves to connect all n computers, or return −1 if impossible.",
  story:["The school cable cupboard","Kit checks every computer cable. If both machines already share a network, Pip rolls up that extra cable. Use the spare cables to connect separate classroom networks.","cable","edges","key"],
  plan:["Reject fewer than n − 1 cables. Even a tree needs that many.","Start with n groups. For each cable, join its groups if they differ and reduce the group count by one.","Each move can reduce the remaining groups by at most one. Enough spare links exist because the total met the first test. Return groups minus one."],
  trap:"A cable already essential to a group cannot simply be moved. Extra links inside a connected group supply the needed spares.",
  approaches:["Trying every possible cable placement creates a huge search. Counting connected groups by a graph walk costs O(n + E) time and extra space. Joining groups directly from the input avoids storing all the neighbour lists."],
  code:`static int solve(int n, int[][] edges) {
    if (edges.length < n - 1) {
        return -1; // Moving cables cannot create more cables.
    }
${init}
    int groups = n;
    for (int i = 0; i < edges.length; i++) {
        if (join(parent, size, edges[i][0], edges[i][1])) {
            groups--;
        }
    }
    return groups - 1;
}
${dsu}`,
  tests:[[[4,[[0,1],[1,2],[2,0]]],1,"Move one spare triangle cable to computer 3."],[[4,[[0,1],[2,3]]],-1,"Two cables cannot connect four computers."],[[3,[[0,1],[1,2]]],0,"All computers are connected."]],
  quiz:["With enough spare cables, how many moves join four separate groups?","3","4","1","One cable can join two groups, reducing their count by one."]
}];
