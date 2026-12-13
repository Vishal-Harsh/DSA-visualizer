'use strict';
const simple={
 limits:"Use 1 to 12 commands. Start with push. Choose push, pop, top or isEmpty. For each push put one number from −99 to 99 in its row, e.g. [5]. Use [] for every other command. Pop and top require a plate.",
 valid:([ops,nums])=>{
   let size=0;
   return ops.length>=1&&ops.length<=12&&ops.length===nums.length&&ops.every((op,i)=>{
     if(op==='push'){size++;return nums[i].length===1&&Math.abs(nums[i][0])<=99}
     return nums[i].length===0&&(op==='isEmpty'||(op==='top'&&size>0)||(op==='pop'&&size-->0));
   });
 }
};
function fifo([ops,nums]){
  let size=0;
  return ops.length>=1&&ops.length<=12&&ops.length===nums.length&&ops.every((op,i)=>{
    if(op==='push'){size++;return nums[i].length===1&&Math.abs(nums[i][0])<=99}
    return nums[i].length===0&&(op==='isEmpty'||(op==='peek'&&size>0)||(op==='pop'&&size-->0));
  });
}
const line={
 limits:"Use 1 to 12 commands in quotes. Choose push, pop, peek or isEmpty. For each push put one number from −99 to 99 in its row, e.g. [5]. Use [] for other commands. Pop and peek require a waiting item.",
 valid:fifo
};
const stackStory="Start with an empty stack. Push puts a value on top and returns null. Top reads the newest value. Pop reads and removes it. isEmpty checks if nothing remains.";
const queueStory="Start with an empty queue. Push adds to the back and returns null. Peek reads the front. Pop takes the front away and returns it. isEmpty checks if nothing remains.";
const stackTests=[
 [[["push","push","top","pop","top","isEmpty"],[[4],[8],[],[],[],[]]],[null,null,8,8,4,false],"The 8 arrived last and is the first to leave. Looking at the top keeps it in place."],
 [[["push","pop","isEmpty"],[[6],[],[]]],[null,6,true],"Removing the single entry empties the stack."]
];
const queueTests=[
 [[["push","push","peek","pop","peek"],[[4],[8],[],[],[]]],[null,null,4,4,8],"The 4 arrived first. Looking does not remove it, so pop returns 4 too."],
 [[["push","pop","isEmpty","push","peek"],[[6],[],[],[2],[]]],[null,6,true,null,2],"An empty line can start again with a new arrival."]
];
const stackType=["Last in, first out","The most recent item still present leaves first. The short name is LIFO."];
const queueType=["First in, first out","The oldest item still waiting leaves first. The short name is FIFO."];
const run=(setup,body)=>`static Object[] solve(String[] ops, int[][] nums) {
    Object[] answer = new Object[ops.length]; // A push leaves null here.
    ${setup.replaceAll('\n','\n    ')}
    for (int i = 0; i < ops.length; i++) {
        String op = ops[i];
        ${body.replaceAll('\n','\n        ')}
    }
    return answer;
}`;
module.exports=[{
 at:[11,0],restricted:true,visuals:{plates:"stack",tickets:"queue"},
 task:"Try a stack and a queue on the same input. Add every number to both, then empty them. Return the stack’s removal order first and the queue’s order second.",
 story:["Two counters at the café","Kit piles numbered plates on a stack. Pip hands matching tickets to a line of customers. At serving time Kit lifts the newest plate while Pip calls the oldest ticket.","plate","a","plate"],
 plan:["Push each value onto a stack. Offer the same value at the back of a queue.","Take the top plate and the front ticket together.","Write the two sequences into different result rows."],
 term:["Data structure","A way to arrange information that decides how we can add, find and remove it."],
 trap:"A stack removes from the same end where you add. A queue removes from the opposite end.",
 approaches:["Shifting a whole row after each front removal can cost O(n²) time. A queue with a moving front avoids the shifts."],
 time:"O(n). Each item is added and removed once per collection.",space:"O(n). Both collections may hold n items.",
 code:`static int[][] solve(int[] a) {
    Stack<Integer> plates = new Stack<>();
    Queue<Integer> tickets = new ArrayDeque<>();
    for (int i = 0; i < a.length; i++) {
        plates.push(a[i]);
        tickets.offer(a[i]);
    }
    int[][] served = new int[2][a.length];
    for (int i = 0; i < a.length; i++) {
        served[0][i] = plates.pop(); // Newest plate.
        served[1][i] = tickets.remove(); // Oldest ticket.
    }
    return served;
}`,
 tests:[[[[3,5,8]],[[8,5,3],[3,5,8]],"The stack reverses arrivals and the queue preserves them."],[[[7]],[[7],[7]],"With a single arrival both agree."]],
 limits:"Use 1 to 8 numbers from 1 to 99.",
 valid:([a])=>a.length>=1&&a.length<=8&&a.every(x=>x>=1&&x<=99),
 quiz:["Who takes the first item added first?","Queue","Stack","Neither","The queue serves arrivals in order."]
},{
 ...simple,at:[11,1],visuals:{rack:"stack"},bounds:{rack:[0,"size"]},task:"Build a stack in an array. "+stackStory,
 story:["The tall plate rack","Kit slides each new plate into the next shelf position above the pile. Pip keeps a mark just above the highest plate. When someone takes a plate, the mark moves down.","plate","rack","plate"],
 plan:["Reserve one space per possible push. Start size at zero.","Push into the slot at size and advance size. The top is now at size − 1.","Pop lowers size and returns the old top. An empty stack has size zero."],
 term:stackType,trap:"The next free slot is not a plate. Read size − 1 to look at the top.",
 approaches:["Adding at the front would shift older plates. Using the last occupied spot lets push and pop touch only one slot."],
 time:"O(1) per command, or O(n) for n commands. No shifting occurs.",space:"O(n). We reserve one slot for every possible push.",
 code:run(`int[] rack = new int[ops.length];
int size = 0;`,`if (op.equals("push")) {
    rack[size] = nums[i][0];
    size++;
} else if (op.equals("pop")) {
    size--;
    answer[i] = rack[size]; // Old top is no longer in the pile.
} else if (op.equals("top")) {
    answer[i] = rack[size - 1];
} else {
    answer[i] = size == 0;
}`),
 tests:stackTests,
 quiz:["When size is 3, which index holds the top?","2","3","0","The occupied places start at 0 and finish at size minus one."]
},{
 ...line,at:[11,2],visuals:{tickets:"queue"},bounds:{tickets:["front","back"]},task:"Build a queue in an array. "+queueStory,
 story:["Tickets at the cinema","Kit gives each visitor a ticket at the back. Pip checks the front ticket and opens the gate. The next visitor steps up without the rest of the line changing places.","ticket","tickets","ticket"],
 plan:["Start front and back at slot 0.","Push writes at back and advances it. Peek reads the value at front.","Pop also advances front. The line is empty when both positions meet."],
 term:queueType,trap:"After serving customers the front may be greater than zero. Checking only whether back is zero misses a line that emptied later.",
 approaches:["Shifting everyone left after each pop costs O(n) per pop. Two moving positions suffice for this known batch. A reusable fixed-size queue can wrap positions around the array."],
 time:"O(1) per command. Processing n commands takes O(n) time.",space:"O(n). A batch of n commands makes at most n pushes.",
 code:run(`int[] tickets = new int[ops.length];
int front = 0;
int back = 0;`,`if (op.equals("push")) {
    tickets[back] = nums[i][0];
    back++;
} else if (op.equals("isEmpty")) {
    answer[i] = front == back;
} else {
    answer[i] = tickets[front];
    if (op.equals("pop")) {
        front++; // Peek does not move this gate.
    }
}`),
 tests:queueTests,
 quiz:["What happens to front after a peek?","It stays where it is.","It increases by one.","It goes back to zero.","A peek reads the next ticket without serving it."]
},{
 ...simple,at:[11,3],visuals:{belt:"queue"},task:"Build a stack using only one queue. "+stackStory,
 story:["The luggage carousel trick","Kit sets a new suitcase at the back of the belt. Pip cycles each older case from front to back once, bringing the latest suitcase to the front hatch.","suitcase","belt","box"],
 plan:["Remember how many cases are already waiting.","Offer the new case at the back. Move exactly the older cases from front to back.","The queue front is now the stack top. Peek reads it and remove takes it off."],
 term:stackType,trap:"Rotate only the old cases. Rotating the new one too returns the belt to the wrong order.",
 approaches:["You can rotate on each pop to find the newest value. Rotating on push instead also makes every top query constant time."],
 time:"O(n) per push when n cases wait. Top, pop and empty checks take O(1). A batch of n pushes may take O(n²).",
 space:"O(n). One queue stores up to n cases.",
 code:run(`Queue<Integer> belt = new ArrayDeque<>();`,`if (op.equals("push")) {
    int old = belt.size();
    belt.offer(nums[i][0]);
    for (int j = 0; j < old; j++) {
        belt.offer(belt.remove()); // Cycle one older case.
    }
} else if (op.equals("pop")) {
    answer[i] = belt.remove();
} else if (op.equals("top")) {
    answer[i] = belt.peek();
} else {
    answer[i] = belt.isEmpty();
}`),
 tests:stackTests,
 quiz:["How many cases rotate when pushing onto two old cases?","2","3","1","Move each older case exactly once to expose the new one."]
},{
 ...line,at:[11,4],visuals:{incoming:"stack",outgoing:"stack"},task:"Build a queue using only two stacks. "+queueStory,
 story:["The two-tray post office","Kit puts arriving letters on a stack. When Pip’s outgoing tray is empty, Kit flips the entire pile into that tray one letter at a time. The oldest letter lands on top.","letter","incoming","letter"],
 plan:["Push new letters on the incoming stack.","To read or serve, refill the outgoing stack only if empty. Pop everything from incoming and push it onto outgoing.","Read or pop the outgoing top. Both stacks must be empty for the line to be empty."],
 term:["Amortized cost","The average cost per operation across a whole sequence, including occasional expensive steps."],
 trap:"Never refill an outgoing stack that still holds older letters. That would put newer letters in front.",
 approaches:["Moving all letters back after every removal can cost O(n²) over n operations. Keeping the outgoing pile in place transfers each letter only once."],
 time:"O(1) amortized per command. A refill may take O(n), but each of n letters crosses only once.",
 space:"O(n). The two stacks together hold all waiting letters.",
 code:run(`Stack<Integer> incoming = new Stack<>();
Stack<Integer> outgoing = new Stack<>();`,`if (op.equals("push")) {
    incoming.push(nums[i][0]);
} else if (op.equals("isEmpty")) {
    answer[i] = incoming.empty() && outgoing.empty();
} else {
    if (outgoing.empty()) {
        while (!incoming.empty()) {
            outgoing.push(incoming.pop()); // Reverse arrivals once.
        }
    }
    if (op.equals("pop")) {
        answer[i] = outgoing.pop();
    } else {
        answer[i] = outgoing.peek();
    }
}`),
 tests:queueTests,
 quiz:["When may we refill the outgoing stack?","Only when it is empty","On every push","After every peek","Older letters must stay above newer ones until served."]
}];
