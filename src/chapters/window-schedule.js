'use strict';
const order=`static void order(int[][] a, int[][] tmp, int lo, int hi, int key) {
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
}`;
const jobs={
 time:"O(n log n). Merge sorting has about log₂ n levels of linear work. A final scan checks each interval once.",
 space:"O(n). Sorting uses a spare row of references and logarithmically many waiting calls."
};
module.exports=[{
 at:[9,4],
 task:"All jobs are ready at time zero. Run the shortest one first, then the next shortest. Return the average waiting time rounded down.",
 story:["The village print shop","Kit queues print jobs by page count. Pip writes the time each customer has already waited before the printer starts that job. The first customer waits zero minutes.","print job","a","book"],
 plan:["Sort the work times from shortest to longest.","Before each job starts, add the elapsed time to total waiting. Then add that job’s duration to elapsed time.","Divide total waiting by the job count. Integer division discards any fractional part."],
 term:["Waiting time","The delay before a job starts. Its own work time is excluded."],
 trap:"Record waiting before adding the next duration. Adding it first gives the finishing time instead.",
 approaches:["Looking for the shortest remaining job each time takes O(n²) time. Sorting once gives the exact order immediately."],
 time:"O(n log n) on average for sorting, then O(n) to collect the waits.",space:"O(log n) typical sorting stack and two wide counters.",
 code:`static long solve(int[] a) {
    Arrays.sort(a);
    long elapsed = 0;
    long waiting = 0;
    for (int i = 0; i < a.length; i++) {
        waiting += elapsed; // Wait before this job.
        elapsed += a[i];
    }
    return waiting / a.length;
}`,
 tests:[[[[5,2,1]],1,"Sorted jobs wait 0, 1 and 3. Their average 4 ÷ 3 rounds down to 1."],[[[9]],0,"A single job starts immediately."]],
 limits:"Enter 1 to 9 durations from 1 to 99.",
 valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>x>=1&&x<=99),
 quiz:["When does the first job start?","At time 0","After its own duration","After the longest job","The printer is free when the jobs arrive."]
},{
 at:[9,5],
 task:"Each job is [ID, deadline, profit]. It takes one slot and earns profit only if finished by the deadline. Return [jobs finished, maximum profit].",
 story:["Express deliveries at dusk","Kit arranges parcels by deadline. Pip tentatively loads each one. When too many parcels must leave before the same deadline, Pip removes the least valuable one.","parcel","a","box"],
 plan:["Sort jobs by deadline using the middle entry of each row.","Add each profit to a min-heap, a collection with the smallest profit ready to remove.","If more jobs are held than slots by this deadline, remove the smallest profit. Earlier deadlines stay feasible and we lose as little as possible."],
 term:["Deadline","The last time slot when finishing still earns the reward."],
 trap:"One slot cannot finish two jobs. Check how many jobs are held after each insertion.",
 approaches:["Trying all job subsets grows exponentially. Sorting by profit and scanning backwards for a free slot can take O(n²) time. A min-heap replaces that search."],
 time:"O(n log n). Sorting and up to one insertion and removal per job each fit this bound.",space:"O(n). Both the merge helper and the heap may hold n entries.",
 code:`static int[] solve(int[][] a) {
    order(a, new int[a.length][], 0, a.length, 1); // Sort by deadline.
    PriorityQueue<Integer> kept = new PriorityQueue<>();
    int total = 0;
    for (int i = 0; i < a.length; i++) {
        kept.offer(a[i][2]);
        total += a[i][2];
        if (kept.size() > a[i][1]) {
            total -= kept.poll(); // Sacrifice the smallest profit.
        }
    }
    return new int[]{kept.size(), total};
}
${order}`,
 tests:[[[[[1,2,6],[2,1,3],[3,1,7]]],[2,13],"Choose job 3 for slot 1 and job 1 for slot 2."],[[[[1,1,9]]],[1,9],"One slot fits the only parcel."]],
 limits:"Use 1 to 7 rows [unique ID, deadline, profit]. Use IDs and profits from 1 to 99 and deadlines from 1 to the job count.",
 valid:([a])=>a.length>=1&&a.length<=7&&new Set(a.map(r=>r[0])).size===a.length&&a.every(r=>r.length===3&&r.every(x=>x>=1&&x<=99)&&r[1]<=a.length),
 quiz:["With three available jobs due by slot 2, which profit should we discard?","The smallest","The largest","The first one listed","Only two jobs fit and losing the smallest leaves the largest total."]
},{
 ...jobs,at:[9,6],
 task:"Choose the most meetings for one room. Pair each start with the end at the same index. A meeting must start strictly after the previous meeting ends.",
 story:["The clubhouse timetable","Kit lays out bookings by finish time. Pip accepts the first card that fits and locks the door until its end time has passed, leaving as much room as possible for later clubs.","booking","a","card"],
 plan:["Pair starts and finishes and sort the meetings by finish time.","Pick the earliest finish that starts after the last accepted finish.","Move the available time forward. This choice frees the room at least as early as any other legal choice."],
 term:["Interval","A start and end that describe a stretch of time."],
 trap:"Here touching times conflict. Starting at the previous end is too early.",
 approaches:["Checking every subset takes exponential time. Replacing a first choice by the earliest compatible finish never reduces the number of meetings that can follow."],
 code:`static int solve(int[] start, int[] end) {
    int[][] a = new int[start.length][];
    for (int i = 0; i < start.length; i++) {
        a[i] = new int[]{start[i], end[i]};
    }
    order(a, new int[a.length][], 0, a.length, 1);
    int last = -1; // Time 0 is available.
    int kept = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i][0] > last) {
            last = a[i][1];
            kept++;
        }
    }
    return kept;
}
${order}`,
 tests:[[[[0,1,4,7],[9,3,6,8]],3,"Meetings 1–3, 4–6 and 7–8 fit."],[[[1,2],[2,3]],1,"Both meetings include time 2."]],
 limits:"Use equally long rows of 1 to 7 starts and ends, each from 0 to 99. Every start must be earlier than its end.",
 valid:([a,b])=>a.length>=1&&a.length<=7&&a.length===b.length&&a.every((x,i)=>x>=0&&x<b[i]&&b[i]<=99),
 quiz:["Can a meeting start at 4 after another ends at 4?","No, both use time 4.","Yes, the room is free.","Only if the new one is short.","This problem treats touching endpoints as an overlap."]
},{
 ...jobs,at:[9,7],
 task:"Remove as few intervals as possible until the remaining ones do not overlap. Here two intervals may touch at one endpoint.",
 story:["Rolls of stage carpet","Kit wants to keep as many carpet strips as possible on a straight stage. Pip selects the strip ending soonest. The next strip can start right at its edge, without covering it.","strip","a","tile"],
 plan:["Sort intervals by increasing end time.","Keep the first one. Later keep a strip when its start is at least the last saved end. Earlier finishes leave space for more strips.","Subtract the maximum number kept from the total."],
 term:["Compatible","Two intervals that can both stay under the given overlap rule."],
 trap:"This problem allows touching. Requiring a strict gap removes too many intervals.",
 approaches:["Trying to remove every possible subset takes exponential time. Keeping the earliest legal finish maximizes the remaining space."],
 code:`static int solve(int[][] a) {
    order(a, new int[a.length][], 0, a.length, 1);
    int end = -1;
    int kept = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i][0] >= end) {
            end = a[i][1]; // Touching is allowed.
            kept++;
        }
    }
    return a.length - kept;
}
${order}`,
 tests:[[[[[1,5],[0,2],[2,4]]],1,"Remove [1, 5]. The other two meet only at 2."],[[[[0,1],[1,2]]],0,"No strip needs removal."]],
 limits:"Use 1 to 7 rows [start, end] with 0 ≤ start < end ≤ 99.",
 valid:([a])=>a.length>=1&&a.length<=7&&a.every(r=>r.length===2&&r[0]>=0&&r[0]<r[1]&&r[1]<=99),
 quiz:["If we keep 4 out of 7 intervals, how many are removed?","3","4","7","Every interval is either kept or removed."]
},{
 at:[9,8],
 task:"Insert one closed interval into a sorted list of disjoint closed intervals. Merge any ranges sharing a point and return the result in order.",
 story:["Extending the garden fence","Kit brings a new fence panel to a row of separated fences. Pip leaves panels ending before it alone, joins every panel it touches, then walks past the fences beyond it.","panel","a","house"],
 plan:["Copy earlier intervals whose ends are strictly before the new start.","While the next start fits inside the new end, stretch both ends to cover both ranges.","Save the combined interval once, then copy the remaining intervals unchanged."],
 term:["Closed interval","A range including both its start and end."],
 trap:"Check overlap against the growing end. A merged panel can extend the current range.",
 approaches:["Appending, sorting and merging again costs O(n log n) time. The input is already sorted, so three forward passes over separate parts suffice."],
 time:"O(n). Each original interval is visited once.",space:"O(n). A holding row of up to n + 1 intervals is trimmed to the used length.",
 code:`static int[][] solve(int[][] a, int[] extra) {
    int[][] out = new int[a.length + 1][];
    int i = 0;
    int used = 0;
    int left = extra[0];
    int right = extra[1];
    while (i < a.length && a[i][1] < left) {
        out[used++] = a[i++];
    }
    while (i < a.length && a[i][0] <= right) {
        left = Math.min(left, a[i][0]);
        right = Math.max(right, a[i][1]);
        i++;
    }
    out[used++] = new int[]{left, right}; // Save the joined fence.
    while (i < a.length) {
        out[used++] = a[i++];
    }
    return Arrays.copyOf(out, used);
}`,
 tests:[[[[[1,3],[5,7],[9,11]],[3,6]],[[1,7],[9,11]],"The new panel touches the first and overlaps the second."],[[[],[2,4]],[[2,4]],"An empty garden gets just the new panel."]],
 limits:"Use 0 to 8 disjoint sorted ranges and one new range, each [start, end] with 0 ≤ start < end ≤ 99. Use [] for no old ranges.",
 valid:([a,b])=>a.length<=8&&[...a,b].every(r=>r.length===2&&r[0]>=0&&r[0]<r[1]&&r[1]<=99)&&a.every((r,i)=>!i||a[i-1][1]<r[0]),
 quiz:["Does [1, 3] join [3, 5] here?","Yes, they share 3.","No, they only touch.","Only if another interval arrives.","Both intervals include their endpoints."]
}];
