'use strict';

module.exports = [
  {
    at:[0,48],
    task:"Find n factorial, written n!. Multiply every whole number from 1 through n. For zero, return 1.",
    story:["The firefly photo booth","Kit lines up glowing fireflies. Each new firefly can stand before, between or after its friends. Count all the different lineups without taking a photo of each.","firefly","places","lamp"],
    plan:["Start with one possible lineup, the empty one.","When the next friend joins, count all the gaps it can fill. With two friends already present there are three gaps.","Multiply the earlier count by the number of gaps. Repeat until all n friends have joined."],
    trap:"Starting the product at zero keeps every later result at zero. Start at one.",
    term:["Product","The result of multiplying numbers together."],
    approaches:["Listing all n! lineups takes at least n! visits and up to n choices to remember. A recursive formula n × (n−1)! needs only n steps, but it keeps n unfinished calls. A loop keeps just the last count."],
    time:"O(n) because each number from 2 to n is used once.",
    space:"O(1) because the same count and gap counter are reused.",
    code:`static int solve(int n) {
    int ways = 1; // One empty lineup.
    for (int places = 2; places <= n; places++) {
        ways *= places; // Each old lineup has this many gaps.
    }
    return ways;
}`,
    tests:[[[4],24,"The first friend has one choice. The next three have 2, 3 and 4 choices, giving 24."],[[0],1,"The loop never starts. There is exactly one empty lineup."],[[1],1,"A single friend has just one place to stand."]],
    limits:"Choose a whole number from 0 to 10.",
    valid:([n])=>n>=0&&n<=10,
    quiz:["Why does 4! equal four copies of 3!?","Four places can hold the new friend","Four friends leave the line","Each friend has four names","The fourth friend can stand in any one of four gaps for every earlier lineup."]
  },
  {
    at:[0,49],
    task:"An Armstrong number equals the sum of its digits each raised to the number of digits. Return true if this holds for n, including zero.",
    story:["The digit bakery","Kit cuts a number cake into digit slices. For a three-digit cake each slice grows into a cube of little cakes. Can the stacks remake the exact order?","slice","digit","cake"],
    plan:["Keep n unchanged. Count decimal digits by removing the last digit from a copy until one digit remains.","Use % 10 to take a digit. Multiply 1 by this digit once per digit position. Save the result for any repeats.","Add the powers. Divide by 10 to discard the last digit. Compare the total with the original number."],
    trap:"Always cubing the digit only works for three-digit inputs. For 12 the power is two. Use long to hold large sums without wrapping around.",
    term:["Power","A repeated multiplication. For example, 5 raised to 3 means 5 × 5 × 5."],
    approaches:["Multiplying d times for each of d digits takes O(d²) time with a few counters. Saving each distinct power avoids doing the same work for repeated digits. There are only ten possible digits."],
    time:"O(d) for d digits. The two scans are linear and at most nine nonzero digits need d multiplications each.",
    space:"O(1) because the table always holds ten powers, even for a longer number.",
    code:`static boolean solve(int n) {
    int digits = 1; // Even zero has a digit.
    int copy = n;
    while (copy >= 10) {
        copy /= 10; // Drop the last digit.
        digits++;
    }
    long[] powers = new long[10]; // Zero already has the right power.
    long total = 0;
    copy = n;
    while (copy > 0) {
        int digit = copy % 10; // Pick up the rightmost slice.
        if (digit != 0 && powers[digit] == 0) {
            long power = 1;
            for (int i = 0; i < digits; i++) {
                power *= digit; // Multiply once per digit position.
            }
            powers[digit] = power; // Keep it for repeated digits.
        }
        total += powers[digit];
        copy /= 10;
    }
    return total == n;
}`,
    tests:[[[153],true,"The cubes add up to 1 + 125 + 27 = 153."],[[22],false,"Both digits use the same square. Their sum of 8 differs from 22."],[[0],true,"The total starts at zero and already matches the input."]],
    limits:"Choose a whole number from 0 to 99999 for the animation.",
    valid:([n])=>n>=0&&n<=99999,
    quiz:["Which powers should you use for 1634?","Fourth powers","Cubes","Squares","There are four digits. Use the same power of four for every digit."]
  },
  {
    at:[0,50],
    task:"Return true if all positive divisors smaller than n add up to n. Each divisor counts once.",
    story:["The orchard basket challenge","Kit packs n apples into equal baskets. For every exact fit, add the basket size and the matching basket count to a score. Can the score reach n without using n itself?","basket","size","fruit"],
    plan:["Handle 1 first. There is no positive divisor below it. For a bigger n, count 1 and leave out its partner n.","Try each size from 2 while size × size is at most n. If the remainder is zero, the partner is n divided by size.","Add both partners unless they are equal. Every pair has a smaller partner at or below the square root. Compare the sum with n."],
    trap:"In 16 = 4 × 4, both partners are 4. Adding 4 twice gives the wrong sum.",
    term:["Proper divisor","A positive number less than n that divides n with no remainder."],
    approaches:["Testing 1 through n−1 individually uses O(n) time and O(1) extra space. Stopping at n/2 still takes linear time. Pairing divisors finds both sides using a single test."],
    time:"O(√n) because the loop stops as soon as size squared exceeds n.",
    space:"O(1) because the running sum replaces a list of divisors.",
    code:`static boolean solve(int n) {
    if (n == 1) {
        return false; // No smaller positive divisor exists.
    }
    int sum = 1; // Count 1 but skip n.
    for (int size = 2; size * size <= n; size++) {
        if (n % size == 0) {
            int baskets = n / size; // The partner also divides n.
            sum += size;
            if (baskets != size) {
                sum += baskets; // Count unequal partners separately.
            }
        }
    }
    return sum == n;
}`,
    tests:[[[28],true,"The smaller divisors are 1, 2, 4, 7 and 14. Their sum is 28."],[[4],false,"One pair has the same two partners. Count 2 once to get 1 + 2 = 3."],[[1],false,"There are no smaller positive divisors. The sum is zero."]],
    limits:"Choose a whole number from 1 to 5000.",
    valid:([n])=>n>=1&&n<=5000,
    quiz:["Which divisors belong in the sum for 6?","1, 2, 3","1, 2, 3, 6","2, 3","One divides every positive number. Six itself is excluded."]
  },
  {
    at:[0,51],
    task:"Decide whether n is prime. A prime has exactly two different positive divisors, 1 and itself.",
    story:["The square garden test","Kit arranges n flowers in complete rows. A rectangle with at least two rows and two flowers in each proves the garden count can be split.","row","rows","flower"],
    plan:["Reject numbers smaller than 2. They cannot have two different positive divisors.","Try row counts starting at 2. Stop as soon as the count squared is bigger than n. Turning a rectangle sideways would have revealed its shorter side already.","A remainder of zero means a rectangle fits, so return false. If every trial fails, return true."],
    trap:"Include the square root in the loop. Skipping 3 for 9 would hide the only pair of factors greater than one.",
    term:["Remainder","What is left after dividing into equal groups. Java writes this operation as %."],
    approaches:["Counting all divisors from 1 to n takes O(n) time and O(1) extra space. Stopping at the first divisor between 2 and n−1 helps some inputs. Testing just the shorter side of each possible rectangle also helps primes."],
    time:"O(√n) in the worst case. A prime needs every candidate up to the square root.",
    space:"O(1) because each trial reuses the same row counter.",
    code:`static boolean solve(int n) {
    if (n < 2) {
        return false; // One has only one divisor.
    }
    for (int rows = 2; rows * rows <= n; rows++) {
        if (n % rows == 0) {
            return false; // A rectangle fits exactly.
        }
    }
    return true;
}`,
    tests:[[[13],true,"Neither 2 nor 3 divides 13. A larger pair would need a smaller partner we already tried."],[[9],false,"Three rows of three flowers use all nine."],[[1],false,"One has just one divisor."],[[2],true,"Two is prime even though the loop makes no trials."]],
    limits:"Choose a whole number from 1 to 5000.",
    valid:([n])=>n>=1&&n<=5000,
    quiz:["Why can we stop at 7 for 49?","Any factor pair must have a side at most 7","Seven is always the largest divisor","All odd numbers are prime","If both factors exceeded 7, their product would exceed 49. Exactly 7 still needs testing."]
  }
];
