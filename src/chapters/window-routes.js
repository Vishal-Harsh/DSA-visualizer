'use strict';
module.exports=[{
 at:[9,9],
 task:"Combine closed intervals that overlap, even when they share just one endpoint. Return disjoint ranges covering exactly the same points.",
 story:["Colouring the wall","Kit sorts paint strokes by their left edge. Pip keeps the brush down while the next stroke touches wet paint and lifts it only when a gap appears.","stroke","a","tile"],
 plan:["Sort by starting point. Begin with an empty result.","A gap after the last saved end starts a new range.","Otherwise extend the last saved end as far as either interval reaches."],
 term:["Overlap","Two ranges covering at least one common position."],
 trap:"A smaller interval can sit inside a larger one. Keep the maximum end to avoid shortening the coverage.",
 approaches:["Repeatedly searching all pairs for overlaps takes quadratic time or more. Sorting puts related ranges next to each other."],
 time:"O(n log n). The merge helper sorts n ranges in logarithmically many levels. Combining then takes one scan.",
 space:"O(n). A temporary row supports sorting and another holds the merged ranges.",
 code:`static int[][] solve(int[][] a) {
    order(a, new int[a.length][], 0, a.length, 0);
    int[][] out = new int[a.length][];
    int used = 0;
    for (int i = 0; i < a.length; i++) {
        if (used == 0 || a[i][0] > out[used - 1][1]) {
            out[used++] = a[i].clone(); // Start a fresh stroke.
        } else {
            int[] last = out[used - 1];
            last[1] = Math.max(last[1], a[i][1]);
        }
    }
    return Arrays.copyOf(out, used);
}
static void order(int[][] a, int[][] tmp, int lo, int hi, int key) {
    if (hi - lo < 2) {
        return; // Zero or one row is already sorted.
    }
    int mid = (lo + hi) / 2;
    order(a, tmp, lo, mid, key);
    order(a, tmp, mid, hi, key);
    int i = lo;
    int j = mid;
    for (int k = lo; k < hi; k++) {
        if (j == hi || (i < mid && a[i][key] <= a[j][key])) {
            tmp[k] = a[i++]; // Take the earlier row.
        } else {
            tmp[k] = a[j++];
        }
    }
    for (int k = lo; k < hi; k++) {
        a[k] = tmp[k];
    }
}`,
 tests:[[[[[6,9],[1,4],[4,7]]],[[1,9]],"A shared endpoint followed by an overlap connects everything."],[[[[0,8],[2,3],[9,9]]],[[0,8],[9,9]],"An inner stroke cannot shorten the outer one."]],
 limits:"Enter 1 to 7 intervals [start, end] with 0 ≤ start ≤ end ≤ 99.",
 valid:([a])=>a.length>=1&&a.length<=7&&a.every(r=>r.length===2&&r[0]>=0&&r[0]<=r[1]&&r[1]<=99),
 quiz:["What does [1, 7] merged with [2, 4] give?","[1, 7]","[1, 4]","[2, 7]","The second range is entirely covered by the first."]
},{
 at:[9,10],
 task:"Find the fewest railway platforms that avoid making any train wait. All trains use the same day. At equal times an arrival and a departure need separate platforms.",
 story:["Rush hour at Grove Station","Kit waves trains into the station. Pip opens a platform on each arrival and releases one on each departure. At a tie the arriving train parks first.","arrival","arrive","train"],
 plan:["Sort arrival times and departure times separately.","Compare the next arrival with the next departure. An earlier or equal arrival increases the occupied count, otherwise release one platform.","Keep the highest occupied count. That many platforms suffice and no smaller number could handle the busiest moment."],
 term:["Peak occupancy","The most platforms needed at any single moment."],
 trap:"If times tie, handle arrivals first. Reusing the departing train’s platform too early undercounts the peak.",
 approaches:["Counting all active trains at each arrival takes O(n²) time. Sorting the events lets us update just one count at a time."],
 time:"O(n log n) on average for the two sorts, followed by a linear scan.",space:"O(log n) typical sorting stack and a few counters.",
 code:`static int solve(int[] arrive, int[] depart) {
    Arrays.sort(arrive);
    Arrays.sort(depart);
    int i = 0;
    int j = 0;
    int busy = 0;
    int peak = 0;
    while (i < arrive.length) {
        if (arrive[i] <= depart[j]) {
            busy++; // Count tied arrivals first.
            peak = Math.max(peak, busy);
            i++;
        } else {
            busy--;
            j++;
        }
    }
    return peak;
}`,
 tests:[[[[900,915,940],[920,930,955]],2,"Two trains overlap from 915 through 920."],[[[800,900],[900,945]],2,"A tie needs two platforms."],[[[700],[730]],1,"One train needs one platform."]],
 limits:"Use 1 to 8 paired times in HHMM order, from 0 through 2359. Omit leading zeros. Each departure must be at or after arrival.",
 valid:([a,b])=>a.length>=1&&a.length<=8&&a.length===b.length&&[...a,...b].every(x=>x>=0&&x<=2359&&x%100<60)&&a.every((x,i)=>x<=b[i]),
 quiz:["What happens first at a tie?","Arrival","Departure","Neither event counts","Two trains cannot share the platform at the same instant."]
},{
 at:[9,11],
 task:"Can a string of (, ) and * be balanced? Each star may act as an opening, a closing or nothing. Every closing mark must match an earlier opening.",
 story:["Pip’s magic stage doors","Kit walks through stage doors. A star can open a door, close one or vanish. Pip keeps two dials showing the smallest and largest numbers of doors that could still be open.","door cue","s","star"],
 plan:["Begin with both possible open counts at zero.","Opening increases both. Closing decreases both. A star can lower the minimum or raise the maximum.","If even the maximum is negative, stop. Keep the lower bound at least zero. Finish successfully only if zero openings remain possible."],
 term:["Range","All counts between a smallest and a largest value. A star can change the count by −1, 0 or 1, so it creates no gaps."],
 trap:"A later star cannot repair an earlier unmatched closing. Reject the first prefix whose maximum goes below zero.",
 approaches:["Trying three roles per star can take O(3ⁿ) time. A table could store every reachable count, but the reachable counts always form a continuous range."],
 time:"O(n). Two limits are updated once per character.",space:"O(1). Only the limits and position are needed.",
 code:`static boolean solve(String s) {
    int low = 0;
    int high = 0;
    for (int i = 0; i < s.length(); i++) {
        char ch = s.charAt(i);
        low += ch == '(' ? 1 : -1;
        high += ch == ')' ? -1 : 1;
        if (high < 0) {
            return false; // No possible opening for this closing.
        }
        low = Math.max(low, 0);
    }
    return low == 0;
}`,
 tests:[[["(*))"],true,"Use the star as an opening mark."],[[")*"],false,"The first closing has no earlier opening."],[["*"],true,"The star can vanish."]],
 limits:"Use 1 to 18 characters from (, ) and *.",
 valid:([s])=>/^[()*]{1,18}$/.test(s),
 quiz:["Why can the minimum never stay negative?","Open door counts cannot be negative.","Stars always disappear.","Every star opens a door.","A valid prefix cannot close more doors than it opened."]
},{
 at:[9,12],
 task:"Give each child at least one candy. A child with a higher rating than a neighbour must get more candy than that neighbour. Find the smallest total.",
 story:["Candy on the hillside","Kit gives each child one sweet. Pip traces rating hills. Every uphill step adds a growing bonus. Downhill steps need bonuses counted from the far end. The child at a peak keeps only the larger bonus.","child","a","cake"],
 plan:["Give everyone one candy. Equal neighbours need no extra candy just for being equal.","On each uphill run add 1, 2 and increasing bonuses. For a downhill run add the same sequence, which is the total needed when counted from the valley backwards.","The peak was counted from both directions. Subtract the smaller peak bonus so the larger requirement wins."],
 term:["Peak","A high point where an uphill run meets a downhill run."],
 trap:"Equal ratings do not force a rise. A flat step must end the current slope.",
 approaches:["A forward pass and a backward pass can store the required candies per child in O(n) space. Summing the same bonuses by slopes avoids the array."],
 time:"O(n). Every step is visited once as an uphill, downhill or flat move.",space:"O(1). Two slope lengths replace the row of candy counts.",
 code:`static int solve(int[] a) {
    int total = a.length; // One sweet each.
    int i = 1;
    while (i < a.length) {
        if (a[i] == a[i - 1]) {
            i++;
            continue;
        }
        int up = 0;
        while (i < a.length && a[i] > a[i - 1]) {
            up++;
            total += up;
            i++;
        }
        int down = 0;
        while (i < a.length && a[i] < a[i - 1]) {
            down++;
            total += down;
            i++;
        }
        total -= Math.min(up, down); // Avoid two bonuses at the peak.
    }
    return total;
}`,
 tests:[[[[1,4,3,2]],7,"The smallest allocation is [1, 3, 2, 1]."],[[[2,2,2]],3,"Equal ratings allow one candy each."],[[[5]],1,"A lone child needs one candy."]],
 limits:"Use 1 to 12 ratings from 0 to 99.",
 valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>x>=0&&x<=99),
 quiz:["For ratings [1, 3, 1], how many candies does the middle child need?","2","3","1","Two candies beat both neighbours who have one each."]
},{
 at:[9,13],
 task:"Start at index 0. Each number is the maximum jump distance from that spot. Find the fewest jumps needed to reach the last index. A route is guaranteed.",
 story:["The island hopping relay","Kit paints the islands reachable in one jump. Pip checks the farthest next landing from every painted island before starting a new colour for another jump.","island","a","island"],
 plan:["With zero jumps, only position 0 is covered.","Within the current reachable stretch, track the farthest landing from any checked island.","At the last island of this stretch, count one jump and extend the stretch to that farthest landing. Stop before scanning the destination."],
 term:["Layer","Positions first reached using the same number of jumps."],
 trap:"Do not count a jump for every island inspected. Increase the count only at the end of a layer.",
 approaches:["Trying every path can take exponential time. A table of shortest distances takes O(n²) time if every jump is checked. Whole stretches can be summarized by their farthest end."],
 time:"O(n). Each position before the destination contributes one possible reach.",space:"O(1). Only the current end, next reach, jump count and position are stored.",
 code:`static int solve(int[] a) {
    int end = 0;
    int far = 0;
    int jumps = 0;
    for (int i = 0; i < a.length - 1; i++) {
        far = Math.max(far, i + a[i]);
        if (i == end) {
            jumps++; // Next layer needs one more jump.
            end = far;
        }
    }
    return jumps;
}`,
 tests:[[[[2,4,1,0,1,0]],2,"Jump to index 1 and then to the final index 5."],[[[0]],0,"No jump is needed when the start is also the end."]],
 limits:"Use 1 to 12 jump limits from 0 to 12. The last position must be reachable.",
 valid:([a])=>{let far=0;return a.length>=1&&a.length<=12&&a.every((x,i)=>x>=0&&x<=12&&i<=far&&(far=Math.max(far,i+x))>=i)},
 quiz:["Why skip the last position in the scan?","We never need to jump from it.","Its value must be 0.","It cannot be reached.","Arriving at the final position already completes the route."]
}];
