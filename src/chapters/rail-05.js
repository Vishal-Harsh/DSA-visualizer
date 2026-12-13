'use strict';
const {link,few,one,walk,add,adding}=require('../../compiler/links.js');
module.exports=[
link(15,'Practise deleting the second node from a two-way list. Leave a shorter list alone.',
 ['A two-way bridge closes','Kit closes the second bridge for repair. Pip sends traffic from the first stop to the third, then updates the return sign at the third.','bridge','head','tile'],
 ['Confirm that there is a second node.','Set the first node’s next link to the third node, which can be null.','If there is a third node, connect it backward to the first node.'],
 'Leaving the third node’s prev unchanged sends passengers back to the closed stop.',
 'A fresh list takes O(n) time and room. Two local repairs keep both routes open.',one,few,
 `static Node solve(Node head) {
    if (head == null || head.next == null) {
        return head;
    }
    head.next = head.next.next;
    if (head.next != null) {
        head.next.prev = head; // Repair the return route.
    }
    return head;
}`,
 [[[[4,7,6]],[4,6],'The old third node can now go back to 4.'],[[[9,8]],[9],'The second node was the end.']],
 ['Which sign must the new second node change?','prev','val','next','The address behind it has changed.']),
link(16,'Practise inserting x just after the first node in a two-way list. If it is empty, x becomes the first.',
 ['The garden detour','Kit opens a new garden just after the entrance. Pip adds arrows in both directions so visitors can also find their way home.','garden','head','flower'],
 ['Create the new garden. Return it directly if no entrance exists.','Set both neighbours on the new node.','Make the neighbours point back to the new node.'],
 'If there is no following garden, skip its backward update.',
 'Rebuilding every garden would cost O(n) time. Only the immediate neighbours change.',one,few,
 `static Node solve(Node head, int x) {
    Node garden = new Node(x);
    if (head == null) {
        return garden;
    }
    garden.prev = head;
    garden.next = head.next;
    if (garden.next != null) {
        garden.next.prev = garden;
    }
    head.next = garden;
    return head;
}`,
 [[[[6,5],2],[6,2,5],'The new garden connects to both old ones.'],[[[],7],[7],'The garden is the first stop.']],
 ['How many links connect two neighbours here?','Two','One','Three','Each neighbour links to the other.'],{valid:add,limits:adding}),
link(17,'Make a doubly linked list whose nodes hold the array values in the same order. Return its first node.',
 ['A railway from a blueprint','Kit reads each coach number from a blueprint. Pip hooks the new coach onto the tail and checks the way back before the next delivery.','coach','a','train'],
 ['Keep the first and last addresses. Both start empty.','For each value, create one node. Point it backward to the old last node.','Join the old last node forward if it exists. Save the new last node.'],
 'Saving only the changing tail loses the address needed to return the first coach.',
 'Walking from the first coach to find the end each time costs O(n²). Remembering the last address removes that walk.',
 'O(n). Each input value produces one coach.','O(1) extra. The required result itself uses n new nodes.',
 `static Node solve(int[] a) {
    Node head = null;
    Node tail = null;
    for (int i = 0; i < a.length; i++) {
        Node fresh = new Node(a[i]);
        fresh.prev = tail;
        if (tail == null) {
            head = fresh; // First coach.
        } else {
            tail.next = fresh;
        }
        tail = fresh;
    }
    return head;
}`,
 [[[[4,3,8]],[4,3,8],'The first coach is 4. The last can reach 3 through prev.'],[[[6]],[6],'Both end markers refer to 6.']],
 ['What does tail remember?','The last node','The first value','The number of nodes','It gives us the place for the next new node.'])
];
