'use strict';
const row={
  limits:"Enter 1 to 10 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)
};
module.exports=[{

  at:[3,0], restricted:true,
  task:"Practise hashing. Given a row of item codes and a row of requests, return how many times each requested code appears. Use 0 for absent codes.",
  story:["Pip’s market inventory","Kit puts each fruit in a bin labelled with its code and updates the tally. Pip reads each order and checks just that bin, including orders for fruit that never arrived.","fruit","a","fruit"],
  plan:["Make an empty table of code and count pairs.","For every item look up the old count, using 0 when the code is new. Write back one more.","Read the counts in request order. Missing codes have count 0."],
  term:["Hashing","Turning a key, here an item code, into a place to look in a table."],
  trap:"An absent key has no stored number. Asking for a default of 0 avoids adding one to a missing value.",
  approaches:["Scanning n items for each of q requests costs O(nq) time. Store counts once and reuse them for every request."],
  time:"O(n + q) on average. Each item and request needs a fixed number of usually constant-time table operations.",
  space:"O(n + q). At most n counts and q answers are stored.",
  code:`static int[] solve(int[] a, int[] requests) {
    HashMap<Integer, Integer> count = new HashMap<>();
    for (int i = 0; i < a.length; i++) {
        int old = count.getOrDefault(a[i], 0);
        count.put(a[i], old + 1); // Add one fruit.
    }
    int[] answer = new int[requests.length];
    for (int j = 0; j < requests.length; j++) {
        answer[j] = count.getOrDefault(requests[j], 0);
    }
    return answer;
}`,
  tests:[[[[3,1,3,2],[3,4,1]],[2,0,1],"There are two 3s, no 4 and one 1."],[[[7],[7,7]],[1,1],"A repeated request reads the same count twice."]],
  limits:"Enter 1 to 9 numbers from 0 to 99 in each row.",
  valid:args=>args.every(a=>a.length>=1&&a.length<=9&&a.every(x=>x>=0&&x<=99)),
  quiz:["What is the key in the count table?","The item code","The position","The number of requests","All fruit with the same code shares one count."]
},{
  ...row, at:[3,1],
  task:"Find the length of the longest chain of consecutive whole numbers available anywhere in the row. Ignore positions and repeated copies.",
  story:["A broken railway","Kit lays numbered rails on a map. Pip starts a train at any rail with no preceding number, then connects the next number until the first missing rail.","rail","a","train"],
  plan:["Put all numbers in a set, which keeps one copy of each.","Look for chain starts. A number starts a chain only if the number one smaller is missing.","Remove each visited number while growing its chain by steps of one. Record the longest chain."],
  term:["Hash set","A collection that remembers whether a value is present and stores no duplicates."],
  trap:"Growing a fresh chain at every copy can repeat a long walk. Remove visited entries and skip any start that is already gone.",
  approaches:["Searching the array again for every next value from every start can take O(n³) time. Sorting reduces that to O(n log n). A set lets us check neighbours without sorting."],
  time:"O(n) on average. We make two scans and each distinct number can be removed only once.",
  space:"O(n). The set may hold every number.",
  code:`static int solve(int[] a) {
    HashSet<Integer> rails = new HashSet<>();
    for (int i = 0; i < a.length; i++) {
        rails.add(a[i]);
    }
    int best = 0;
    for (int i = 0; i < a.length; i++) {
        int next = a[i];
        if (!rails.contains(next) || rails.contains(next - 1)) {
            continue; // Missing or not a start.
        }
        int length = 0;
        while (rails.contains(next)) {
            rails.remove(next);
            length++;
            next++;
        }
        best = Math.max(best, length);
    }
    return best;
}`,
  tests:[[[[7,3,1,8,2,4]],4,"Rails 1 to 4 form a longer chain than 7 and 8."],[[[6,6,6]],1,"Repeating one rail cannot extend the track."]],
  quiz:["Which rail starts a chain in [5, 7, 6]?","5","7","6","Only 5 lacks a predecessor in the set."]
},{
  at:[3,2],
  task:"Find the length of the longest continuous piece with sum k. Negative values are allowed. Return 0 if no such piece exists.",
  story:["The longest treasure trail","Each island adds or takes coins. Pip writes down the first island where each running total appeared. Kit looks back for a total exactly k coins lower to find the longest profitable stretch.","island","a","island"],
  plan:["Record total 0 at position −1, just before the first number.","Add each number to the running total. If total − k appeared before, the piece after that position up to here adds to k.","Use the earliest position to get the longest piece. Keep the best length and save only new totals."],
  term:["Prefix sum","The total from the start of a row through a given position."],
  trap:"Never overwrite the first position of a sum. A later position makes the same ending piece shorter.",
  approaches:["Testing every piece with a running sum from each start takes O(n²) time. Moving the start when a total is too big can fail with negative numbers. Saved totals support either sign."],
  time:"O(n) on average. Each entry needs a few hash table operations.",
  space:"O(n). At most n + 1 totals need saved positions.",
  code:`static int solve(int[] a, int k) {
    HashMap<Long, Integer> first = new HashMap<>();
    first.put(0L, -1); // Before the first island.
    long total = 0;
    int best = 0;
    for (int i = 0; i < a.length; i++) {
        total += a[i];
        long need = total - k;
        if (first.containsKey(need)) {
            best = Math.max(best, i - first.get(need));
        }
        first.putIfAbsent(total, i); // Keep the earliest position.
    }
    return best;
}`,
  tests:[[[[2,-2,3,1,-1],3],5,"The whole trail totals 3. The first zero before the trail gives the longest length."],[[[4,-1,1],0],2,"Only the final two entries cancel."],[[[1,2],8],0,"No continuous piece reaches 8."]],
  limits:"Enter 1 to 10 numbers and k, all from −99 to 99.",
  valid:([a,k])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)&&Math.abs(k)<=99,
  quiz:["If total is 12 and k is 5, what earlier total do we seek?","7","17","5","Removing a prefix worth 7 leaves 12 − 7 = 5."]
}];
