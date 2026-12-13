'use strict';
// Generate plain Java adjacency lists in the order of the input pairs.
function adjacency({directed=false,reverse=false,ids=false,name='adj',degree='degree',offset='at'}={}){
  const a=reverse?1:0,b=1-a;
  return `    int[] ${degree} = new int[n];
    for (int i = 0; i < edges.length; i++) {
        ${degree}[edges[i][${a}]]++;${directed?'':`
        ${degree}[edges[i][${b}]]++;`}
    }
    int[][] ${name} = new int[n][];
    for (int u = 0; u < n; u++) {
        ${name}[u] = new int[${degree}[u]]; // One slot per neighbour.
    }
    int[] ${offset} = new int[n];
    for (int i = 0; i < edges.length; i++) {
        int u = edges[i][${a}];
        int v = edges[i][${b}];
        ${name}[u][${offset}[u]++] = ${ids?'i':'v'};${directed?'':`
        ${name}[v][${offset}[v]++] = ${ids?'i':'u'};`}
    }`;
}
const graph={
  graph:'undirected',
  limits:"Use 1 to 7 places numbered from 0 to n − 1. Give up to 9 different pairs of connected places, without self-links.",
  valid:([n,e])=>n>=1&&n<=7&&e.length<=9&&e.every(r=>r.length===2&&r[0]!==r[1]&&r.every(v=>v>=0&&v<n))&&new Set(e.map(([x,y])=>Math.min(x,y)*n+Math.max(x,y))).size===e.length,
  time:"O(V + E) because each of V vertices is processed once and each of E edges is checked at most twice.",
  space:"O(V + E) for neighbour lists and O(V) for the visit records and waiting places."
};
const directed={
  ...graph,graph:'directed',
  limits:"Use 1 to 7 places numbered from 0 to n − 1 and up to 9 arrows. Each pair [u,v] points from u to v.",
  valid:([n,e])=>n>=1&&n<=7&&e.length<=9&&e.every(r=>r.length===2&&r.every(v=>v>=0&&v<n))
};
const grid={
  diagram:"Map grid",
  limits:"Use 1 to 4 equal rows of 1 to 5 columns. Each cell is 0 or 1.",
  valid:([a])=>a.length>=1&&a.length<=4&&a[0].length>=1&&a[0].length<=5&&a.every(r=>r.length===a[0].length&&r.every(v=>v===0||v===1)),
  time:"O(r × c) because every cell in r rows and c columns is checked a fixed number of times.",
  space:"O(r × c) because the waiting list can hold up to the number of cells."
};
const dirs=`    int[] dr = {-1, 0, 1, 0};
    int[] dc = {0, 1, 0, -1}; // Up, right, down and left.`;
const kahn=(reverse=false)=>`${adjacency({directed:true,reverse})}
    int[] need = new int[n];
    for (int i = 0; i < edges.length; i++) {
        need[edges[i][${reverse?0:1}]]++; // Count unfinished incoming links.
    }
    int[] order = new int[n];
    int tail = 0;
    for (int u = 0; u < n; u++) {
        if (need[u] == 0) {
            order[tail++] = u; // Ready now.
        }
    }
    for (int head = 0; head < tail; head++) {
        int u = order[head];
        for (int j = 0; j < adj[u].length; j++) {
            int v = adj[u][j];
            need[v]--; // One fewer reason to wait.
            if (need[v] == 0) {
                order[tail++] = v;
            }
        }
    }`;
module.exports={adjacency,graph,directed,grid,dirs,kahn};

