'use strict';
const common={
  limits:"Try 1 to 9 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>x>=-99&&x<=99)
};
module.exports=[{
  ...common, at:[1,3],
  task:"Order numbers from smallest to largest by merge sort. Divide the row, sort the pieces and join them.",
  story:["Two book carts, one shelf","Kit splits the library delivery into smaller carts down to single books. Pip takes the lower numbered front book from each pair of carts until the shelf is full.","book","a","book"],
  plan:["Split a range into halves. Keep splitting until a range holds just one book.","After both halves are sorted, read their front numbers. Copy the smaller front into a spare row. If one half is empty, use the other.","Copy the filled range back. Each finished range becomes a sorted half for a bigger join."],
  term:["Recursion","A method asking itself to solve a smaller task, with a rule that tells it when to stop."],
  trap:"The right half starts at mid + 1. Including mid in both halves can keep a two-book call from shrinking.",
  approaches:["Selection sort needs O(n²) comparisons to keep finding the smallest remaining book. Once two halves are sorted, only their two fronts can be next, so joining takes one scan."],
  time:"O(n log n). Each level visits n items and halving gives about log₂ n levels.",
  space:"O(n). All calls share one row of n slots. The O(log n) waiting calls fit within this bound.",
  code:`static int[] solve(int[] a) {
    int[] spare = new int[a.length]; // One shelf for all joins.
    order(a, spare, 0, a.length - 1);
    return a;
}
static void order(int[] a, int[] spare, int left, int right) {
    if (left >= right) {
        return; // A single book is ready.
    }
    int mid = left + (right - left) / 2;
    order(a, spare, left, mid);
    order(a, spare, mid + 1, right);
    int i = left; // Front of the left half.
    int j = mid + 1; // Front of the right half.
    for (int k = left; k <= right; k++) {
        if (j > right || (i <= mid && a[i] <= a[j])) {
            spare[k] = a[i];
            i++;
        } else {
            spare[k] = a[j];
            j++;
        }
    }
    for (int k = left; k <= right; k++) {
        a[k] = spare[k]; // Return this sorted range.
    }
}`,
  tests:[[[[5,1,4,2,3]],[1,2,3,4,5],"The final merge combines [1, 4, 5] and [2, 3]."],[[[2,-2,2]],[-2,2,2],"The left 2 wins the tie, keeping both copies."],[[[1]],[1],"No merge is needed."]],
  quiz:["Which values can be the next smallest when joining two sorted halves?","The front of either half","Only the last value on the left","Only the middle pair","Each half is sorted, so all later values are at least as large as its front."]
},{
  ...common, at:[1,4],
  task:"Use quick sort to order numbers from smallest to largest. Put a chosen value into its final spot, then sort the two sides.",
  story:["The parcel weighing gate","Kit puts the last parcel on a scale. Pip carries each lighter parcel to the left gate. Kit sets the weighed parcel between the two groups, then opens smaller gates on either side.","parcel","a","box"],
  plan:["Choose the last value as the divider. Keep a position for the next smaller value.","Scan the other values. Whenever one is smaller, exchange it into the left group and grow that group.","Exchange the divider into the next free spot. Sort each side separately, stopping at zero or one item."],
  term:["Pivot","A chosen value that divides a group into parts."],
  trap:"Leave the pivot out of the two new calls. It is already in its final spot and including it might repeat the same range.",
  approaches:["Picking the smallest repeatedly takes O(n²) time. A pivot can split that work into two smaller tasks with no extra row. Choosing a random pivot can reduce the risk of repeatedly uneven splits."],
  time:"O(n log n) on average for randomly ordered distinct numbers. Balanced splits give about log₂ n levels of scans. Repeatedly peeling off just one item costs O(n²), including here on sorted input.",
  space:"O(log n) waiting calls for balanced splits. O(n) for a chain of very uneven splits.",
  code:`static int[] solve(int[] a) {
    order(a, 0, a.length - 1);
    return a;
}
static void order(int[] a, int left, int right) {
    if (left >= right) {
        return;
    }
    int pivot = a[right]; // Weigh the last parcel.
    int gap = left;
    for (int i = left; i < right; i++) {
        if (a[i] < pivot) {
            swap(a, gap, i);
            gap++; // One more parcel in the lighter group.
        }
    }
    swap(a, gap, right); // This pivot is finished.
    order(a, left, gap - 1);
    order(a, gap + 1, right);
}
static void swap(int[] a, int i, int j) {
    int spare = a[i];
    a[i] = a[j];
    a[j] = spare;
}`,
  tests:[[[[7,1,5,2,4]],[1,2,4,5,7],"The first pivot 4 finishes at index 2 because two values are smaller."],[[[3,3,3]],[3,3,3],"No value is lighter. Each call still finishes one pivot."],[[[2]],[2],"One parcel requires no gate."]],
  quiz:["Where does the first pivot land for [9, 4, 1, 5]?","Index 2","Index 3","Index 1","Two values are below 5, so they take positions 0 and 1."]
},{
  ...common, at:[1,5],
  task:"Sort numbers from smallest to largest using recursive bubble sort. Use only method calls for repetition, with no built-in sort.",
  story:["Pip’s lantern relay","Kit compares two neighbouring lanterns and hands the brighter one to the right. Pip passes the job to the next pair. After a trip, the brightest lamp stays lit at the end and the route gets shorter.","lantern","a","lamp"],
  plan:["A row of at most one lamp needs no work.","Make a pass by fixing one neighbouring pair and calling the pass again one place farther right.","Once a pass ends, the largest value is fixed at the end. Ask the sorting method to handle the shorter row."],
  term:["Base case","A small case that returns without calling the method again."],
  trap:"Finish one pass before sorting the shorter row. Calling the next sort at every pair would repeat a lot of work.",
  approaches:["A loop-based bubble sort uses O(1) extra space but would break the recursion rule. Using one method per pass and one per pair lets completed pair calls return before starting the next pass."],
  time:"O(n²). The method checks n − 1 pairs in the first pass and one fewer each time, even for sorted data.",
  space:"O(n). Each pass finishes before the next one begins. At most a linear number of sort and pass calls are waiting together.",
  code:`static int[] solve(int[] a) {
    sort(a, a.length);
    return a;
}
static void sort(int[] a, int count) {
    if (count <= 1) {
        return;
    }
    pass(a, 0, count - 1); // Send the brightest to the end.
    sort(a, count - 1); // Leave it there.
}
static void pass(int[] a, int i, int end) {
    if (i >= end) {
        return; // No partner on the right.
    }
    if (a[i] > a[i + 1]) {
        int spare = a[i];
        a[i] = a[i + 1];
        a[i + 1] = spare;
    }
    pass(a, i + 1, end); // Walk to the next pair.
}`,
  tests:[[[[5,3,1,4]],[1,3,4,5],"The first pass carries 5 all the way to the right."],[[[1]],[1],"The first sort call stops immediately."],[[[-1,-1,0]],[-1,-1,0],"The calls still run even though no swap is needed."]],
  quiz:["What shrinks after one full pass?","The count of items still to sort","The value of each item","The array’s allocated length","The largest remaining value is already placed, so the next pass can ignore it."]
},{
  ...common, at:[1,6],
  task:"Use recursive insertion sort to order numbers from smallest to largest without loops or a built-in sort.",
  story:["A growing flower border","Kit asks Pip to plant all but the last flower in height order. Kit holds the last stem and moves each taller neighbour one place right until there is room to plant it.","flower","a","flower"],
  plan:["Ask for the first n − 1 numbers to be sorted. Stop shrinking at one number.","As each call finishes, hold its last value. Shift the preceding number right if it is larger and ask the insertion method to check the next spot left.","At the front or after a number no larger than the held value, place it into the gap."],
  term:["Call stack","The list Java keeps of unfinished method calls, most recent first."],
  trap:"Pass the held value into every smaller insertion call. Reading it again from the old spot could pick up a shifted value.",
  approaches:["An iterative insertion uses loops and O(1) extra space. Here both the growing sorted prefix and the leftward shifts use method calls to satisfy the no-loop rule."],
  time:"O(n²) for reverse order because all earlier numbers shift for each insertion. O(n) for sorted input because each insertion stops at once.",
  space:"O(n). The longest chain of waiting sort and insert calls grows with the row length.",
  code:`static int[] solve(int[] a) {
    sort(a, a.length);
    return a;
}
static void sort(int[] a, int count) {
    if (count <= 1) {
        return;
    }
    sort(a, count - 1); // Prepare the shorter border.
    insert(a, count - 1, a[count - 1]);
}
static void insert(int[] a, int gap, int stem) {
    if (gap == 0 || a[gap - 1] <= stem) {
        a[gap] = stem; // Plant in the first suitable gap.
        return;
    }
    a[gap] = a[gap - 1]; // Move a taller neighbour.
    insert(a, gap - 1, stem);
}`,
  tests:[[[[6,2,4,1]],[1,2,4,6],"The final insertion of 1 shifts 6, 4 and 2."],[[[7]],[7],"A single stem needs no insertion."],[[[3,3]],[3,3],"The earlier equal stem stays in place."]],
  quiz:["When does insert stop shifting?","At the front or after a value no bigger than the held one","Only after scanning the full row","When the previous value is larger","The prefix is sorted. Once the neighbour fits, all earlier values also fit."]
}];
