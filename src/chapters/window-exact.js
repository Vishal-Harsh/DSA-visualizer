'use strict';
const exact=(odd,distinct=false)=>{
 const key=odd||distinct?'k':'goal';
 const add=i=>odd?'a['+i+'] % 2':'a['+i+']';
 return `static int solve(int[] a, int ${key}) {
    int all = atMost(a, ${key});
    int fewer = atMost(a, ${key} - 1);
    return all - fewer; // Leave only exact matches.
}
static int atMost(int[] a, int limit) {
    if (limit < 0) {
        return 0;
    }
    int left = 0;
    int ways = 0;
    ${distinct?'HashMap<Integer, Integer> count = new HashMap<>();':'int total = 0;'}
    for (int right = 0; right < a.length; right++) {
        ${distinct?`int x = a[right];
        count.put(x, count.getOrDefault(x, 0) + 1);
        while (count.size() > limit) {
            int old = a[left];
            if (count.get(old) == 1) {
                count.remove(old); // Last copy leaves.
            } else {
                count.put(old, count.get(old) - 1);
            }`:`total += ${add('right')};
        while (total > limit) {
            total -= ${add('left')};`}
            left++;
        }
        ways += right - left + 1; // Every shorter ending also fits.
    }
    return ways;
}`;
};
const space="O(1). Each of the two scans reuses a few counters.";
const time="O(n). We scan twice. Each edge advances at most n times per scan.";
module.exports=[{
 at:[10,9],
 task:"Count continuous nonempty pieces of a word over a, b and c containing at least one of every letter.",
 story:["Three stamps on a passport","Kit visits stations a, b and c. Pip records the latest stop at each station. A trip starting no later than the oldest of the three stamps includes the whole collection.","station","s","ticket"],
 plan:["Remember the last position of each letter. Start all three at −1.","Read a letter and update its position. Find the earliest of the three latest visits.","Every start from 0 through that earliest visit works for this end. Add that many starts to the total."],
 term:["Last seen","The latest position where a letter appeared, or −1 before it appears."],
 trap:"Add one to the minimum position to include start 0. When any position is −1 the contribution correctly becomes 0.",
 approaches:["Testing all ends for every start takes O(n²) time. Three saved positions count every valid start in one step per end."],
 time:"O(n). Each letter updates one entry and compares three positions.",space:"O(1). Only three positions and counters are saved.",
 code:`static int solve(String s) {
    int[] last = {-1, -1, -1};
    int ways = 0;
    for (int i = 0; i < s.length(); i++) {
        last[s.charAt(i) - 'a'] = i;
        int oldest = Math.min(last[0], Math.min(last[1], last[2]));
        ways += oldest + 1; // All starts through this spot work.
    }
    return ways;
}`,
 tests:[[["aabc"],2,"aabc and abc work."],[["abab"],0,"There is no c."]],
 limits:"Use 1 to 18 letters chosen from a, b and c.",
 valid:([s])=>/^[abc]{1,18}$/.test(s),
 quiz:["If the three latest positions are 2, 5 and 6, how many starts work?","3","2","6","We can start at 0, 1 or 2."]
},{
 at:[10,10],
 task:"Count nonempty continuous groups of zeros and ones whose sum equals goal.",
 story:["A row of prize stalls","Kit earns zero or one coin per stall. Pip counts trips costing at most the target, then crosses out every trip costing strictly less.","stall","a","coin"],
 plan:["For an upper limit, add each right entry and remove left entries until the sum fits.","Every shorter group ending here also fits because all entries are nonnegative. Add the current length to the count.","Subtract the count for goal − 1 from the count for goal. A negative limit has no matches."],
 term:["At most","Less than or equal to the given limit."],
 trap:"Counting only one group per end misses extra starts created by zeros.",
 approaches:["Trying all starts and ends takes O(n²) time. A prefix sum frequency table needs O(n) space. Two sliding counts avoid the table."],
 time,space,code:exact(false),
 tests:[[[[1,0,1,0],1],6,"Two groups contain only the first 1, and four contain only the second."],[[[0,0],0],3,"Two singles and their pair all sum to 0."]],
 limits:"Use 1 to 12 zeros or ones and a goal from 0 to the row length.",
 valid:([a,k])=>a.length>=1&&a.length<=12&&a.every(x=>x===0||x===1)&&k>=0&&k<=a.length,
 quiz:["What does at most 2 minus at most 1 count?","Groups summing to 2","Groups summing to 1","Groups summing to 3","Only groups with total 2 survive the subtraction."]
},{
 at:[10,11],
 task:"Count continuous groups containing exactly k odd numbers. Odd numbers leave remainder 1 when divided by 2 here.",
 story:["The odd-numbered lantern walk","Kit lights only the lanterns with odd labels. Pip counts walks with at most k lights and removes every walk with fewer lights.","lantern","a","lamp"],
 plan:["Use each value’s remainder after division by 2 as its cost. Odd costs one and even costs zero.","For each right end, shrink the left side until the cost fits. Add the length because every shorter ending also fits.","Repeat for limits k and k − 1. Their difference counts exactly k odd numbers."],
 term:["Parity","Whether a number is odd or even."],
 trap:"Even numbers can extend a valid piece without changing its odd count. They still create new start or end positions.",
 approaches:["Counting odds from each possible start takes O(n²) time. Using remainders while sliding saves repeated scans and avoids building a second row."],
 time,space,code:exact(true),
 tests:[[[[2,3,4,5,6],2],4,"Choose either side of the leading 2 and either side of the trailing 6."],[[[2,4],1],0,"No odd number is available."]],
 limits:"Use 1 to 12 numbers from 1 to 99 and k from 1 to the row length.",
 valid:([a,k])=>a.length>=1&&a.length<=12&&a.every(x=>x>=1&&x<=99)&&k>=1&&k<=a.length,
 quiz:["How much does 8 contribute to the odd count?","0","1","8","8 divides by 2 with remainder 0."]
},{
 at:[10,12],
 task:"Count continuous nonempty groups containing exactly k different numbers. Repeated copies count as one kind.",
 story:["The collector’s display shelf","Kit labels each gem type and slides a frame over the shelf. Pip counts displays that fit k labels, then removes the displays that need at most k − 1 labels.","gem","a","gem"],
 plan:["Keep a count per type in the frame. Remove items from the left until no more than the allowed types remain.","Add the frame length to the answer for this end. Shortening from the left cannot introduce a new type.","Subtract the result for k − 1 types from the result for k types."],
 term:["Distinct count","How many different values occur, equal to the number of nonempty keys in our table."],
 trap:"Remove a key only when its last copy leaves. Earlier removals would undercount types.",
 approaches:["Starting a new count table at every position takes O(n²) expected time. Two moving frames share the work across neighbouring starts."],
 time:"O(n) on average. Both scans add and remove each entry at most once using hash counts.",space:"O(k). The table holds at most k + 1 keys before shrinking.",
 code:exact(false,true),
 tests:[[[[1,2,1],2],3,"The two neighbouring pairs and the full row have two kinds."],[[[1,1,1],1],6,"Every nonempty group contains one type."]],
 limits:"Use 1 to 12 entries. For length n choose numbers and k from 1 to n.",
 valid:([a,k])=>a.length>=1&&a.length<=12&&a.every(x=>x>=1&&x<=a.length)&&k>=1&&k<=a.length,
 quiz:["How many types are in [2, 2, 3, 2]?","2","4","3","Only the keys 2 and 3 have positive counts."]
}];
