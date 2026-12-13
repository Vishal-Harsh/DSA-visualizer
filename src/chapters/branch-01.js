'use strict';
const {branch,subsets}=require('../../compiler/branch.js');
module.exports=[
branch(0,'Calculate x raised to the integer power n. A negative power means taking the reciprocal, or one divided by the positive power. The player shows the numerical value.',
 ['The folding magic lens','Kit stacks lenses that multiply a picture’s size by x. Pip makes a half-size stack once and uses its effect twice. One spare lens handles odd sizes.','lens','n','gem'],
 ['Make a negative exponent positive using a wider number type and turn x into 1 / x.','A stack of zero lenses multiplies by one. For a bigger stack, ask for half the power once.','Square that answer and multiply once more by x if the exponent was odd.'],
 'Save the half result. Calling power twice repeats the whole calculation.',
 'Multiplying once per lens takes O(|n|). Each halving removes roughly half the remaining exponent in one call.',
 'O(log(|n| + 1)). Each call halves the exponent.','O(log(|n| + 1)) for calls waiting to square the result. A loop can reduce this to O(1).',
 `static double solve(double x, int n) {
    long count = n; // Negating the smallest int needs long.
    if (count < 0) {
        x = 1.0 / x;
        count = -count;
    }
    return power(x, count);
}

static double power(double x, long n) {
    if (n == 0) {
        return 1.0;
    }
    double half = power(x, n / 2);
    double square = half * half;
    return n % 2 == 0 ? square : square * x;
}`,
 [[[2,5],32,'Square 4 to get 16 and multiply by 2 once more.'],[[2,-2],0.25,'One divided by four is 0.25.'],[[3,0],1,'No lenses change the size.']],
 ['Why is there a spare lens when n is odd?','Two equal halves cover n − 1','Every lens counts twice','The base must be negative','For 5, two groups of 2 leave one extra.'],
 'Enter x from −10 to 10 and an integer n from −20 to 20. Keep the magnitude of the answer at most 10,000. For x = 0 use n above 0.',([x,n])=>Math.abs(x)<=10&&Math.abs(n)<=20&&(x!==0||n>0)&&Math.abs(x**n)<=10000),
branch(1,'Build every correctly matched string containing n opening brackets and n closing brackets.',
 ['The theatre doors','Kit opens stage doors and Pip closes only a door that is already open. They keep a record of every safe performance.','door','path','house'],
 ['Track how many doors have opened and closed.','Open while fewer than n have opened. Close only when the number closed is smaller than the number opened.','Save the sequence once n have closed. Return to explore the other possible choice.'],
 'Equal final counts are insufficient. A closing bracket cannot come before its partner.',
 'Generating all 2²ⁿ possible strings and checking afterward spends time on invalid beginnings. Stop each invalid choice before it starts.',
 'O(n × Cₙ) for Cₙ valid answers. This is the Catalan number, the count of balanced arrangements. Building each completed path uses 2n symbols with the shared buffer.',
 'O(n) beyond the output for the shared path and the calls that remember earlier choices.',
 `static String[] solve(int n) {
    ArrayList<String> out = new ArrayList<>();
    build(n, 0, 0, new char[2 * n], out);
    return out.toArray(new String[0]);
}

static void build(int n, int open, int closed, char[] path, ArrayList<String> out) {
    if (closed == n) {
        out.add(new String(path)); // Save a complete show.
        return;
    }
    if (open < n) {
        path[open + closed] = '(';
        build(n, open + 1, closed, path, out);
    }
    if (closed < open) {
        path[open + closed] = ')';
        build(n, open, closed + 1, path, out);
    }
}`,
 [[[2],['(())','()()'],'The second pair can sit inside or after the first.'],[[1],['()'],'Only an opening followed by a closing works.']],
 ['When is a close allowed?','closed < open','closed > open','closed == open','At least one opening must still need a partner.'],
 'Choose 1 to 4 pairs.',([n])=>n>=1&&n<=4),
subsets(2,'Return every subset of a list of distinct values, including the empty subset.',
 ['Picnic packing day','Kit photographs the empty picnic basket. Each time a new snack goes in, Pip takes another photo. They go back to try every later snack.','snack','path','fruit'],
 ['Save the basket as it is, even when empty.','Choose a snack from the remaining positions.','Continue after that position. On returning, try the next choice in the same slot.'],
 'Save a copy of the chosen part. Saving the working basket itself would change old photos too.',
 'Trying all orders would repeat baskets. Using only later positions gives each subset one construction.',
 [[[[2,5]],[[],[2],[2,5],[5]],'Each snack can be in or out, giving four choices.'],[[[7]],[[],[7]],'Even one snack gives two photos.']],
 ['Why move to i + 1?','To use a position at most once','To reverse the basket','To sort the input','Only later snacks are still available.']),
branch(3,'Count length n digit strings with even digits at even positions and prime digits at odd positions, counting positions from 0. Return the remainder after division by 1,000,000,007.',
 ['The alternating light code','Kit fits one of five even lamps at the first position and one of four prime lamps next. Pip duplicates these pairs in bigger and bigger groups.','lamp','n','lamp'],
 ['Even positions have five choices including 0. Odd positions have four choices, 2, 3, 5 and 7.','Each pair has 20 possibilities. Compute 20 raised to the number of full pairs by halving.','When n is odd, multiply by five for the spare position. Reduce after every product.'],
 'A leading zero is allowed. The first position is 0, so it has five choices.',
 'Listing strings takes exponential time. Multiplying once per pair takes O(n) time. Squaring the base while halving the power is faster.',
 'O(log n) because each step halves the pair count.','O(1) because the loop reuses four numbers.',
 `static int solve(long n) {
    long mod = 1000000007L;
    long ways = n % 2 == 0 ? 1 : 5;
    long base = 20;
    long pairs = n / 2;
    while (pairs > 0) {
        if (pairs % 2 == 1) {
            ways = ways * base % mod; // Take a spare group.
        }
        base = base * base % mod;
        pairs /= 2;
    }
    return (int) ways;
}`,
 [[[3],100,'Five choices times four times five.'],[[1],5,'Only the even position exists.'],[[4],400,'Two pairs each give twenty choices.']],
 ['How many choices are there at index 1?','4','5','10','1 is an odd position and there are four prime digits.'],
 'Choose a length from 1 to 1,000,000.',([n])=>n>=1&&n<=1000000,{term:['Modulo','The remainder left after division. For example 12 modulo 5 is 2.']})
];
