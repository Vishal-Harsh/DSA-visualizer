'use strict';

module.exports = [
  {
    at:[8,5],
    task:"Turn on the rightmost zero bit of the positive number n and keep every other bit unchanged. Read unused positions on the left as zeros.",
    story:["The first empty nest","Kit checks the birdhouses from the right. A visitor needs the first empty house. Pip slides a copy of the guest list forward by one and keeps every original visitor in place.","nest","filled","house"],
    plan:["Write n in binary. The rightmost run of ones may be empty.","Adding 1 carries through those ones, sets the first zero to one and changes the lower ones to zeros.","Use | to keep a bit if either number has it. This restores all the original ones and keeps the new one."],
    trap:"Returning n + 1 alone can switch off occupied positions. Combining the two patterns with OR protects them.",
    term:["Carry","When adding 1 to a binary 1, write 0 in this position and pass a 1 to the next position on the left."],
    approaches:["A mask can move left one place at a time until it sees a zero, costing O(b) operations for b bits. Addition locates the first zero in one operation. Both use constant space."],
    time:"O(1) because one addition and one bitwise OR handle all positions together.",
    space:"O(1) because the original pattern and two fixed-size numbers are enough.",
    code:`static int solve(int n) {
    int next = n + 1; // The carry reaches the first empty position.
    int filled = n | next; // Keep the older occupants too.
    return filled;
}`,
    tests:[[[11],15,"1011 + 1 gives 1100. OR with 1011 gives 1111."],[[8],9,"The rightmost position of 1000 is already empty. The result is 1001."],[[7],15,"In a Java int, 111 has a zero just to its left. Filling it gives 1111."]],
    limits:"Choose a whole number from 1 to 255.",
    valid:([n])=>n>=1&&n<=255,
    quiz:["Why does OR restore the trailing ones?","A one in either pattern is enough","OR only keeps shared ones","OR adds the patterns","Every old one appears in the original number, even when adding one turns it off."]
  },
  {
    at:[8,6],
    task:"Exchange the values of a and b using only these two variables. Java passes numbers by value, so return the two final values to show the swap.",
    story:["The two secret cards","Kit and Pip must exchange numbered cards with no spare card. Kit first writes a code combining both numbers. Each friend then erases the other number from that code.","card","a","card"],
    plan:["XOR, written ^, keeps a 1 wherever two bits differ. A number XOR itself is zero. A number XOR zero stays unchanged.","Store the XOR of both numbers in a. Combine that code with the original b to cancel b and put the original a into b.","Combine the code with the new b. This cancels the original a and recovers the original b in a."],
    trap:"Use separate storage for the two values. If both names refer to the same array slot, the first XOR overwrites it with zero.",
    term:["Pass by value","A method receives a copy of each argument. Changing its local int variables leaves the caller’s numbers alone."],
    approaches:["A temporary variable is the clearest usual swap but breaks the two-variable rule. Arithmetic also works here. Set a to a + b, then b to a − b, then a to a − b. XOR avoids forming a sum. Both use constant time and space."],
    time:"O(1) because the same three XOR operations always run.",
    space:"O(1) because a and b hold the entire swap. A fixed pair reports the result.",
    code:`static int[] solve(int a, int b) {
    a = a ^ b; // Mix both old values.
    b = a ^ b; // Cancel old b to recover old a.
    a = a ^ b; // Cancel old a to recover old b.
    return new int[]{a, b}; // Report the two final values.
}`,
    tests:[[[3,5],[5,3],"The combined code is 6. Then 6 XOR 5 gives 3 and 6 XOR 3 gives 5."],[[4,4],[4,4],"The code becomes zero. The second variable still has 4, so both values are recovered."],[[0,-7],[-7,0],"Zero and a negative number can swap using the same three operations."]],
    limits:"Choose two integers from −99 to 99.",
    valid:([a,b])=>a>=-99&&a<=99&&b>=-99&&b<=99,
    quiz:["What value does b hold after the second XOR?","The original a","The original b","Always zero","The mixed pattern XOR old b cancels both copies of old b, leaving old a."]
  },
  {
    at:[8,7],
    task:"Change start into goal by switching one bit per move. Return the smallest number of moves.",
    story:["Repair the light mural","Kit compares two rows of glowing tiles. Pip puts a repair sticker on every mismatch. Kit turns one tile over for each sticker removed.","sticker","diff","tile"],
    plan:["Line up the two binary patterns on the right. Fill missing positions on the left with zeros.","XOR them to mark exactly the different positions. Each mismatch needs at least one flip. One flip per mismatch is enough.","Use diff & (diff − 1) to erase the lowest remaining mark. Count how many marks are removed."],
    trap:"Subtracting two numbers can hide several bit differences. Seven and eight are one apart but 0111 and 1000 differ at four positions.",
    term:["Bit flip","Changing one bit from 0 to 1 or from 1 to 0."],
    approaches:["Compare each of the 32 positions separately with constant extra memory. XOR finds every mismatch at once. Removing one mark per step only visits positions that actually differ."],
    time:"O(k + 1) for k mismatches. Each loop clears one of at most 32 bits.",
    space:"O(1) because the mismatch pattern and counter have fixed sizes.",
    code:`static int solve(int start, int goal) {
    int diff = start ^ goal; // Mark all mismatches.
    int moves = 0;
    while (diff != 0) {
        diff &= diff - 1; // Remove one repair sticker.
        moves++;
    }
    return moves;
}`,
    tests:[[[9,6],4,"1001 differs from 0110 at all four positions."],[[5,5],0,"Equal patterns need no moves."],[[1,9],1,"Only the bit worth 8 changes."]],
    limits:"Choose start and goal from 1 to 255.",
    valid:([start,goal])=>start>=1&&start<=255&&goal>=1&&goal<=255,
    quiz:["Why is one move per mismatch enough?","Each flip changes exactly one chosen bit","A flip changes all bits","Matching bits also need a flip","Flip every different bit once and leave all equal positions unchanged."]
  },
  {
    at:[8,8],
    task:"One integer appears once. Every other integer appears exactly twice. Return the one without a partner.",
    story:["The lost glove claim","Kit scans the tags of the gloves in a lost-property box. Matching tags cancel on the scanner. The final number belongs to the glove still waiting for a partner.","glove","nums","ticket"],
    plan:["Start the scanner at zero. XOR, written ^, keeps the bits where two numbers differ.","XOR every tag into the scanner. Equal tags cancel because x ^ x is zero. XOR can be regrouped, so the matching tags need not sit together.","Only the single tag remains. Zero XOR any tag is the tag itself."],
    trap:"The scanner can show a number that has never appeared in the box. Only read the answer after the whole input has been scanned.",
    term:["Cancellation","Two equal numbers disappear from an XOR total because their matching bits all give zero."],
    approaches:["Recounting every candidate takes O(n²) time and O(1) space. A table of frequencies gives expected O(n) time with O(n) extra storage. XOR uses one number and one pass."],
    time:"O(n) because each of the n tags is read once.",
    space:"O(1) because just a scanner value and an index are kept.",
    code:`static int solve(int[] nums) {
    int scanner = 0; // Zero changes no bits under XOR.
    for (int i = 0; i < nums.length; i++) {
        scanner ^= nums[i]; // Two identical tags cancel.
    }
    return scanner;
}`,
    tests:[[[[5,3,7,5,3]],7,"Two fives cancel, as do two threes. Seven remains."],[[[0]],0,"The only tag can itself be zero."],[[[-3,4,4]],-3,"The repeated fours cancel even when the remaining number is negative."]],
    limits:"Use 1 to 9 integers from −99 to 99. One value appears once. Each other value must appear twice.",
    valid:([nums])=>nums.length<=9&&nums.every(x=>Math.abs(x)<=99&&nums.filter(v=>v===x).length<=2)&&nums.filter(x=>nums.indexOf(x)===nums.lastIndexOf(x)).length===1,
    quiz:["Do matching tags have to sit together?","No, XOR can be regrouped","Yes, only neighbours cancel","Only when a tag is zero","Changing the order of the XOR operations leaves the same final bits."]
  },
  {
    at:[8,9],
    task:"Every integer appears three times except one. Find the integer that appears once, including when it is negative.",
    story:["The three-stamp passport","Kit gives every bit position a passport. One stamp moves it to the first tray, two stamps move it to the second, and three send it back to empty. Which first stamps remain?","passport","ones","book"],
    plan:["Treat every binary position separately. Two numbers, ones and twos, store positions with one or two stamps left after removing complete groups of three.","For an incoming 1, XOR switches the stamp state. AND with ~twos blocks the first tray if that position is already in the second. Then update twos using the new ones.","Check one position through three arrivals. It moves from empty to ones, to twos, to empty. An incoming 0 leaves it alone. Every tripled value vanishes, so return ones."],
    trap:"Update ones before twos. Using the old ones when updating twos could put a new position in both trays.",
    term:["Bitwise NOT (~)","This flips every bit. AND with ~twos keeps only the positions outside twos."],
    approaches:["A frequency table needs O(n) storage and expected O(n) work. Counting ones at each position and taking the remainder after division by 3 needs 32 scans but constant memory. Two masks update all positions together in one scan."],
    time:"O(n) because each integer needs two fixed-width mask updates.",
    space:"O(1) because two masks track all 32 positions, including the sign bit.",
    code:`static int solve(int[] nums) {
    int ones = 0; // Bits waiting for a second stamp.
    int twos = 0; // Bits waiting for a third stamp.
    for (int i = 0; i < nums.length; i++) {
        int x = nums[i];
        ones = (ones ^ x) & ~twos; // Keep only first stamps.
        twos = (twos ^ x) & ~ones; // Use the updated first tray.
    }
    return ones;
}`,
    tests:[[[[2,5,2,2]],5,"Each bit contributed by 2 receives three stamps. The bits of 5 survive."],[[[-4]],-4,"The masks handle the sign bit like every other bit."],[[[1,1,0,1]],0,"Every set bit belongs to the three copies of 1. The single value is zero."]],
    limits:"Use 1 to 10 integers from −99 to 99. One value appears once. Each other value must appear three times.",
    valid:([nums])=>nums.length<=10&&nums.every(x=>Math.abs(x)<=99&&(nums.indexOf(x)===nums.lastIndexOf(x)||nums.filter(v=>v===x).length===3))&&nums.filter(x=>nums.indexOf(x)===nums.lastIndexOf(x)).length===1,
    quiz:["What happens to one position on its third 1?","It leaves both trays","It goes back to ones immediately","It stays in twos","A third stamp completes a group of three, leaving zero stamps to remember."]
  }
];
