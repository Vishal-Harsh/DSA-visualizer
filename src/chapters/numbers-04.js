'use strict';

module.exports = [
  {
    at:[8,0],
    task:"Practise bit operators. Two rows of lamps use 1 for on and 0 for off. Return three numbers showing which lamps are on in both rows, in either or both rows, and in just one row.",
    story:["The twin lighthouse show","Kit and Pip shine two patterns of lights. Professor Acorn sets three filters to reveal shared lights, every lit position, then only the positions where the rows differ.","light","both","lamp"],
    plan:["Read binary numbers from the right. Positions are worth 1, 2, 4, 8 and keep doubling. For example, 101 means 4 + 1.","Line up equal positions, filling empty spaces on the left with zeros. AND (&) keeps a 1 only where both bits are 1.","OR (|) keeps a 1 where at least one bit is 1. Exclusive OR, written XOR (^), keeps a 1 only where the two bits differ. Return the three patterns in order."],
    trap:"Java uses ^ for XOR. It does not raise a number to a power. For example, 2 ^ 2 equals 0.",
    term:["Bit","One binary digit, either 0 or 1. A Java int stores 32 of these digits."],
    approaches:["One way is to visit each of the 32 bit positions separately and compare them. Java’s bit operators perform one rule across all 32 positions in a single operation."],
    time:"O(1) because the code applies three operations to fixed-width integers.",
    space:"O(1) because three results always fit in the same number of slots.",
    code:`static int[] solve(int a, int b) {
    int both = a & b; // Both lights must be on.
    int any = a | b; // At least one light must be on.
    int different = a ^ b; // Exactly one light must be on.
    return new int[]{both, any, different};
}`,
    tests:[[[5,3],[1,7,6],"Align 101 and 011. The three rows become 001, 111 and 110."],[[4,4],[4,4,0],"Equal rows have no differences."],[[0,2],[0,2,2],"An empty row shares no lights and differs at each light in the other row."]],
    limits:"Choose two whole numbers from 0 to 31 to experiment with five lights.",
    valid:([a,b])=>a>=0&&a<=31&&b>=0&&b<=31,
    quiz:["Which rule gives 0 when both inputs are 1?","XOR (^)","OR (|)","AND (&)","XOR only keeps differences. Two ones are equal."]
  },
  {
    at:[8,1],
    task:"Check whether bit i in the positive integer n is 1. Count from the right, starting at position 0.",
    story:["The one-window telescope","Pip cuts one window in a dark card. Kit slides it left i places across a sky of stars. Is a star shining through this one window?","window","mask","star"],
    plan:["Start with the number 1. Its only lit bit is at position zero.","Shift it left by i places with <<. This makes a mask whose only 1 marks the chosen position.","Use & to keep only the bit under the window. Return true when the result differs from zero."],
    trap:"Checking whether the result equals 1 only works for position zero. At position 3 a set bit produces 8.",
    term:["Mask","A bit pattern used to select positions in another number."],
    approaches:["Dividing n by two i times brings that position to the rightmost end. This needs O(i + 1) operations and constant space. A shift puts the mask in place in one step."],
    time:"O(1) because one shift, one AND and one comparison handle any valid position.",
    space:"O(1) because the mask and the matching bits fit in fixed-size numbers.",
    code:`static boolean solve(int n, int i) {
    long mask = 1L << i; // Put a single 1 at position i.
    long visible = n & mask; // Cover every other position.
    return visible != 0;
}`,
    tests:[[[10,3],true,"Ten is 1010. Position 3 carries the value 8."],[[10,0],false,"The rightmost digit in 1010 is zero."],[[1,31],false,"A positive number in this task has zero at the sign position."]],
    limits:"Use n from 1 to 255 and i from 0 to 31.",
    valid:([n,i])=>n>=1&&n<=255&&i>=0&&i<=31,
    quiz:["Which mask checks position 2?","100 in binary","010 in binary","001 in binary","The rightmost position is 0. Two shifts move 001 to 100."]
  },
  {
    at:[8,2],
    task:"Return true when a non-negative number n is odd. An odd number leaves one item after making pairs.",
    story:["The skating partners","Kit opens the skating rink. Every box of two, four or eight skates makes complete pairs. Only the single-skate slot can leave a skater waiting.","skate","single","box"],
    plan:["Write the count in binary. Every position except the rightmost one is worth an even number.","Use & with 1 to hide every position except the rightmost one.","If this bit is 1, one skate remains. Return true. Otherwise return false."],
    trap:"Odd means one is left over. With zero skates there is no leftover, so zero is even.",
    term:["Least significant bit","The rightmost binary digit. For a non-negative integer it is worth 0 or 1."],
    approaches:["Taking away pairs until fewer than two remain uses O(n) operations. Checking n % 2 != 0 also works in O(1) time and space. The bit test shows exactly where the leftover is stored."],
    time:"O(1) because one AND and one comparison are enough.",
    space:"O(1) because a single extra integer records the leftover.",
    code:`static boolean solve(int n) {
    int single = n & 1; // Read only the ones place.
    return single == 1;
}`,
    tests:[[[13],true,"Binary 1101 ends in a 1. Six pairs leave one skate."],[[0],false,"Zero pairs and zero leftovers make an even count."],[[8],false,"Binary 1000 ends in a 0. Four pairs use all eight."]],
    limits:"Choose a whole number from 0 to 10000.",
    valid:([n])=>n>=0&&n<=10000,
    quiz:["Which binary number is odd?","101","110","1000","Only 101 has a 1 in the ones place."]
  },
  {
    at:[8,3],
    task:"Decide whether n is a power of two without loops or recursion. Start with 1 and keep doubling to get 2, 4, 8, 16 and larger powers.",
    story:["The single tower skyline","Kit builds one tower per lit position. Pip takes away the rightmost tower. An empty skyline proves that exactly one tower stood there, as long as the city started with one.","tower","remaining","house"],
    plan:["Reject zero and negatives. A positive power of two has exactly one 1 in binary, including 1 itself.","Subtract 1. This turns the lowest 1 into 0 and fills the positions to its right with ones.","AND the original with that smaller value. Every higher 1 stays. If no 1 is left, n had exactly one set bit."],
    trap:"For zero, n & (n − 1) is also zero. Check positivity first.",
    term:["Set bit","A bit containing 1. For example, 1000 has exactly one set bit."],
    approaches:["Repeatedly dividing by 2 until reaching an odd value would need O(log n) divisions and a loop. The problem forbids loops and methods calling themselves. Clearing one bit meets both restrictions."],
    time:"O(1) because a comparison, subtraction and bit operations never need a loop.",
    space:"O(1) because the method uses only a few integers.",
    code:`static boolean solve(int n) {
    if (n <= 0) {
        return false; // Powers of two are positive.
    }
    int below = n - 1;
    int remaining = n & below; // Remove exactly the rightmost 1.
    return remaining == 0;
}`,
    tests:[[[8],true,"1000 AND 0111 leaves 0000."],[[12],false,"1100 AND 1011 leaves 1000. There was another tower."],[[0],false,"There was no tower to remove."],[[1],true,"One is 2 raised to the power zero."],[[-8],false,"Negative inputs fail the first test."]],
    limits:"Choose an integer from −255 to 255.",
    valid:([n])=>n>=-255&&n<=255,
    quiz:["Which binary pattern is a positive power of two?","10000","10100","00000","The pattern 10000 represents 16. It has exactly one set bit."]
  },
  {
    at:[8,4],
    task:"Count the number of ones in the binary form of non-negative n.",
    story:["The midnight candle round","Kit blows out the rightmost burning candle. Pip adds one to the count after every puff. Stop when the whole room is dark.","candle","n","lamp"],
    plan:["Set the count to zero. If n is already zero there are no lit candles.","Subtracting 1 switches the lowest 1 off and the lower zeros on. AND with the original leaves just that one 1 removed.","Increase the count once and repeat while n is nonzero. Each round removes exactly one lit bit."],
    trap:"Subtracting one alone may light new bits, as 1000 becomes 0111. AND with the original to keep those lower positions off.",
    term:["Population count","The number of set bits, or ones, in a binary pattern."],
    approaches:["Check the last bit and shift right repeatedly. This visits every binary digit in O(log n) time for n above 1. Clearing one 1 at a time skips zeros and uses the same constant memory."],
    time:"O(k + 1) for k set bits. Each step removes one set bit. A positive n has at most 1 + floor(log₂ n) bits, where floor means round down.",
    space:"O(1) because the method updates n and one counter in place.",
    code:`static int solve(int n) {
    int count = 0;
    while (n != 0) {
        n = n & (n - 1); // Blow out the rightmost lit candle.
        count++;
    }
    return count;
}`,
    tests:[[[13],3,"The lit patterns are 1101, 1100, 1000 and then 0. Three puffs were needed."],[[0],0,"The room starts dark. No puff is needed."],[[32],1,"100000 has only one lit bit even though it uses six positions."]],
    limits:"Choose a whole number from 0 to 65535.",
    valid:([n])=>n>=0&&n<=65535,
    quiz:["What is left after one step on 1010 in binary?","1000","1001","0010","Subtracting gives 1001. AND with 1010 leaves 1000."]
  }
];
