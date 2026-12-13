'use strict';
const common={
  limits:"Try 1 to 9 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>x>=-99&&x<=99)
};
module.exports=[{
  ...common, at:[1,0],
  task:"Put numbers in order from smallest to largest using selection sort. Keep every copy of a repeated value.",
  story:["Kit’s tiny gem parade","Kit scans the unplaced gems for the lightest one. Pip marks its spot. Kit swaps it with the gem at the front of that group, then starts the next search one spot farther along.","gem","a","gem"],
  plan:["Mark the first unsorted spot as the smallest so far.","Check every later value and move the mark whenever a smaller value appears.","Swap the marked number into the first unsorted spot. Repeat until just one number remains."],
  term:["Index","A position number. The first position is 0."],
  trap:"Keep the position of the smallest number. Saving only its value loses the spot you must swap with.",
  approaches:["A simple way is to copy each minimum into a second array and remove it from the first. Each search still scans the remaining items, costing O(n²) time and O(n) extra space. Swapping reuses the first array."],
  time:"O(n²). For n numbers the searches compare n − 1, then n − 2, down to 1 pair, even if already sorted.",
  space:"O(1). We reuse a few positions and a spare value.",
  code:`static int[] solve(int[] a) {
    for (int i = 0; i < a.length - 1; i++) {
        int best = i; // Mark a possible minimum.
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[best]) {
                best = j; // Keep the new position.
            }
        }
        int spare = a[i]; // Save before overwriting.
        a[i] = a[best];
        a[best] = spare;
    }
    return a;
}`,
  tests:[[[[6,3,5,1]],[1,3,5,6],"The 1 takes the first spot. The other three are already in order."],[[[4]],[4],"One gem needs no search."],[[[2,-1,2]],[-1,2,2],"Both 2s stay in the answer."]],
  quiz:["After one full search and swap, what is certain?","The first value is a minimum.","The last value is a maximum.","Every value is sorted.","Every remaining candidate was compared before the swap."]
},{
  ...common, at:[1,1],
  task:"Sort numbers from smallest to largest using bubble sort. Exchange only neighbours that are in the wrong order.",
  story:["The runaway bowling ball","Kit rolls down the rack, trading places between neighbouring balls when the heavier one is on the left. Pip closes off the heaviest ball’s lane after each trip.","ball","a","ball"],
  plan:["Compare the first two numbers. Swap if the left one is larger.","Move one place right and repeat to the end. The largest number now sits there.","Leave that last place alone next time. Stop early when a full trip makes no swaps."],
  term:["Pass","One trip across the part we are sorting."],
  trap:"Compare while i is less than end. At i equal to end, i + 1 would leave the part being sorted.",
  approaches:["Always making n − 1 passes costs O(n²) time even on a tidy rack. A single yes or no flag lets us finish early when every pair is in order."],
  time:"O(n²) in the worst case because each of up to n − 1 passes checks up to n − 1 pairs. O(n) for sorted input after one pass.",
  space:"O(1). A swap and the flag use fixed space.",
  code:`static int[] solve(int[] a) {
    for (int end = a.length - 1; end > 0; end--) {
        boolean moved = false; // A fresh pass starts.
        for (int i = 0; i < end; i++) {
            if (a[i] > a[i + 1]) {
                int spare = a[i];
                a[i] = a[i + 1];
                a[i + 1] = spare; // Larger ball moves right.
                moved = true;
            }
        }
        if (!moved) {
            break; // Every neighbour pair was in order.
        }
    }
    return a;
}`,
  tests:[[[[4,2,3,1]],[1,2,3,4],"The 4 travels to the very end on the first pass."],[[[-3,0,0]],[-3,0,0],"No exchange is needed, even at the equal pair."],[[[8]],[8],"There is no pair to compare."]],
  quiz:["Why can we stop after a pass with no swaps?","Every adjacent pair is in order.","The first pair matches.","All values must be equal.","If the order never drops between neighbours, the entire row is sorted."]
},{
  ...common, at:[1,2],
  task:"Sort the row from smallest to largest with insertion sort. Insert one new number at a time into the ordered part.",
  story:["Cards for the magic show","Kit picks up the next numbered card. Pip slides bigger cards one seat to the right. Kit drops the saved card into the gap without disturbing earlier equal cards.","card","a","card"],
  plan:["Start with a sorted left part containing one number.","Hold the next value. Shift larger values one spot right until the gap reaches the start or a value no bigger than the one held.","Put the held value in the gap. Grow the sorted part by one and repeat."],
  term:["Prefix","A part that starts at the first position."],
  trap:"Save the new value before shifting. The first shift can overwrite the card you want to insert.",
  approaches:["You could search from the left for every new card, taking O(n²) time even when the cards are sorted. Checking backwards combines the search and the moves and often stops immediately."],
  time:"O(n²) for a reversed row because each card shifts all earlier cards. O(n) on sorted input because no card shifts.",
  space:"O(1). Only one card and two positions need extra room.",
  code:`static int[] solve(int[] a) {
    for (int i = 1; i < a.length; i++) {
        int card = a[i]; // Hold this value safely.
        int gap = i;
        while (gap > 0 && a[gap - 1] > card) {
            a[gap] = a[gap - 1]; // Slide a larger card right.
            gap--;
        }
        a[gap] = card; // Fill the gap.
    }
    return a;
}`,
  tests:[[[[2,6,1,4]],[1,2,4,6],"To insert 1, move both 6 and 2 right."],[[[3,3]],[3,3],"Equal cards never pass one another."],[[[-6]],[-6],"One card is already a sorted prefix."]],
  quiz:["If the held card is 4, which cards shift in the prefix [1, 4, 5, 7]?","7 then 5","7, 5, then 4","Only 7","Stop at the earlier 4 because equal cards keep their order."]
}];
