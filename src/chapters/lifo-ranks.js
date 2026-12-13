'use strict';
module.exports=[{
 at:[14,10],visuals:{heap:'heap'},
 task:"Sort a row where every number lies at most k positions away from its place in sorted order. Use that promise to avoid sorting the whole row at once.",
 story:["The nearly sorted mailbags","Kit unpacks the next few bags. Pip knows any delayed package can be at most k places late. Once k + 1 bags are in view the lowest number can safely go to the counter.","mailbag","a","box"],
 plan:["Keep a min-heap of incoming numbers.","After reading k + 1 possible choices, write the smallest into the next open position. Its correct entry cannot still be farther away.","Keep reading and releasing one value at a time. Finally empty the heap in ascending order."],
 term:["Displacement","How many positions an entry must move to reach its sorted place."],
 trap:"Include the current position as well as the next k positions. A heap of just k choices can release a value too early.",
 approaches:["Sorting all n values takes O(n log n) time. Insertion sort can take O(nk) for this promise. A small heap needs logarithmic work in the allowed displacement."],
 time:"O(n log(k + 2)). Each value enters and leaves a heap with at most k + 1 items. At k = 0 the work is linear.",space:"O(k + 1). Only nearby candidates need storage.",
 code:`static int[] solve(int[] a, int k) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    int write = 0;
    for (int i = 0; i < a.length; i++) {
        heap.offer(a[i]);
        if (heap.size() > k) {
            a[write++] = heap.poll(); // Earliest safe release.
        }
    }
    while (!heap.isEmpty()) {
        a[write++] = heap.poll();
    }
    return a;
}`,
 tests:[[[[2,3,1,5,4],2],[1,2,3,4,5],"The 1 arrives two places late but enters the first candidate group."],[[[1,2,2],0],[1,2,2],"Each arrival can leave immediately."]],
 limits:"Use 1 to 10 numbers from 1 to 99 and k from 0 to length minus one. Each item must be at most k places out of order.",
 valid:([a,k])=>a.length>=1&&a.length<=10&&k>=0&&k<a.length&&a.every(x=>x>=1&&x<=99)&&a.map((x,i)=>[x,i]).sort((a,b)=>a[0]-b[0]).every(([,i],j)=>Math.abs(i-j)<=k),
 quiz:["For k = 2, how many choices must we see before the first release?","3","2","1","The minimum may be at position 0, 1 or 2."]
},{
 at:[14,11],diagram:"Linked lists",
 task:"Merge k sorted linked lists into one sorted list. Enter each list as a row of numbers. The player first links the nodes and then returns the merged head.",
 story:["Join the coach lines","Kit takes two ordered train lines at a time. Pip attaches the smaller waiting front coach to the outgoing train. Pairs of finished trains join again until a single train remains.","coach","rows","train"],
 plan:["Build a chain for each row. Keep its first node, called the head.","Merge pairs by attaching the smaller front node. When one chain ends, attach the other remainder as a whole.","Double the distance between surviving heads after each round. Continue until one head remains."],
 term:["Head","The first node of a linked list. Following next links leads through the remaining nodes."],
 trap:"Save and advance the chosen front. Otherwise the same coach may be attached repeatedly.",
 approaches:["Checking all k heads for each of N nodes costs O(Nk) time. A heap of k heads costs O(N log k). Pairwise merging has the same time bound and reuses the nodes."],
 time:"O(N log k). At each of about log₂ k rounds every node belongs to at most one merge.",space:"O(k) for the head positions. Building the pictured input lists takes O(N) nodes. The merge itself reuses them.",
 code:`static Node solve(int[][] rows) {
    Node[] heads = new Node[rows.length];
    for (int i = 0; i < rows.length; i++) {
        for (int j = rows[i].length - 1; j >= 0; j--) {
            Node coach = new Node(rows[i][j]);
            coach.next = heads[i];
            heads[i] = coach;
        }
    }
    for (int gap = 1; gap < heads.length; gap *= 2) {
        for (int i = 0; i + gap < heads.length; i += 2 * gap) {
            heads[i] = merge(heads[i], heads[i + gap]);
            heads[i + gap] = null; // This train has joined.
        }
    }
    return heads[0];
}
static Node merge(Node a, Node b) {
    Node start = new Node(0); // Temporary link before the first coach.
    Node tail = start;
    while (a != null && b != null) {
        if (a.val <= b.val) {
            tail.next = a;
            a = a.next;
        } else {
            tail.next = b;
            b = b.next;
        }
        tail = tail.next;
    }
    tail.next = a == null ? b : a;
    return start.next;
}`,
 tests:[[[[[1,4],[2,5],[0,3]]],[0,1,2,3,4,5],"First join the two left trains. The third joins them in the next round."],[[[[2],[2]]],[2,2],"Both equal coaches remain."]],
 limits:"Use 2 to 4 sorted lists. Each list should have 1 to 4 numbers from −99 to 99.",
 valid:([a])=>a.length>=2&&a.length<=4&&a.every(r=>r.length>=1&&r.length<=4&&r.every((x,i)=>Math.abs(x)<=99&&(!i||r[i-1]<=x))),
 quiz:["What should happen to an unpaired train in one round?","Keep it for the next round","Discard it","Duplicate it","Every train must join the final list exactly once."]
},{
 at:[14,12],
 task:"Replace each number by its position in the sorted list of different values. Ranks start at 1. Equal values share a rank. Keep the original order.",
 story:["Race ribbons for tied runners","Kit lays a copy of the finishing times in order. Pip gives each new time a ribbon number. Tied runners collect matching ribbons back in their original lanes.","runner","a","flag"],
 plan:["Copy and sort the values so the original order stays available.","Walk through the sorted copy. Give each new value one more than the number of different entries already recorded.","Look up each original value and replace it by its assigned rank."],
 term:["Dense rank","An ordered position shared by ties, with no gaps after ties."],
 trap:"Using the sorted index alone gives ranks 1, 1, 3 for [2, 2, 5]. The required ranks are 1, 1, 2.",
 approaches:["For every value you can count distinct smaller entries with a fresh scan and set, costing O(n²) expected time. Sorting once shares that ordering across all values."],
 time:"O(n log n) on average. Sorting dominates the two expected linear map scans.",space:"O(n). A sorted copy and a rank table may each contain n entries.",
 code:`static int[] solve(int[] a) {
    int[] sorted = a.clone();
    Arrays.sort(sorted);
    HashMap<Integer, Integer> rank = new HashMap<>();
    for (int i = 0; i < sorted.length; i++) {
        if (!rank.containsKey(sorted[i])) {
            rank.put(sorted[i], rank.size() + 1); // Give one new ribbon.
        }
    }
    for (int i = 0; i < a.length; i++) {
        a[i] = rank.get(a[i]);
    }
    return a;
}`,
 tests:[[[[8,4,8,1]],[3,2,3,1],"The distinct times are 1, 4 and 8."],[[[-2,-2]],[1,1],"Both share the first ribbon."]],
 limits:"Use 1 to 12 numbers from −99 to 99.",valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>Math.abs(x)<=99),
 quiz:["What rank does 9 get in [4, 4, 9]?","2","3","1","Exactly one different number is smaller than 9."]
},{
 at:[14,13],
 task:"Each uppercase letter is a task taking one interval. Tasks may be reordered. Equal letters require at least n other intervals between them, including idle time. Find the shortest schedule length.",
 story:["Let the ovens cool","Kit arranges baking jobs by oven label. Pip spreads the busiest oven’s cakes across the timetable with n cooling spaces between uses. Other cakes fill the spaces before anyone has to wait.","cake","tasks","cake"],
 plan:["Count each task type. Find the largest frequency and how many types tie for it.","The most frequent type creates frequency − 1 blocks of n + 1 intervals. The last copies of all tied types need one interval each after those blocks.","Other tasks fill these spaces or stretch the schedule. Return the larger of this frame length and the total task count."],
 term:["Cooldown","The required number of intervals between two uses of the same task."],
 trap:"There is no cooldown after the last copy. Count gaps between copies, then include all tied final copies.",
 approaches:["Trying every ordering grows factorially. A priority queue can repeatedly pick available tasks. Counting the busiest types gives the final length directly when the actual order is not required."],
 time:"O(m) for m tasks. Count each arrival once and check a fixed alphabet of 26 types.",space:"O(1). The 26 counters stay the same size.",
 code:`static int solve(String tasks, int n) {
    int[] count = new int[26];
    int most = 0;
    for (int i = 0; i < tasks.length(); i++) {
        int id = tasks.charAt(i) - 'A';
        count[id]++;
        most = Math.max(most, count[id]);
    }
    int tied = 0;
    for (int i = 0; i < 26; i++) {
        if (count[i] == most) {
            tied++;
        }
    }
    int frame = (most - 1) * (n + 1) + tied;
    return Math.max(frame, tasks.length());
}`,
 tests:[[["AAABB",2],7,"A B idle A B idle A fits seven intervals."],[["ABAC",0],4,"No cooling time is needed."],[["AABB",2],5,"A B idle A B finishes both tied types."]],
 limits:"Use 1 to 16 uppercase letters packed together and a cooldown from 0 to 9.",
 valid:([s,k])=>/^[A-Z]{1,16}$/.test(s)&&k>=0&&k<=9,
 quiz:["With a cooldown of 2, how many intervals separate two As?","At least 2","Exactly 1","None","Two tasks or idle slots must pass before A can run again."]
},{
 at:[14,14],
 task:"Can you use every card in groups of exactly groupSize consecutive values? Each copy must belong to just one group.",
 story:["The card club straight challenge","Kit sorts the cards into piles. Pip chooses the smallest unused card to begin a run, taking one card from each following pile until the run is complete.","card","hand","card"],
 plan:["Reject the hand if its length cannot be divided into equal groups. Count copies and sort the values.","At each smallest unused value, form a group by taking one of each required next number.","If a card is missing, fail. The smallest remaining value has to start a group because no smaller unused card exists."],
 term:["Consecutive","Numbers that increase by exactly one each time."],
 trap:"Duplicates can begin different groups. Use counts so a single physical card cannot be spent twice.",
 approaches:["Trying every possible grouping branches many ways. Taking the smallest remaining value forces the next group and removes the need to guess."],
 time:"O(n log n) on average for sorting. Each successful table decrement consumes one card, so the scan adds expected linear time.",
 space:"O(n). Up to n different card counts can be stored.",
 code:`static boolean solve(int[] hand, int groupSize) {
    if (hand.length % groupSize != 0) {
        return false;
    }
    Arrays.sort(hand);
    HashMap<Integer, Integer> count = new HashMap<>();
    for (int i = 0; i < hand.length; i++) {
        int x = hand[i];
        count.put(x, count.getOrDefault(x, 0) + 1);
    }
    for (int i = 0; i < hand.length; i++) {
        if (count.get(hand[i]) == 0) {
            continue;
        }
        for (int j = 0; j < groupSize; j++) {
            int need = hand[i] + j;
            int left = count.getOrDefault(need, 0);
            if (left == 0) {
                return false; // A required card is missing.
            }
            count.put(need, left - 1);
        }
    }
    return true;
}`,
 tests:[[[[2,1,3,4,2,3],3],true,"The groups are [1, 2, 3] and [2, 3, 4]."],[[[1,2,4,6],2],false,"After [1, 2] the 4 needs a 5."],[[[2,3,4],2],false,"Three cards cannot form pairs."]],
 limits:"Use 1 to 12 card numbers from 0 to 99. Choose groupSize from 1 to the hand length.",
 valid:([a,k])=>a.length>=1&&a.length<=12&&a.every(x=>x>=0&&x<=99)&&k>=1&&k<=a.length,
 quiz:["Why must the smallest unused card start a group?","No smaller unused predecessor exists.","It is always 1.","Groups may skip a value.","Any later position in a run requires a smaller card before it."]
}];
