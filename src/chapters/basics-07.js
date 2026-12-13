'use strict';

module.exports = [
  {
    at:[0,75],diagram:"Array and calls",
    task:"Use recursion to add every number in an array of non-negative integers.",
    story:["The parcel weigh station","Kit leaves a parcel at each station and asks the next station for the remaining weight. Pip reports zero at the end. On the way back, each station adds its own parcel.","parcel","nums","box"],
    plan:["Give the helper the original array and a starting position i. Its job is to sum everything from i to the end.","When i reaches the length, no parcel remains. Return zero without reading the array.","Otherwise ask for the sum starting at i + 1 and add the number at i. The first call starts at position zero."],
    trap:"Check for i == nums.length before reading nums[i]. The length lies just past the last cell.",
    term:["Suffix","The part of an array from a chosen position through its final position."],
    approaches:["Copying a shorter array for every call can take O(n²) time and storage. Passing an index avoids all copies. A loop would also remove the O(n) call stack, but this exercise asks for recursion."],
    time:"O(n) because each cell is read once and each call performs at most one addition.",
    space:"O(n) because the waiting calls keep one starting position each and share the array.",
    code:`static int solve(int[] nums) {
    return weigh(nums, 0); // Begin with every parcel.
}
static int weigh(int[] nums, int i) {
    if (i == nums.length) {
        return 0; // The empty suffix weighs nothing.
    }
    int rest = weigh(nums, i + 1);
    return nums[i] + rest; // Add this parcel on the return trip.
}`,
    tests:[[[[4,0,6]],10,"The last station returns 6. The zero-weight parcel adds nothing, then 4 makes 10."],[[[0]],0,"One zero-weight parcel still needs a visit."],[[[9]],9,"The empty suffix contributes zero to the only parcel."]],
    limits:"Enter 1 to 9 whole numbers from 0 to 100.",
    valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>x>=0&&x<=100),
    quiz:["What does weigh(nums, nums.length) return?","0","The last element","The length","The position just beyond the last parcel represents an empty suffix."]
  },
  {
    at:[0,76],diagram:"Letters and calls",
    task:"Reverse an array of English letters recursively. Return the reversed array with every letter’s case preserved.",
    story:["The backwards bookbinding club","Kit swaps the front and back covers of a tiny letter book. Pip hands the inside pages to a smaller bookbinding team. They keep swapping the two covers of their own section.","page","s","book"],
    plan:["Pass the two ends of the unfinished section to a helper. A section with zero or one letter is already reversed.","Exchange the two outside letters using one temporary char. They are now in their final positions.","Give the smaller section to the next call by moving both ends inward. Return the same array when all calls finish."],
    trap:"Do not pass the same pair of ends again. Each call must remove both finished positions from its own task.",
    term:["Call stack","The waiting method calls. The latest call finishes first and hands control back to its caller."],
    approaches:["Copying shorter letter arrays at each level can cost O(n²) time. Passing two positions reuses one array. A loop gives the same exchanges using only constant extra space."],
    time:"O(n) because each recursive step finishes two letters in constant time.",
    space:"O(n) because about n/2 calls can be waiting even though the input is edited directly.",
    code:`static char[] solve(char[] s) {
    flip(s, 0, s.length - 1);
    return s; // The whole book is now reversed.
}
static void flip(char[] s, int left, int right) {
    if (left >= right) {
        return; // A centre page needs no exchange.
    }
    char page = s[left];
    s[left] = s[right];
    s[right] = page;
    flip(s, left + 1, right - 1); // Reverse only the inside pages.
}`,
    tests:[[[Array.from("Book")],Array.from("kooB"),"B and k exchange positions. The two o letters stay visually identical."],[[["A"]],["A"],"The centre page needs no swap."],[[Array.from("abc")],Array.from("cba"),"The middle b stays in place while a and c trade ends."]],
    limits:"Use an array of 1 to 10 single English letters in double quotes.",
    valid:([s])=>s.length>=1&&s.length<=10&&s.every(c=>/^[A-Za-z]$/.test(c)),
    quiz:["Which section follows the pair of indices 1 and 6?","2 through 5","0 through 7","1 through 5","Both completed ends are excluded from the next call."]
  },
  {
    at:[0,77],diagram:"Mirror pairs and calls",
    task:"Use recursion to check whether a string of letters reads the same in both directions. Preserve uppercase and lowercase distinctions.",
    story:["The matching envelope maze","Kit opens two matching doors at the ends of a corridor. Each matching pair reveals a shorter hallway. Pip halts the search if the two envelope seals differ.","seal","s","letter"],
    plan:["Ask whether the section between the two positions is a palindrome. A section of at most one letter always is.","Compare its two ends. A mismatch settles the whole question immediately.","When the ends match, ask only about the inner section. Return its answer unchanged all the way back."],
    trap:"One matching pair does not prove success. A word like abca has matching ends but a mismatch inside.",
    term:["Base case","A condition that answers a recursive call without starting another call. Here the empty or one-letter section succeeds."],
    approaches:["A reversed copy needs O(n) time and O(n) space. Comparing opposite ends recursively can stop early and avoids copying letters. An iterative pair of markers also avoids the waiting calls."],
    time:"O(n) in the worst case because a palindrome needs every mirrored pair checked.",
    space:"O(n) because each matching pair can leave a call waiting.",
    code:`static boolean solve(String s) {
    return check(s, 0, s.length() - 1);
}
static boolean check(String s, int left, int right) {
    if (left >= right) {
        return true; // The middle is always safe.
    }
    if (s.charAt(left) != s.charAt(right)) {
        return false; // One mismatch settles the answer.
    }
    return check(s, left + 1, right - 1); // Test the smaller hallway.
}`,
    tests:[[["noon"],true,"Both n letters match and both o letters match. The remaining section is empty."],[["abca"],false,"The second pair b and c differs."],[["Aa"],false,"Different letter case fails the comparison."],[["Z"],true,"A single letter meets the base case."]],
    limits:"Enter 1 to 12 uppercase or lowercase English letters.",
    valid:([s])=>/^[A-Za-z]{1,12}$/.test(s),
    quiz:["When may a recursive call report false immediately?","When its outer letters differ","When there is one letter","When the ends match","A mismatch remains a mismatch regardless of the letters inside."]
  },
  {
    at:[0,78],diagram:"Factor checks and calls",
    task:"Use recursion to test whether num is prime. A prime has exactly two different positive divisors, 1 and itself.",
    story:["The equal picnic packs","Kit tries packing snacks two per bag. If some remain, Pip hands the same order to a friend testing bags of three. Each friend tries the next size until a perfect packing is found or the small sizes run out.","bag","size","box"],
    plan:["Reject 1. For larger numbers start with a bag size of 2.","When size squared exceeds num, every possible factor pair has already had its smaller partner checked. Return true.","If num leaves no remainder when divided by size, return false. Otherwise ask the next call to try size + 1."],
    trap:"Use a strict greater-than sign to finish. For a square such as 25, size 5 must still be tried.",
    term:["Factor","A whole number that divides another with no remainder. Each positive factor has a partner equal to the number divided by that factor."],
    approaches:["Trying every size from 2 through num − 1 needs O(num) calls. Testing only through the square root shortens the chain. A loop can use the same tests in O(1) extra space."],
    time:"O(√num) because no size above the square root needs a divisibility test.",
    space:"O(√num) because a prime leaves one waiting call for each candidate size.",
    code:`static boolean solve(int num) {
    if (num < 2) {
        return false; // One lacks two different divisors.
    }
    return test(num, 2);
}
static boolean test(int num, int size) {
    if (size * size > num) {
        return true; // No unchecked small factor remains.
    }
    if (num % size == 0) {
        return false; // These bags fit perfectly.
    }
    return test(num, size + 1);
}`,
    tests:[[[17],true,"Sizes 2, 3 and 4 each leave a remainder. Size 5 ends the search."],[[25],false,"Five bags of five use every snack."],[[1],false,"One has just one divisor."],[[2],true,"The first trial size already exceeds the square root."]],
    limits:"Choose a whole number from 1 to 144 to see the whole chain of calls.",
    valid:([n])=>n>=1&&n<=144,
    quiz:["Why can testing stop beyond the square root?","Each larger factor has a smaller partner","Every number above 2 is prime","Bag sizes must be odd","Two factors both bigger than the square root would have a product larger than num."]
  }
];
