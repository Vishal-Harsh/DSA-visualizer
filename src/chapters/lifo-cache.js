'use strict';
module.exports=[{
 at:[11,28],
 task:"Store at most capacity key-value pairs. [1,key,value] saves or updates an item and gives null. [2,key] returns its value or −1 if missing. When full, discard the least recently used key before adding a new one.",
 story:["The busy library desk","Kit keeps the most recently opened books at the front of a shelf. Pip pulls any used book to the front by its two neighbour links. When a new book needs space, the dusty last one goes.","book","ops","book"],
 plan:["Store values by key. Also remember a link to the previous and next key on the shelf. Use −1 for a missing link.","Leave failed reads alone. For an existing key unlink it by joining its two neighbours. For a new key at capacity, unlink and discard the tail instead.","Save any new value and attach the key at the front. The tail is always the least recently used."],
 term:["Cache","A small collection of saved values that may need to discard one before storing another."],
 trap:"Successful reads also refresh a key. Updating an existing key must not evict an unrelated one.",
 approaches:["A list can search for a key and shift it to the front in O(capacity) time. Hash tables find keys and both neighbours directly, so moving an entry touches only a few links."],
 time:"O(1) on average for each get or put. Each uses a fixed number of hash table operations.",
 space:"O(capacity) for the value and link tables, plus one report entry per operation.",
 code:`static Object[] solve(int capacity, int[][] ops) {
    HashMap<Integer, Integer> value = new HashMap<>();
    HashMap<Integer, Integer> prev = new HashMap<>();
    HashMap<Integer, Integer> next = new HashMap<>();
    int first = -1;
    int last = -1;
    Object[] answer = new Object[ops.length];
    for (int i = 0; i < ops.length; i++) {
        int key = ops[i][1];
        boolean found = value.containsKey(key);
        if (ops[i][0] == 2) {
            answer[i] = value.getOrDefault(key, -1);
            if (!found) {
                continue; // A miss leaves the shelf alone.
            }
        }
        if (found || value.size() == capacity) {
            int old = found ? key : last;
            int left = prev.remove(old);
            int right = next.remove(old);
            if (left == -1) {
                first = right;
            } else {
                next.put(left, right);
            }
            if (right == -1) {
                last = left;
            } else {
                prev.put(right, left);
            }
            if (!found) {
                value.remove(old); // Evict only for a new book.
            }
        }
        if (ops[i][0] == 1) {
            value.put(key, ops[i][2]);
        }
        prev.put(key, -1);
        next.put(key, first);
        if (first == -1) {
            last = key;
        } else {
            prev.put(first, key);
        }
        first = key;
    }
    return answer;
}`,
 tests:[[[2,[[1,1,8],[1,2,5],[2,1],[1,3,6],[2,2],[2,1]]],[null,null,8,null,-1,8],"Reading 1 protects it. Key 2 leaves to make room for 3."],[[1,[[2,0],[1,0,4],[1,0,7],[2,0]]],[-1,null,null,7],"The first read misses. The update replaces the same book."]],
 limits:"Use capacity 1 to 5 and 1 to 10 commands [1,key,value] or [2,key]. Use keys and values from 0 to 99.",
 valid:([k,a])=>k>=1&&k<=5&&a.length>=1&&a.length<=10&&a.every(r=>((r.length===3&&r[0]===1)||(r.length===2&&r[0]===2))&&r.every(x=>x>=0&&x<=99)),
 quiz:["What happens when a stored key is read?","Move it to the front","Move it to the tail","Erase it","A successful read makes that entry the most recently used."]
},{
 at:[11,29],
 task:"Keep up to capacity items. Put saves or updates a key and gives null. Get returns a value or −1. Each successful use, including a put, adds one to the key’s count. Evict the least used item, breaking ties by oldest use.",
 story:["The most requested songs","Kit files song cards in trays marked by play count. Pip moves a played card to the back of the next tray. For a new song, the first card in the lowest occupied tray must leave if space is full.","song request","ops","card"],
 plan:["Keep a value and a count for each key. In each count group link keys from oldest to newest. Track the smallest occupied count.","On a hit remove the key from its group and increase its count. If the smallest group becomes empty, the promoted item establishes the next smallest count.","For a new key at capacity, remove the first key in the smallest group. Start the newcomer at count one. Attach every used key at the newest end of its group."],
 term:["Frequency bucket","One group of entries with the same number of uses. Inside it, the oldest entry is first."],
 trap:"When counts tie, choose the least recent use. Updating a value is also a use and moves it to a higher group.",
 approaches:["Scanning all keys for the smallest count and oldest use takes O(capacity) time. A heap can reduce updates to logarithmic time. Linked groups and a saved minimum make the victim immediately available."],
 time:"O(1) on average per command. Each command edits a fixed number of hash entries and neighbour links.",
 space:"O(capacity) for live keys and nonempty groups. The returned report uses one slot per command.",
 code:`static Object[] solve(int capacity, String[] ops, int[][] nums) {
    HashMap<Integer, Integer> value = new HashMap<>();
    HashMap<Integer, Integer> count = new HashMap<>();
    HashMap<Integer, Integer> first = new HashMap<>();
    HashMap<Integer, Integer> last = new HashMap<>();
    HashMap<Integer, Integer> prev = new HashMap<>();
    HashMap<Integer, Integer> next = new HashMap<>();
    Object[] result = new Object[ops.length];
    int min = 0;
    for (int i = 0; i < ops.length; i++) {
        int key = nums[i][0];
        boolean hit = value.containsKey(key);
        if (ops[i].equals("get")) {
            result[i] = value.getOrDefault(key, -1);
            if (!hit) {
                continue;
            }
        }
        if (capacity == 0) {
            continue;
        }
        int uses = 1;
        if (hit || value.size() == capacity) {
            int old = hit ? key : first.get(min);
            int f = count.remove(old);
            int left = prev.remove(old);
            int right = next.remove(old);
            if (left == -1) {
                first.put(f, right);
            } else {
                next.put(left, right);
            }
            if (right == -1) {
                last.put(f, left);
            } else {
                prev.put(right, left);
            }
            if (first.get(f) == -1) {
                first.remove(f); // Drop an empty tray.
                last.remove(f);
                if (min == f) {
                    min++;
                }
            }
            if (hit) {
                uses = f + 1;
            } else {
                value.remove(old);
            }
        }
        if (!hit) {
            min = 1; // Every new card starts with one use.
        }
        if (ops[i].equals("put")) {
            value.put(key, nums[i][1]);
        }
        count.put(key, uses);
        int tail = last.getOrDefault(uses, -1);
        prev.put(key, tail);
        next.put(key, -1);
        if (tail == -1) {
            first.put(uses, key);
        } else {
            next.put(tail, key);
        }
        last.put(uses, key);
    }
    return result;
}`,
 tests:[[[2,["put","get","put","put","get","get"],[[1,7],[1],[2,8],[3,9],[2],[1]]],[null,7,null,null,-1,7],"Key 1 has two uses. Key 2 leaves even though it arrived later."],[[2,["put","put","put","get"],[[1,3],[2,4],[3,5],[1]]],[null,null,null,-1],"Keys 1 and 2 tie. The older key 1 leaves."]],
 limits:"Choose capacity 1 to 5 and 1 to 10 commands. Pair get with [key] and put with [key,value]. Use numbers from 0 to 99.",
 valid:([k,ops,nums])=>k>=1&&k<=5&&ops.length>=1&&ops.length<=10&&ops.length===nums.length&&ops.every((op,i)=>nums[i].length===(op==='get'?1:op==='put'?2:-1)&&nums[i].every(x=>x>=0&&x<=99)),
 quiz:["Two keys tie for fewest uses. Which leaves?","The one used less recently","The larger key","The one used most recently","The oldest card in the lowest occupied tray goes first."]
},{
 at:[11,30],
 task:"For every position listed in queries, count all strictly greater entries to its right. Return counts in query order. Positions start at 0.",
 story:["Count the taller trees","Kit walks backwards through a forest. Pip marks each passing tree’s height on a counting board. For each position Kit subtracts the number of shorter or equal trees from all the trees already passed.","tree","a","tree"],
 plan:["Sort a copy so equal heights share a rank, their first position in the sorted copy plus one.","Walk backwards. A Fenwick tree gives the number of seen heights up to this rank. Subtract that from the number already seen to count strictly taller trees.","Add this height to the tree. Read the prepared counts in query order."],
 term:["Fenwick tree","An array of partial totals. Moving by the lowest set bit, x & -x, lets a query combine blocks or an update reach all affected blocks."],
 trap:"Count heights up to and including the current one before subtracting. That removes ties from the answer.",
 approaches:["Scanning right costs O(nq) time for q queries. It suits just one request. Preparing counts for every position helps when many queries repeat."],
 time:"O(n log n + q) on average. Sorting n values and the logarithmic tree work per value dominate preparation. Each query then reads one saved answer.",
 space:"O(n + q). A sorted copy, count tree, stored results and query answers are linear.",
 code:`static int[] solve(int[] a, int[] queries) {
    int n = a.length;
    int[] sorted = a.clone();
    Arrays.sort(sorted);
    int[] tree = new int[n + 1];
    int[] greater = new int[n];
    for (int i = n - 1; i >= 0; i--) {
        int lo = 0;
        int hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < a[i]) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        int rank = lo + 1; // Tree positions start at 1.
        int small = 0;
        for (int p = rank; p > 0; p -= p & -p) {
            small += tree[p]; // Count shorter or equal trees.
        }
        greater[i] = n - 1 - i - small;
        for (int p = rank; p <= n; p += p & -p) {
            tree[p]++; // Update every block containing this rank.
        }
    }
    int[] answer = new int[queries.length];
    for (int i = 0; i < queries.length; i++) {
        answer[i] = greater[queries[i]];
    }
    return answer;
}`,
 tests:[[[[3,8,3,6,9],[0,1,4]],[3,1,0],"Three later entries exceed 3. Only 9 exceeds 8. Nothing follows the final entry."],[[[5,5],[0]],[0],"The tie is excluded."]],
 limits:"Use 1 to 10 numbers from 1 to 99 and 1 to 8 valid query positions starting at 0.",
 valid:([a,q])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=99)&&q.length>=1&&q.length<=8&&q.every(x=>x>=0&&x<a.length),
 quiz:["For [2, 4, 3, 5], how many entries exceed position 0 to its right?","3","1","2","All of 4, 3 and 5 exceed 2. Count every one."]
}];
