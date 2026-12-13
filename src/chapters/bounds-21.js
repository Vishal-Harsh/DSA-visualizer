'use strict';
const fixed={space:"O(1) extra space because we remember only positions and a few neighbouring values."};
const split={
  ...fixed,
  time:"O(log(min(m, n) + 2)) because each test halves the possible cuts and there are at most one more than the shorter array’s length.",
  term:["Partition","A cut in each sorted row. Everything before the cuts belongs to the left group and everything after them to the right."],
  trap:"A cut can be before the first item or after the last. Use the smallest or largest possible int in place of a missing neighbour, so it cannot force a wrong move."
};
function cuts(median){
  return `static ${median?'double':'int'} solve(int[] a, int[] b${median?'':', int k'}) {${median?`
    int size = a.length + b.length;
    int k = (size + 1) / 2; // Give the extra item to the left.`:''}
    int low = Math.max(0, k - b.length); // b can only supply so many.
    int high = Math.min(k, a.length);
    while (low <= high) {
        int i = low + (high - low) / 2; // Take i from a.
        int j = k - i; // Fill the remaining places from b.
        int leftA = i == 0 ? Integer.MIN_VALUE : a[i - 1];
        int rightA = i == a.length ? Integer.MAX_VALUE : a[i];
        int leftB = j == 0 ? Integer.MIN_VALUE : b[j - 1];
        int rightB = j == b.length ? Integer.MAX_VALUE : b[j];
        if (leftA > rightB) {
            high = i - 1; // Too many from a.
        } else if (leftB > rightA) {
            low = i + 1; // Too few from a.
        } else { // All values on the left fit before the right.
${median?`            int lower = Math.max(leftA, leftB);
            if (size % 2 == 1) {
                return lower; // Just one middle item.
            }
            int upper = Math.min(rightA, rightB);
            return ((double) lower + upper) / 2; // Keep the fraction.`:`            return Math.max(leftA, leftB); // Largest among the first k.`}
        }
    }
    return -1; // Valid sorted inputs always find a cut earlier.
}`;
}
module.exports=[
{
  at:[4,21],task:"Give m students a row of books in order. Each student must receive a nonempty block of consecutive whole books. Minimise the largest page total any student receives. Return −1 if impossible.",
  story:["The reading club challenge","Kit hands out books from a shelf. Each reader has the same trial page limit. When another book would exceed it, Kit passes the next book to a new reader. What limit keeps the longest reading job shortest?","book","a","book"],
  plan:["Check that everyone can get a book. Test a page limit between the biggest book and the sum of all pages.","Hand out each consecutive book while it fits. Filling a reader’s share first leaves the fewest books for later readers.","If we need at most m readers, try lowering the limit. A large block can be split for extra readers. If we need too many, increase the limit."],
  trap:"Checking for exactly m groups in the trial can reject a good limit. With enough books, we can split a group without increasing the largest page total.",
  term:["Contiguous block","One uninterrupted stretch of the input, in its original order."],
  approaches:["Trying all choices of cuts takes up to O(n × 2ⁿ) time and O(n) space with n books.","Checking every page limit up to the total S takes O(n × S) time and constant extra space. A successful limit stays possible if raised, so testing the middle can rule out many limits."],
  time:"O(n × log(S + 1)) because one scan of n books checks each halving of the range up to total pages S.",
  space:"O(1) extra space because only counts of readers and pages are needed.",
  code:`static int solve(int[] a, int m) {
    if (m > a.length) {
        return -1; // Everyone needs a book.
    }
    int low = 0;
    int high = 0;
    for (int i = 0; i < a.length; i++) {
        low = Math.max(low, a[i]);
        high += a[i];
    }
    while (low < high) {
        int limit = low + (high - low) / 2;
        int readers = 1;
        int pages = 0;
        for (int i = 0; i < a.length; i++) {
            if (pages + a[i] > limit) {
                readers++; // Start a new reader.
                pages = 0;
            }
            pages += a[i]; // Never split the current book.
        }
        if (readers <= m) {
            high = limit; // This works even if we split some groups.
        } else {
            low = limit + 1;
        }
    }
    return low;
}`,
  tests:[[[[8,4,7,5],2],12,"Two groups of 12 pages share all 24 pages equally."],[[[9],2],-1,"One book cannot serve two students."],[[[6,2,8],3],8,"Every reader must take exactly one book."]],
  limits:"Use 1 to 10 books of 1 to 99 pages each. Choose 1 to 10 readers.",
  valid:([a,m])=>a.length>=1&&a.length<=10&&a.every(v=>v>=1&&v<=99)&&m>=1&&m<=10,
  quiz:["Can two readers each take half a book?","No, a book stays whole","Yes, if the pages divide evenly","Only if m is 2","One book is the smallest unit that can be assigned."]
},
{
  ...fixed,at:[4,22],task:"Find the index of any number higher than both neighbours. Adjacent values are different. A missing neighbour counts as smaller, so either end can be a peak.",
  story:["The ridge flag race","Kit wants to plant a flag on a hilltop. Check the middle hill and the next one. Follow the uphill side, then zoom in until Kit has just one place left to plant the flag.","hill","a","flag"],
  plan:["Start with both endpoints available. Imagine the ground outside the row drops away.","If the next height is greater, follow the rise to the right. A rise must end at a peak or the right edge.","On a fall, keep the middle and everything left of it. Repeat until one position remains."],
  trap:"Finding any peak is enough. Searching for the highest value in the entire array wastes the opportunity to drop half the hills.",
  term:["Local peak","A value bigger than the values beside it, even if a taller peak exists farther away."],
  approaches:["Testing the neighbours at each position takes O(n) time and O(1) extra space. Moving towards a rise keeps at least one peak while dropping half the choices."],
  time:"O(log n) because each slope check halves the possible positions among n hills.",
  code:`static int solve(int[] a) {
    int low = 0;
    int high = a.length - 1;
    while (low < high) {
        int mid = low + (high - low) / 2; // mid is always below high.
        if (a[mid] < a[mid + 1]) {
            low = mid + 1; // Follow the climb.
        } else {
            high = mid; // The current hill might be the peak.
        }
    }
    return low; // Index of a peak.
}`,
  tests:[[[[2,7,4,6,3]],3,"The search picks 6 at index 3. The 7 at index 1 is another valid peak."],[[[2,3,4]],2,"The right edge beats its only neighbour."],[[[-5]],0,"One hill has no higher neighbours."]],
  limits:"Use 1 to 10 heights from −99 to 99. Neighbouring heights must be different.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every((v,i)=>Math.abs(v)<=99&&(!i||a[i-1]!==v)),
  quiz:["Why is reading a[mid + 1] safe?","The loop requires low < high and mid rounds down","Every array has at least two values","Java fills missing entries with zero","While low is less than high, their rounded-down middle is strictly below high."]
},
{
  ...split,at:[4,23],task:"Two arrays are sorted. Find the middle value of their combined sorted order. For an even total, average the two middle values. At least one array has an item.",
  story:["Balance the gem scales","Kit slides dividers through two sorted gem trays. Give the left pan half the gems, rounding up. Trade a heavy left gem for a lighter right one until the two pans separate the light and heavy groups.","gem","a","gem"],
  plan:["The left group needs half the total, rounded up. Try taking i gems from the first tray and fill the rest from the second.","Compare the largest left gem of each tray with the smallest right gem of the other. If the first tray contributes a gem too heavy, take fewer from it. If the second does, take more from the first.","When both comparisons fit, an odd total gives the largest left weight. For an even total, average it with the smallest right weight."],
  approaches:["Combining the two sorted arrays into one ordered row takes O(m + n) time and space for lengths m and n.","Walking only until the middle and remembering two values saves storage, using O(1) extra space, but still takes O(m + n) time. Moving the cuts skips many values in one step."],
  code:cuts(true),
  tests:[[[[1,6,8],[2,3,9]],4.5,"In order, the middle numbers are 3 and 6. Their average is 4.5."],[[[],[2,4,8]],4,"One empty tray leaves the other middle value."],[[[-4],[-1]],-2.5,"A fractional average also works for negative values."]],
  limits:"Use two sorted arrays of 0 to 8 values from −99 to 99. They cannot both be empty. Repeats are allowed.",
  valid:([a,b])=>a.length+b.length>=1&&[a,b].every(r=>r.length<=8&&r.every((v,i)=>Math.abs(v)<=99&&(!i||r[i-1]<=v))),
  quiz:["If there are 7 gems in all, how many belong on the left in this method?","4","3","7","The fourth gem is the middle one. The left group includes it."]
},
{
  ...split,at:[4,24],task:"Two arrays are sorted. Return the kth value in their combined sorted order. Count from 1 and count repeated values separately.",
  story:["Who wins the last ribbon?","Two lanes of race tickets are sorted by finish time. Kit has exactly k ribbons. Move each lane’s divider until every winner finished at or before every runner still waiting. Read the slowest winning time.","runner","a","ticket"],
  plan:["Cut the first lane after i tickets, leaving exactly k − i winners from the other lane. Respect the length of each lane.","If the first lane’s last winner is slower than the other lane’s first waiting runner, take fewer from the first lane. Reverse that move if the other lane gives away a ribbon too late.","When neither side needs a trade, take the greater of the last winning times. That is the kth time overall."],
  approaches:["Merging both rows uses O(m + n) time and space for lengths m and n.","Keeping only the current smallest item and advancing one row at a time takes O(k) time and O(1) extra space. Testing cuts avoids walking through each earlier winner when k is large."],
  code:cuts(false),
  tests:[[[[2,4,9],[1,5,6,8],5],6,"The first five times are 1, 2, 4, 5 and 6."],[[[3],[3,4],1],3,"A tie at the front still gives 3."],[[[2,9],[1],3],9,"The last position holds the largest value."]],
  limits:"Give each sorted array 1 to 8 values from 0 to 99. Pick k from 1 to their combined length.",
  valid:([a,b,k])=>k>=1&&k<=a.length+b.length&&[a,b].every(r=>r.length>=1&&r.length<=8&&r.every((v,i)=>v>=0&&v<=99&&(!i||r[i-1]<=v))),
  quiz:["Taking 2 ribbons from the first lane when k is 5 leaves how many for the other?","3","2","5","The winning group always contains exactly k entries, so subtract 2 from 5."]
}];
