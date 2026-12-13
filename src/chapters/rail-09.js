'use strict';
const {link,few,walk,required,nonempty}=require('../../compiler/links.js');
const digits={limits:'1 to 8 digits. Start with a nonzero digit unless the only digit is 0.',valid:([a])=>a.length>0&&a.length<=8&&(a.length===1||a[0]!==0)&&a.every(x=>x>=0&&x<=9)};
const reverse=`    Node behind = null;
    while (head != null) {
        Node ahead = head.next; // Keep the remaining route safe.
        head.next = behind;
        behind = head;
        head = ahead;
    }
    return behind;`;
module.exports=[
link(31,'Turn the same nodes around so the last becomes first. Return the new head.',
 ['Arrows through the tunnel','Kit walks through a one-way tunnel, flipping each sign toward the last coach visited. Pip holds the next sign so the unvisited train stays reachable.'],
 ['Keep the reversed part empty at first.','Save the next coach. Point the current coach backward into the reversed part.','Advance both markers and return the new front after the walk.'],
 'Save the next link first. Flipping it immediately loses the only path ahead.',
 'A stack can remember all n coaches in reverse order. One saved link avoids n extra addresses.',walk,few,
 `static Node solve(Node head) {
${reverse}
}`,
 [[[[5,2,7]],[7,2,5],'The first link becomes null. The other two turn back.'],[[[]],[],'No arrow needs to turn.']],
 ['Where does the original head point at the end?','null','The old second node','The new head','It becomes the tail.']),
link(32,'Add one to a number stored as a chain of digits with the most important digit first.',
 ['The odometer ticks','Kit finds the last wheel below nine. Pip turns it once and sets every following wheel to zero. If every wheel was nine, Kit adds a new one in front.','wheel','head','ball'],
 ['Put a temporary zero before the list. Keep its address as the last digit below nine.','Walk once, replacing the saved address whenever a digit is below nine.','Increase the saved digit. Set every following nine to zero and keep the extra front digit only if used.'],
 'A row of nines needs one more digit, even when there is only one nine.',
 'Reversing the list, adding one and reversing again works. The last non-nine rule keeps every original link unchanged.',
 'O(n). First inspect all digits, then reset at most n digits.',few,
 `static Node solve(Node head) {
    Node extra = new Node(0);
    extra.next = head;
    Node wheel = extra;
    for (Node cur = head; cur != null; cur = cur.next) {
        if (cur.val != 9) {
            wheel = cur; // Last wheel that can go up.
        }
    }
    wheel.val++;
    for (Node cur = wheel.next; cur != null; cur = cur.next) {
        cur.val = 0;
    }
    return extra.val == 1 ? extra : head;
}`,
 [[[[1,8,9,9]],[1,9,0,0],'1899 becomes 1900.'],[[[9,9]],[1,0,0],'The temporary zero turns into a real 1.']],
 ['What follows the last digit below nine?','Only nines, or nothing','Only zeros','Exactly one nine','Another smaller digit would replace our saved address.'],digits),
link(33,'Return the middle node. For an even length use the second middle. The picture shows the returned node and the chain that follows it.',
 ['The halfway picnic','Kit walks one station at a time. Pip flies two. The moment Pip runs out of pairs, Kit plants the picnic flag.','station','head','flag'],
 ['Place both markers at the head.','While the fast one can take two steps, advance it twice and the slow one once.','The slow marker is now on the requested node.'],
 'Checking fast.next before fast itself can read through a null address.',
 'Counting nodes then restarting needs a second trip. Two speeds find the same position in one trip.',walk,few,
 `static Node solve(Node head) {
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next; // Twice as fast.
    }
    return slow;
}`,
 [[[[1,4,7,9]],[7,9],'The second middle is 7. Its next neighbour is 9.'],[[[3]],[3],'Both markers start at the middle.']],
 ['What position wins for six nodes?','4','3','5','Three two-step moves advance the slower marker from 1 to 4.'],{valid:nonempty,limits:required}),
link(34,'Remove the middle node. If there are two middle nodes, remove the second one.',
 ['Room for a ticket counter','Pip checks two cabins at a time while Kit keeps the cabin just before the centre. A ticket counter replaces the middle cabin, so Kit reconnects the cabins around it.'],
 ['Handle a single cabin by returning an empty train.','Move a fast marker twice and a slow marker once. Remember where slow just stood.','Use that earlier address to bypass the middle.'],
 'The slow marker finds the centre, but the preceding coach owns the link to change.',
 'Measuring first takes two walks. Keeping the previous coach during a two-speed walk avoids the second trip.',walk,few,
 `static Node solve(Node head) {
    if (head.next == null) {
        return null;
    }
    Node slow = head;
    Node fast = head;
    Node before = null;
    while (fast != null && fast.next != null) {
        before = slow;
        slow = slow.next;
        fast = fast.next.next;
    }
    before.next = slow.next;
    return head;
}`,
 [[[[4,5,6,7]],[4,5,7],'The third cabin is the second middle.'],[[[8]],[],'The lone cabin is the middle.']],
 ['Which address needs to change?','before.next','fast.next','head.val','The earlier cabin needs to skip the middle.'],{valid:nonempty,limits:required}),
link(35,'Check whether the chain of digits reads the same forward and backward. Restore the list after checking.',
 ['The mirror coach challenge','Kit folds the back half of a numbered train around to face the front. Pip compares pairs, then unfolds the train for the ride home.'],
 ['Use one-step and two-step markers to find the end of the first half.','Reverse the back half. Compare its digits with the front until the shorter half ends.','Reverse the back half again to restore the original train. Report whether all pairs matched.'],
 'An odd centre digit needs no partner. Compare only while the reversed half has a node.',
 'Copying digits into an array makes both ends easy to reach but needs n spaces. Reversing half gives direct access without that copy.',
 'O(n). Finding the middle, reversing twice and comparing each visit at most n nodes.',few,
 `static boolean solve(Node head) {
    Node middle = head;
    Node fast = head;
    while (fast.next != null && fast.next.next != null) {
        middle = middle.next;
        fast = fast.next.next;
    }
    Node second = reverse(middle.next);
    Node left = head;
    Node right = second;
    boolean same = true;
    while (right != null) {
        if (left.val != right.val) {
            same = false;
        }
        left = left.next;
        right = right.next;
    }
    middle.next = reverse(second); // Restore the chain.
    return same;
}

static Node reverse(Node head) {
${reverse}
}`,
 [[[[4,7,5,7,4]],true,'The two outer pairs match.'],[[[1,2]],false,'1 differs from 2.'],[[[8]],true,'No pair can disagree.']],
 ['Why undo the reversal?','To preserve the input','To sort the digits','To erase the middle','A check should leave the train usable in its original order.'],digits)
];
