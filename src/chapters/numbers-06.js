'use strict';

module.exports = [
  {
    at:[8,10],
    task:"Two distinct integers occur just once each. Every other number appears twice. Return the two single numbers in increasing order.",
    story:["The two lost keys","Kit holds all the keys up to the light. Pip finds a notch where the two lonely keys differ. A gate sorts them into two trays, and each tray cancels identical keys.","key","nums","key"],
    plan:["XOR every number. Matching pairs cancel, leaving the XOR of the two single numbers. Its 1 bits show where those two differ.","Take mixed & -mixed to isolate its lowest 1. In Java, negation flips bits and adds 1, so only the lowest original 1 survives this AND.","Use the chosen bit to split the keys. Equal keys always land together and cancel. The two single keys land apart. Return the smaller survivor first."],
    trap:"The first tray may contain the larger value. Order the two survivors before returning them.",
    term:["Partition","A split into separate groups according to a rule. Here the rule asks whether a particular bit is set."],
    approaches:["Count each tag with a nested scan in O(n²) time. A table of counts reduces this to expected O(n) time but stores up to n numbers. A separating bit allows two scans with fixed memory."],
    time:"O(n) because each of two scans reads the n numbers once.",
    space:"O(1) because the code keeps two tray totals and a few fixed-size integers.",
    code:`static int[] solve(int[] nums) {
    int mixed = 0;
    for (int i = 0; i < nums.length; i++) {
        mixed ^= nums[i]; // All equal pairs cancel.
    }
    int bit = mixed & -mixed; // Pick a notch where the singles differ.
    int a = 0;
    int b = 0;
    for (int i = 0; i < nums.length; i++) {
        if ((nums[i] & bit) == 0) {
            a ^= nums[i]; // No notch here.
        } else {
            b ^= nums[i]; // This key has the notch.
        }
    }
    return new int[]{Math.min(a, b), Math.max(a, b)};
}`,
    tests:[[[[6,2,5,3,2,3]],[5,6],"The 2s and 3s cancel. Five and six differ in the last bit."],[[[0,-2]],[-2,0],"The two values need sorting even with no pairs to remove."]],
    limits:"Use 2 to 10 integers from −99 to 99. Exactly two appear once. Every other value appears twice.",
    valid:([nums])=>nums.length<=10&&nums.every(x=>Math.abs(x)<=99&&nums.filter(v=>v===x).length<=2)&&nums.filter(x=>nums.indexOf(x)===nums.lastIndexOf(x)).length===2,
    quiz:["Why can a repeated value never be split across trays?","Both copies have the same bits","Both copies always sit together","Both copies are always positive","The gate tests the same bit in both copies, so both must take the same path."]
  },
  {
    at:[8,11],
    task:"Find the whole-number quotient of dividend and a nonzero divisor without using multiplication, division or remainder. Drop the fraction towards zero and keep the result within the signed 32-bit range.",
    story:["The cargo train challenge","Kit joins train coaches into double-length groups. Starting with the longest group, Pip takes it if it fits the track and then tries the next smaller size. Count every coach placed.","coach","chunk","train"],
    plan:["Record whether the signs differ. Keep sizes as negative integers because −2147483648 fits in a Java int but positive 2147483648 does not. Handle the single overflowing answer first.","Double a group and its coach count while the group fits and the doubling is safe. For negative sizes, a number closer to zero means a shorter group.","Try the largest group, then halve towards a single coach. Take each fitting group once. Smaller leftovers cannot fill another coach. Restore the sign of the quotient."],
    trap:"Negating the most negative int overflows. Keep the working quantities negative, and check that a group is at least −1073741824 before doubling it.",
    term:["Quotient","The number of times one amount fits into another. Here a partial fit is discarded."],
    approaches:["Repeated subtraction takes O(q + 1) steps for a quotient with magnitude q. Searching for the largest double from scratch after every subtraction can cost O(log²(q + 2)). Halving the current group reuses earlier work."],
    time:"O(log(q + 2)) for quotient magnitude q. Groups first double and then halve, needing at most 32 sizes for Java int.",
    space:"O(1) because the code reuses a fixed set of integer counters.",
    code:`static int solve(int dividend, int divisor) {
    if (dividend == Integer.MIN_VALUE && divisor == -1) {
        return Integer.MAX_VALUE; // The only overflowing result.
    }
    boolean negative = (dividend < 0) != (divisor < 0);
    int left = dividend > 0 ? -dividend : dividend;
    int chunk = divisor > 0 ? -divisor : divisor;
    int units = -1; // Count coaches using negative numbers.
    while (chunk >= -1073741824 && chunk + chunk >= left) {
        chunk += chunk; // Double only if the larger train fits.
        units += units;
    }
    int answer = 0;
    while (true) {
        if (left <= chunk) {
            left -= chunk; // Take this group.
            answer += units;
        }
        if (units == -1) {
            break; // A single coach was the last size.
        }
        chunk >>= 1; // Undo one exact doubling.
        units >>= 1;
    }
    return negative ? answer : -answer;
}`,
    tests:[[[23,4],5,"A group of four coaches uses 16, then one uses 4. Three units remain unused."],[[7,-3],-2,"Two coaches fit. Opposite signs give −2, dropping the fraction towards zero."],[[2,5],0,"Even one coach is too long."],[[-12,-3],4,"Matching signs give a positive answer."],[[0,1],0,"An empty track holds no coach."]],
    limits:"Choose integers from −1000 to 1000. The divisor must be nonzero.",
    valid:([dividend,divisor])=>Math.abs(dividend)<=1000&&Math.abs(divisor)<=1000&&divisor!==0,
    quiz:["What does −11 divided by 4 return here?","−2","−3","2","Two complete groups fit. Dropping the fraction towards zero keeps −2."]
  },
  {
    at:[8,12],
    task:"List all subsets of an array of different integers. Include the empty subset and the full array exactly once each.",
    story:["Kit’s picnic packing list","Kit gives every snack a switch. Pip cycles through the switch patterns and packs only snacks whose switches are on. Each bag holds a different picnic choice.","snack","nums","fruit"],
    plan:["Give each of n snacks one bit. Each bit can be 0 or 1, so there are 2 to the power n possible patterns.","Count from zero up to one less than that total. Count the set bits to allocate exactly enough room for each bag.","Check each position with mask & (1 << i). Copy the snack if its bit is on. A different mask changes at least one choice, so no subset repeats."],
    trap:"Mask zero represents taking nothing. Starting at 1 loses the empty subset.",
    term:["Power set","The collection of every possible selection from a set, including selecting nothing."],
    approaches:["A recursive solution branches into take and skip for every snack. Copying all selections costs O(n × 2ⁿ) and keeps O(n) pending calls. A bit mask represents those decisions with one integer for this input size."],
    time:"O(n × 2ⁿ) because each of 2ⁿ masks checks n positions. Even listing all chosen elements requires this much work.",
    space:"O(1) extra beyond the returned rows. The full answer needs O(n × 2ⁿ) slots for all subsets.",
    code:`static int[][] solve(int[] nums) {
    int total = 1 << nums.length; // Two choices for each snack.
    int[][] bags = new int[total][];
    for (int mask = 0; mask < total; mask++) {
        int count = 0;
        for (int i = 0; i < nums.length; i++) {
            if ((mask & (1 << i)) != 0) {
                count++; // Reserve one space per chosen snack.
            }
        }
        bags[mask] = new int[count];
        int slot = 0;
        for (int i = 0; i < nums.length; i++) {
            if ((mask & (1 << i)) != 0) {
                bags[mask][slot++] = nums[i]; // Pack a chosen snack.
            }
        }
    }
    return bags;
}`,
    tests:[[[[2,5]],[[],[2],[5],[2,5]],"The four masks are 00, 01, 10 and 11. Position zero selects 2."],[[[0]],[[],[0]],"Choosing the number zero differs from choosing nothing."]],
    limits:"Use 1 to 4 different integers from −10 to 10 for a short animation.",
    valid:([nums])=>nums.length>=1&&nums.length<=4&&nums.every(x=>Math.abs(x)<=10)&&new Set(nums).size===nums.length,
    quiz:["Which positions does mask 101 select?","0 and 2","0 and 1","Only 1","Count bits from the right starting at zero. The middle bit is off."]
  },
  {
    at:[8,13],
    task:"Return the XOR of all integers from left through right. Include both endpoints.",
    story:["The four-flag relay","Kit walks past numbered flags. Each flag switches the lamps marked by its bits. Every complete group of four flags starting at a multiple of four leaves the lamps unchanged. Pip skips these groups.","flag","end","flag"],
    plan:["XOR up to right, then XOR again up to left − 1. Every earlier flag is now included twice and disappears.","To find an XOR from zero, remove complete blocks of four. Within 4k, 4k + 1, 4k + 2, 4k + 3 each neighbouring pair gives 1. Those two ones cancel.","Use the endpoint remainder after division by 4. At remainder 0 only the last flag remains. At 1 the pair gives 1. At 2 the pair XOR the even endpoint gives endpoint + 1. At 3 the block is complete."],
    trap:"Removing the prefix through left would cancel left too. Stop the shorter prefix at left − 1.",
    term:["Prefix XOR","The result of applying XOR to the values from the beginning up to a chosen endpoint."],
    approaches:["XOR each integer in the range in O(right − left + 1) time and constant space. A table of all prefix results would need O(right) space and work to build. The four-flag pattern computes each prefix directly."],
    time:"O(1) because two prefix evaluations each choose between four fixed cases.",
    space:"O(1) because the method stores a few integers and calls one helper at a time.",
    code:`static int solve(int left, int right) {
    int through = prefix(right);
    int before = prefix(left - 1);
    return through ^ before; // Cancel every earlier flag.
}
static int prefix(int end) {
    int tail = end % 4; // Look only at the final block.
    if (tail == 0) {
        return end;
    }
    if (tail == 1) {
        return 1;
    }
    if (tail == 2) {
        return end + 1;
    }
    return 0; // A full block cancels.
}`,
    tests:[[[5,9],5,"The XOR through 9 is 1 and through 4 is 4. Their XOR is 5."],[[1,3],0,"The first three positive integers cancel. The prefix through zero is zero."],[[6,6],6,"A one-number range returns that number."]],
    limits:"Choose whole numbers satisfying 1 ≤ left ≤ right ≤ 1000.",
    valid:([left,right])=>left>=1&&right>=left&&right<=1000,
    quiz:["What is the XOR from 8 through 11?","0","11","1","8 XOR 9 gives 1. 10 XOR 11 also gives 1. A pair of ones cancels."]
  }
];
