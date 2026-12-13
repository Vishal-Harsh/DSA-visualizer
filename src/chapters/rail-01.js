'use strict';
const {link,one,few,walk}=require('../../compiler/links.js');
module.exports=[
link(0,'Learn what the head and next links mean. Read at most two values from the front of a list.',
 ['First ride out of the depot','Kit boards the front coach. Pip follows its one-way coupling to the next coach, if there is one. Copy the two visible seat numbers onto tickets.'],
 ['Check whether there is a first node.','If the head has no neighbour, give back just its number.','Otherwise read both nodes in order.'],
 'Check for null before reading .next. An empty track has no coach to inspect.',
 'Copying all n values costs O(n) time and room. We need only the first two.',one,few,
 `static int[] solve(Node head) {
    if (head == null) {
        return new int[0]; // Empty track.
    }
    if (head.next == null) {
        return new int[]{head.val};
    }
    return new int[]{head.val, head.next.val};
}`,
 [[[[7,2,9]],[7,2],'The third coach is beyond our two tickets.'],[[[]],[],'No seats exist.'],[[[4]],[4],'One seat can still be read.']],
 ['How do we reach the second coach?','head.next','head + 1','head.val','The next field holds the address. Values need not be consecutive.']),
link(1,'Return an array of all the numbers in the list, starting at the head.',
 ['The luggage roll call','Kit walks through the train to count the cases. Pip brings a tray with exactly that many labels. Kit walks again and fills one label per case.','case','head','box'],
 ['Count nodes until the next link is null.','Make a result array of that size. Restart at the head.','Write each value and move to the next node.'],
 'Keep the original head for the second walk. The first walk finishes at null.',
 'Restarting at the head for each position takes O(n²) time. Two complete walks visit each node only twice.',
 'O(n). Two trips take 2n visits.','O(1) extra beyond the required n output slots. Only the count and cursor are needed.',
 `static int[] solve(Node head) {
    int count = 0;
    Node cur = head;
    while (cur != null) {
        count++; // Reserve a label.
        cur = cur.next;
    }
    int[] out = new int[count];
    cur = head; // Start again.
    for (int i = 0; i < count; i++) {
        out[i] = cur.val;
        cur = cur.next;
    }
    return out;
}`,
 [[[[8,2,8]],[8,2,8],'Each case gets its own spot, even the second 8.'],[[[]],[],'Both walks have zero steps.']],
 ['Why count first?','To allocate the exact length','To sort the cases','To discard repeated labels','Java arrays have a fixed length when created.']),
link(2,'Practise deletion. Remove the second node when it exists and return the first node.',
 ['The broken coupling','The second coach needs repair. Kit unhooks it by connecting the first coach directly to the third. If the train has just one coach, Kit leaves it alone.'],
 ['Find the first node and check for a second.','Read the link after the second node.','Put that address into the first node and keep the head.'],
 'Setting head.next to null could lose all later coaches.',
 'Copying the train without coach two takes O(n) time and space. Changing one coupling is enough.',one,few,
 `static Node solve(Node head) {
    if (head != null && head.next != null) {
        head.next = head.next.next; // Bypass coach two.
    }
    return head;
}`,
 [[[[5,7,9]],[5,9],'The first coach now leads straight to 9.'],[[[3]],[3],'There is no second coach.']],
 ['What is the link after the last node?','null','The previous address','Always the head','This train has no loop.']),
link(3,'Practise insertion. Add x just after the first node. If the list is empty, x becomes the first node.',
 ['The visiting snack cart','Kit brings a snack cart to the first coach. Pip hooks it to the remaining coaches before Kit closes the gap in front.'],
 ['Make the new cart.','Save the old second coach as the new cart’s next link.','Change the first link to point to the cart.'],
 'Connecting the new cart to itself makes a loop. Read the old next link before replacing it.',
 'An array insertion can shift n values. A list needs two link changes here.',one,few,
 `static Node solve(Node head, int x) {
    Node cart = new Node(x);
    if (head == null) {
        return cart;
    }
    cart.next = head.next; // Keep the rest.
    head.next = cart;
    return head;
}`,
 [[[[2,4],3],[2,3,4],'The old second coach follows the cart.'],[[[],6],[6],'The cart becomes the whole train.']],
 ['Which link should we save first?','The old head.next','The last value','A random position','The old link is the only direct way to the rest of the list.'],
 {valid:require('../../compiler/links.js').add,limits:require('../../compiler/links.js').adding})
];
