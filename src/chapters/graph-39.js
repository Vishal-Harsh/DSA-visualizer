'use strict';
const {dsu,init,union,dirs}=require('./graph-parts.cjs');
module.exports=[
{
  at:[15,39],diagram:"Address groups",task:"Each row starts with a name and lists email addresses. Merge rows sharing any address, including chains of matches. Keep separate people with matching names. Return each name with its distinct addresses in sorted order.",
  story:["The club address book","Kit spots duplicate membership cards by checking their addresses. Tie matching cards together. Pip sorts each bundle’s addresses and files one clean card per member.","card","accounts","letter"],
  term:["Transitive connection","If row A shares an address with B and B shares another with C, all three belong together."],
  plan:["Give each row its own group. Map each address to the first row that used it.","On a repeated address, join the two row groups by linking their leaders. Only after all joins, gather distinct addresses by final leader.","Sort each group’s addresses, then place the name first. The groups may appear in any order."],
  trap:"Matching names do not prove identity. Two people named Kit can have completely separate addresses.",
  approaches:["Comparing every pair of address entries takes O(E²) time for E entries. Looking up each address in a map and joining matching groups avoids unrelated comparisons."],
  time:"O(E log(E + 1)) expected for E bounded-length address entries. Sorting the groups dominates near-constant map and group operations.",space:"O(E + n) for address lookups, n leaders and the sorted bundles.",
  code:`static String[][] solve(String[][] accounts) {
    int n = accounts.length;
${init}
    HashMap<String, Integer> owner = new HashMap<>();
    ArrayList<String> emails = new ArrayList<>();
    int groups = n;
    for (int i = 0; i < n; i++) {
        for (int j = 1; j < accounts[i].length; j++) {
            String email = accounts[i][j];
            if (!owner.containsKey(email)) {
                owner.put(email, i);
                emails.add(email); // Keep one copy.
            } else if (join(parent, size, i, owner.get(email))) {
                groups--;
            }
        }
    }
    Collections.sort(emails); // Every group will receive sorted addresses.
    int[] counts = new int[n];
    for (int i = 0; i < emails.size(); i++) {
        int leader = root(parent, owner.get(emails.get(i)));
        counts[leader]++;
    }
    String[][] result = new String[groups][];
    int[] index = new int[n];
    int used = 0;
    for (int i = 0; i < n; i++) {
        if (counts[i] > 0) {
            index[i] = used;
            result[used] = new String[counts[i] + 1];
            result[used][0] = accounts[i][0];
            counts[i] = 1; // Next slot after the name.
            used++;
        }
    }
    for (int i = 0; i < emails.size(); i++) {
        String email = emails.get(i);
        int leader = root(parent, owner.get(email));
        result[index[leader]][counts[leader]++] = email;
    }
    return result;
}
${dsu}`,
  tests:[[[[['Kit','z@ex.org','b@ex.org'],['Kit','b@ex.org','a@ex.org'],['Pip','p@ex.org']]],[['Kit','a@ex.org','b@ex.org','z@ex.org'],['Pip','p@ex.org']],"The shared b address ties two cards. Each address appears once."],[[[['Jo','a@ex.org'],['Jo','b@ex.org']]],[['Jo','a@ex.org'],['Jo','b@ex.org']],"Equal names alone leave two people."]],
  limits:"Enter 1 to 6 fictional rows, each with a name of 1 to 10 letters and 1 to 3 short email addresses. Use the same name for a shared address.",
  valid:([a])=>{const owners=new Map();return a.length>=1&&a.length<=6&&a.every(r=>r.length>=2&&r.length<=4&&/^[a-zA-Z]{1,10}$/.test(r[0])&&r.slice(1).every(e=>{if(!/^[a-zA-Z0-9._+-]{1,10}@[a-zA-Z0-9.-]{1,10}\.[a-zA-Z]{2,5}$/.test(e)||owners.has(e)&&owners.get(e)!==r[0])return false;owners.set(e,r[0]);return true}))},
  quiz:["When should we group the final addresses?","After every shared-address join","Before scanning the rows","As soon as two names match","A later row can still join two earlier bundles."]
},
{
  ...union,at:[15,40],diagram:"Growing islands",task:"Start with rows by cols water cells. Each operation [row,col] turns one cell into land. After every operation report the number of islands connected horizontally or vertically. Indexes start at 0.",
  story:["The growing reef","Kit drops one land tile into the sea. Raise a flag for the new island. For each neighbouring island it joins, Pip lowers one flag. Record how many flags remain after every drop.","drop","ops","island"],
  plan:["Number cells by row × width + column. Track whether each is land and keep a group leader for each position.","A fresh land tile creates one more group. Check the four neighbouring cells. For every successful join of different land groups, subtract one.","A repeated drop changes nothing. Write the current count after every drop."],
  trap:"Two neighbouring land cells may belong to the same island. Decrease the count only after a genuine group merge.",
  approaches:["Counting islands by a full walk after every drop costs O(k × rows × cols) time and O(rows × cols) space. Reusing groups limits each operation to four neighbouring joins."],
  time:"O(N + k × α(N)) for N cells and k drops. Each drop checks four neighbours with nearly constant group operations. The factor α grows extremely slowly.",
  space:"O(N) for land, parent and size arrays plus the k returned counts.",
  code:`static int[] solve(int rows, int cols, int[][] ops) {
    int n = rows * cols;
${init}
${dirs}
    boolean[] land = new boolean[n];
    int[] answer = new int[ops.length];
    int count = 0;
    for (int i = 0; i < ops.length; i++) {
        int row = ops[i][0];
        int col = ops[i][1];
        int id = row * cols + col;
        if (!land[id]) {
            land[id] = true;
            count++;
            for (int d = 0; d < 4; d++) {
                int x = row + dr[d];
                int y = col + dc[d];
                if (x < 0 || x >= rows || y < 0 || y >= cols) {
                    continue;
                }
                int v = x * cols + y;
                if (land[v] && join(parent, size, id, v)) {
                    count--; // Two separate islands became one.
                }
            }
        }
        answer[i] = count;
    }
    return answer;
}
${dsu}`,
  tests:[[[2,3,[[0,0],[0,2],[0,1],[1,1]]],[1,2,1,1],"The third tile bridges the two separate islands."],[[1,1,[[0,0],[0,0]]],[1,1],"The second drop repeats existing land."]],
  limits:"Choose 1 to 4 rows and columns. Enter 1 to 7 pairs [row,col] inside the grid.",
  valid:([r,c,a])=>r>=1&&r<=4&&c>=1&&c<=4&&a.length>=1&&a.length<=7&&a.every(t=>t.length===2&&t[0]>=0&&t[0]<r&&t[1]>=0&&t[1]<c),
  quiz:["A new tile joins two separate islands. How does the old count change?","It decreases by one","It increases by one","It stays unchanged","One new group minus two successful joins means one fewer island."]
},
{
  at:[15,41],diagram:"Island labels",task:"A square grid has land (1) and water (0). Turn at most one water cell into land. Return the largest possible island size using horizontal and vertical connections.",
  story:["Place the final bridge tile","Kit gives each island a different flag number and records its area. Hold one spare tile over each water square. Pip adds the nearby flag areas without counting a flag twice.","tile","a","island"],
  term:["Component label","A number shared by all cells belonging to one island."],
  plan:["Use a queue to paint each island with its own number starting at 2. Count its cells.","Try each water position without changing it. Start with one for the spare tile, then add the areas of different neighbouring islands.","Keep the best trial or the largest existing island if the map already has no water."],
  trap:"A bent island may touch the spare tile on several sides. Count its area just once. The code replaces original land values with island labels.",
  approaches:["Turning each water cell into land and measuring the whole grid again costs O(n⁴) time with O(n²) space. Saving each island area once makes each trial a four-sided check."],
  time:"O(n²) expected because the n by n map is labelled once and each water cell checks four neighbours.",space:"O(n²) for area counts and the traversal queue.",
  code:`static int solve(int[][] a) {
    int n = a.length;
${dirs}
    int[] area = new int[n * n + 2];
    int[] queue = new int[n * n];
    int id = 1;
    int best = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (a[i][j] != 1) {
                continue;
            }
            id++;
            a[i][j] = id;
            queue[0] = i * n + j;
            int tail = 1;
            for (int head = 0; head < tail; head++) {
                int row = queue[head] / n;
                int col = queue[head] % n;
                area[id]++;
                for (int d = 0; d < 4; d++) {
                    int x = row + dr[d];
                    int y = col + dc[d];
                    if (x >= 0 && x < n && y >= 0 && y < n && a[x][y] == 1) {
                        a[x][y] = id; // Paint the connected land.
                        queue[tail++] = x * n + y;
                    }
                }
            }
            best = Math.max(best, area[id]);
        }
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (a[i][j] != 0) {
                continue;
            }
            HashSet<Integer> seen = new HashSet<>();
            int total = 1; // The spare tile itself.
            for (int d = 0; d < 4; d++) {
                int x = i + dr[d];
                int y = j + dc[d];
                if (x >= 0 && x < n && y >= 0 && y < n && seen.add(a[x][y])) {
                    total += area[a[x][y]]; // Water has area zero.
                }
            }
            best = Math.max(best, total);
        }
    }
    return best;
}`,
  tests:[[[[[1,0],[0,1]]],3,"Either zero can bridge both islands."],[[[[1,1],[1,0]]],4,"The same three-cell island touches twice but counts once."],[[[[0]]],1,"Make the first patch of land."]],
  limits:"Use a square grid of size 1 to 4 with entries 0 or 1.",valid:([a])=>a.length>=1&&a.length<=4&&a.every(r=>r.length===a.length&&r.every(v=>v===0||v===1)),
  quiz:["Why start a water trial at one?","The new tile itself counts","Water always counts","The first island is always present","The operation turns one new square into land."]
},
{
  ...union,at:[15,42],diagram:"Stone coordinates",task:"Remove a stone only if another remaining stone shares its row or column. Each position holds at most one stone. Find the largest number you can remove.",
  story:["The pebble clearing game","Kit ties stones together along rows and columns. Keep one anchor in each connected group. Pip clears stones farthest along the links first, leaving a neighbour until the last anchor remains.","stone","stones","gem"],
  plan:["Start with one group per stone. Remember the first stone seen in each row and in each column.","Join a new stone with those representatives. A successful join reduces the group count by one.","Within each group, remove stones in reverse discovery order from a connected walk. Each has a parent remaining until only the anchor stays. Return stones minus groups."],
  trap:"One stone must remain in every group. Removing the only link too early can split a group and waste moves.",
  approaches:["Trying all removal orders can take factorial time. Comparing all pairs and walking the resulting graph takes O(n²) time and up to O(n²) space. Row and column lookups avoid creating every pair."],
  time:"O(n × α(n)) expected because each of n stones uses two lookups and up to two group joins. The factor α grows extremely slowly.",
  space:"O(n) for group leaders, sizes and row and column maps.",
  code:`static int solve(int[][] stones) {
    int n = stones.length;
${init}
    HashMap<Integer, Integer> rows = new HashMap<>();
    HashMap<Integer, Integer> cols = new HashMap<>();
    int groups = n;
    for (int i = 0; i < n; i++) {
        int x = stones[i][0];
        int y = stones[i][1];
        if (!rows.containsKey(x)) {
            rows.put(x, i);
        } else if (join(parent, size, i, rows.get(x))) {
            groups--;
        }
        if (!cols.containsKey(y)) {
            cols.put(y, i);
        } else if (join(parent, size, i, cols.get(y))) {
            groups--;
        }
    }
    return n - groups;
}
${dsu}`,
  tests:[[[[[0,0],[0,2],[2,2],[4,3]]],2,"Remove [2,2] then [0,2]. Each of the two groups keeps one stone."],[[[[1,1],[2,2]]],0,"Diagonal stones share neither a row nor a column."]],
  limits:"Enter 1 to 9 different pairs [row,column] with positions from 0 to 9.",valid:([a])=>a.length>=1&&a.length<=9&&a.every(r=>r.length===2&&r.every(v=>v>=0&&v<=9))&&new Set(a.map(r=>r.join(','))).size===a.length,
  quiz:["In one connected group of five, how many stones can be removed?","4","5","1","Keep one anchor and remove the other four in a suitable order."]
}];
