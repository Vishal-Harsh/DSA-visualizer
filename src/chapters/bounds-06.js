'use strict';
const rotated={
  limits:"Use 1 to 10 different values from −99 to 99. Start with increasing order, then move a block from the end to the front. A full turn is fine.",
  valid:([a,x=0])=>a.length>=1&&a.length<=10&&Math.abs(x)<=99&&a.every(y=>Math.abs(y)<=99)&&new Set(a).size===a.length&&a.filter((v,i)=>v>a[(i+1)%a.length]).length<=1,
  space:"O(1) because we keep just three positions.",
  time:"O(log n) because we remove about half of the n remaining positions each time."
};
function search(repeats){
  return `static ${repeats?'boolean':'int'} solve(int[] a, int x) {
    int low = 0;
    int high = a.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == x) {
            return ${repeats?'true':'mid'};
        }${repeats?`
        if (a[low] == a[mid] && a[mid] == a[high]) {
            low++; // Both ends equal a known miss.
            high--;
            continue; // Try again with less clutter.
        }`:''}
        if (a[low] <= a[mid]) { // Left side is sorted.
            if (a[low] <= x && x < a[mid]) {
                high = mid - 1; // Target can only be on the left.
            } else {
                low = mid + 1;
            }
        } else { // Right side is sorted.
            if (a[mid] < x && x <= a[high]) {
                low = mid + 1; // Search the right side.
            } else {
                high = mid - 1;
            }
        }
    }
    return ${repeats?'false':'-1'}; // Nothing left to check.
}`;
}
function turn(index){
  return `static int solve(int[] a) {
    int low = 0;
    int high = a.length - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (a[mid] > a[high]) {
            low = mid + 1; // The drop is ahead of mid.
        } else {
            high = mid; // The smallest may be at mid itself.
        }
    }
    return ${index?'low; // How far the first item moved.':'a[low]; // Read the smallest value.'}
}`;
}
module.exports=[
{
  ...rotated,at:[4,6],task:"Different numbers were sorted, then a block moved from the end to the front. Return the current index of x or −1 if absent. Start counting at 0.",
  story:["The carousel ticket hunt","The carousel stops with its numbered tickets out of place. Kit checks the centre ticket, points to the side still in order and searches that side only if x fits its range.","ticket","a","ticket"],
  plan:["Check the middle ticket. Return its position on a match.","One side must be sorted because the numbers drop at most once. If the left end is no bigger than the middle, pick the left side for this test. Otherwise test the right.","Check if x lies between that side’s end numbers. Keep that side if it fits, or the opposite side if it does not. Repeat."],
  trap:"Include the outer end in each test. The wanted ticket might be exactly at low or high.",
  term:["Rotation","Moving an end block to the front while keeping the order within both blocks."],
  approaches:["A scan takes O(n) time and O(1) space. Sorting again loses the original positions. Finding an ordered half lets us skip a whole section without moving any tickets."],
  code:search(false),
  tests:[[[[8,11,13,2,5,7],5],4,"5 is the fifth ticket, with index 4."],[[[9],4],-1,"The only ticket fails."],[[[8,10,1,6],8],0,"Keep the outer endpoint in the test."]],
  quiz:["Why can at least one side be read in order?","There is at most one drop","Every left side is sorted","The middle must be smallest","The rotation separates two sorted blocks at one place."]
},
{
  ...rotated,at:[4,7],task:"A sorted array was rotated by moving an end block to the front. Values can repeat. Return true if x occurs anywhere, or false if it does not.",
  story:["Find the secret key","A turning rack has many identical keys. Kit tries the centre key. When both outside keys match that failed key, Pip takes those two off the rack to reveal the next clue.","key","a","key"],
  plan:["Try the middle key first. Stop if it fits.","If the left, middle and right labels all agree, remove both ends. They failed the same test as the middle.","Otherwise find a sorted half. Check if x fits between its labels and keep that half if it does. Keep the other half if it does not."],
  trap:"Test x before removing equal ends. Matching labels alone cannot tell you whether they are the wanted key.",
  term:["Duplicate","An extra copy of a value already on the rack."],
  approaches:["A full scan uses O(n) time and O(1) space. Using an ordered half can take just O(log n) time when each step halves the range. Repeated labels can hide which side is ordered."],
  time:"O(n) in the worst case. If every key is the same and x is missing, each pass can remove just two keys.",
  code:search(true),
  limits:"Use 1 to 10 sorted numbers, optionally rotated by moving an end block to the front. Repeats are fine. Use values and x from −99 to 99.",
  valid:([a,x])=>a.length>=1&&a.length<=10&&Math.abs(x)<=99&&a.every(y=>Math.abs(y)<=99)&&a.filter((v,i)=>v>a[(i+1)%a.length]).length<=1,
  tests:[[[[3,1,3,3,3],1],true,"Removing the outer 3s uncovers the wanted 1."],[[[2,2,2,2],7],false,"Every label is a miss."],[[[6],6],true,"Check the only key before discarding equal ends."]],
  quiz:["When can both outside keys be skipped?","Both equal a failed middle key","They match each other","The left one is small","Only a value already checked against x is safe to discard for this reason."]
},
{
  ...rotated,at:[4,8],task:"Different numbers were sorted and rotated one or more places, possibly a full turn. Find the smallest value.",
  story:["The cheapest gem on display","A rotating display stops mid-turn. Kit compares a middle gem’s price with the last price. If the price falls on the way to the end, Kit follows that drop to the bargain.","gem","a","gem"],
  plan:["Mark both ends. The cheapest gem is inside these markers.","If the middle is dearer than the last, there is a drop to its right. Otherwise the right part is increasing and the middle could itself be cheapest.","Keep the side containing the cheapest gem and repeat. Read the price at the last remaining place."],
  trap:"When mid is cheaper than high, keep mid. Removing it would lose the answer in [8,2,5].",
  term:["Pivot","Here, the position of the smallest value after the turn."],
  approaches:["Remembering the cheapest price in a full walk costs O(n) time and O(1) space. The final price tells us which half can contain the single drop."],
  code:turn(false),
  tests:[[[[6,9,1,3,4]],1,"The middle gem is already the cheapest."],[[[2,4,9]],2,"After a full turn the cheapest price is first."],[[[-3]],-3,"There is only one price to read."]],
  quiz:["When the middle price is higher than the final one, where is the minimum?","Strictly to the right of mid","At mid","Strictly to the left of mid","The high prices must end before the final gem."]
},
{
  ...rotated,at:[4,9],task:"An increasing array with different values was rotated right between zero and length minus one times. A right turn moves the final item to the front. How many turns happened?",
  story:["Count the railway turns","Kit sees numbered coaches on a circular track. Each click moves the last coach to the front. Find the smallest coach by checking the middle against the end, then count the spaces it moved.","coach","a","train"],
  plan:["The smallest coach began at index 0. Its new index equals the number of right turns.","Compare the middle coach with the last remaining coach. If mid is larger, search after it. Otherwise keep the range up to and including mid.","When both markers meet, read the index of that coach."],
  trap:"Reading a[low] gives the coach label. The question asks how far it moved.",
  term:["Right rotation","A shift of each item one place to the right, with the last wrapping to index 0."],
  approaches:["Looking for the first drop by a walk takes O(n) time and O(1) space. Comparing the middle with the end locates the minimum without visiting every coach."],
  code:turn(true),
  tests:[[[[10,14,3,6,8]],2,"The coach marked 3 moved from 0 to 2."],[[[4,8,12]],0,"The smallest coach is still at position 0."],[[[6,8,11,2]],3,"Three steps put the smallest coach last."]],
  quiz:["Why limit the number of turns to less than n?","A full turn restores the order","The minimum disappears after n turns","The largest label equals n","Extra full turns cannot be distinguished by looking at the final row."]
},
{
  ...rotated,at:[4,10],task:"In sorted order, one value occurs once. Every other value occurs twice. Return the value that has no partner.",
  story:["The unpaired dance shoes","Kit lays out dance shoes in pairs from the left. Try an even-numbered starting spot near the middle. Do the next two tags still match, or has one lonely shoe shifted the pairs?","shoe","a","card"],
  plan:["Before the extra shoe, each pair starts at an even index such as 0 or 2.","Choose a middle index. If it is odd, step back once. Compare that shoe with the next one.","A match means the lonely shoe is farther right. A mismatch means it is here or earlier. Repeat until only one shoe remains."],
  trap:"Align mid to an even position before comparing. A pair starting at an odd index is already past the lonely shoe.",
  term:["Even index","A position divisible by two, including zero."],
  approaches:["Count each value in a table in O(n) time and O(n) space. Walking through adjacent pairs saves that table and uses O(1) space. Testing the middle pair also cuts the search time."],
  code:`static int solve(int[] a) {
    int low = 0;
    int high = a.length - 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (mid % 2 == 1) {
            mid--; // Start at an even position.
        }
        if (a[mid] == a[mid + 1]) {
            low = mid + 2; // Skip the complete pair.
        } else {
            high = mid; // This could be the lonely shoe.
        }
    }
    return a[low];
}`,
  limits:"Use 1 to 11 sorted values from −99 to 99. Exactly one must appear once. Every other value must appear twice.",
  valid:([a])=>a.length>=1&&a.length<=11&&a.every((n,i)=>Math.abs(n)<=99&&(!i||a[i-1]<=n)&&a.filter(v=>n===v).length<=2)&&new Set(a).size*2===a.length+1,
  tests:[[[[1,1,4,4,5,7,7]],5,"5 shifts the 7 pair to an odd starting index."],[[[8]],8,"No pair test is needed."],[[[1,2,2]],1,"A mismatch at 0 leaves the first shoe."]],
  quiz:["Where do complete pairs start before the single shoe?","At even indexes","At odd indexes","At the last index","Each earlier pair occupies two spaces starting from index 0."]
}];
