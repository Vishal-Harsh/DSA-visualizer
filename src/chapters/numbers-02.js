'use strict';

module.exports = [
  {
    at:[0,52],
    task:"Count the primes from 1 through n. Include n when it is prime. A prime has exactly two different positive divisors.",
    story:["The festival ticket punch","Kit lines up numbered tickets from 2 to n. Pip punches every ticket that is a larger multiple of a prime. Kit counts the untouched tickets.","ticket","crossed","ticket"],
    plan:["Make one mark space per number. Leave 0 and 1 out of the game.","Start at 2. Each unmarked candidate is prime. Mark its multiples starting at its square, since smaller multiples already have a smaller prime factor.","Once the candidate squared exceeds n, count the unmarked numbers from 2 through n. Every non-prime in this range has a factor at most its square root."],
    trap:"Starting at p crosses out the prime itself. The first ticket to punch for 2 is 4.",
    term:["Sieve","A filter that rules out many numbers at a time by marking multiples."],
    approaches:["Checking every divisor for every number takes O(n²) time. Testing only through each square root improves this bound to O(n√n). Both use O(1) extra space. The sieve trades a table for fewer checks."],
    time:"O(n log log n). Each prime p marks at most n/p numbers. Adding the fractions 1/p over primes grows like log log n, a very slow increase.",
    space:"O(n) because one mark is kept for each number through n.",
    code:`static int solve(int n) {
    boolean[] crossed = new boolean[n + 1]; // All marks start false.
    for (int p = 2; p * p <= n; p++) {
        if (!crossed[p]) {
            for (int j = p * p; j <= n; j += p) {
                crossed[j] = true; // A larger multiple cannot be prime.
            }
        }
    }
    int count = 0;
    for (int i = 2; i <= n; i++) {
        if (!crossed[i]) {
            count++; // Keep each surviving ticket.
        }
    }
    return count;
}`,
    tests:[[[10],4,"The tickets left are 2, 3, 5 and 7."],[[2],1,"Two is the only candidate, and we include it."],[[11],5,"Eleven adds another prime to the four below it."]],
    limits:"Choose a whole number from 2 to 40 to keep the marks visible.",
    valid:([n])=>n>=2&&n<=40,
    quiz:["Why can 3 start marking at 9?","The prime 2 already marked 6","Six is prime","The count ignores even numbers","The only larger multiple of 3 below 9 is 6, which is also a multiple of 2."]
  },
  {
    at:[0,53],
    task:"Find the longest whole length that divides both positive numbers a and b exactly. This is their greatest common divisor, or GCD.",
    story:["The ribbon cutting booth","Kit lays one ribbon along the other as many times as it fits. Pip hands back the leftover strip. They repeat until they have the longest strip that fits both lengths.","ribbon","rest","flag"],
    plan:["Find the leftover length with a % b. A size that divides both ribbons must divide this leftover too.","Keep b and the leftover as the new pair. Any size that divides these also divides a, since a is made of full copies of b and the leftover.","When there is no leftover, the last nonzero length is the answer."],
    trap:"Keep the remainder before overwriting a. Otherwise a % b after setting a to b would always give zero.",
    term:["Euclid’s algorithm","Repeatedly replace two numbers with the second number and the remainder until the remainder is zero."],
    approaches:["Trying every possible length downward takes up to O(min(a,b)) checks with O(1) extra space. Subtracting the smaller number repeatedly can be slow when one ribbon is short. A single % operation skips all those subtractions at once."],
    time:"O(1 + log min(a,b)). Within two remainder steps the smaller positive length falls by at least half or reaches zero.",
    space:"O(1) because just two lengths and a remainder are stored.",
    code:`static int solve(int a, int b) {
    while (b != 0) {
        int rest = a % b; // Find the leftover strip first.
        a = b; // Keep the strip used to measure.
        b = rest; // Measure again with the leftover.
    }
    return a;
}`,
    tests:[[[30,18],6,"The remainders are 12, 6 and 0. The last measuring strip is 6."],[[7,7],7,"Equal ribbons fit each other exactly."],[[4,9],1,"Only a strip of length 1 fits both whole numbers exactly."]],
    limits:"Choose two whole numbers from 1 to 1000.",
    valid:([a,b])=>a>=1&&a<=1000&&b>=1&&b<=1000,
    quiz:["Which pair follows 21 and 9?","9 and 3","21 and 3","9 and 2","Two copies of 9 fit in 21, leaving 3. Keep the second length and the remainder."]
  },
  {
    at:[0,54],
    task:"Two events repeat every a and b minutes. Find their first shared positive time, called the least common multiple or LCM.",
    story:["A double lantern flash","Kit sets two lanterns blinking at different intervals. Pip finds the beat shared by both timers, then Kit counts how many full cycles bring the flashes together again.","beat","beat","lamp"],
    plan:["Copy the intervals. Repeatedly replace the pair with the second interval and the remainder until the second is zero.","The last nonzero interval is the greatest common divisor, the shared beat. Remove this common part from a. Now the remaining parts of the intervals share no factor larger than one.","Multiply the reduced a by b. This includes each shared factor just enough times to make both intervals fit."],
    trap:"Multiplying before dividing may briefly make a value too large to store. Divide one interval by the shared beat first.",
    term:["Multiple","A result of multiplying by a whole number. Multiples of 4 include 4, 8 and 12."],
    approaches:["Check every minute through a × b in O(a × b) time. Testing just multiples of the larger interval takes at most O(min(a,b)) checks. Computing the shared beat avoids that search. All three use constant extra space."],
    time:"O(1 + log min(a,b)) because the smaller interval shrinks by at least half within two remainder steps. The final calculation has fixed cost.",
    space:"O(1) because no list of flash times is saved.",
    code:`static int solve(int a, int b) {
    int beat = a; // Work on copies of both intervals.
    int next = b;
    while (next != 0) {
        int rest = beat % next;
        beat = next;
        next = rest; // Continue until both intervals share this beat.
    }
    int cycles = a / beat; // Remove the overlap once.
    return cycles * b;
}`,
    tests:[[[6,8],24,"The shared beat is 2. Three intervals of 8 equal four intervals of 6."],[[3,12],12,"The longer interval is already a multiple of the shorter one."],[[1,1],1,"Both lanterns flash again after a single minute."]],
    limits:"Choose two whole numbers from 1 to 1000.",
    valid:([a,b])=>a>=1&&a<=1000&&b>=1&&b<=1000,
    quiz:["When does multiplying a by b give the LCM directly?","When the GCD is 1","When both numbers are even","When both numbers are 4","The formula divides the product by the GCD. Dividing by 1 leaves it unchanged."]
  },
  {
    at:[0,55],
    task:"List all positive divisors of n from smallest to largest. Include both 1 and n. Return a square root only once.",
    story:["The mirrored dance parade","Kit pairs dancers whose numbered badges multiply to n. The smaller badges enter from the left, the bigger badges from the right. A lone square-root badge takes the centre.","badge","badges","star"],
    plan:["Try smaller factors up to the square root. For each exact fit count two spaces, or one if the partners match.","Make the exact number of spaces. Start a left marker at the first space and a right marker at the last.","Repeat the tests. As one divisor grows its partner shrinks, so fill from both ends towards the middle."],
    trap:"A square root is its own partner. Reserve and fill just one slot when both numbers match.",
    term:["Factor pair","Two whole numbers whose product equals n. For 18, the numbers 3 and 6 are a pair."],
    approaches:["Scanning 1 through n in order takes O(n) time. Finding pairs first and sorting k divisors costs O(√n + k log k). Counting then filling from opposite ends avoids sorting or keeping an extra list."],
    time:"O(√n) because each of the two passes checks only through the square root.",
    space:"O(1) extra apart from the returned array of k divisors. Only counters and positions are needed.",
    code:`static int[] solve(int n) {
    int count = 0;
    for (int d = 1; d * d <= n; d++) {
        if (n % d == 0) {
            count += d * d == n ? 1 : 2; // A square root stands alone.
        }
    }
    int[] badges = new int[count];
    int left = 0;
    int right = count - 1;
    for (int d = 1; d * d <= n; d++) {
        if (n % d == 0) {
            badges[left++] = d; // Place the small badge.
            if (d * d != n) {
                badges[right--] = n / d; // Its partner goes at the other end.
            }
        }
    }
    return badges;
}`,
    tests:[[[12],[1,2,3,4,6,12],"The pairs are 1 with 12, 2 with 6, and 3 with 4."],[[9],[1,3,9],"Three pairs with itself. Place it once in the middle."],[[1],[1],"The number 1 has just one divisor."]],
    limits:"Choose a whole number from 1 to 1000.",
    valid:([n])=>n>=1&&n<=1000,
    quiz:["Where should the partner of the smallest divisor go?","At the right end","At the left end","In an unused extra list","A smaller divisor gives a larger partner. The partner of 1 is n, the greatest divisor."]
  }
];
