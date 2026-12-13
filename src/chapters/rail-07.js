'use strict';
const {link,walk,few}=require('../../compiler/links.js');
const {deleting,inserting}=require('../../compiler/rail-edits.js');
module.exports=[
 inserting(22,'Keep the guard at the back','A new supply carriage must go ahead of the guard’s final coach. Kit follows the track to the last gap and Pip closes both couplings.',
 [[[[1,7,5],4],[1,7,4,5],'The guard stays last.'],[[[7],2],[2,7],'The only coach is the tail, so the new coach goes first.']]),
 inserting(23,'A reserved observation car','Kit counts to the booked coach. Pip fits a glass observation car before it and reconnects the return path.',
 [[[[4,9,3],2,3],[4,9,2,3],'The new car takes the old third position.'],[[[7],5,1],[5,7],'Slot one replaces the head.']]),
 deleting(25,'The pilot coach departs','The pilot finishes its trip. Kit moves the front marker to the second coach, then Pip takes down its old backward sign.',
 [[[[7,4,1]],[4,1],'The new first coach cannot go backward.'],[[[5]],[],'The pilot was the whole train.']]),
 link(26,'Reverse a doubly linked list in place. Return the new first node.',
 ['The train turns home','Kit visits each coach once, swapping its forward and return signs. Pip keeps hold of the old way forward until the last coach becomes the new front.'],
 ['Remember the next coach before changing any links.','Swap the two directions. Keep the current coach as the most recent one reversed.','Walk along the saved link and repeat. Give back the final coach.'],
 'Walking along the new next link would send Kit back to an already visited coach.',
 'Making a second reversed chain takes n more nodes. Swapping the original links saves that space.',walk,few,
 `static Node solve(Node head) {
    Node front = null;
    while (head != null) {
        Node forward = head.next; // Keep the old path.
        head.next = head.prev;
        head.prev = forward;
        front = head;
        head = forward;
    }
    return front;
}`,
 [[[[7,4,2]],[2,4,7],'The old tail is now first.'],[[[1]],[1],'Both old directions were empty.']],
 ['What must be kept before swapping?','The old forward link','The sum of values','A sorted copy','It is how we reach the next untouched coach.'])
];
