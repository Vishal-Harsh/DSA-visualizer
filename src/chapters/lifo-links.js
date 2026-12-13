'use strict';
const links=stack=>`static Object[] solve(String[] ops, int[][] nums) {
    Object[] answer = new Object[ops.length];
    Node head = null;${stack?'':'\n    Node tail = null;'}
    for (int i = 0; i < ops.length; i++) {
        String op = ops[i];
        if (op.equals("push")) {
            Node item = new Node(nums[i][0]);
            ${stack?`item.next = head; // Link before moving the top.
            head = item;`:`if (tail == null) {
                head = item; // The first passenger.
            } else {
                tail.next = item;
            }
            tail = item;`}
        } else if (op.equals("isEmpty")) {
            answer[i] = head == null;
        } else {
            answer[i] = head.val;
            if (op.equals("pop")) {
                head = head.next;${stack?'':`
                if (head == null) {
                    tail = null; // No last passenger remains.
                }`}
            }
        }
    }
    return answer;
}`;
module.exports=[{
 at:[11,5],task:"Use linked nodes as a stack. Push adds a value at the top and gives null. Top reads it. Pop returns and removes it. isEmpty checks whether any node remains.",
 story:["The climbing rope","Kit clips each new gem onto the front of a rope, linking it to the old first gem. Pip removes only the newest clip and points to the gem behind it.","gem","head","gem"],
 plan:["An empty rope has a null head, meaning no first node.","For push, point the new node to the old head. Then promote the new node to head.","Top reads head.val. Pop reads that same value and replaces head by the node immediately behind it."],
 term:["Node","One stored value plus a link to the next value."],
 trap:"Connect the new node before changing head. Otherwise you can lose the older links.",
 approaches:["Removing the last node from a singly linked chain requires a walk to its predecessor. Keeping the top at the front avoids that walk."],
 time:"O(1) per command because the first link is directly accessible.",space:"O(n) for n stored values and links.",
 code:links(true),
 tests:[[[["push","push","pop","top"],[[2],[9],[],[]]],[null,null,9,2],"Removing 9 exposes the older 2."],[[["push","pop","isEmpty"],[[3],[],[]]],[null,3,true],"The last node has no next link."]],
 limits:"Use 1 to 10 commands push, pop, top or isEmpty. Give push a row [value] from −99 to 99. Use [] for each other command. Never pop or read an empty stack.",
 valid:([ops,nums])=>{let n=0;return ops.length>=1&&ops.length<=10&&ops.length===nums.length&&ops.every((x,i)=>x==='push'?nums[i].length===1&&Math.abs(nums[i][0])<=99&&++n>0:nums[i].length===0&&(x==='isEmpty'||(x==='top'&&n>0)||(x==='pop'&&n-->0)))},
 quiz:["After popping the only node, where does head point?","Nowhere, it is null.","To itself","To the old value","There is no next node to become the head."]
},{
 at:[11,6],task:"Use linked nodes as a queue. Push adds to the back and gives null. Peek reads the front. Pop returns and removes the front. isEmpty checks whether the line is empty.",
 story:["The passenger train line","Kit attaches a coach to the rear of the train. Pip releases the front coach at each stop. When the last one leaves, both station markers return to empty.","coach","head","train"],
 plan:["Remember both the first and the last coach.","For a new coach, link it after the tail. If the train was empty, also make it the head.","Read from the head. Pop moves it forwards and clears the tail when the final coach leaves."],
 term:["Tail","The last node in a chain. Its next link is empty."],
 trap:"After the final pop, clear the tail too. Otherwise a later arrival can join a detached chain.",
 approaches:["A head alone forces a walk through every coach to append one. A tail link reaches that point immediately."],
 time:"O(1) per command because both ends are saved.",space:"O(n) for n linked coaches.",
 code:links(false),
 tests:[[[["push","push","pop","peek"],[[2],[9],[],[]]],[null,null,2,9],"The first arrival leaves first."],[[["push","pop","isEmpty","push","peek"],[[3],[],[],[7],[]]],[null,3,true,null,7],"A fresh train starts after the line empties."]],
 limits:"Use 1 to 10 commands push, pop, peek or isEmpty. Give push a row [value] from −99 to 99. Use [] for other commands. Never pop or read an empty queue.",
 valid:([ops,nums])=>{let n=0;return ops.length>=1&&ops.length<=10&&ops.length===nums.length&&ops.every((x,i)=>x==='push'?nums[i].length===1&&Math.abs(nums[i][0])<=99&&++n>0:nums[i].length===0&&(x==='isEmpty'||(x==='peek'&&n>0)||(x==='pop'&&n-->0)))},
 quiz:["Which link makes adding to the back fast?","Tail","Head alone","The first value","Tail points straight to the final coach."]
},{
 at:[11,7],visuals:{expected:'stack'},
 task:"Decide if the parentheses (), brackets [] and braces {} match in the right order. Each closing mark must finish the newest unfinished pair.",
 story:["The nested treasure boxes","Kit opens boxes of three shapes. Pip piles the matching lids on a stack. Each time Kit closes a box, only the top lid can fit. A spare lid at the end means a box is still open.","box mark","s","box"],
 plan:["For each opening symbol push its expected closing symbol.","For a closing symbol check the stack is nonempty, then pop the top and compare.","Reject any mismatch. Accept only if the stack is empty at the end."],
 term:["Stack","A collection that returns the last item added before earlier ones."],
 trap:"Equal numbers of open and closed marks do not guarantee correct nesting. ([)] has the wrong lid on top.",
 approaches:["Repeatedly deleting adjacent matching pairs can require O(n²) time. A stack remembers unfinished pairs during one reading."],
 time:"O(n). Every mark is processed once.",space:"O(n). All n symbols might be openings.",
 code:`static boolean solve(String s) {
    Stack<Character> expected = new Stack<>();
    String open = "([{";
    String close = ")]}";
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        int kind = open.indexOf(c);
        if (kind >= 0) {
            expected.push(close.charAt(kind)); // Save the matching lid.
        } else if (expected.empty() || expected.pop() != c) {
            return false;
        }
    }
    return expected.empty();
}`,
 tests:[[["{[()]}"],true,"The last pair opened is the first one closed."],[["([)]"],false,"The top lid is ] when ) arrives."],[["("],false,"An unfinished box remains."]],
 limits:"Enter 1 to 18 marks using only () [] {}.",
 valid:([s])=>s.length>=1&&s.length<=18&&[...s].every(c=>'()[]{}'.includes(c)),
 quiz:["After opening ( and then [, which lid is needed first?","]",")","}","The inner square box closes before the outside round box."]
}];
