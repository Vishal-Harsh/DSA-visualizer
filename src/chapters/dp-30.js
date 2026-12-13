'use strict';
const increasing={
  limits:"Use 1 to 10 numbers from −99 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(v=>Math.abs(v)<=99),
  term:["Subsequence","Keep selected items in the original order. Skipping items is allowed."],
  time:"O(n log(n + 1)) because each of n values uses a binary search among at most n possible lengths."
};
module.exports=[
{
  ...increasing,at:[16,30],task:"Find how many values can be kept in strictly increasing order. You may skip positions, but cannot rearrange them.",
  story:["Build a taller staircase","Kit keeps a sample last stair for every possible staircase length. Replace the first stair at least as tall as the next sample. A shorter ending leaves room for more climbs.","stair","a","stair"],
  plan:["Keep the smallest possible ending value for each length achieved.","For each number, find the first ending at least as large by halving the sorted endings. Replace it with the new value.","If all endings were smaller, start a longer length. The number of endings is the answer."],
  trap:"Equal heights cannot extend a strict climb. Replace the equal ending in its existing slot.",
  approaches:["Trying every subsequence takes up to O(n × 2ⁿ) time. Checking earlier smaller values for each endpoint cuts time to O(n²) with O(n) storage. Searching the sorted endings skips those repeated scans."],
  space:"O(n) for the smallest ending at each possible length.",
  code:`static int solve(int[] a) {
    int[] tail = new int[a.length];
    int size = 0;
    for (int i = 0; i < a.length; i++) {
        int low = 0;
        int high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (tail[mid] < a[i]) {
                low = mid + 1;
            } else {
                high = mid;
            }
        }
        tail[low] = a[i]; // Smallest ending for length low + 1.
        if (low == size) {
            size++; // A new length is possible.
        }
    }
    return size;
}`,
  tests:[[[[5,2,8,3,6,7]],4,"Keep 2, 3, 6, 7."],[[[4,4,4]],1,"No two values strictly increase."]],
  quiz:["Why prefer a smaller ending for the same length?","More later values may extend it","It uses fewer items","Equal items now extend it","Any value above the old ending also beats the new smaller ending."]
},
{
  ...increasing,at:[16,31],task:"Return an actual longest strictly increasing subsequence. If several work, take the one with the earliest indexes at the first differing choice.",
  story:["The earliest boarding line","Kit wants the longest group of passengers with climbing ticket numbers. Walk backwards to mark how many can still board from each passenger, then walk forwards taking the earliest passenger who can finish the group.","passenger","a","ticket"],
  plan:["Read the row backwards and change each sign. A forward climb now looks like a climb in this reversed view.","Use sorted smallest endings to record the longest climb starting at each original position. Store this length in dp.","Walk forwards. Take the earliest value above the last chosen value whose remaining length is sufficient. This keeps the earliest possible indexes."],
  trap:"Choosing the smallest value can skip an earlier valid index. The tie is decided by positions.",
  approaches:["Trying every selection costs up to O(n × 2ⁿ) time and O(n) space. Scanning later values for each starting length costs O(n²) time and O(n) space. Binary search speeds up these length checks."],
  space:"O(n) for the length table, ending values and answer.",
  code:`static int[] solve(int[] a) {
    int[] dp = new int[a.length];
    int[] tail = new int[a.length];
    int size = 0;
    for (int i = a.length - 1; i >= 0; i--) {
        int value = -a[i]; // Reverse the comparison direction.
        int low = 0;
        int high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (tail[mid] < value) {
                low = mid + 1;
            } else {
                high = mid;
            }
        }
        tail[low] = value;
        dp[i] = low + 1; // Longest climb starting here.
        size = Math.max(size, dp[i]);
    }
    int[] answer = new int[size];
    int used = 0;
    for (int i = 0; i < a.length && used < size; i++) {
        boolean larger = used == 0 || a[i] > answer[used - 1];
        if (larger && dp[i] >= size - used) {
            answer[used] = a[i]; // Earliest legal choice.
            used++;
        }
    }
    return answer;
}`,
  tests:[[[[3,1,5,2,7]],[3,5,7],"The climb beginning with 3 starts earlier than one beginning with 1."],[[[9,6,4]],[9],"Every longest climb uses one item, so keep the first."]],
  quiz:["For [2,1,3], which climb wins the tie?","[2,3]","[1,3]","[1,2,3]","The 2 comes earlier than 1 and still allows a length of two."]
},
{
  at:[16,32],task:"Choose the largest group of positive numbers where, in every pair, one divides the other exactly. Return any valid largest group.",
  story:["The nesting gift boxes","Kit sorts box sizes. A larger box can join a tower if it holds a whole number of the previous size. Leave a ribbon pointing to the last box of the best shorter tower.","box","a","box"],
  plan:["Sort the sizes. Each box begins a tower of length one.","For each larger box inspect earlier sizes. If an earlier size divides this one, try extending its tower and save the previous index on improvement.","Walk backwards through the saved indexes from the longest tower and fill the answer from the end."],
  term:["Divisibility","A divides B if dividing B by A leaves remainder zero."],
  trap:"A smaller number alone is insufficient. Require the remainder to be zero before extending.",
  approaches:["Checking every pair of every subset takes up to O(n² × 2ⁿ) time and O(n) space. Divisibility passes through a chain, so checking its final member suffices after sorting."],
  time:"O(n²) because each size checks all earlier sizes after sorting.",space:"O(n) for lengths, links and the returned group.",
  code:`static int[] solve(int[] a) {
    Arrays.sort(a);
    int[] dp = new int[a.length];
    int[] prev = new int[a.length];
    int best = 0;
    for (int i = 0; i < a.length; i++) {
        dp[i] = 1;
        prev[i] = -1;
        for (int j = 0; j < i; j++) {
            if (a[i] % a[j] == 0 && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
                prev[i] = j; // Remember the smaller box.
            }
        }
        if (dp[i] > dp[best]) {
            best = i;
        }
    }
    int[] answer = new int[dp[best]];
    for (int i = answer.length - 1; i >= 0; i--) {
        answer[i] = a[best];
        best = prev[best]; // Follow the ribbon.
    }
    return answer;
}`,
  tests:[[[[8,3,2,4]],[2,4,8],"2 divides 4, and 4 divides 8. Thus 2 also divides 8."],[[[5,7]],[5],"No pair fits, so one box is a largest group."]],
  limits:"Use 1 to 10 positive numbers up to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(v=>v>=1&&v<=99),
  quiz:["If 3 divides 6 and 6 divides 24, does 3 divide 24?","Yes","No","Only after adding 1","24 is four groups of 6 and each 6 is two groups of 3."]
}];