function dijkstra({count=false,route=false,signal=false,zero=false}={}){
  const one=route||signal, n=one?'(n + 1)':'n', src=zero||count?'0':route?'1':'source', type=count?'long':'int';
  return `${adjacency({directed:signal,ids:true}).replaceAll('[n]', '['+n+']').replace('u < n;', 'u < '+n+';').replace('One slot per neighbour.', 'Each entry points to an edge.')}
    ${type}[] dist = new ${type}[${n}];
    Arrays.fill(dist, ${count?'Long.MAX_VALUE':'1000000000'});
    dist[${src}] = 0;${count?`
    int[] ways = new int[n];
    ways[0] = 1; // One empty route.`:route?`
    int[] parent = new int[n + 1]; // Previous stop on the best path.`:''}
    PriorityQueue<Long> heap = new PriorityQueue<>();
    heap.add((long) ${src}); // Store distance times width plus vertex.
    while (!heap.isEmpty()) {
        long item = heap.poll(); // Smallest known distance.
        int u = (int) (item % ${n});
        if (item / ${n} != dist[u]) {
            continue; // A better entry was added later.
        }
        for (int j = 0; j < adj[u].length; j++) {
            int e = adj[u][j];
            int v = ${signal?'edges[e][1]':'edges[e][0] == u ? edges[e][1] : edges[e][0]'};
            ${type} next = dist[u] + edges[e][2];
            if (next < dist[v]) {
                dist[v] = next;${count?`
                ways[v] = ways[u]; // Start a new record.`:route?`
                parent[v] = u;`:''}
                heap.add((long) next * ${n} + v);
            }${count?` else if (next == dist[v]) {
                ways[v] = (ways[v] + ways[u]) % 1000000007;
            }`:''}
        }
    }`;
}
const weighted={
  graph:'undirected',
  time:"O(V + E × log(E + 2)) because building the lists uses V vertices and E edges, and each improvement needs a logarithmic priority queue update.",
  space:"O(V + E) for the neighbour lists, distances and waiting routes.",
  term:["Priority queue","A waiting list that removes the smallest entry first. Here a smaller distance gives higher priority."]
};
module.exports.dijkstra=dijkstra;
module.exports.weighted=weighted;

function minimax(swim=false){
  return `static int solve(int[][] a) {
    int rows = a.length;
    int cols = a[0].length;
    int size = rows * cols;
${dirs}
    int[][] best = new int[rows][cols];
    for (int i = 0; i < rows; i++) {
        Arrays.fill(best[i], Integer.MAX_VALUE);
    }
    best[0][0] = ${swim?'a[0][0]':'0'};
    PriorityQueue<Long> heap = new PriorityQueue<>();
    heap.add((long) best[0][0] * size);
    while (!heap.isEmpty()) {
        long item = heap.poll();
        int cost = (int) (item / size);
        int pos = (int) (item % size);
        int row = pos / cols;
        int col = pos % cols;
        if (best[row][col] != cost) {
            continue; // Skip a stale route.
        }
        if (pos == size - 1) {
            return cost; // Cheapest possible arrival.
        }
        for (int d = 0; d < 4; d++) {
            int x = row + dr[d];
            int y = col + dc[d];
            if (x < 0 || x >= rows || y < 0 || y >= cols) {
                continue;
            }
            int step = ${swim?'a[x][y]':'Math.abs(a[row][col] - a[x][y])'};
            int next = Math.max(cost, step); // Keep the highest requirement.
            if (next < best[x][y]) {
                best[x][y] = next;
                heap.add((long) next * size + x * cols + y);
            }
        }
    }
    return -1; // A rectangular grid always has a route.
}`;
}
module.exports.minimax=minimax;

const dsu=`static int root(int[] parent, int u) {
    while (parent[u] != u) {
        parent[u] = parent[parent[u]]; // Shorten the path to the leader.
        u = parent[u];
    }
    return u;
}
static boolean join(int[] parent, int[] size, int u, int v) {
    int x = root(parent, u);
    int y = root(parent, v);
    if (x == y) {
        return false; // Already together.
    }
    if (size[x] < size[y]) {
        parent[x] = y;
        size[y] += size[x];
    } else {
        parent[y] = x;
        size[x] += size[y];
    }
    return true;
}`;
const init=`    int[] parent = new int[n];
    int[] size = new int[n];
    for (int i = 0; i < n; i++) {
        parent[i] = i; // Every member starts alone.
        size[i] = 1;
    }`;
const union={
  term:["Disjoint sets","Groups with no shared members. Each group has one leader reached by following parent links."],
  time:"O(n + E × α(n)) because joining by size and shortening parent paths makes each of E links almost constant work after n starting groups. The factor α grows extremely slowly.",
  space:"O(n) for parent and size arrays."
};
module.exports.dsu=dsu;
module.exports.init=init;
module.exports.union=union;
