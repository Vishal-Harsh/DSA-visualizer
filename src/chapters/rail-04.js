'use strict';
const {link,walk,few,one,add,adding}=require('../../compiler/links.js');
module.exports=[
link(12,'Count the nodes in a linked list.',
 ['Counting festival wagons','Kit stamps one ticket on every wagon and jumps to the next one. The blank track at the end gets no stamp.'],
 ['Begin with a count of zero.','For every real node, add one and follow next.','Stop at null and return the count.'],
 'Counting links between nodes misses the first wagon.',
 'Copying every wagon number to measure the copy uses O(n) space. A counter alone is enough.',walk,few,
 `static int solve(Node head) {
    int count = 0;
    while (head != null) {
        count++; // Stamp this wagon.
        head = head.next;
    }
    return count;
}`,
 [[[[3,3,2]],3,'Even wagons with the same value count separately.'],[[[]],0,'No wagon means no stamp.']],
 ['How many times does the counter rise for one wagon?','Once','Twice','Never','The counter changes before the walk reaches null.']),
link(13,'Return true when any node holds the key x. Return false when none do.',
 ['The forgotten green suitcase','Kit checks each suitcase label for x. The instant a matching label appears, Pip rings the bell and ends the search.','suitcase','head','box'],
 ['Check for a node.','Compare its value with x and return true on a match.','Move to the next node. Only return false when none are left.'],
 'One wrong label does not rule out later cases.',
 'Copying all values and then searching also takes O(n) time but needs O(n) extra space. Check as you walk.',
 'O(n) if the key is last or missing. A match at the head takes O(1).',few,
 `static boolean solve(Node head, int x) {
    while (head != null) {
        if (head.val == x) {
            return true; // We can stop here.
        }
        head = head.next;
    }
    return false;
}`,
 [[[[2,1,9],1],true,'The second label matches.'],[[[9],2],false,'The only label is different.']],
 ['What lets us stop early?','A matching key','A number larger than x','One wrong label','The list is not sorted, so larger values cannot rule out a later match.'],{valid:add,limits:adding}),
link(14,'Explore a doubly linked list. Move to the second node, then use its previous link to get back. Return the values visited.',
 ['Return ticket to Pine Hill','Kit travels one stop along the mountain railway. Pip turns the signal around so Kit can travel back using the other coupling.'],
 ['Check for an empty track or just one stop.','Move forward by next.','Follow prev to the first node and report the trip.'],
 'The first coach has no previous neighbour. Move forward before trying the return trip.',
 'A singly linked list would need a saved address for the return. The backward link already remembers it.',one,few,
 `static int[] solve(Node head) {
    if (head == null) {
        return new int[0];
    }
    if (head.next == null) {
        return new int[]{head.val};
    }
    Node stop = head.next;
    Node home = stop.prev; // Travel back.
    return new int[]{head.val, stop.val, home.val};
}`,
 [[[[6,3,5]],[6,3,6],'The trip visits only the first two stations.'],[[[4]],[4],'No second station exists.']],
 ['Which field leads backward?','prev','next','val','prev remembers the preceding node.'])
];
