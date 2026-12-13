'use strict';
const {dijkstra,weighted}=require('./graph-parts.cjs');
const ladder={
  limits:"Use different start and end words and a list of 1 to 6 distinct words. All words must be lowercase English and of the same length, 1 to 4.",
  valid:([s,t,a])=>s!==t&&a.length>=1&&a.length<=6&&new Set(a).size===a.length&&[s,t,...a].every(w=>/^[a-z]{1,4}$/.test(w)&&w.length===s.length),
  term:["Word ladder","A path of words with exactly one changed character at each step."]
};
const near=`static boolean near(String a, String b) {
    int changes = 0;
    for (int i = 0; i < a.length(); i++) {
        if (a.charAt(i) != b.charAt(i)) {
            changes++;
        }
    }
    return changes == 1;
}`;
module.exports=[
{
  ...ladder,at:[15,21],task:"Change one letter at a time from start to end. Every new word must be in the list. Count the words in the shortest chain including both ends, or return 0 if impossible.",
  story:["The spelling ladder race","Kit starts on the first word rung. Test each unused word card for exactly one different letter. Put every one-change card on the next rung before climbing higher.","word","list","letter"],
  plan:["Queue the starting word with length 1. The start itself need not be listed.","Take a word from the front. Find every unused word differing at exactly one position. Give it one more than the current length.","Stop at the target. The queue explores chain lengths in order. If it empties first, return zero."],
  trap:"The number of words is one more than the number of changes. Start with length one.",
  approaches:["Trying every chain can take factorial time and O(N) path space. Breadth-first search marks each word once. For a much larger list, try 26 letters at every position and look them up in a set for O(26 × N × L²) expected time when creating strings of length L."],
  time:"O(N² × L) because each of N words checks up to N candidates of length L.",space:"O(N) extra references and visit marks for N words.",
  code:`static int solve(String start, String end, String[] list) {
    int n = list.length;
    String[] queue = new String[n + 1];
    int[] length = new int[n + 1];
    boolean[] used = new boolean[n];
    queue[0] = start;
    length[0] = 1;
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        String word = queue[head];
        if (word.equals(end)) {
            return length[head];
        }
        for (int i = 0; i < n; i++) {
            if (!used[i] && !list[i].equals(start) && near(word, list[i])) {
                used[i] = true;
                queue[tail] = list[i];
                length[tail] = length[head] + 1;
                tail++;
            }
        }
    }
    return 0;
}
${near}`,
  tests:[[['cat','dog',['cot','cog','dog']],4,"Visit cat, cot, cog and dog."],[['at','it',['an','in']],0,"The target word is missing."],[['a','b',['b']],2,"One change visits two words."]],
  quiz:["Can cat jump directly to dog?","No","Yes if dog is listed","Yes if cat is listed","All three positions differ. Each move may change only one."]
},
{
  ...ladder,at:[15,22],task:"Change one letter per move. Each word after start, including end, must appear in the list. Return all shortest word chains, or an empty list if none exists.",
  story:["The branching spelling bridge","Kit numbers word stones by the fewest jumps from home. Pip stands at the final word and walks backwards to every connected stone one level lower. Copy each complete short route.","word","list","letter"],
  plan:["Use a queue to find every word’s shortest level from the start. Count ways from all parents one level earlier.","If the target has no level, return an empty list. Otherwise reserve one result row per shortest chain.","Go backwards from the target, choosing only one-letter neighbours exactly one level closer to the start. Copy each finished path."],
  trap:"Saving just one previous word can lose other equally short routes.",
  approaches:["Enumerating every simple chain before choosing the shortest can take factorial time. Labelling distances first lets the backward walk skip all longer chains."],
  time:"O(N² × L + P × H × N × L) for N words of length L and P shortest chains of H words. Each backward step checks up to N words.",
  space:"O(N) working slots for levels, counts and the current path plus O(P × H) references for the returned chains.",
  code:`static String[][] solve(String start, String end, String[] list) {
    int n = list.length;
    String[] words = Arrays.copyOf(list, n + 1);
    words[n] = start;
    int[] level = new int[n + 1];
    int[] ways = new int[n + 1];
    int[] queue = new int[n + 1];
    queue[0] = n;
    level[n] = 1;
    ways[n] = 1;
    int tail = 1;
    int goal = -1;
    for (int head = 0; head < tail; head++) {
        int u = queue[head];
        if (words[u].equals(end)) {
            goal = u;
            break; // All possible parents have been processed.
        }
        for (int v = 0; v < n; v++) {
            if (words[v].equals(start) || !near(words[u], words[v])) {
                continue;
            }
            if (level[v] == 0) {
                level[v] = level[u] + 1;
                queue[tail++] = v;
            }
            if (level[v] == level[u] + 1) {
                ways[v] += ways[u]; // Include all shortest parents.
            }
        }
    }
    if (goal < 0) {
        return new String[0][];
    }
    String[][] result = new String[ways[goal]][];
    String[] path = new String[level[goal]];
    collect(goal, words, level, path, result, 0);
    return result;
}
static int collect(int u, String[] words, int[] level, String[] path, String[][] result, int used) {
    path[level[u] - 1] = words[u];
    if (level[u] == 1) {
        result[used] = Arrays.copyOf(path, path.length);
        return used + 1;
    }
    for (int v = 0; v < words.length; v++) {
        if (level[v] == level[u] - 1 && near(words[u], words[v])) {
            used = collect(v, words, level, path, result, used);
        }
    }
    return used;
}
${near}`,
  tests:[[['cat','dog',['cot','cog','dot','dog']],[['cat','cot','cog','dog'],['cat','cot','dot','dog']],"Both cog and dot are valid last stops before dog."],[['aa','bb',['bb']],[],"Both letters differ and there is no middle word."]],
  quiz:["Which neighbours can be previous words on a shortest chain?","One level earlier and one letter different","Any earlier level","The same level","Each move changes one letter and raises the shortest level by one."]
},
{
  ...weighted,at:[15,23],task:"A two-way road [u,v,w] has nonnegative length w. Find the shortest distance from source to every place, using 1000000000 for each unreachable place.",
  story:["The fastest bicycle courier","Kit puts delivery slips into a bag that always gives out the shortest distance first. At each stop write cheaper slips for neighbouring places. Pip throws away old slips when a better one exists.","road","edges","house"],
  plan:["Start with distance zero at source and a large number elsewhere. Store each road index at both endpoints.","Take the smallest distance from the priority queue. Encode a slip as distance × n + vertex, so division recovers the distance and the remainder identifies the place.","Try each road from this stop. Store shorter distances and add new slips. Nonnegative lengths mean a later detour cannot improve a finished stop."],
  trap:"Skip a slip whose distance differs from the current best. An old expensive route may still be waiting.",
  approaches:["Repeatedly checking all roads V − 1 times takes O(V × E) time. Selecting the nearest unvisited place by scanning a table takes O(V² + E). A priority queue avoids full scans on sparse maps."],
  code:`static int[] solve(int n, int[][] edges, int source) {
${dijkstra()}
    return dist;
}`,
  tests:[[[4,[[0,1,7],[0,2,2],[1,2,1]],0],[0,3,2,1000000000],"Going through 2 improves the cost to 1. No road reaches 3."],[[2,[[0,1,0]],1],[0,0],"A free road works in either direction."]],
  limits:"Use 2 to 7 vertices numbered from 0 to n − 1, a source in that range and 1 to 9 road triples with weights from 0 to 99.",
  valid:([n,e,s])=>n>=2&&n<=7&&s>=0&&s<n&&e.length>=1&&e.length<=9&&e.every(r=>r.length===3&&r[0]!==r[1]&&r[0]>=0&&r[0]<n&&r[1]>=0&&r[1]<n&&r[2]>=0&&r[2]<=99),
  quiz:["Why remove the smallest distance first?","A longer route cannot get shorter using nonnegative edges","All roads have equal cost","It finds the largest vertex","Any extension of a later route costs at least as much as that route."]
},
{
  ...weighted,at:[15,24],base:1,task:"Take positive two-way roads [u,v,w] between places 1 through n. Return the minimum cost from 1 to n followed by all vertices of one shortest path. Return [−1] if unreachable.",
  story:["Unroll the treasure route","Kit follows the cheapest travel slip first. Each time a cheaper route appears, Pip ties a ribbon to the stop it came from. At the treasure, follow ribbons backwards and draw the route from home.","road","edges","flag"],
  plan:["Begin at vertex 1. Use a priority queue with each entry encoded as distance × (n + 1) + vertex.","Whenever a cheaper route arrives, record both the new distance and the vertex that offered it.","If n is reachable, follow the parents back to 1. Put them in forward order after the total cost."],
  trap:"Update the parent each time the cost improves. An old parent could describe a different and more expensive path.",
  approaches:["Trying every simple route may take factorial time. Storing a full route for every improvement also copies many vertices. One parent per vertex reconstructs just the winning path."],
  code:`static int[] solve(int n, int[][] edges) {
${dijkstra({route:true})}
    if (dist[n] == 1000000000) {
        return new int[]{-1};
    }
    int size = 0;
    for (int u = n; u != 0; u = parent[u]) {
        size++; // Count vertices on the route.
    }
    int[] answer = new int[size + 1];
    answer[0] = dist[n];
    for (int u = n; u != 0; u = parent[u]) {
        answer[size--] = u; // Fill the path from its end.
    }
    return answer;
}`,
  tests:[[[4,[[1,2,2],[2,4,3],[1,4,9]]],[5,1,2,4],"The cost 5 is followed by 1, 2 and 4."],[[3,[[1,2,7]]],[-1],"No road reaches 3."]],
  limits:"Use 2 to 7 vertices numbered from 1 to n. Give up to 9 triples [u,v,w] with weights from 1 to 99.",
  valid:([n,e])=>n>=2&&n<=7&&e.length<=9&&e.every(r=>r.length===3&&r[0]!==r[1]&&r[0]>=1&&r[0]<=n&&r[1]>=1&&r[1]<=n&&r[2]>=1&&r[2]<=99),
  quiz:["What belongs in the first result slot on success?","The route’s total cost","The number of roads","The last vertex","The requested format puts the distance before all path vertices."]
}];
