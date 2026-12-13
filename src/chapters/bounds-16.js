'use strict';
const fixed={space:"O(1) extra space because we keep just a few totals and markers."};
module.exports=[
{
  ...fixed,at:[4,16],task:"Rose i opens on day a[i]. Find the earliest day to tie at least m bouquets, each from k neighbouring open roses. Each rose can be used once. Return −1 if impossible.",
  story:["Opening day at Rose Lane","Kit walks along the rose bed on a trial day. A closed bud breaks the chain. Each time k open roses stand together, Kit ties them with a ribbon and starts a fresh bunch.","rose","a","flower"],
  plan:["Reject the order if it needs more roses than exist. The latest flowering day works for every possible order.","Try a middle day. Walk the bed, tying a bunch as soon as k neighbours are ready. This leaves every later flower available.","If enough bunches are ready, try earlier days. Otherwise try later ones. Roses that bloom stay open."],
  trap:"Clear the count after tying a bunch. Otherwise the same rose can enter two bouquets.",
  term:["Adjacent","Next to one another, with no gap between."],
  approaches:["Trying every day through the last day D takes O(n × D) time and O(1) space for n roses.","Sorting the days and checking only those dates reduces the trials to n, but a full walk per trial still takes O(n²) time and storing the dates takes O(n) space. Keep the original order when checking."],
  time:"O(n × log(D + 1)) because we check all n roses for each halving of the D possible days.",
  code:`static int solve(int[] a, int m, int k) {
    if ((long) m * k > a.length) {
        return -1; // Too few flowers even after every bud opens.
    }
    int low = 1;
    int high = 1;
    for (int i = 0; i < a.length; i++) {
        high = Math.max(high, a[i]);
    }
    while (low < high) {
        int day = low + (high - low) / 2;
        int bunches = 0;
        int run = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] <= day) {
                run++; // Add this open rose.
                if (run == k) {
                    bunches++;
                    run = 0; // Tie and set aside.
                }
            } else {
                run = 0; // A closed bud breaks the group.
            }
        }
        if (bunches >= m) {
            high = day;
        } else {
            low = day + 1;
        }
    }
    return low;
}`,
  tests:[[[[1,6,2,4,3],2,2],6,"On day 4 the last three roses make only one pair. Day 6 gives two pairs."],[[[1,2,3],2,2],-1,"Four roses are needed but only three exist."],[[[4,2,5],1,1],2,"The first open rose is enough."]],
  limits:"Use 1 to 10 opening days from 1 to 99. Ask for 1 to 10 bunches with 1 to the total number of roses per bunch.",
  valid:([a,m,k])=>a.length>=1&&a.length<=10&&a.every(v=>v>=1&&v<=99)&&m>=1&&m<=10&&k>=1&&k<=a.length,
  quiz:["On day 2, how many pairs can [1,5,2] supply?","0","1","2","The middle rose is closed. The two open roses are separated."]
},
{
  ...fixed,at:[4,17],task:"A ship makes one trip each day. Load whole packages in their given order. Find the smallest weight limit that ships everything in at most days trips.",
  story:["The island ferry deadline","Kit loads parcels onto a ferry in belt order. If the next parcel would sink the load past the limit, Pip sends the ferry away. Place that parcel first on the next trip.","parcel","a","box"],
  plan:["The ship must hold the heaviest parcel. A ship that holds the sum of all weights can finish in one day.","Test a middle capacity. Fill each trip as much as possible in order. Ending a trip earlier cannot let us ship more parcels by today.","Keep a working capacity and search lower. If too many trips are needed, increase the capacity."],
  trap:"Never sort the packages. A light parcel later in the line cannot fill a gap ahead of a heavier one.",
  term:["Capacity","The largest total weight allowed on one trip."],
  approaches:["Trying every whole capacity from the heaviest parcel to the total S takes up to O(n × S) time and O(1) space. A larger ship can always repeat the trips of a smaller one, so all smaller failing capacities can be skipped."],
  time:"O(n × log(S + 1)) because each check reads n parcels and halves a range no larger than the total weight S.",
  code:`static int solve(int[] a, int days) {
    int low = 0;
    int high = 0;
    for (int i = 0; i < a.length; i++) {
        low = Math.max(low, a[i]); // Heaviest parcel.
        high += a[i]; // Weight of all parcels.
    }
    while (low < high) {
        int capacity = low + (high - low) / 2;
        int trips = 1;
        int load = 0;
        for (int i = 0; i < a.length; i++) {
            if (load + a[i] > capacity) {
                trips++; // Send the current ferry.
                load = 0;
            }
            load += a[i]; // Keep this parcel in order.
        }
        if (trips <= days) {
            high = capacity;
        } else {
            low = capacity + 1;
        }
    }
    return low;
}`,
  tests:[[[[4,2,5,1],2],6,"Each trip carries 6. A smaller limit needs more trips."],[[[2,3,4],1],9,"One day means one load."],[[[1,7,2],3],7,"One parcel per day only requires carrying the heaviest."]],
  limits:"Use 1 to 10 weights from 1 to 99. Use 1 day up to the number of packages.",
  valid:([a,d])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=99)&&d>=1&&d<=a.length,
  quiz:["If load plus the next weight equals the capacity, what happens?","Load it today","Wait until tomorrow","Discard the parcel","The stated maximum is allowed."]
},
{
  ...fixed,at:[4,18],task:"Given strictly increasing positive numbers, find the kth missing positive integer. Start counting missing numbers at 1, even before the first entry.",
  story:["The lost stair numbers","Some labels fell off a staircase. Kit reads the middle surviving label and compares it with the number of labels seen so far. How many empty spots are behind that label?","label","a","stair"],
  plan:["There should be a[mid] labels through that stair. Only mid + 1 labels remain there. Subtract to count gaps.","Find the first position with at least k gaps. A smaller count means we need a later position.","Exactly low surviving labels lie before the answer. Add these to k to recover the stair number."],
  trap:"Index 0 holds the first label. Subtract mid + 1 to include it in the number of labels seen.",
  term:["Strictly increasing","Each number is larger than the number before it. No two are equal."],
  approaches:["Walking through the positive numbers until k gaps appear takes O(n + k) time and O(1) space.","Starting at k and moving the answer up once for each surviving label at or below it costs O(n) time with O(1) space. Using the gap count at the middle also skips groups of surviving labels."],
  time:"O(log n) because a single subtraction can rule out half of the n surviving labels.",
  code:`static int solve(int[] a, int k) {
    int low = 0;
    int high = a.length; // The answer may come after all labels.
    while (low < high) {
        int mid = low + (high - low) / 2;
        int missing = a[mid] - (mid + 1); // Expected minus present.
        if (missing < k) {
            low = mid + 1; // More gaps are needed.
        } else {
            high = mid; // We have reached the right gap or passed it.
        }
    }
    return low + k; // Present labels plus missing labels.
}`,
  tests:[[[[2,4,6,10],4],7,"The missing labels begin 1, 3, 5, 7."],[[[6],2],2,"The first two gaps come before the only label."],[[[1,2,3],2],5,"Both missing stairs are beyond the last label."]],
  limits:"Use 1 to 10 strictly increasing values from 1 to 99. Use k from 1 to 99.",
  valid:([a,k])=>a.length>=1&&a.length<=10&&a.every((x,i)=>x>=1&&x<=99&&(!i||a[i-1]<x))&&k>=1&&k<=99,
  quiz:["If index 2 holds label 8, how many labels are missing through 8?","5","6","2","Of the first eight labels, only the three at indexes 0, 1 and 2 remain."]
},
{
  ...fixed,at:[4,19],task:"Painters work at once. Each takes b time units per unit of board length and can paint only a consecutive run of whole boards. Given p painters, minimise finishing time and return its remainder after division by 10000003.",
  story:["Paint the festival fence","Kit sweeps along a fence with a tin of paint that covers a trial length. Pass the brush to a fresh painter if the next whole board would use too much. Pip times the longest job.","board","a","tile"],
  plan:["The longest board is the smallest possible length limit. The total length is always enough.","Try a middle limit. Give each painter as many neighbouring boards as fit. This uses the fewest painters for that limit.","If p painters suffice, search smaller limits. Otherwise increase the limit. Multiply the smallest working length by b and take the required remainder."],
  trap:"Taking the remainder before the search finishes can make a very long job look short. Use long for totals, then reduce only the final time.",
  term:["Modulo","The remainder after whole-number division. In Java, 17 % 5 gives 2."],
  approaches:["Trying every cut between adjacent boards takes up to O(n × 2ⁿ) time and O(n) space for n boards.","Checking each whole length up to total S uses O(n × S) time and O(1) space. A working length also works with more paint, so the search can skip half of the choices."],
  time:"O(n × log(S + 1)) because each halving of the total length range S needs one walk over n boards.",
  code:`static int solve(int p, int b, int[] a) {
    long low = 0;
    long high = 0;
    for (int i = 0; i < a.length; i++) {
        low = Math.max(low, a[i]); // One whole board must fit.
        high += a[i];
    }
    while (low < high) {
        long limit = low + (high - low) / 2;
        long length = 0;
        int used = 1;
        for (int i = 0; i < a.length; i++) {
            if (length + a[i] > limit) {
                used++; // Start a new painter at the next board.
                length = 0;
            }
            length += a[i];
        }
        if (used <= p) {
            high = limit;
        } else {
            low = limit + 1;
        }
    }
    long time = low * b; // Only the longest job sets the finish time.
    return (int) (time % 10000003);
}`,
  tests:[[[2,3,[4,5,8]],27,"One painter covers 9 units and the other 8. The longer job takes 27."],[[4,2,[5,1]],10,"Extra painters can rest. The board of length 5 must remain whole."],[[1,1000000,[6,7]],2999997,"13 million leaves remainder 2999997 after division by 10000003."]],
  limits:"Use 1 to 10 painters, time b from 1 to 1000000 and 1 to 10 whole board lengths from 1 to 99.",
  valid:([p,b,a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=99)&&p>=1&&p<=10&&b>=1&&b<=1000000,
  quiz:["What controls the finishing time?","The largest assigned length","The shortest board","The number of unused painters","The painters work together, so everyone finishes when the longest job is done."]
},
{
  at:[4,20],task:"Put k cows into different stalls. Each stall has a position on a line. Make the closest pair as far apart as possible and return that distance.",
  story:["Quiet corners at the fair","Kit lines up the stalls, settles the first cow on the left and walks a trial distance before choosing the next free stall. Can every cow get enough quiet space?","stall","a","house"],
  plan:["Sort stall positions and try a gap from zero to the distance between the outer stalls.","Use the leftmost stall. For each next cow, choose the earliest stall far enough away. This leaves the most room for later cows.","If at least k cows fit, try a bigger gap. If too few fit, shrink the gap. Return the largest successful gap."],
  trap:"Subtract the last chosen stall’s position from the new position. Indexes tell you only how many stalls you passed.",
  term:["Minimum distance","The smallest gap between occupied stalls. Checking neighbours is enough after sorting."],
  approaches:["Try every selection of k stalls. Checking all subsets costs up to O(n × 2ⁿ) time and O(n) space.","After sorting, walking once for each gap from 0 through span D costs O(n × (D + 1)) time plus sorting. Every smaller gap works if this one works, so we can jump between trials."],
  time:"O(n log n + n × log(D + 2)) for sorting n stalls and then scanning them at each halving of the distance range 0 through D.",
  space:"The placement test uses O(1) extra space. Java’s array sort may also use temporary storage, up to O(n) depending on its implementation.",
  code:`static int solve(int[] a, int k) {
    Arrays.sort(a); // Walk from left to right.
    int low = 0;
    int high = a[a.length - 1] - a[0];
    while (low <= high) {
        int gap = low + (high - low) / 2;
        int last = a[0]; // First cow in the leftmost stall.
        int cows = 1;
        for (int i = 1; i < a.length; i++) {
            if (a[i] - last >= gap) {
                last = a[i]; // Choose the earliest suitable stall.
                cows++;
            }
        }
        if (cows >= k) {
            low = gap + 1; // Try to give them more room.
        } else {
            high = gap - 1;
        }
    }
    return high; // Last gap that worked.
}`,
  tests:[[[[8,1,5,3,9],3],4,"Positions 1, 5 and 9 give both gaps of 4."],[[[6,2],2],4,"Use the only two stalls."],[[[0,4,5],3],1,"All stalls must be used, so the smallest gap is 1."]],
  limits:"Use 2 to 10 stall positions from 0 to 99. Use at least 2 cows and at most one per stall.",
  valid:([a,k])=>a.length>=2&&a.length<=10&&a.every(x=>x>=0&&x<=99)&&k>=2&&k<=a.length,
  quiz:["Why choose the earliest suitable stall?","It leaves the most room on the right","It makes the current gap largest","It avoids sorting","Moving a cow farther right cannot create more space for the remaining cows."]
}];
