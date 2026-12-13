'use strict';
module.exports=[{
 at:[9,0],
 task:"Each student needs a cookie at least as large as their request. Give each student at most one cookie and use each cookie once. Maximize the number served.",
 story:["The school bake sale","Kit lines up students by appetite. Pip offers the smallest remaining cookie to the least hungry student. A tiny cookie that cannot satisfy even that request is set aside.","cookie","cookie","cake"],
 plan:["Sort requests and cookies from small to large.","Check each cookie against the smallest unmet request. If it fits, count the student and advance to the next request.","Otherwise skip this cookie. All later students need at least as much."],
 term:["Greedy choice","Taking a safe local choice now. Here using the smallest fitting cookie saves larger cookies for others."],
 trap:"A cookie of exactly the requested size works. Use greater than or equal to.",
 approaches:["Trying every assignment can grow factorially. Giving the smallest fitting cookie to the smallest request never prevents a larger cookie from serving another student."],
 time:"O(n log n + m log m) on average to sort n students and m cookies, followed by a linear scan.",
 space:"O(log n + log m) typical sorting stack. The scan needs two positions.",
 code:`static int solve(int[] need, int[] cookie) {
    Arrays.sort(need);
    Arrays.sort(cookie);
    int served = 0;
    for (int i = 0; i < cookie.length && served < need.length; i++) {
        if (cookie[i] >= need[served]) {
            served++; // Use this cookie once.
        }
    }
    return served;
}`,
 tests:[[[[5,1,3],[2,4]],2,"Sizes 2 and 4 serve requests 1 and 3."],[[[1],[]],0,"An empty tray serves nobody."]],
 limits:"Use 1 to 8 requests and 0 to 8 cookies, each from 1 to 99. Use [] for an empty tray.",
 valid:([a,b])=>a.length>=1&&a.length<=8&&b.length<=8&&[...a,...b].every(x=>x>=1&&x<=99),
 quiz:["Why skip a cookie smaller than the next request?","No remaining student can use it.","It serves two students.","It can be split.","The requests are sorted. Every later one is at least as large."]
},{
 at:[9,1],
 task:"Each lemonade costs 5. Customers pay in order using 5, 10 or 20. Starting with an empty till, can you always give exact change immediately?",
 story:["Kit’s lemonade stand","Kit collects bills at the counter. Pip saves small notes by giving back a ten and a five for a twenty whenever possible. The next customer may need that spare five.","bill","bills","coin"],
 plan:["Count the fives and tens available. A five needs no change.","A ten needs a five. For a twenty use one ten and one five if possible, otherwise three fives.","Stop with false when the required change cannot be made. Finishing the queue means success."],
 term:["Change","Money returned to a customer beyond the price paid."],
 trap:"Do not sort the bills. A later customer cannot help an earlier one pay.",
 approaches:["Trying both ways of changing every twenty branches repeatedly. A ten can only help with fifteen in change, whereas two fives can cover a wider range of future needs."],
 time:"O(n). Each payment takes a few checks.",space:"O(1). Only two bill counts matter.",
 code:`static boolean solve(int[] bills) {
    int five = 0;
    int ten = 0;
    for (int i = 0; i < bills.length; i++) {
        if (bills[i] == 5) {
            five++;
        } else if (bills[i] == 10) {
            five--;
            ten++;
        } else if (ten > 0) {
            ten--;
            five--; // Give 15 using two bills.
        } else {
            five -= 3;
        }
        if (five < 0) {
            return false; // Insufficient change.
        }
    }
    return true;
}`,
 tests:[[[[5,5,5,5,10,20,10]],true,"Giving 10 and 5 for the 20 leaves fives for the next customer."],[[[10,5]],false,"The first customer needs change before a five arrives."]],
 limits:"Use 1 to 12 bills, each 5, 10 or 20.",
 valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>[5,10,20].includes(x)),
 quiz:["Can a saved twenty help with change here?","No, change is at most 15.","Yes, for every ten.","Yes, for a five.","The largest bill is 20 and every customer spends 5."]
},{
 at:[9,2],
 task:"Pack items up to a weight limit for the greatest value. Pieces of items are allowed and give proportional value. Round the value to six decimal places. Trailing zeros are hidden in the numeric result.",
 story:["A bag of precious spices","Kit weighs spices and labels each jar with its value per gram. Pip pours the richest spices first. When space runs low, Kit pours only the fraction that fits.","spice jar","value","jar"],
 plan:["Order the jars by value per unit weight, highest first. Compare two rates by multiplying each value by the other weight.","Take all of the next jar or just enough weight to fill the space. Add value in the same proportion.","Stop when the bag fills or no jars remain. Round at the end."],
 term:["Unit rate","Value divided by weight, the reward from taking one unit."],
 trap:"Taking the highest total value first may waste weight. Fractions make the reward per gram the deciding factor.",
 approaches:["Repeatedly searching for the next richest jar takes O(n²) time. Sorting once saves repeated searches. The helper splits the jar numbers and merges them by unit rate."],
 time:"O(n log n). Sorting halves takes logarithmically many levels with linear work per level, followed by one scan.",
 space:"O(n). The order and temporary rows each hold n positions.",
 code:`static double solve(int[] value, int[] weight, int capacity) {
    int n = value.length;
    int[] order = new int[n];
    for (int i = 0; i < n; i++) {
        order[i] = i; // Keep each value paired with its weight.
    }
    sort(order, new int[n], value, weight, 0, n);
    double total = 0;
    for (int i = 0; i < n && capacity > 0; i++) {
        int jar = order[i];
        int take = Math.min(capacity, weight[jar]);
        total += (double) value[jar] * take / weight[jar];
        capacity -= take;
    }
    return Math.floor(total * 1000000 + 0.5) / 1000000;
}
static void sort(int[] a, int[] tmp, int[] v, int[] w, int lo, int hi) {
    if (hi - lo < 2) {
        return;
    }
    int mid = (lo + hi) / 2;
    sort(a, tmp, v, w, lo, mid);
    sort(a, tmp, v, w, mid, hi);
    int i = lo;
    int j = mid;
    for (int k = lo; k < hi; k++) {
        if (j == hi || (i < mid && v[a[i]] * w[a[j]] >= v[a[j]] * w[a[i]])) {
            tmp[k] = a[i++]; // Left jar pays at least as much per gram.
        } else {
            tmp[k] = a[j++];
        }
    }
    for (int k = lo; k < hi; k++) {
        a[k] = tmp[k];
    }
}`,
 tests:[[[[8,15],[2,5],4],14,"Take the whole first jar and two fifths of the second."],[[[2],[3],1],0.666667,"One third of 2 rounds up in the sixth place."]],
 limits:"Enter equally long value and weight rows of 1 to 7 entries. Use numbers and capacity from 1 to 99.",
 valid:([a,b,k])=>a.length>=1&&a.length<=7&&a.length===b.length&&[...a,...b,k].every(x=>x>=1&&x<=99),
 quiz:["Which item pays more per gram?","Value 9 and weight 3","Value 12 and weight 6","Value 4 and weight 4","The three rates are 3, 2 and 1 respectively."]
},{
 at:[9,3],
 task:"Start at position 0. Each value gives the farthest distance you can jump forward from that position. Can you reach the last position?",
 story:["The stepping-stone crossing","Kit visits reachable stones while Pip plants a flag at the farthest place any jump can land. A stone beyond that flag cannot help them cross.","stone","a","island"],
 plan:["Initially only the first stone is known to be reachable.","Visit each reachable position. Extend the farthest landing to the larger of the old reach and position plus jump.","If the last position is covered return true. A gap beyond reach ends the search."],
 term:["Reach","The farthest position we can land on using jumps from the stones checked so far."],
 trap:"A zero stops only jumps from that stone. An earlier longer jump can carry you past it.",
 approaches:["Trying every jump sequence may branch exponentially. Keeping a yes or no value for each landing uses O(n) space. All distances up to a jump limit are allowed, so one farthest position suffices."],
 time:"O(n). Each reachable position is visited once.",space:"O(1). Only the current and farthest positions are stored.",
 code:`static boolean solve(int[] a) {
    int far = 0;
    for (int i = 0; i < a.length; i++) {
        if (i > far) {
            return false; // This stone is out of reach.
        }
        far = Math.max(far, i + a[i]);
        if (far >= a.length - 1) {
            return true;
        }
    }
    return false;
}`,
 tests:[[[[2,0,2,0,1]],true,"Jump from 0 to 2 and then to 4."],[[[1,0,4]],false,"Stone 1 offers no way to reach 2."],[[[0]],true,"The first stone is already the destination."]],
 limits:"Enter 1 to 12 jump limits from 0 to 12.",
 valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>x>=0&&x<=12),
 quiz:["Can [2, 0, 0] reach the end?","Yes, jump directly to index 2.","No, the second stone is zero.","No, the last number must be positive.","You only need to land on the last stone."]
}];
