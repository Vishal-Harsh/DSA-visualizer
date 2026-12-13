'use strict';
const down=`static void down(int[] heap, int size, int i) {
    while (2 * i + 1 < size) {
        int child = 2 * i + 1; // Start with the left child.
        if (child + 1 < size && heap[child + 1] > heap[child]) {
            child++; // Right wins only if strictly larger.
        }
        if (heap[i] >= heap[child]) {
            break;
        }
        int saved = heap[i];
        heap[i] = heap[child];
        heap[child] = saved;
        i = child; // Follow the displaced value.
    }
}`;
const row={
 visuals:{heap:'heap'},
 limits:"Use 1 to 10 numbers from −99 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)
};
module.exports=[{
 ...row,at:[14,5],
 task:"Decide whether the given array represents a min-heap. Picture a binary tree filled from left to right by rows. Each parent must be no greater than either child.",
 story:["Pip checks the family tree","Kit visits each child in a tree of numbered nests. Pip compares the child’s label to the parent. One smaller child is enough to send the tree back for repairs.","nest","heap","tree"],
 plan:["Skip the root because it has no parent.","For each child i, find its parent at (i − 1) ÷ 2 with integer division. Reject any smaller child.","If every link passes, all branches obey the rule."],
 term:["Parent","The single position one level above a child, linked directly to it."],
 trap:"Looking only at the root misses broken links lower in the tree. A smallest root alone is insufficient.",
 approaches:["Walking from each child all the way to the root costs O(n log n) time. Checking each direct link once verifies every path."],
 time:"O(n). At most n − 1 links need a comparison.",space:"O(1). Two positions suffice.",
 code:`static boolean solve(int[] heap) {
    for (int i = 1; i < heap.length; i++) {
        int parent = (i - 1) / 2;
        if (heap[i] < heap[parent]) {
            return false; // Child too small.
        }
    }
    return true;
}`,
 tests:[[[[1,4,2,6,4]],true,"Siblings may be out of order. Parent 4 may tie its child."],[[[1,5,4,2]],false,"The child 2 is smaller than its parent 5."]],
 quiz:["Who is the parent of index 6?","Index 2","Index 3","Index 1","Integer division drops the fraction in (6 − 1) ÷ 2."]
},{
 ...row,at:[14,6],bounds:{heap:[0,'size']},
 task:"Turn a min-heap into a max-heap using the same array. Each parent must now be at least as large as either child. Several answers may work.",
 story:["The upside-down trophy ladder","The tournament changes its rules. Kit starts at the lowest matches and brings up the highest score from each family. Pip repeats the process until the winner reaches the top.","score","heap","star"],
 plan:["Start with the final parent. Each leaf is already a tiny valid max-heap.","Exchange a smaller parent with its larger child. Keep moving the displaced value down until it fits.","Repeat for each earlier parent until the root beats every descendant."],
 term:["Sift down","Move an entry down through its children, correcting one level at a time."],
 trap:"Reversing the array cannot guarantee the right parent-child pairs. Siblings in the original heap do not have a fixed order.",
 approaches:["Sorting in descending order would produce a valid max-heap in O(n log n) time. Rearranging only the parent-child relationships is cheaper."],
 time:"O(n). Half the entries are leaves and only a shrinking fraction can move many levels.",space:"O(1). Every exchange takes one spare value.",
 code:`static int[] solve(int[] heap) {
    for (int i = heap.length / 2 - 1; i >= 0; i--) {
        down(heap, heap.length, i);
    }
    return heap;
}
${down}`,
 tests:[[[[1,3,2,5,4]],[5,4,2,3,1],"The 5 reaches the root and 4 outranks both its children."],[[[2,2]],[2,2],"Equal entries already meet both rules."]],
 limits:"Use a valid min-heap of 1 to 10 numbers from −99 to 99. Parents must be at most their children.",
 valid:([a])=>a.length>=1&&a.length<=10&&a.every((x,i)=>Math.abs(x)<=99&&(!i||a[(i-1)>>1]<=x)),
 quiz:["Which value must reach the root?","A maximum","A minimum","The original last value","Comparing down every path shows the root is at least as large as all descendants."]
},{
 ...row,at:[14,7],bounds:{heap:[0,'size']},
 task:"Use heap sort to order the original numbers from smallest to largest. The player returns the same row to show its final state.",
 story:["The medal shelf","Kit builds a tree with the largest trophy at the top. Pip carries the winner to the last open shelf, then sends its replacement down the tree to find the next winner.","trophy","heap","star"],
 plan:["Build a max-heap from the last parent back to the root.","Swap the largest value at the root with the last live entry. Shrink the heap so that entry is fixed.","Sift the replacement down to restore the max-heap. Repeat until only one live item remains."],
 term:["Sorted suffix","A finished stretch at the right end of the array."],
 trap:"Keep sorted entries outside the next repair. Restoring the full heap would pull the winner back into play.",
 approaches:["Finding the maximum by scanning the unsorted part each time takes O(n²) time. Keeping a heap lets the replacement find its place in logarithmic time."],
 time:"O(n log n). Building takes linear time and each of n removals can cross logarithmically many levels.",
 space:"O(1). Both the heap and the sorted part share the original array. Repair uses a loop.",
 code:`static int[] solve(int[] heap) {
    int size = heap.length;
    for (int i = size / 2 - 1; i >= 0; i--) {
        down(heap, size, i);
    }
    while (size > 1) {
        size--;
        int winner = heap[0];
        heap[0] = heap[size];
        heap[size] = winner; // Finished position.
        down(heap, size, 0);
    }
    return heap;
}
${down}`,
 tests:[[[[3,7,1,5]],[1,3,5,7],"The maximum 7 reaches the last position first."],[[[-2,-2,1]],[-2,-2,1],"Both equal values are preserved."]],
 quiz:["Why start with a max-heap for increasing order?","Each maximum is placed at the far right.","The minimum is always at its root.","A max-heap is already sorted.","The largest remaining item belongs at the rightmost unfinished position."]
},{
 at:[14,8],visuals:{heap:'heap'},
 task:"Find the kth largest entry, counting repeated values separately. For k equal to 1 return the maximum.",
 story:["The finalists’ table","Kit reserves k seats for the highest scores. Pip keeps the lowest seated score at the door. After each new arrival the lowest leaves if the table is too full.","score","a","card"],
 plan:["Add scores to a min-heap one at a time.","Whenever the size exceeds k, remove the minimum. At every step the heap contains the largest k scores seen, or all entries if fewer.","Return the root, the smallest score among those k finalists."],
 term:["Order statistic","The value at a chosen place in sorted order, such as the third largest."],
 trap:"Keep duplicate scores. Removing ties changes ranked positions.",
 approaches:["Sorting the whole row costs O(n log n) time. A size-k heap saves work when k is small. Quickselect, which partitions near the requested rank, can achieve average O(n) time if changes to the input are allowed."],
 time:"O(n log k) for k above one. Each entry can move through a heap of at most k + 1 items. For k = 1 this is O(n).",
 space:"O(k). We keep only the finalists and one temporary arrival.",
 code:`static int solve(int[] a, int k) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int i = 0; i < a.length; i++) {
        heap.offer(a[i]);
        if (heap.size() > k) {
            heap.poll(); // Remove the lowest score.
        }
    }
    return heap.peek();
}`,
 tests:[[[[4,7,1,6],2],6,"The finalists are 6 and 7."],[[[9,9,3],2],9,"Two 9s occupy the top two places."]],
 limits:"Use 1 to 12 values from −99 to 99. Choose k from 1 to the row length.",
 valid:([a,k])=>a.length>=1&&a.length<=12&&a.every(x=>Math.abs(x)<=99)&&k>=1&&k<=a.length,
 quiz:["What is the root of the finalists’ min-heap?","The kth largest overall","Always the maximum","The smallest rejected entry","Only k largest entries remain and the root is the smallest of them."]
},{
 at:[14,9],visuals:{heap:'heap'},
 task:"Begin with the initial row. Add the incoming values one by one. After each addition report the kth largest number so far, counting repeats.",
 story:["The live race leaderboard","Kit adds each new race result to the leaderboard. Pip drops the lowest score when there are too many finalists and rings a bell to announce the new qualifying score.","arrival","incoming","flag"],
 plan:["Build a min-heap containing the top k initial values or all of them if fewer.","Use the same rule on every arrival. Add the value, then drop the lowest if the heap has grown past k.","Write down the current root after each arrival. The heap stays ready for the next one."],
 term:["Stream","Input that arrives one item at a time. We keep useful state between arrivals."],
 trap:"Report after every addition, even when the incoming value fails to change the top k.",
 approaches:["Sorting the entire history after every arrival repeats earlier work. Keeping the k finalists allows each update to repair only one small heap."],
 time:"O(log k) per arrival for k above one, constant for k = 1. Initializing n values uses the same update n times.",
 space:"O(k) for the leaderboard plus one answer per incoming value.",
 code:`static int[] solve(int k, int[] initial, int[] incoming) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int i = 0; i < initial.length; i++) {
        add(heap, initial[i], k);
    }
    int[] result = new int[incoming.length];
    for (int j = 0; j < incoming.length; j++) {
        add(heap, incoming[j], k);
        result[j] = heap.peek(); // Current qualifying score.
    }
    return result;
}
static void add(PriorityQueue<Integer> heap, int score, int k) {
    heap.offer(score);
    if (heap.size() > k) {
        heap.poll();
    }
}`,
 tests:[[[2,[4,1],[6,3,9]],[4,4,6],"Adding 3 leaves the finalists unchanged. The final 9 pushes 4 out."],[[1,[],[-2,-5,0]],[-2,-2,0],"With k = 1 we track the current maximum."]],
 limits:"Use 0 to 8 initial numbers and 1 to 8 incoming numbers from −99 to 99. Use k from 1 through the initial length plus one.",
 valid:([k,a,b])=>a.length<=8&&b.length>=1&&b.length<=8&&[...a,...b].every(x=>Math.abs(x)<=99)&&k>=1&&k<=a.length+1,
 quiz:["Does a tiny new score erase the current kth largest?","No, the tiny score itself leaves.","Yes, every arrival changes the result.","Yes, low scores always win.","Only entries that belong among the k largest can displace the previous cutoff."]
}];
