'use strict';
const row={
  limits:"Enter 1 to 10 whole numbers from −99 to 99.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)
};
module.exports=[{

  ...row, at:[3,3],
  task:"Return the length of the longest nonempty continuous piece with total 0. Return 0 when no such piece exists.",
  story:["Back to sea level","Each step takes Kit up or down a cliff path. Pip plants a flag the first time Kit reaches each height. Visiting the same height again reveals a stretch with no net climb.","step","a","stair"],
  plan:["Save height 0 at position −1 before walking.","At each step update the height. A repeated height means the journey after its earlier visit has total change 0.","Measure from the first visit for the longest journey. Keep the largest distance."],
  term:["Net change","The total after combining gains and losses. Equal starting and ending heights give zero net change."],
  trap:"Record the initial height before the first step. Otherwise a walk that returns to its starting height can be missed.",
  approaches:["Starting a walk at every step and testing all possible ends costs O(n²) time. A table of first visits avoids recalculating the same heights."],
  time:"O(n) on average. Each step makes a fixed number of table checks or writes.",
  space:"O(n). The table may store a new height at every step.",
  code:`static int solve(int[] a) {
    HashMap<Long, Integer> first = new HashMap<>();
    first.put(0L, -1); // Starting height.
    long height = 0;
    int best = 0;
    for (int i = 0; i < a.length; i++) {
        height += a[i];
        if (first.containsKey(height)) {
            int distance = i - first.get(height);
            best = Math.max(best, distance);
        } else {
            first.put(height, i); // First visit only.
        }
    }
    return best;
}`,
  tests:[[[[7,3,-2,-1,4,-4]],5,"After the first step we return to height 7 five steps later."],[[[1,2,3]],0,"Every step goes up."],[[[0]],1,"A single flat step counts."]],
  quiz:["Heights match at indices 1 and 6. How long is the level-returning stretch?","5","6","7","It includes steps 2 through 6. The earlier height was already reached at step 1."]
},{
  at:[3,4],
  task:"Count continuous nonempty pieces that sum to k. Equal values at different positions give different pieces.",
  story:["The exact fare ferry","Kit totals fares as the ferry passes each stop. Pip saves how many stops shared each old total. At each port they count all possible boarding stops that would make this trip cost exactly k.","fare","a","ticket"],
  plan:["Before reading any fare, count one occurrence of total 0.","After adding a fare, find how often the earlier total was current total minus k. Each such stop starts one matching trip.","Add that frequency to the answer, then record the current total for later stops."],
  term:["Frequency","How often a value has occurred."],
  trap:"Record the current total after looking up matches. For k equal to 0, reversing those steps would count an empty trip.",
  approaches:["Checking all start and end pairs with a running sum costs O(n²) time. One lookup counts all starts for the same end at once."],
  time:"O(n) on average. Each fare needs one lookup for matches and one frequency update.",
  space:"O(n). There are at most n + 1 different totals.",
  code:`static long solve(int[] a, int k) {
    HashMap<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1); // One empty prefix.
    int total = 0;
    long trips = 0;
    for (int i = 0; i < a.length; i++) {
        total += a[i];
        trips += seen.getOrDefault(total - k, 0);
        int old = seen.getOrDefault(total, 0);
        seen.put(total, old + 1); // Save for future trips.
    }
    return trips;
}`,
  tests:[[[[2,-1,1,2],2],4,"Both single 2s work. So do [2, −1, 1] and [−1, 1, 2]."],[[[0,0,0],0],6,"Three singles, two pairs and the whole row work."],[[[1],0],0,"The empty piece is not allowed."]],
  limits:"Enter 1 to 10 numbers and k, all from −99 to 99.",
  valid:([a,k])=>a.length>=1&&a.length<=10&&a.every(x=>Math.abs(x)<=99)&&Math.abs(k)<=99,
  quiz:["If the needed total appeared three times, what do we add?","3","1","0","Each earlier occurrence gives a different starting position."]
},{
  at:[3,5],
  task:"Count nonempty continuous groups with XOR equal to k. XOR combines binary digits, giving 1 where the two digits differ and 0 where they agree.",
  story:["Pip’s light switch puzzle","Kit walks past switch panels. Each panel flips a pattern of lamps. Pip records each lighting pattern and counts how many earlier states would turn this stretch into the target pattern.","switch panel","a","lamp"],
  plan:["Start with one empty pattern, 0. Combine the next panel with the running pattern using Java’s ^ operator.","Two copies of the same pattern cancel under XOR. To leave k after cancelling an earlier pattern, that earlier pattern must equal current pattern XOR k.","Add the number of earlier matches and then record today’s pattern."],
  term:["Prefix XOR","The result of combining all numbers from the beginning through one position with XOR."],
  trap:"Subtracting k finds a sum partner. Here each switch is its own undo, so combine with k using ^.",
  approaches:["Try every start and extend its running XOR, costing O(n²) time. A table of earlier patterns counts all valid starts in one lookup per end."],
  time:"O(n) on average. Each value needs constant-time XOR and a few usually constant-time table operations.",
  space:"O(n). At most n + 1 patterns can be saved.",
  code:`static long solve(int[] a, int k) {
    HashMap<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1); // Lamps start off.
    int pattern = 0;
    long groups = 0;
    for (int i = 0; i < a.length; i++) {
        pattern ^= a[i]; // Flip the indicated lamps.
        int need = pattern ^ k;
        groups += seen.getOrDefault(need, 0);
        int old = seen.getOrDefault(pattern, 0);
        seen.put(pattern, old + 1);
    }
    return groups;
}`,
  tests:[[[[1,2,3],3],2,"The group [1, 2] makes 3 and the single 3 also works."],[[[5,5],5],2,"Each 5 works alone. Together they cancel."],[[[4],7],0,"Only pattern 4 occurs."]],
  limits:"Enter 1 to 10 numbers and k, all from 1 to 63.",
  valid:([a,k])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=63)&&k>=1&&k<=63,
  quiz:["What is 6 XOR 6?","0","6","12","Every bit agrees with itself, so every output bit is zero."]
}];
