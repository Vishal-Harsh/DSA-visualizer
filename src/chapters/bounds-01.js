'use strict';
const sorted={
  limits:"1 to 10 numbers in increasing order. Ties are fine. Use values and a target from −99 to 99.",
  valid:([a,x])=>a.length>=1&&a.length<=10&&a.every((n,i)=>Math.abs(n)<=99&&(!i||a[i-1]<=n))&&Math.abs(x)<=99,
  time:"O(log n) because each comparison cuts about half of the n positions.",
  space:"O(1) because only a few index numbers are needed."
};
function boundary(strict) {
  return `static int solve(int[] a, int x) {
    int low = 0; // First position still worth checking.
    int high = a.length; // Also the answer if nothing fits.
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (a[mid] ${strict?'>':'>='} x) {
            high = mid; // This works. Is there an earlier one?
        } else {
            low = mid + 1; // Everything through mid fails.
        }
    }
    return low; // The first position that fits.
}`;
}
module.exports=[
{
  ...sorted,at:[4,1],task:"Find the first index with a value at least x in a sorted array. Positions start at 0. Return the length if every value is too small.",
  story:["The lighthouse fuel test","Kit tests the middle lamp in a row sorted by fuel. If it can shine all night, Kit keeps it in reserve and tests the dimmer end. Which lamp just meets the fuel target?","lamp","a","lamp"],
  plan:["Start with all lamps and an extra position at the end for no match.","Check the middle. If the fuel reaches x, keep that position as the latest possible answer.","Otherwise skip that lamp and all smaller ones. Repeat until both markers meet."],
  trap:"Stopping on equality can miss an earlier copy of x.",
  term:["Lower bound","The first position where the value is at least the target."],
  approaches:["A straight walk takes O(n) time in the worst case and O(1) space. Sorted fuel amounts let one test rule out a whole side."],
  code:boundary(false),
  tests:[[[[1,4,4,4,8],4],1,"The very first 4 is at position 1."],[[[2,6],7],2,"Both lamps fail, so use the length."],[[[9],3],0,"A value bigger than x also works."]],
  quiz:["What should happen when the middle value equals x?","Keep mid as the upper limit","Return mid immediately","Skip every value equal to x","Another equal value may be earlier."]
},
{
  ...sorted,at:[4,2],task:"In sorted order, find the first index whose value is strictly greater than x. If no value qualifies, return the length.",
  story:["Cross the high tide line","Kit tries the middle stepping stone. At tide level the stone is wet, so Kit jumps past every stone that low. Find the very first dry stone.","stone","a","tile"],
  plan:["Use the length as the fallback answer.","If the middle stone is higher than the tide, it could be the first dry one. Search up to it.","If it is wet, move past it. Stop when only one possible answer remains."],
  trap:"Using >= would accept a stone exactly at tide level.",
  term:["Upper bound","The first position after all values less than or equal to x."],
  approaches:["Scanning past each wet stone needs up to n tests, O(n) time and O(1) space. Sorted heights let us jump past many at once."],
  code:boundary(true),
  tests:[[[[1,4,4,4,8],4],4,"Skip every 4. The 8 at index 4 is dry."],[[[4],4],1,"Equality fails. Return the length."],[[[2,6],1],0,"Even the first stone is dry."]],
  quiz:["For [3,3,5], what is the upper bound of 3?","2","0","1","Only 5 clears the tide, at index 2."]
},
{
  ...sorted,at:[4,3],task:"The numbers are sorted and all different. Find x’s index, or the position where inserting x would keep them sorted.",
  story:["A missing volume arrives","Kit carries a numbered book to a shelf. Open the middle volume to check its number. Keep narrowing the gap until Kit can point to its place or spot the same volume.","volume","a","book"],
  plan:["Start at the two ends of the shelf.","If the middle number is x, the place is settled. Otherwise keep the side where x belongs.","If the ends cross, every book before low is smaller. The gap at low is the answer."],
  trap:"Returning −1 on a miss loses the useful insertion position.",
  term:["Insertion position","The gap directly before the first larger item, or at the very end."],
  approaches:["Counting smaller books takes O(n) time and O(1) space. Looking in the middle skips a whole group. Actually sliding books into place is a separate operation."],
  code:`static int solve(int[] a, int x) {
    int low = 0;
    int high = a.length - 1; // Last actual book.
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == x) {
            return mid; // Each number occurs at most once.
        }
        if (a[mid] < x) {
            low = mid + 1; // Insert somewhere to the right.
        } else {
            high = mid - 1; // Insert before this book.
        }
    }
    return low; // Number of smaller books.
}`,
  tests:[[[[2,5,8,9],6],2,"Put 6 between 5 and 8."],[[[4],4],0,"The book already exists."],[[[3,5],8],2,"Append after the last book."]],
  limits:"1 to 10 strictly increasing values. All numbers including x must be from −99 to 99.",
  valid:([a,x])=>a.length>=1&&a.length<=10&&a.every((n,i)=>Math.abs(n)<=99&&(!i||a[i-1]<n))&&Math.abs(x)<=99,
  quiz:["If the search misses, what does low count?","Numbers smaller than x","Numbers greater than x","Times x appears","Every index before low was ruled out for being too small."]
},
{
  ...sorted,at:[4,4],task:"From a sorted array, return two values in order. Find the largest value at most x and the smallest value at least x. Use −1 for each missing side.",
  story:["Two stops for a delivery","Kit needs delivery stops just below and above a street number. Visit a middle house. Keep its number if it improves either stop, then walk closer to the address.","house","a","house"],
  plan:["Keep two blank address slips, represented by −1.","A number below x improves the lower slip. Look right for a closer one. For a number above x, update the upper slip and look left.","An exact address fills both slips. Otherwise keep the last two candidates."],
  trap:"Return the house numbers themselves. The positions only tell Kit where to look.",
  term:["Floor and ceiling","The closest allowed values on the low and high sides. An exact match belongs to both."],
  approaches:["A walk to the first house at or above x takes O(n) time and O(1) space. Checking the middle keeps the closest candidates while passing over more houses."],
  code:`static int[] solve(int[] a, int x) {
    int low = 0;
    int high = a.length - 1;
    int floor = -1; // No lower address yet.
    int ceil = -1; // No upper address yet.
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == x) {
            return new int[]{x, x};
        }
        if (a[mid] < x) {
            floor = a[mid]; // Closest lower value so far.
            low = mid + 1;
        } else {
            ceil = a[mid]; // Closest higher value so far.
            high = mid - 1;
        }
    }
    return new int[]{floor, ceil};
}`,
  tests:[[[[2,5,5,9,14],6],[5,9],"5 and 9 are the nearest on opposite sides."],[[[5],2],[-1,5],"There is no smaller address."],[[[3,7],7],[7,7],"An exact match counts twice."],[[[4],6],[4,-1],"The upper address is missing."]],
  quiz:["For [2,5,9] and x = 5, which pair is correct?","[5,5]","[2,9]","[1,1]","Both comparisons allow equality and the result contains values."]
},
{
  ...sorted,at:[4,5],task:"Find the first and last index of x in a sorted array, starting at 0. Return [−1,−1] if x is missing.",
  story:["Flags for the parade team","Kit plants a flag at the first float of team x. Pip looks just beyond the final float, then steps back one place to plant the closing flag.","float","a","flag"],
  plan:["Search for the first position holding x or something larger.","Check it is inside the array and really holds x.","Search for the first value bigger than x. Step back one place to reach the last x."],
  trap:"A boundary can equal the array length. Check that before reading the value.",
  term:["Run","A group of equal values sitting next to one another."],
  approaches:["Scanning for the first and last hit costs O(n) time and O(1) space. Searching once and walking across ties can still visit all n values. Two boundary searches skip long runs."],
  time:"O(log n) because two searches each halve the range repeatedly. Doubling the work does not change its growth.",
  code:`static int[] solve(int[] a, int x) {
    int first = edge(a, x, false); // First value at least x.
    if (first == a.length || a[first] != x) {
        return new int[]{-1, -1};
    }
    int after = edge(a, x, true); // First value above x.
    return new int[]{first, after - 1};
}
static int edge(int[] a, int x, boolean skipEqual) {
    int low = 0;
    int high = a.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (a[mid] < x || (skipEqual && a[mid] == x)) {
            low = mid + 1; // Pass values before this edge.
        } else {
            high = mid; // This could be the edge.
        }
    }
    return low;
}`,
  limits:"0 to 10 sorted numbers. Ties are fine. All numbers including x must be from −99 to 99.",
  valid:([a,x])=>a.length<=10&&a.every((n,i)=>Math.abs(n)<=99&&(!i||a[i-1]<=n))&&Math.abs(x)<=99,
  tests:[[[[1,2,2,2,5],2],[1,3],"Team 2 occupies positions 1 through 3."],[[[1,3],2],[-1,-1],"The first value at least 2 is 3. No match."],[[[6],6],[0,0],"Both flags land on the same float."],[[[],4],[-1,-1],"An empty parade has no flags."]],
  quiz:["Why subtract 1 from after?","It is one place beyond the run","The first index is 1","One copy must be ignored","after skips every copy, so the previous position is the final hit."]
}];
