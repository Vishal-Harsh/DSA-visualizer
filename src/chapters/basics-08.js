'use strict';

module.exports = [
  {
    at:[0,79],diagram:"Array and calls",
    task:"Use recursion to return an integer array in reverse order. Each value must appear as many times as before.",
    story:["The train turns around","Kit exchanges the first carriage with the last, then asks Pip to exchange the next pair. Carriage numbers can repeat, so they use positions to guide each move.","carriage","nums","train"],
    plan:["Give a helper the array and a left position, starting at zero. Its mirror position is the final index minus left.","Stop when the two positions meet or cross. Otherwise save the left value and exchange the pair.","Ask the next call to handle the next left position. The solved outside pairs stay untouched."],
    trap:"The mirror of index zero is length − 1. Forgetting the minus one reaches beyond the train.",
    term:["Mirror index","The position equally far from the opposite end. For index i in length n it is n − 1 − i."],
    approaches:["Copying values in reverse order needs an additional array of n cells. Recursive swaps reuse the input but keep waiting calls. The same swaps in a loop use O(1) extra space."],
    time:"O(n) because each pair needs one exchange and there are at most n/2 pairs.",
    space:"O(n) because the call stack can hold about n/2 waiting calls.",
    code:`static int[] solve(int[] nums) {
    turn(nums, 0); // Begin at the front of the train.
    return nums;
}
static void turn(int[] nums, int left) {
    int right = nums.length - 1 - left; // Find the opposite carriage.
    if (left >= right) {
        return; // Nothing remains to exchange.
    }
    int saved = nums[left];
    nums[left] = nums[right];
    nums[right] = saved;
    turn(nums, left + 1); // Move one place towards the middle.
}`,
    tests:[[[[4,7,2,9]],[9,2,7,4],"Exchange 4 with 9, then 7 with 2."],[[[8]],[8],"A single carriage is its own mirror."],[[[5,5,2]],[2,5,5],"Both copies of 5 remain in the returned array."]],
    limits:"Use 1 to 10 integers from 1 to 100.",
    valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=100),
    quiz:["Which index mirrors index 2 in a train of length 8?","5","6","4","The last index is 7. Subtract 2 to get 5."]
  },
  {
    at:[0,80],diagram:"Neighbours and calls",
    task:"Check recursively whether the array is in non-decreasing order. Consecutive values may be equal.",
    story:["The level hiking path","Kit walks along height markers. Every next step must stay level or climb. Pip passes the inspection to the next marker until someone spots a downhill step.","marker","nums","stair"],
    plan:["Begin at position zero. If this is already the last position, no more pairs can fail.","Compare this number with its next neighbour. Return false when the next one is smaller.","Otherwise ask the next position to check the remaining path. A chain of successful neighbour checks proves the whole array is ordered."],
    trap:"Reject only a strict drop. Rejecting equal neighbours would fail a perfectly level trail.",
    term:["Non-decreasing","Moving right never gives a smaller value. Equal values are allowed."],
    approaches:["Comparing every earlier value with every later one takes O(n²) time. Adjacent pairs suffice because order carries through the chain. A loop could make those same checks with constant extra memory."],
    time:"O(n) because a sorted input needs all n − 1 neighbour comparisons.",
    space:"O(n) because each successful comparison can leave one call waiting.",
    code:`static boolean solve(int[] nums) {
    return climb(nums, 0);
}
static boolean climb(int[] nums, int i) {
    if (i == nums.length - 1) {
        return true; // The final marker has no next neighbour.
    }
    if (nums[i] > nums[i + 1]) {
        return false; // A downhill step breaks the rule.
    }
    return climb(nums, i + 1); // Check the next step.
}`,
    tests:[[[[1,3,3,7]],true,"The two equal 3s form a level step."],[[[2,5,4,6]],false,"Five drops to four. Later climbs cannot undo the drop."],[[[9]],true,"No pair can be out of order."]],
    limits:"Use 1 to 9 integers from 1 to 100.",
    valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>x>=1&&x<=100),
    quiz:["Which pair shows a broken rule?","6 followed by 5","6 followed by 6","5 followed by 6","Only the drop from 6 to 5 breaks non-decreasing order."]
  },
  {
    at:[0,81],diagram:"Digit sums and calls",
    task:"Repeatedly add the decimal digits of a non-negative integer until only one digit remains. Return that final digit.",
    story:["The shrinking combination lock","Kit reads the digits on a lock from right to left and adds their values. Pip replaces the combination with the sum. They repeat until one digit opens the lock.","digit","num","key"],
    plan:["If the number is below 10, its one digit is already the answer.","Use % 10 to take the last digit, then divide by 10 to remove it. Repeat while there are digits to process.","Pass the full sum to the next call. For a number with at least two digits, its digit sum is smaller, so the process reaches one digit."],
    trap:"The first sum may still have two digits. For example, 99 gives 18, then 9.",
    term:["Digital root","The single digit obtained after adding the digits repeatedly."],
    approaches:["This recursive version follows the actual rounds. A loop uses constant extra space. For a direct O(1) shortcut return zero for zero, otherwise 1 + (num − 1) % 9. Each power of ten leaves remainder 1 after division by 9, so adding digits keeps that remainder."],
    time:"O(d) for d initial digits. The first pass reads them all and the next sum is at most 9d, with far fewer digits for long inputs.",
    space:"O(r) for r rounds of calls. Each call keeps only its number and running sum.",
    code:`static int solve(int num) {
    if (num < 10) {
        return num; // One digit opens the lock.
    }
    int sum = 0;
    while (num > 0) {
        int digit = num % 10; // Read the rightmost digit.
        sum += digit;
        num /= 10; // Remove the digit just read.
    }
    return solve(sum); // Test the new combination.
}`,
    tests:[[[789],6,"Seven plus eight plus nine gives 24. Two plus four gives 6."],[[0],0,"Zero is already a single digit."],[[999],9,"The first sum is 27. Its digits add to 9."]],
    limits:"Choose a whole number from 0 to 999999.",
    valid:([n])=>n>=0&&n<=999999,
    quiz:["Which input needs another round after the first sum?","58","40","101","Five plus eight gives 13. One more round gives 4."]
  },
  {
    at:[0,82],diagram:"Calls and saved answers",
    task:"Find the Fibonacci number at index n. Start at index zero with 0, then 1. Every later number is the sum of its two immediate predecessors.",
    story:["The echoing stairwell","Kit climbs to a numbered landing and asks the two earlier landings for their counts. Pip writes each finished count on a sign so that returning visitors can read it without climbing again.","landing","memo","stair"],
    plan:["Start a table of saved answers. Return 0 at index zero and 1 at index one.","For any later index, a positive saved value means its work is already done. Read it immediately.","If the slot is empty, ask for the two previous values, add them and write the result into that slot before returning."],
    trap:"Zero is a real Fibonacci value. Handle index zero before using zero to mean an empty slot for larger indices.",
    term:["Memoization","Saving the result of a smaller problem so a later call can reuse it."],
    approaches:["Calling both predecessors afresh repeats work and grows exponentially. A saved table lets each index finish once. A loop holding only the two latest numbers also takes linear time and reduces extra memory to O(1)."],
    time:"O(n) because each index is computed once. Repeated visits only read its saved result.",
    space:"O(n) for the saved answers and the deepest chain of waiting calls.",
    code:`static int solve(int n) {
    int[] memo = new int[n + 1]; // One slot for each index including zero.
    return fib(n, memo);
}
static int fib(int n, int[] memo) {
    if (n < 2) {
        return n; // The first two answers are known.
    }
    if (memo[n] != 0) {
        return memo[n]; // Reuse an earlier calculation.
    }
    int previous = fib(n - 1, memo);
    int before = fib(n - 2, memo);
    memo[n] = previous + before; // Save before returning.
    return memo[n];
}`,
    tests:[[[5],5,"Index 4 gives 3 and index 3 gives 2. The second call for index 3 reuses its saved answer."],[[0],0,"Index zero is the first base case."],[[1],1,"Index one is the second base case."],[[6],8,"The two previous values are 5 and 3."]],
    limits:"Choose an index from 0 to 8 to see all the calls.",
    valid:([n])=>n>=0&&n<=8,
    quiz:["What should happen when fib(3) finds a saved answer of 2?","Return 2 immediately","Start both smaller calls again","Erase the table","The result for this index cannot change. Reading it avoids repeated calls."]
  }
];
