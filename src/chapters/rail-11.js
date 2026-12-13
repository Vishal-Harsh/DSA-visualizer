'use strict';
const {link,few}=require('../../compiler/links.js');
const merge=`    Node hook = new Node(0); // A temporary first node.
    Node tail = hook;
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
    tail.next = a == null ? b : a; // Keep the rest.
    return hook.next;`;
module.exports=[
link(40,'Reverse the links inside each complete group of k nodes. Keep any final short group unchanged.',
 ['Turntable for three','Kit measures k coaches onto a turntable. A full group turns around. Pip holds a shorter final group still and reconnects each finished section.'],
 ['Keep a temporary coach before the list. Count ahead by k to see if the next group is full.','Save the coach after the group. Turn each link backward, starting with that saved coach as the new tail’s neighbour.','Connect the previous group to the new front. Continue from the old front, now the last in its group.'],
 'Check that the group is complete before changing any link.',
 'Pushing k nodes onto a stack costs O(k) memory. Marking both ends lets us reverse in place.',
 'O(n). Each coach is checked and turned at most once.',few,
 `static Node solve(Node head, int k) {
    Node start = new Node(0);
    start.next = head;
    Node before = start;
    while (before.next != null) {
        Node last = before;
        for (int i = 0; i < k && last != null; i++) {
            last = last.next;
        }
        if (last == null) {
            break; // Leave the short group alone.
        }
        Node after = last.next;
        Node prev = after;
        Node first = before.next;
        Node cur = first;
        while (cur != after) {
            Node next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        before.next = last;
        before = first;
    }
    return start.next;
}`,
 [[[[1,2,3,4,5],2],[2,1,4,3,5],'The last coach stays put.'],[[[3,4],1],[3,4],'A one-coach group looks the same after turning.']],
 ['Why count k coaches first?','The short group must stay unchanged','To count duplicate values','To allocate k arrays','Reversing first could turn a group we must leave alone.'],
 {valid:require('../../compiler/links.js').pick,limits:require('../../compiler/links.js').indexed}),
link(41,'Rotate a list right by k positions, moving coaches from the end to the front without rewriting labels.',
 ['The circular depot','Kit bends the track into a ring. Pip skips all full turns, finds the last coach of the new route and opens its coupling.'],
 ['Find the last node and count the length n. Reduce k to the remainder after dividing by n.','Close the ring. Walk to position n − k, counting from one.','Keep the next coach as the new head before cutting the ring.'],
 'Return before dividing by n when the train is empty. Always break the temporary loop.',
 'Moving the last coach to the front k times can cost O(nk). A full turn changes nothing, so use the remainder and one cut.',
 'O(n). We measure the list once and walk at most one lap.',few,
 `static Node solve(Node head, int k) {
    if (head == null) {
        return null;
    }
    int n = 1;
    Node end = head;
    while (end.next != null) {
        end = end.next;
        n++;
    }
    k %= n; // Ignore full turns.
    end.next = head;
    for (int i = 0; i < n - k; i++) {
        end = end.next;
    }
    head = end.next;
    end.next = null;
    return head;
}`,
 [[[[4,5,6,7],5],[7,4,5,6],'Four steps make a full turn, leaving one.'],[[[1,2],2],[1,2],'A full turn preserves the list.']],
 ['What remains after 11 turns on 4 coaches?','3 positions','4 positions','7 positions','11 = 2 × 4 + 3.'],
 {limits:'Up to 8 values from 0 to 99. Use k from 0 to 100.',valid:([a,k])=>a.length<=8&&a.every(x=>x>=0&&x<=99)&&k>=0&&k<=100}),
link(42,'Join two lists already sorted from small to large into one sorted list. Keep duplicates.',
 ['A single departure platform','Kit checks the two front carriages. Pip takes the one with the smaller departure number to the shared platform. The rest can follow when one line empties.','carriage','a','train'],
 ['Make a temporary starting hook.','Attach the smaller head to the tail. Advance its source line and the tail.','Attach the entire remaining line once one source is empty. Return the coach after the hook.'],
 'Move only the chosen line forward. Advancing both drops a waiting coach.',
 'Copying and sorting all n + m values takes O((n + m) log(n + m)) time. The smallest waiting value must already be at one of the two fronts.',
 'O(n + m). Each comparison attaches one node.',few,
 `static Node solve(Node a, Node b) {
${merge}
}`,
 [[[[1,3,8],[2,3,4]],[1,2,3,3,4,8],'Both 3s belong in the answer.'],[[[],[6]],[6],'The second train can be attached directly.']],
 ['Why is checking only the two heads safe?','Each chain is already sorted','Both lengths match','Each label occurs once','Nothing hidden behind its own front can be smaller than that front.'],
 {limits:'Up to 6 values in each list, from 0 to 99 in increasing order with ties allowed.',valid:args=>args.every(a=>a.length<=6&&a.every((x,i)=>x>=0&&x<=99&&(!i||x>=a[i-1])))}),
link(44,'Sort the nodes of one linked list into increasing order, keeping equal values.',
 ['The rail sorting office','Kit divides the train into two smaller trains until each is easy to sort. Pip then interleaves each pair by taking the smaller front number.'],
 ['Find the middle with a slow and fast marker. Cut the link between halves.','Sort each half by the same rule. Stop at one coach or an empty train.','Merge the sorted halves by repeatedly taking the smaller head.'],
 'Cut the original link before sorting. Otherwise the first half can keep its old length and never finish.',
 'Repeatedly looking for a minimum costs O(n²). Copying into an array for sorting needs O(n) extra room. Merge sort reuses the nodes.',
 'O(n log n). Each level visits n nodes and halving gives about log n levels.',
 'O(log n) for paused calls. The merge uses a fixed number of addresses.',
 `static Node solve(Node head) {
    if (head == null || head.next == null) {
        return head;
    }
    Node slow = head;
    Node fast = head.next;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    Node other = slow.next;
    slow.next = null; // Split before sorting.
    Node a = solve(head);
    Node b = solve(other);
${merge}
}`,
 [[[[5,2,6,1]],[1,2,5,6],'Sorted halves [2,5] and [1,6] merge into one list.'],[[[3]],[3],'One coach is already sorted.']],
 ['Why split near the middle?','Both halves shrink at about the same rate','To remove equal labels','To find the biggest value','Balanced halves keep the call depth logarithmic.'])
];
