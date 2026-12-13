'use strict';
const down=`static void down(int[] heap, int size, int i) {
    while (2 * i + 1 < size) {
        int child = 2 * i + 1; // Start with the left child.
        if (child + 1 < size && heap[child + 1] < heap[child]) {
            child++; // Right wins only if strictly smaller.
        }
        if (heap[i] <= heap[child]) {
            break;
        }
        int saved = heap[i];
        heap[i] = heap[child];
        heap[child] = saved;
        i = child; // Follow the displaced value.
    }
}`;
const repair=`static void repair(int[] heap, int size, int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[parent] <= heap[i]) {
            break;
        }
        int saved = heap[parent];
        heap[parent] = heap[i];
        heap[i] = saved;
        i = parent;
    }
    down(heap, size, i); // Also handle an increased value.
}
${down}`;
function commands(max){
  const mark=max?'Max':'Min';
  return `static Object[] solve(String[] ops, int[][] nums) {
    int[] heap = new int[ops.length];
    int size = 0;
    int row = 0;
    Object[] answer = new Object[ops.length];
    for (int i = 0; i < ops.length; i++) {
        String op = ops[i];
        if (op.equals("initializeHeap")) {
            size = 0;
        } else if (op.equals("insert")) {
            heap[size] = nums[row++][0];
            size++;
            repair(heap, size, size - 1);
        } else if (op.equals("get${mark}")) {
            answer[i] = heap[0];
        } else if (op.equals("extract${mark}")) {
            size--;
            heap[0] = heap[size]; // Move the last item to the root.
            down(heap, size, 0);
        } else if (op.equals("changeKey")) {
            int index = nums[row][0];
            heap[index] = nums[row++][1];
            repair(heap, size, index);
        } else if (op.equals("heapSize")) {
            answer[i] = size;
        } else {
            answer[i] = size == 0 ? 1 : 0;
        }
    }
    return answer;
}
${max?repair.replaceAll('] <= heap','] >= heap').replaceAll('] < heap','] > heap').replace('increased','decreased').replace('smaller','larger'):repair}`;
}
function validMin([ops,nums]){
 let n=0,i=0;
 if(ops.length<1||ops.length>12||!nums.every(r=>r.every(x=>Math.abs(x)<=99)))return false;
 for(const op of ops){
   if(op==='initializeHeap')n=0;
   else if(op==='insert'){if(nums[i++]?.length!==1)return false;n++}
   else if(op==='changeKey'){let r=nums[i++];if(!r||r.length!==2||r[0]<0||r[0]>=n)return false}
   else if(op==='getMin'){if(!n)return false}
   else if(op==='extractMin'){if(!n)return false;n--}
   else if(op!=='isEmpty'&&op!=='heapSize')return false;
 }
 return i===nums.length;
}
function validMax([ops,nums]){
 let n=0,i=0;
 if(ops.length<1||ops.length>12||!nums.every(r=>r.every(x=>Math.abs(x)<=99)))return false;
 for(const op of ops){
   if(op==='initializeHeap')n=0;
   else if(op==='insert'){if(nums[i++]?.length!==1)return false;n++}
   else if(op==='changeKey'){let r=nums[i++];if(!r||r.length!==2||r[0]<0||r[0]>=n)return false}
   else if(op==='getMax'){if(!n)return false}
   else if(op==='extractMax'){if(!n)return false;n--}
   else if(op!=='isEmpty'&&op!=='heapSize')return false;
 }
 return i===nums.length;
}
const common={visuals:{heap:'heap'},bounds:{heap:[0,'size']}};
const calls={
 ...common,
 time:"O(log n) for inserting, extracting or changing an entry among n items because a repair follows one tree path. All other commands cost O(1).",
 space:"O(q) for a reserved heap row and results covering q commands. Repairs use constant extra space."
};
const limits="Use 1 to 12 commands. Supply one row [value] for each insert and [index,value] for each changeKey. Other commands consume no row. Use values from −99 to 99. Only read, change or extract a live entry.";
module.exports=[{
 at:[14,0],restricted:true,visuals:{heap:'heap'},
 task:"Practise a min-heap. Add each priority number in order and report the smallest priority so far after each arrival.",
 story:["The urgent parcel desk","Kit enters each parcel into a priority tree. Lower numbers need earlier delivery. Pip reads the top label after every arrival without taking the parcel away.","parcel","a","box"],
 plan:["Start with an empty priority queue.","Insert each number. The queue keeps a smallest item at the root, moving the new item upwards if needed.","Read the root with peek after every insert. Leave it available for later comparisons."],
 term:["Min-heap","A tree filled in row order where every parent is no larger than either child. The root is a smallest item."],
 trap:"The heap array is not globally sorted. Only parent-child comparisons are guaranteed.",
 approaches:["Scanning all parcels after each arrival costs O(n²). A single running minimum suffices for just these reports in O(n). This exercise uses a heap so we can also take the next priority later."],
 time:"O(n log n). Each of n arrivals can climb logarithmically many levels. Looking at the root costs constant time.",
 space:"O(n). All arrivals remain in the heap.",
 code:`static int[] solve(int[] a) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    int[] next = new int[a.length];
    for (int i = 0; i < a.length; i++) {
        heap.offer(a[i]); // Keep the smallest number on top.
        next[i] = heap.peek();
    }
    return next;
}`,
 tests:[[[[7,3,6,1]],[7,3,3,1],"The 6 joins the tree without displacing 3."],[[[4]],[4],"The single item becomes the root."]],
 limits:"Use 1 to 10 numbers from 1 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=99),
 quiz:["Does peek remove the root?","No, it only reads it.","Yes, always.","Only for one item.","Removing the root would use poll instead."]
},{
 ...common,at:[14,1],
 task:"Change a min-heap entry at index ind to val, repairing it in place. This player returns the changed row so you can inspect the result.",
 story:["A changed race time","Kit corrects a runner’s time in the results tree. A faster runner climbs past slower parents. For a slower result Pip swaps in the fastest child until the branch is fair again.","runner","heap","flag"],
 plan:["Write the corrected value at the given zero-based position.","While it is smaller than its parent, exchange them and move up.","If it is larger than a child, exchange with the smaller child and move down. Stop at a leaf or when both children fit."],
 term:["Heapify","Repairing the rule between parents and children after a change."],
 trap:"Moving down alone fails when a new value belongs above its parent.",
 approaches:["Rebuilding all branches takes O(n) time. Because only one entry changed, just its path needs checking."],
 time:"O(log n). An exchange moves one level along a tree whose height grows logarithmically.",
 space:"O(1). The iterative repair saves only positions and a spare number.",
 code:`static int[] solve(int[] heap, int ind, int val) {
    heap[ind] = val;
    repair(heap, heap.length, ind);
    return heap;
}
${repair}`,
 tests:[[[[1,4,3,6,8],3,0],[0,1,3,4,8],"The corrected 0 climbs past 4 and 1."],[[[1,3,2],0,9],[2,3,9],"The root sinks beneath its smaller child."]],
 limits:"Use a valid min-heap of 1 to 10 entries and val from −99 to 99. Choose a valid position ind starting at 0.",
 valid:([a,i,v])=>a.length>=1&&a.length<=10&&a.every((x,j)=>Math.abs(x)<=99&&(!j||x>=a[(j-1)>>1]))&&Math.abs(v)<=99&&i>=0&&i<a.length,
 quiz:["Where can a decreased value break the rule?","At its parent","Only below its children","Nowhere","The parent may now be larger than its child."]
},{
 ...common,at:[14,2],
 task:"Turn the original row into a min-heap. Every parent must be at most its children. Several arrangements may be valid.",
 story:["A tiny fruit pyramid","Kit starts near the bottom of a fruit pyramid. Pip swaps each heavy fruit with the lighter child below it. They work upwards so every lower branch is ready before its parent.","fruit","heap","fruit"],
 plan:["Positions from n ÷ 2 onwards are leaves with no children. Begin one place earlier.","At each parent choose the smaller child. If smaller than the parent, swap and continue down that branch.","Move backwards to the root. Once the root is repaired the whole tree obeys the rule."],
 term:["Leaf","A tree position with no children."],
 trap:"A parent at i has children at 2i + 1 and 2i + 2. The second child may be absent.",
 approaches:["Inserting entries one by one can take O(n log n) time. Starting at the lowest parents gives most entries very little distance to move."],
 time:"O(n). Half the entries are leaves, about a quarter move at most one level, and the number that can travel farther halves at each level.",
 space:"O(1). The original row and a few positions suffice.",
 code:`static int[] solve(int[] heap) {
    for (int i = heap.length / 2 - 1; i >= 0; i--) {
        down(heap, heap.length, i);
    }
    return heap;
}
${down}`,
 tests:[[[[6,3,1,5]],[1,3,6,5],"The root swaps with 1. All parents are now small enough."],[[[5]],[5],"The only entry is a leaf."]],
 limits:"Use 1 to 10 numbers from −99 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99),
 quiz:["Why skip all leaves?","They have no children to compare.","They are all equal.","They are already sorted together.","A leaf cannot violate a rule with a child below it."]
},{
 ...calls,at:[14,3],
 task:"Run a min-heap. initializeHeap clears it, insert adds, getMin reads the root, extractMin removes it and changeKey edits a position. heapSize counts entries and isEmpty gives 1 for empty or 0 otherwise. Changes return null.",
 story:["The fastest order first","Kit files orders by preparation time. Pip promotes the shortest wait. When that order leaves, Kit brings up the last ticket and lets quicker tickets climb above it.","ticket","heap","ticket"],
 plan:["Keep the live entries in the first size slots. The root gives the minimum.","Insert at the end. After insert or changeKey, climb past larger parents or sink below smaller children.","To extract, move the last live entry to the root and sink it. Adjust size even when the final ticket leaves."],
 term:["Root","The top of the heap at index 0. In a min-heap it holds a smallest entry."],
 trap:"After extraction ignore the old last cell. Its stored value is outside the live heap.",
 approaches:["An unsorted list inserts quickly but takes O(n) time to find its smallest entry. A heap keeps the minimum ready while limiting repairs to one branch."],
 code:commands(false),limits,valid:validMin,
 tests:[[[["insert","insert","getMin","extractMin","getMin","heapSize"],[[5],[2]]],[null,null,2,null,5,1],"The smaller 2 leaves first."],[[["initializeHeap","isEmpty","insert","changeKey","getMin"],[[8],[0,4]]],[null,1,null,null,4],"The first query sees an empty heap. A later edit changes the root to 4."]],
 quiz:["Which child replaces an oversized parent?","The smaller child","The larger child","Always the right child","Picking the larger one could leave the smaller child above its allowed limit."]
},{
 ...calls,at:[14,4],
 task:"Run a max-heap. initializeHeap clears it, insert adds, getMax reads the root, extractMax removes it and changeKey edits a position. heapSize counts entries and isEmpty gives 1 for empty or 0 otherwise. Changes return null.",
 story:["The high score podium","Kit adds score cards at the lowest open seat. High scores climb towards the gold podium. Pip removes the winner and brings the last card forward to compete with the two children.","score card","heap","card"],
 plan:["Track live entries with size. The root contains a largest score.","Push new or increased scores up past smaller parents. Sink a decreased score through larger children.","Extract the winner by replacing it with the final live card and moving it down. Choose the left child on a tie."],
 term:["Max-heap","A tree filled in row order where each parent is at least as large as its children."],
 trap:"Choose the left child on a tie. Taking the right one could change the position expected by a later changeKey.",
 approaches:["Keeping a sorted row makes a new insertion take up to O(n) shifts. A heap only repairs one path while keeping the maximum at the root."],
 code:commands(true),limits,valid:validMax,
 tests:[[[["insert","insert","insert","getMax","extractMax","getMax"],[[3],[8],[4]]],[null,null,null,8,null,4],"After 8 leaves the next winner is 4."],[[["insert","changeKey","getMax","extractMax","isEmpty"],[[7],[0,9]]],[null,null,9,null,1],"Change the lone score, then remove it."]],
 quiz:["When two children tie and both beat their parent, which wins here?","Left","Right","Neither","The sheet requires the left child on a tie during extraction."]
}];
