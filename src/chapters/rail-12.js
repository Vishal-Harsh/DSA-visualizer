'use strict';
const {link,few,walk}=require('../../compiler/links.js');
module.exports=[
link(43,'Join sorted downward chains into one sorted child chain. The playground takes one array per column. The first nodes are also connected by next.',
 ['The mountain tram exchange','Each tram line runs downhill in number order. Kit merges neighbouring runs in pairs, then repeats on the larger runs until one line reaches the valley.','tram','head','train'],
 ['The playground builds columns and connects their heads.','Split the horizontal line near its middle. Recursively flatten the two sides. Remove horizontal links.','Compare the two top values and attach the smaller one below the new tail. Stop when a side is empty, then attach the rest.'],
 'The final route uses child links. Clear the old next links so they cannot lead to another layer.',
 'Copying and sorting n labels costs O(n log n) time and n extra entries. Merging one column at a time can revisit a long chain many times. Balanced pairs use the sorted order.',
 'O(n log(k + 1)) for n nodes in k columns. There are about log k merge rounds and each round visits at most n nodes.',
 'O(log(k + 1)) for paused calls. The playground also builds the input and reads the answer into an array.',
 `static int[] solve(int[][] columns) {
    Node head = null;
    int count = 0;
    for (int i = columns.length - 1; i >= 0; i--) {
        Node top = null;
        for (int j = columns[i].length - 1; j >= 0; j--) {
            Node add = new Node(columns[i][j]);
            add.child = top;
            top = add;
            count++;
        }
        top.next = head;
        head = top;
    }
    Node cur = flatten(head);
    int[] out = new int[count];
    for (int i = 0; i < count; i++) {
        out[i] = cur.val;
        cur = cur.child;
    }
    return out;
}

static Node flatten(Node head) {
    if (head == null || head.next == null) {
        return head;
    }
    Node mid = head;
    Node fast = head.next;
    while (fast != null && fast.next != null) {
        mid = mid.next;
        fast = fast.next.next;
    }
    Node other = mid.next;
    mid.next = null;
    Node a = flatten(head);
    Node b = flatten(other);
    Node start = new Node(0);
    Node end = start;
    while (a != null && b != null) {
        if (a.val <= b.val) {
            end.child = a;
            a = a.child;
        } else {
            end.child = b;
            b = b.child;
        }
        end = end.child;
    }
    end.child = a == null ? b : a;
    return start.child;
}`,
 [[[[[1,4],[2,5],[3]]],[1,2,3,4,5],'Read down the new single column.'],[[[[3,3]]],[3,3],'A single column needs no merging.']],
 ['Which link should join the final nodes?','child','next','prev','The answer is one downward chain.'],
 {special:'child',limits:'1 to 4 sorted nonempty arrays of up to 3 numbers each. Values from 0 to 99.',valid:([a])=>a.length>0&&a.length<=4&&a.every(r=>r.length>0&&r.length<=3&&r.every((v,i)=>v>=0&&v<=99&&(!i||v>=r[i-1])))}),
link(45,'Copy a list completely, including its extra random links. Each input pair gives a value and the index of its random destination, or −1 for none. No copied link may point to an old node.',
 ['The twin express','Kit places a matching coach behind each original. Pip uses each old reservation arrow to find the matching new destination one coach farther on. Then they uncouple the new express.'],
 ['Insert a copy just after each original.','For each original random destination, its next neighbour is the matching copy. Connect the copies that way.','Separate the two trains and restore every old next link. The playground reports pairs for the copy.'],
 'Copying the old random address directly would connect the two trains. Point to the copy at that address’s next link.',
 'Looking up each destination by a new walk can cost O(n²). A map of originals to copies costs O(n) space. Interleaving makes the mapping visible through next.',
 'O(n) for three passes. The input and display adapters also use linear time on average.',
 'O(1) extra for cloneList apart from the n result nodes. The playground adapters use O(n) extra memory to display indices.',
 `static int[][] solve(int[][] pairs) {
    int n = pairs.length;
    Node[] a = new Node[n];
    for (int i = 0; i < n; i++) {
        a[i] = new Node(pairs[i][0]); // Build the input.
    }
    for (int i = 0; i < n; i++) {
        a[i].next = i + 1 < n ? a[i + 1] : null;
        int to = pairs[i][1];
        a[i].random = to < 0 ? null : a[to];
    }
    Node copy = cloneList(n == 0 ? null : a[0]);
    HashMap<Node, Integer> index = new HashMap<>();
    for (Node cur = copy; cur != null; cur = cur.next) {
        index.put(cur, index.size());
    }
    int[][] out = new int[n][2];
    for (int i = 0; i < n; i++) {
        out[i][0] = copy.val;
        out[i][1] = copy.random == null ? -1 : index.get(copy.random);
        copy = copy.next;
    }
    return out;
}

static Node cloneList(Node head) {
    if (head == null) {
        return null;
    }
    for (Node p = head; p != null; p = p.next.next) {
        Node twin = new Node(p.val);
        twin.next = p.next;
        p.next = twin;
    }
    for (Node p = head; p != null; p = p.next.next) {
        if (p.random != null) {
            p.next.random = p.random.next;
        }
    }
    Node front = head.next;
    Node cur = head;
    while (cur != null) {
        Node twin = cur.next;
        cur.next = twin.next; // Restore the old list.
        cur = cur.next;
        twin.next = cur == null ? null : cur.next;
    }
    return front;
}`,
 [[[[[5,1],[8,0],[1,-1]]],[[5,1],[8,0],[1,-1]],'Values and destinations match, but the copy has new addresses.'],[[[[7,0]]],[[7,0]],'The new node must point to itself.'],[[[]],[],'An empty list needs no new nodes.']],
 ['Where is the copy of p during the middle pass?','p.next','p.random','The first coach','The first pass places a copy immediately after every original.'],
 {special:'random',limits:'Up to 5 pairs [value, destination]. Use 0 to 99 and −1 or a valid zero-based index.',valid:([a])=>a.length<=5&&a.every(r=>r.length===2&&r[0]>=0&&r[0]<=99&&r[1]>=-1&&r[1]<a.length)}),
link(46,'Remove every node whose value equals target from a doubly linked list.',
 ['Removing expired passes','Kit examines each pass. Pip helps reconnect both sides when a pass expires, then they continue at the saved next stop.','pass','head','ticket'],
 ['Save the next node before changing a link.','If this value matches, bypass it in both directions. Move the head when needed.','Visit the saved next node even after a deletion. Return the surviving front.'],
 'Two adjacent matches both have to go. Do not skip the second one.',
 'Restarting after each removal can cost O(n²). Saving the next address keeps the scan moving.',walk,few,
 `static Node solve(Node head, int target) {
    Node cur = head;
    while (cur != null) {
        Node next = cur.next;
        if (cur.val == target) {
            if (cur.prev == null) {
                head = next;
            } else {
                cur.prev.next = next;
            }
            if (next != null) {
                next.prev = cur.prev;
            }
        }
        cur = next;
    }
    return head;
}`,
 [[[[2,2,5,2],2],[5],'Two front passes and the last expire.'],[[[7,7],7],[],'Every pass expires.']],
 ['When should the head move?','When removing a node with no previous neighbour','After every comparison','Only at the tail','The surviving front must have no previous link.'],
 {valid:require('../../compiler/links.js').add,limits:'Up to 8 nodes. All numbers from 0 to 99.'}),
link(47,'Leave just one copy of each value in a sorted doubly linked list.',
 ['The duplicate reservation desk','Passengers with matching reservations stand together. Kit keeps the first ticket and Pip removes every identical ticket behind it.','ticket','head','ticket'],
 ['Compare a node with its immediate neighbour.','If equal, skip the neighbour and repair the backward link. Stay where you are.','Otherwise move forward. Stop when no next ticket exists.'],
 'Advancing straight after a removal can miss the third matching ticket.',
 'A set could remember all different tickets but costs O(n) space. Sorted order puts copies together.',
 'O(n). Each step either deletes a node or advances one position.',few,
 `static Node solve(Node head) {
    Node cur = head;
    while (cur != null && cur.next != null) {
        if (cur.val == cur.next.val) {
            cur.next = cur.next.next;
            if (cur.next != null) {
                cur.next.prev = cur;
            }
        } else {
            cur = cur.next;
        }
    }
    return head;
}`,
 [[[[1,1,1,2,3,3]],[1,2,3],'Check the first node twice to catch both extra 1s.'],[[[2,2]],[2],'One ticket remains.']],
 ['Why compare only neighbours?','Sorted copies stand together','All labels differ','The final node is always zero','An equal run is continuous in sorted order.'],
 {limits:'Up to 8 values in increasing order, from 0 to 99. Ties allowed.',valid:([a])=>a.length<=8&&a.every((v,i)=>v>=0&&v<=99&&(!i||a[i-1]<=v))}),
link(48,'Find every pair adding to target in a sorted two-way list of different positive values.',
 ['Two travellers share a fare','Kit starts at the cheapest ticket and Pip at the most expensive. They move the cheap end up if the fare is too small or the high end down if it is too large.','ticket','head','ticket'],
 ['Put one marker at each end.','If the total is too small, increase the smaller price. If too large, decrease the larger price.','Record equal totals and move both ends inward. Stop before crossing.'],
 'A single ticket cannot pair with itself. Distinct sorted values let us check left.val < right.val.',
 'Testing every pair costs O(n²). A set helps in O(n) time but needs n spaces. Both ends are accessible, so move them inward.',
 'O(n). Finding the tail and moving both ends take at most two full walks.','O(p) for p returned pairs and the list that collects them. The two markers use O(1) space.',
 `static int[][] solve(Node head, int target) {
    ArrayList<int[]> pairs = new ArrayList<>();
    Node left = head;
    Node right = head;
    while (right != null && right.next != null) {
        right = right.next;
    }
    while (left != null && right != null && left.val < right.val) {
        long sum = (long) left.val + right.val;
        if (sum == target) {
            pairs.add(new int[]{left.val, right.val});
        }
        if (sum <= target) {
            left = left.next;
        }
        if (sum >= target) {
            right = right.prev;
        }
    }
    return pairs.toArray(new int[0][]);
}`,
 [[[[1,2,4,5],6],[[1,5],[2,4]],'After 1 and 5, move both ends to find 2 and 4.'],[[[3],6],[],'One ticket cannot form a pair.']],
 ['Which end moves when the sum is too large?','The larger end moves down','The smaller end moves up','Neither moves','Keeping the larger value and increasing its partner cannot help.'],
 {limits:'Use 1 to 8 strictly increasing values from 1 to 99 and target from 1 to 198.',valid:([a,t])=>a.length>0&&a.length<=8&&a.every((v,i)=>v>0&&v<=99&&(!i||a[i-1]<v))&&t>=1&&t<=198})
];
