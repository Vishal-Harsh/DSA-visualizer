'use strict';
const {link,few}=require('../../compiler/links.js');
const cycle=(i,task,story,last,trap,finish,tests,quiz)=>{
  const start=i===38;
  const type=i===37?'boolean':start?'Integer':'int';
  return link(i,task+' To set up the track, pos is the zero-based loop entry or −1 for no loop. Only the playground sees pos.',story,
    ['Start two markers at the head. Move the slow one once and fast one twice.','If the fast one reaches the end, there is no loop. If a loop exists, the faster marker gains one step each round until they meet.',last],
    trap,'A set of visited node addresses can spot a repeat in O(n) time but uses O(n) space. Two moving markers avoid that set.',
    'O(n). Reaching the loop and closing a gap of at most one lap takes a linear number of steps. Any final walk is at most n more steps.',few,
    `static ${type} solve(Node head, int pos) {
    if (pos >= 0) {
        Node join = head;
        for (int i = 0; i < pos; i++) {
            join = join.next;
        }
        Node tail = join;
        while (tail.next != null) {
            tail = tail.next;
        }
        tail.next = join; // Finish setting up the example.
    }
    ${start?'Node entry = find(head);\n    return entry == null ? null : entry.val;':'return find(head);'}
}

static ${start?'Node':type} find(Node head) {
    Node fast = head;
    Node slow = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (fast == slow) {
${finish}
        }
    }
    return ${start?'null':i===37?'false':'0'};
}`,
    tests,quiz,{limits:'Up to 8 values from 0 to 99. Set pos to −1 or an index starting at 0.',valid:([a,p])=>a.length<=8&&a.every(x=>x>=0&&x<=99)&&p>=-1&&p<a.length});
};
module.exports=[
link(36,'Find the first shared node of two trains. Type the separate front sections as a and b, then the joined section as shared. Show the returned node’s value or null.',
 ['The valley junction','Kit and Pip take different branch lines and switch starting stations after reaching the end. They meet at the first truly shared coach if the routes join.','coach','shared','train'],
 ['The playground attaches the same shared chain to both separate sections.','Walk one marker down each train. At null, send it to the other train’s head.','Each marker now covers both starting sections, cancelling the length difference. Stop when their addresses agree, including null.'],
 'Equal numbers on two different coaches are not an intersection. Compare addresses.',
 'Comparing every pair takes O(m × n) time. A set of visited addresses speeds that up but costs O(m) memory. Swapping routes balances distance without a set.',
 'O(m + n). Each marker traverses at most both routes.',few,
 `static Integer solve(Node a, Node b, Node shared) {
    a = connect(a, shared); // Prepare both tracks.
    b = connect(b, shared);
    Node match = find(a, b);
    return match == null ? null : match.val;
}

static Node connect(Node first, Node shared) {
    if (first == null) {
        return shared;
    }
    Node end = first;
    while (end.next != null) {
        end = end.next;
    }
    end.next = shared;
    return first;
}

static Node find(Node a, Node b) {
    Node left = a;
    Node right = b;
    while (left != right) {
        left = left == null ? b : left.next;
        right = right == null ? a : right.next;
    }
    return left; // Same address, possibly null.
}`,
 [[[[2,6],[4],[7,8]],7,'Both lines share the actual node numbered 7.'],[[[3],[3],[]],null,'Two equal numbers at different addresses do not count.']],
 ['Which check proves a junction?','left == right with a real node','left.val == right.val','The lengths are equal','An address identifies one particular coach.'],
 {limits:'Use up to 4 values per section from 1 to 99. An empty shared section means no junction.',valid:args=>args.every(a=>a.length<=4&&a.every(v=>v>=1&&v<=99))}),
cycle(37,'Does the train contain a loop?',
 ['The endless railway','Kit walks one coach while Pip flies over two. If Pip catches Kit on the same coach after moving, the track must circle back.'],
 'Return true at their first meeting after moving. Otherwise return false.',
 'They begin together. Test for a meeting only after moving.',
 '            return true; // They met again.',
 [[[[4,7,9],1],true,'9 returns to 7.'],[[[4,4],-1],false,'Repeated values are not a loop.'],[[[3],0],true,'The only coach points to itself.']],
 ['What distinguishes a loop?','A repeated address during the walk','A repeated label','An odd node count','Different nodes may share the same label.']),
cycle(38,'Find the first node in the loop. Display its value or null if there is no loop.',
 ['The entrance to Roundabout Park','Kit and Pip meet on the loop. Kit goes back to the station. Now both walk one step at a time until they reach the entrance together.'],
 'Reset one marker to the head. Walk both one step at a time. At the first meeting the faster marker has travelled whole extra laps, so the gap to the entrance matches the path from the head, modulo one lap.',
 'The first collision can be away from the entrance. Do the equal-speed walk too.',
 `            slow = head; // Find the entrance.
            while (slow != fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow;`,
 [[[[6,7,9,4],1],7,'The final coach returns to the second node.'],[[[2],-1],null,'The track ends.'],[[[5],0],5,'The station is also the entrance.']],
 ['How fast is the second walk?','Both move one link','One still moves twice','Both markers stop','Equal speed keeps the required distance aligned.']),
cycle(39,'How many nodes belong to the loop? Return 0 if the route ends.',
 ['A lap around the fair','After the racers meet, Kit plants a flag at that coach. Pip moves one full lap, counting links until the flag comes back into view.','flag','head','flag'],
 'Hold one marker still. Move the other at least once, counting steps until it returns.',
 'Starting at the same node with a zero count would miss a one-coach lap. Make the first move explicitly.',
 `            int length = 1;
            fast = slow.next;
            while (fast != slow) {
                fast = fast.next;
                length++;
            }
            return length;`,
 [[[[6,4,9,8],2],2,'Only 9 and 8 repeat.'],[[[7],0],1,'The lap uses exactly one link.'],[[[5],-1],0,'There is no loop.']],
 ['Do coaches before the entrance count?','No','Yes','Only the first','A full lap never returns to the route before the loop.'])
];
