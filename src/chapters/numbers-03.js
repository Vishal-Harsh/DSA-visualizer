'use strict';

module.exports = [
  {
    at:[19,0],
    task:"Return all primes from 2 through n in increasing order. A prime has exactly two positive divisors, 1 and itself.",
    story:["Pip’s prime planet atlas","Kit crosses out every planet that shares a smaller planet’s orbit number as a factor. Pip copies the uncrossed planets into a pocket atlas, from nearest to farthest.","planet","composite","ball"],
    plan:["Give every number a mark space. Begin at 2, since 1 has just one positive divisor.","From each surviving prime p, mark multiples starting at p squared. Lower multiples already have a smaller prime factor. Stop when p squared exceeds n.","Scan from 2 through n. Count the survivors, allocate exactly that many slots, then write them in order."],
    trap:"Using p × p <= n on very large inputs can overflow an int. The equivalent p <= n / p avoids that risk for positive integers.",
    term:["Composite","A whole number greater than 1 with a divisor between 1 and itself."],
    approaches:["Trying all divisors for each planet takes O(n²) time. Testing each only through its square root reduces the bound to O(n√n), with constant working memory. Sharing the work with a sieve uses more memory and skips repeated tests."],
    time:"O(n log log n). Each prime p marks at most n/p slots. Adding 1/p over the primes grows like log log n. The two final scans each take O(n).",
    space:"O(n) for the marks plus the returned list of primes.",
    code:`static int[] solve(int n) {
    boolean[] composite = new boolean[n + 1];
    for (int p = 2; p <= n / p; p++) {
        if (!composite[p]) {
            for (int j = p * p; j <= n; j += p) {
                composite[j] = true; // This number has a smaller factor.
            }
        }
    }
    int count = 0;
    for (int i = 2; i <= n; i++) {
        if (!composite[i]) {
            count++; // Count the atlas entries.
        }
    }
    int[] primes = new int[count];
    int slot = 0;
    for (int i = 2; i <= n; i++) {
        if (!composite[i]) {
            primes[slot++] = i; // Copy in increasing order.
        }
    }
    return primes;
}`,
    tests:[[[13],[2,3,5,7,11,13],"The sieve crosses out 4, 6, 8, 10, 12 and 9. Thirteen survives."],[[2],[2],"Two is the first prime. Include it even without marking any multiples."]],
    limits:"Choose a whole number from 2 to 40 to keep the atlas small.",
    valid:([n])=>n>=2&&n<=40,
    quiz:["Why does the final scan begin at 2?","One has just one divisor","One is a composite number","Two must be crossed out","One is neither prime nor composite. Two is the first prime."]
  },
  {
    at:[19,1],
    task:"For each number in queries, return a row of prime factors from smallest to largest. Repeat a factor as many times as needed so that the row multiplies back to the number.",
    story:["The nesting parcel depot","Kit labels every parcel size with the smallest prime bundle it holds. Pip opens each order one bundle at a time, keeping every label, even repeated ones.","parcel","first","box"],
    plan:["Find the largest order. Make a table from 2 through that number. Zero means no factor found yet.","Scan upwards. Each unlabelled number is prime. Visit its multiples and give each unlabelled one this prime as its first factor.","For every order, read the smallest factor and divide by it until 1 remains. Count the labels first, then fill a row of exactly that size. A smaller factor cannot appear later, since it would already have divided the original number."],
    trap:"Writing over an earlier label could replace 2 by 3 for 6. Keep the first mark to guarantee sorted output.",
    term:["Prime factorisation","Writing a number as a product of primes, with repeats allowed."],
    approaches:["For q queries up to m, trial division by every possible factor costs up to O(qm) time. Stopping at the square root of each remaining number improves it to O(q√m). A shared factor table saves repeated searches when there are many queries."],
    time:"O(m log log m + q log m) for q inputs up to m. Prime multiples cost the sieve work. Each division reduces a value by at least half.",
    space:"O(m) for the smallest-factor table plus the returned rows, which hold up to O(q log m) factors.",
    code:`static int[][] solve(int[] queries) {
    int max = 2;
    for (int i = 0; i < queries.length; i++) {
        max = Math.max(max, queries[i]);
    }
    int[] first = new int[max + 1];
    for (int p = 2; p <= max; p++) {
        if (first[p] == 0) {
            for (int j = p; j <= max; j += p) {
                if (first[j] == 0) {
                    first[j] = p; // The earliest mark is the smallest prime.
                }
            }
        }
    }
    int[][] rows = new int[queries.length][];
    for (int i = 0; i < queries.length; i++) {
        int size = 0;
        int x = queries[i];
        while (x > 1) {
            size++;
            x /= first[x]; // Count one factor at a time.
        }
        rows[i] = new int[size];
        x = queries[i];
        for (int j = 0; j < size; j++) {
            rows[i][j] = first[x]; // Keep repeated labels.
            x /= first[x];
        }
    }
    return rows;
}`,
    tests:[[[[12,15,7]],[[2,2,3],[3,5],[7]],"Twelve needs two copies of 2. Fifteen splits into 3 and 5. Seven is prime."],[[[2]],[[2]],"Even a single prime gets its own row."],[[[8,8]],[[2,2,2],[2,2,2]],"Both orders reuse the same table and keep all three factors."]],
    limits:"Choose 1 to 5 whole numbers from 2 to 32.",
    valid:([queries])=>queries.length>=1&&queries.length<=5&&queries.every(x=>x>=2&&x<=32),
    quiz:["Which label must stay on 18?","2","3","9","Both 2 and 3 divide 18. The smaller prime comes first."]
  },
  {
    at:[19,2],
    task:"Each row of queries holds a left and a right endpoint. Return one prime count per row, including both endpoints.",
    story:["The star trail checkpoints","Kit walks the mileposts once, collecting a star at every prime number. Pip can count the stars on any stretch by taking away the score just before the start.","checkpoint","prefix","star"],
    plan:["Find the furthest right endpoint. Mark multiples of each prime from its square through that endpoint. Every composite has a factor at most its square root.","At each position, copy the previous count. Add one only for a prime. Counts for positions zero and one stay zero.","For each row, take the total at right and subtract the total just before left. What remains belongs exactly to this stretch."],
    trap:"Subtracting the total at left also removes left itself. Subtract the total at left − 1 to include both endpoints.",
    term:["Prefix count","A running total from the beginning up to and including one position."],
    approaches:["For q ranges ending by m, testing each number through its square root per range takes O(qm√m) time in the worst case. A sieve removes repeated primality checks but scanning every range may still cost O(qm). Prefix counts reduce each answer to two reads."],
    time:"O(m log log m + q). Marking prime multiples through m is the sieve cost. One linear scan builds all counts, then each of q rows takes constant time.",
    space:"O(m) for the marks and running counts, plus q returned answers.",
    code:`static int[] solve(int[][] queries) {
    int max = 1;
    for (int i = 0; i < queries.length; i++) {
        max = Math.max(max, queries[i][1]);
    }
    boolean[] crossed = new boolean[max + 1];
    for (int p = 2; p <= max / p; p++) {
        if (!crossed[p]) {
            for (int j = p * p; j <= max; j += p) {
                crossed[j] = true; // Remove larger multiples of p.
            }
        }
    }
    int[] prefix = new int[max + 1];
    for (int i = 2; i <= max; i++) {
        prefix[i] = prefix[i - 1]; // Carry yesterday's score.
        if (!crossed[i]) {
            prefix[i]++; // A prime earns one star.
        }
    }
    int[] counts = new int[queries.length];
    for (int i = 0; i < queries.length; i++) {
        int left = queries[i][0];
        int right = queries[i][1];
        counts[i] = prefix[right] - prefix[left - 1]; // Keep both ends.
    }
    return counts;
}`,
    tests:[[[[[2,7],[5,10]]],[4,2],"The first stretch has 2, 3, 5 and 7. The second has 5 and 7."],[[[[1,1],[3,3],[4,4]]],[0,1,0],"Of these single positions only 3 is prime. The total before 1 is zero."]],
    limits:"Enter 1 to 5 rows of two numbers each. Use 1 ≤ left ≤ right ≤ 32.",
    valid:([queries])=>queries.length>=1&&queries.length<=5&&queries.every(row=>row.length===2&&row[0]>=1&&row[0]<=row[1]&&row[1]<=32),
    quiz:["Which totals count the primes from 5 through 9?","Total at 9 minus total at 4","Total at 9 minus total at 5","Total at 8 minus total at 5","The score at 4 removes only positions before 5, leaving the prime 5 in the answer."]
  }
];
