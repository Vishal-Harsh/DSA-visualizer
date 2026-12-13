'use strict';
// The same operation can be taught on either kind of list. Build the Java
// source before compiling so backward links are visible only for two-way lists.
const {link,one,walk,few,nonempty,pick,add,required,indexed,adding}=require('./links.js');
const deleting=(i,title,story,tests)=>{
  const two=i>=14,front=i===4||i===25,tail=i===5||i===18,kth=i===6||i===19;
  const by=front?'first':tail?'last':kth?'kth':'first matching';
  const task=`Remove the ${by} node${kth?' counting from 1':i===7?' with value x, if present':''} from the ${two?'doubly ':''}linked list. Give back the new head.`;
  const adjust=two?`
    if (head != null) {
        head.prev = null; // Nothing before the front.
    }`:'';
  const repair=two?`
    if (before.next != null) {
        before.next.prev = before; // Repair the way back.
    }`:'';
  const code=front?`static Node solve(Node head) {
    if (head != null) {
        head = head.next; // Discard the first link.
    }${adjust}
    return head;
}`:tail?`static Node solve(Node head) {
    if (head == null || head.next == null) {
        return null; // No earlier node remains.
    }
    Node before = head;
    while (before.next.next != null) {
        before = before.next;
    }
    before.next = null; // Stop one coach earlier.
    return head;
}`:`static Node solve(Node head, int ${kth?'k':'x'}) {
    if (head == null) {
        return null;
    }
    if (${kth?'k == 1':'head.val == x'}) {
        head = head.next;
        ${two?'if (head != null) {\n            head.prev = null;\n        }\n        ':''}return head;
    }
    Node before = head;
    ${kth?`for (int pos = 1; pos < k - 1; pos++) {
        before = before.next; // Find the preceding node.
    }`:`while (before.next != null && before.next.val != x) {
        before = before.next;
    }
    if (before.next == null) {
        return head; // No match.
    }`}
    before.next = before.next.next; // Bypass the chosen node.${repair}
    return head;
}`;
  const aim=front?'Move the head one link forward.':tail?'Find the next-to-last coach, then end the train there.':kth?'When k is bigger than one, walk to position k − 1.':'Check for x at the head first. Then stop before the first match or at the end.';
  return link(i,task,[title,story],
    [front?'Check for a coach to remove.':tail?'For a single coach, give back an empty train.':kth?'When k is one, remove the head directly.':'Read the head and the number to look for.',aim,
      two&&!tail?'If a coach follows the removed one, point its backward link to its new neighbour. Give back the head.':front?'The new head is null if the train had only one coach.':tail?'Keep the original head of the shortened train.':'Skip the chosen coach if it exists. Keep all others in order.'],
    front?'Update the address of the head. Changing just its number leaves an extra coach.':tail?'Check for a single coach before looking two links ahead.':kth?'Positions start at 1. The node before position k is at position k − 1.':'Stop after one match. Later copies of x must stay.',
    front?'Making a new chain of the remaining n − 1 nodes costs O(n) space and time. Move the head instead.':'A copied list needs n extra slots. Keep the preceding coach’s address during the walk to change the original chain.',
    front?one:walk,few,code,tests,
    front?['What if there is just one coach?','The new head is null','Keep the coach','Return its value','Its next address is null.']:
      tail?['Where should the walk stop?','One before the tail','At null','At the tail itself','We must change the link that leads into the tail.']:
      kth?['If k is 3, whose next link should change?','Position 2','Position 1','Position 4','The predecessor connects directly to the following coach.']:
      ['What if x is absent?','Keep the original train','Delete the last coach','Return null','No coupling needs to change.'],
    kth?{limits:indexed,valid:pick}:i===7?{limits:adding,valid:add}:{valid:nonempty,limits:required});
};
const inserting=(i,title,story,tests)=>{
  const two=i>=14,front=i===8||i===21,tail=i===9||i===22,kth=i===10||i===23;
  const spot=front?'at the front':tail?two?'before the last node':'at the end':kth?'at position k, counting from 1':'before the first node with value target';
  const lead=`    fresh.next = head;${two?`
    if (head != null) {
        head.prev = fresh;
    }`:''}
    return fresh;`;
  const atStart=front?'':tail?two?'head == null || head.next == null':'head == null':kth?'k == 1':'head != null && head.val == target';
  const walkTo=tail?two?'before.next.next != null':'before.next != null':'before.next != null && before.next.val != target';
  const body=front?lead:`    if (${atStart}) {
${lead.split('\n').map(s=>'    '+s).join('\n')}
    }
    Node before = head;
    ${kth?'for (int pos = 1; pos < k - 1; pos++)':'while ('+walkTo+')'} {
        before = before.next;
    }
    ${i===11?'if (before.next == null) {\n        return head; // No target here.\n    }\n    ':''}fresh.next = before.next; // Keep the rest of the train.${two?`
    fresh.prev = before;
    before.next.prev = fresh;`:''}
    before.next = fresh;
    return head;`;
  return link(i,`Insert a new node with value x ${spot}. ${i===11?'If target is absent, keep the list unchanged. ':''}Return the new head.`,[title,story],
    ['Make a new coach carrying x.',front?'Attach it to the old head.':'Check whether the new coach goes first. Otherwise find the coach immediately before the gap.',
      two?'Connect each new pair in both directions and return the first coach.':front?'Return the new coach as the head.':'Save the old next link in the new coach before linking it in.'],
    two?'Check the backward route too. After an insertion the old neighbour must be able to reach the new coach.':front?'Return fresh. Returning the old head would hide the new coach.':'Replacing the old link too soon loses the rest of the train.',
    front?'Shifting n numbers in an array would cost O(n) time. A new first link takes a fixed number of changes.':'Copying n nodes and adding one costs O(n) extra space. Reconnect the original neighbours instead.',
    front?one:walk,'O(1). We create one new node and store a fixed number of addresses.',
    `static Node solve(Node head, int x${kth?', int k':i===11?', int target':''}) {
    Node fresh = new Node(x);
${body}
}`,tests,front?['Which node becomes the head?','fresh','The old head','The old tail','The first new link leads into the old list.']:
      tail?['Why can insertion here take linear time?','Finding the tail can take n visits','Allocating a node always takes n visits','All values must be copied','We are given only the first address.']:
      kth?['What is special about position 1?','The head changes','It requires two full walks','It has a previous node','There is no earlier node whose next can be updated.']:
      ['What if several nodes match?','Stop at the first match','Add before every match','Choose the last one','This operation inserts just once.'],
    i===11?{limits:'Use 1 to 8 numbers. Keep every value from 0 to 99.',valid:([a,x,t])=>a.length>0&&a.length<=8&&[...a,x,t].every(v=>v>=0&&v<=99)}:
    kth?{limits:two?'1 to 8 values. Use 0 to 99 for all values and x. Count k from 1 through the list length.':'Up to 8 values. Use 0 to 99 for all values and x. Count k from 1 through length + 1.',valid:two?([a,x,k])=>a.length<=8&&[...a,x].every(v=>v>=0&&v<=99)&&k>=1&&k<=a.length:([a,x,k])=>a.length<=8&&[...a,x].every(v=>v>=0&&v<=99)&&k>=1&&k<=a.length+1}:
    two&&tail?{limits:'Use 1 to 8 values. All values and x must be from 0 to 99.',valid:([a,x])=>a.length>0&&a.length<=8&&[...a,x].every(v=>v>=0&&v<=99)}:{limits:adding,valid:add});
};
module.exports={deleting,inserting};
