'use strict';
const {link,few,walk}=require('../../compiler/links.js');
module.exports=[
link(27,'Two lists store digits with the ones place first. Add their numbers and return a new list in that same order.',
 ['A rolling cash register','Kit rolls two coin trains alongside each other. Pip takes ten coins at a time from a column and carries one bigger coin to the next.','coin','a','coin'],
 ['Keep a carry, the extra ten passed to the next place. Start it at zero.','Add the current digits and carry. Use zero when one train has ended.','Append the ones digit and carry the tens digit. Continue until both lists and the carry are empty.'],
 'The last pair can produce a new digit. Include carry in the loop condition.',
 'Converting each whole number to int can overflow. Working on one place at a time also handles long numbers.',
 'O(m + n) for two lists of lengths m and n. Each digit is used once.','O(1) extra beyond the answer nodes. Only the carry and a few addresses stay in use.',
 `static Node solve(Node a, Node b) {
    Node start = new Node(0); // A temporary hook.
    Node tail = start;
    int carry = 0;
    while (a != null || b != null || carry != 0) {
        int sum = carry;
        if (a != null) {
            sum += a.val;
            a = a.next;
        }
        if (b != null) {
            sum += b.val;
            b = b.next;
        }
        tail.next = new Node(sum % 10);
        tail = tail.next;
        carry = sum / 10;
    }
    return start.next;
}`,
 [[[[3,4],[9,5]],[2,0,1],'43 plus 59 gives 102. The 2 comes first.'],[[[9,9],[1]],[0,0,1],'The final carry needs a fresh node.'],[[[0],[0]],[0],'Both lists contain a real zero.']],
 ['Which digit belongs in this node for a sum of 17?','7','1','17','Store 17 % 10 and carry 17 / 10.'],
 {limits:'Use 1 to 6 digits per list. The final digit may be 0 only in [0].',valid:args=>args.every(a=>a.length&&a.length<=6&&a.every(n=>n>=0&&n<=9)&&(a.length===1||a.at(-1)!==0))}),
link(28,'Bring the nodes in odd positions together first, then the nodes in even positions. Keep the order within each group. Position 1 is the head.',
 ['Two school groups','Kit guides passengers in seats 1, 3 and 5 toward the front. Pip gathers seats 2, 4 and 6 in order. They reconnect the queues.'],
 ['Remember the head of the even group.','Move each tail to the next node in its own group by skipping one.','When no pair remains, join the odd tail to the saved even head.'],
 'Use position numbers, not the values inside the nodes.',
 'Copying two groups needs n extra places. Reuse the old couplings and remember just three addresses.',walk,few,
 `static Node solve(Node head) {
    if (head == null) {
        return null;
    }
    Node odd = head;
    Node even = head.next;
    Node second = even;
    while (even != null && even.next != null) {
        odd.next = even.next;
        odd = odd.next;
        even.next = odd.next;
        even = even.next;
    }
    odd.next = second; // Join the groups.
    return head;
}`,
 [[[[8,1,6,3,4]],[8,6,4,1,3],'8 has an odd position even though its value is even.'],[[[2]],[2],'The even group is empty.']],
 ['Where does position 4 belong?','After position 2','Before position 1','Between 3 and 5','Even positions keep their old order.']),
link(29,'Sort nodes labelled 0, 1 or 2 by changing only links. Do not create replacement nodes.',
 ['Three freight sidings','Kit uncouples each freight coach and puts it at the back of siding 0, 1 or 2. Pip joins the nonempty sidings in order.'],
 ['Keep a first and last address for each label.','Save the following coach, detach this one and append it to its siding.','Join nonempty sidings in the order 0, 1, 2. Return the first coach.'],
 'Detach each old link before appending. A leftover link can pull a coach from a different siding.',
 'Counting each label and rewriting node values breaks the link-only rule. Three chains preserve the nodes and their labels.',
 'O(n). One pass places each node, then only three groups are joined.','O(1). Two arrays of three addresses have a fixed size.',
 `static Node solve(Node head) {
    Node[] first = new Node[3];
    Node[] last = new Node[3];
    while (head != null) {
        Node rest = head.next;
        head.next = null;
        int lane = head.val;
        if (last[lane] == null) {
            first[lane] = head;
        } else {
            last[lane].next = head;
        }
        last[lane] = head;
        head = rest;
    }
    Node result = null;
    for (int lane = 2; lane >= 0; lane--) {
        if (first[lane] != null) {
            last[lane].next = result;
            result = first[lane];
        }
    }
    return result;
}`,
 [[[[2,0,1,0]],[0,0,1,2],'The two 0 coaches lead the 1 and 2.'],[[[2,0,2]],[0,2,2],'An empty middle lane needs no link.']],
 ['Why are six addresses enough?','Each of three groups has two ends','Only six nodes can exist','Every group has two nodes','Each group can grow through its tail without more markers.'],
 {limits:'Use 1 to 8 values. Choose only 0, 1 or 2.',valid:([a])=>a.length>0&&a.length<=8&&a.every(x=>x>=0&&x<=2)}),
link(30,'Remove the nth node counted from the back. The last node has number 1.',
 ['A signal from the rear','Pip races n coaches ahead. Kit walks behind at that fixed distance. When Pip reaches the last coach, Kit unhooks the one just ahead.'],
 ['Add a temporary coach before the head so even the head can be removed.','Walk n places with the first marker. Move both markers together until the leader reaches the tail.','The trailing marker now stands just before the chosen node. Bypass that node.'],
 'When n equals the length, the head must change. Return the link after the temporary coach.',
 'Counting the whole list before restarting works in O(n). A fixed gap avoids restarting the walk.',walk,few,
 `static Node solve(Node head, int n) {
    Node start = new Node(0);
    start.next = head;
    Node lead = start;
    for (int i = 0; i < n; i++) {
        lead = lead.next;
    }
    Node back = start;
    while (lead.next != null) {
        lead = lead.next;
        back = back.next;
    }
    back.next = back.next.next; // Skip the nth from the end.
    return start.next;
}`,
 [[[[5,6,7,8],2],[5,6,8],'7 is second from the rear.'],[[[6,4],2],[4],'The head is second from the back.'],[[[7],1],[],'Only one node can leave.']],
 ['How does the gap change when both markers advance?','It stays the same','It grows by one','It becomes zero','Both move exactly one link.'],
 {limits:'Use 1 to 8 values from 0 to 99. Choose n from 1 to the length.',valid:require('../../compiler/links.js').pick})
];
