'use strict';
const {link,walk,few}=require('../../compiler/links.js');
const {deleting,inserting}=require('../../compiler/rail-edits.js');
const pointer=(i,add)=>link(i,
 `${add?'Insert x before':'Remove'} the given non-head node. The playground uses k to supply that node to edit. Only the helper changes links. The result shows the whole list.`,
 add?['A surprise guest on board','Pip stands at the reserved carriage. Kit checks its rear-facing link and fastens a guest coach immediately before Pip.']:
 ['Unhook the marked wagon','Pip stands inside the damaged wagon. Kit reaches its two neighbours directly and hooks them together, even if the damaged wagon is last.'],
 ['The playground finds the given coach by counting from one.','Inside edit, use prev to find the earlier neighbour without a search.',
 add?'Set the new coach’s two links. Then make both neighbours point to the new coach.':'Let that neighbour skip the marked coach. Repair the other side if present.'],
 'The first node has no previous neighbour. This problem promises a later node.',
 'Searching from the head would take up to n visits. The supplied address gives direct access to the two links.',
 'O(1) for edit. Only the playground spends O(k) locating the example node.',few,
 `static Node solve(Node head, int k${add?', int x':''}) {
    Node given = head;
    for (int i = 1; i < k; i++) {
        given = given.next; // Prepare the example.
    }
    edit(given${add?', x':''});
    return head;
}

static void edit(Node given${add?', int x':''}) {
    Node before = given.prev;
${add?`    Node fresh = new Node(x);
    fresh.prev = before;
    fresh.next = given;
    before.next = fresh;
    given.prev = fresh;`:`    Node after = given.next;
    before.next = after;
    if (after != null) {
        after.prev = before;
    }
    given.prev = null;
    given.next = null;`}
}`,
 add?[[[[3,4,5],2,8],[3,8,4,5],'8 goes before node 2, which holds 4.'],[[[2,6],2,9],[2,9,6],'The second node is also the tail.']]:
 [[[[3,4,5],2],[3,5],'3 now reconnects with 5.'],[[[3,4],2],[3],'Removing the last node leaves no later link to fix.']],
 ['Which address makes edit constant time?','given.prev','The list length','The value at the head','The node already points to its earlier neighbour.'],
 {limits:'2 to 8 values. Count k from 2 to the list length. Keep all values from 0 to 99.',valid:([a,k,x=0])=>k>=2&&k<=a.length&&a.length<=8&&[...a,x].every(v=>v>=0&&v<=99)});
module.exports=[
 deleting(18,'End of the return line','Kit disconnects the last carriage. Pip walks back from the new tail to check that the remaining route stays intact.',
 [[[[1,8,2]],[1,8],'8 has no next neighbour now.'],[[[8]],[],'A single coach leaves an empty track.']]),
 deleting(19,'Emergency maintenance stop','Kit marks coach k for repair. Pip keeps the passenger route open by rejoining the two neighbouring coaches in both directions.',
 [[[[3,7,2],2],[3,2],'The return path now goes from 2 to 3.'],[[[4,2],1],[2],'The new head has no previous node.'],[[[3],1],[],'There is no next coach.']]),
 pointer(20,false),
 inserting(21,'The snowplough arrives','Kit couples a snowplough in front of the passenger train. Pip points the old front coach back at the plough.',
 [[[[2,5],8],[8,2,5],'8 leads the train.'],[[[9],3],[3,9],'The old head is now the tail.']]),
 pointer(24,true)
];
