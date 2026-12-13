'use strict';
const fixed={space:"O(1) extra space because only a fixed number of counters and bounds are stored."};
const rounded={
  ...fixed,
  valid:([a,h])=>a.length>=1&&a.length<=10&&a.every(n=>n>=1&&n<=99)&&h>=a.length&&h<=999,
  limits:"Use 1 to 10 positive amounts up to 99. The budget must be at least the number of amounts and at most 999."
};
function rate(piles){
  const divider=piles?'speed':'divisor', budget=piles?'hours':'limit', sum=piles?'needed':'total';
  return `static int solve(int[] a, int ${budget}) {
    int low = 1;
    int high = 1;
    for (int i = 0; i < a.length; i++) {
        high = Math.max(high, a[i]); // ${piles?'Enough to clear any pile in an hour.':'Each amount will need only one jar.'}
    }
    while (low < high) {
        int ${divider} = low + (high - low) / 2;
        long ${sum} = 0; // Big totals may exceed an int.
        for (int i = 0; i < a.length; i++) {
            ${sum} += 1 + (a[i] - 1) / ${divider}; // Round up each ${piles?'pile':'share'}.
        }
        if (${sum} <= ${budget}) {
            high = ${divider}; // ${piles?'Try a gentler pace.':'Could a smaller jar still work?'}
        } else {
            low = ${divider} + 1; // ${piles?'Too slow.':'We need fewer jars.'}
        }
    }
    return low;
}`;
}
module.exports=[
{
  ...fixed,at:[4,11],task:"Count the copies of x in a sorted array. Return 0 when x is missing.",
  story:["The cinema seat count","Rows of tickets are sorted by show number. Kit marks where show x begins. Pip marks the first later show. Measure the strip of tickets between the two marks.","ticket","a","ticket"],
  plan:["Find the first ticket with number at least x.","Search again, skipping x as well. This finds the first larger ticket.","Subtract the start from the position just after the run. The marks meet if there are no copies."],
  trap:"Do not add 1 to the difference. The second marker already sits beyond the last matching ticket.",
  term:["Exclusive end","A marker one position past the last item to count."],
  approaches:["Checking all n values uses O(n) time and O(1) space. Finding one hit and walking to both ends can still visit n values. Looking for the two boundaries skips even very long runs."],
  time:"O(log n) because each of two searches halves the remaining number of positions repeatedly.",
  code:`static int solve(int[] a, int x) {
    int first = bound(a, x, false); // Count values below x.
    int after = bound(a, x, true); // Count values up through x.
    return after - first;
}
static int bound(int[] a, int x, boolean passEqual) {
    int low = 0;
    int high = a.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (a[mid] < x || (passEqual && a[mid] == x)) {
            low = mid + 1; // Count the whole left part.
        } else {
            high = mid;
        }
    }
    return low;
}`,
  tests:[[[[2,4,4,4,8],4],3,"Position 4 minus position 1 gives three tickets."],[[[2,4],3],0,"Both boundaries point to the 4."],[[[7,7],7],2,"The final boundary is the array length."]],
  limits:"Use 1 to 10 sorted numbers with repeats allowed. Use 1 to 99 for all values and x.",
  valid:([a,x])=>a.length>=1&&a.length<=10&&a.every((v,i)=>v>=1&&v<=99&&(!i||v>=a[i-1]))&&x>=1&&x<=99,
  quiz:["What do identical marks mean?","No matching tickets","Exactly one match","Every ticket matches","The strip between equal positions has length zero."]
},
{
  ...fixed,at:[4,12],task:"Given a whole number n at least 0, find the largest whole number whose square is no more than n. A square is a number times itself.",
  story:["The biggest square dance floor","Kit has n tiles and tries a square floor. Pick a side length, count the tiles needed, then stretch or shrink the floor until another row and column would be too much.","tile","n","tile"],
  plan:["Try side lengths from 1 through n. Zero tiles fit a side of zero.","If the middle side fits, try longer sides. If it needs too many tiles, try shorter ones.","When the search ends, high is the last side length that fits."],
  trap:"Multiplying two large int values can wrap around to a wrong value. Convert mid to a long before multiplying.",
  term:["Floor","The greatest whole number at or below a given value. For example, the floor of 3.9 is 3."],
  approaches:["Trying lengths one by one stops just past the square root. This takes O(√n) time and O(1) space. Longer sides always need more tiles, so entire ranges can be skipped."],
  time:"O(log(n + 1)) because each test halves the range of possible side lengths.",
  code:`static int solve(int n) {
    int low = 1;
    int high = n;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        long square = (long) mid * mid; // Count tiles safely.
        if (square <= n) {
            low = mid + 1; // Look for a bigger square.
        } else {
            high = mid - 1; // This side is too long.
        }
    }
    return high; // Largest side that still fits.
}`,
  tests:[[[23],4,"4 × 4 fits. 5 × 5 needs 25 tiles."],[[0],0,"There is no room for even one tile."],[[49],7,"An exact square uses every tile."]],
  limits:"Use 0 to 1000000 tiles.",valid:([n])=>n>=0&&n<=1000000,
  quiz:["If a side fits exactly, which answer still counts?","That side","Only a smaller side","Zero","The condition permits using all n tiles."]
},
{
  ...fixed,at:[4,13],task:"Find a positive whole number x whose product with itself n times equals m. Return −1 if no exact whole root exists.",
  story:["Unlock the nesting treasure chests","Kit opens n layers of chests. Each chest contains the same number of smaller chests. Try a number of branches and see if the final count is exactly m.","chest","m","box"],
  plan:["Pick a trial number between 1 and m.","Begin with one chest. Multiply by the trial number once per layer. Stop early if the result passes m.","Return the trial number on an exact match. Try larger numbers when short and smaller ones when over. Return −1 if the range empties."],
  trap:"A rounded root is wrong here. An answer must produce exactly m.",
  term:["Exponent","The number of times a chosen factor is multiplied into a product. Here it is n."],
  approaches:["Trying every candidate through m and multiplying n times costs up to O(m × n) time and O(1) space. Halving the range saves whole trials. Stopping on an overshoot also avoids huge powers.","For much larger exponents, repeatedly square the factor and multiply it into the result only for set bits of n. Cap each product at m + 1. This reduces a test to O(log n) multiplications with constant space."],
  time:"O(n × log(m + 1)) because a test takes at most n multiplications and the m candidates halve each time.",
  code:`static int solve(int n, int m) {
    int low = 1;
    int high = m;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        long count = 1;
        for (int layer = 0; layer < n && count <= m; layer++) {
            count *= mid; // Stop growing after the first overshoot.
        }
        if (count == m) {
            return mid; // Every layer fits exactly.
        }
        if (count < m) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1; // No exact whole root.
}`,
  tests:[[[3,64],4,"Four choices at each of three levels give 4 × 4 × 4 = 64."],[[2,10],-1,"The count jumps from 9 to 16."],[[1,13],13,"One layer leaves the number unchanged."]],
  limits:"Use n from 1 to 30 and m from 1 to 1000000.",valid:([n,m])=>n>=1&&n<=30&&m>=1&&m<=1000000,
  quiz:["Why can we stop multiplying once the count exceeds m?","The positive factor cannot shrink the count","The next product will be zero","An overshoot counts as a match","Every candidate is at least one, so the count can only stay the same or grow."]
},
{
  ...rounded,at:[4,14],task:"Find the smallest positive whole divisor that keeps the sum within limit. Divide each amount by the divisor, round each share up to a whole number, then add the shares.",
  story:["Pip’s jam jar budget","Each batch of jam must stay separate. Kit tries a jar size and fills enough jars for each flavour. Even a little leftover jam needs another jar. Can Pip afford that many jars?","batch","a","jar"],
  plan:["Size 1 is the smallest possible. The biggest batch size works because each batch then uses one jar.","Try a middle size. For each batch reserve a final jar and divide the remaining amount minus one unit into full jars.","If the jar count fits the budget, keep this size and try smaller ones. Otherwise all smaller sizes fail too."],
  trap:"Rounding only the final sum could mix leftover jam from different flavours and undercount the jars.",
  term:["Ceiling division","Rounding a division up. For positive a and d, use 1 + (a − 1) / d with whole-number division."],
  approaches:["Trying every size up to the largest batch M takes O(n × M) time and O(1) space for n batches. Bigger jars never increase the count, so one test can discard half the sizes."],
  time:"O(n × log(M + 1)) for n amounts. We scan all of them for each halving of the largest amount M.",
  code:rate(false),
  tests:[[[[2,3,7],5],3,"Size 3 needs 1 + 1 + 3 jars. Size 2 needs 7 jars."],[[[4,4],2],4,"Only one jar per batch is available."],[[[3],8],1,"The smallest size already fits."]],
  quiz:["At size 4, how many jars hold separate batches of 1 and 3?","2","1","4","Each flavour needs its own jar even when it is not full."]
},
{
  ...rounded,at:[4,15],task:"Koko can eat up to a fixed number of bananas per hour from one pile. A new pile must wait until the next hour. Find the slowest positive whole speed that finishes in the available hours.",
  story:["The banana picnic clock","Kit lays out banana piles for Koko. Pick a pace, then move the picnic clock forward by a full hour for each serving. If the bell rings early, Kit tries a quicker pace.","pile","a","fruit"],
  plan:["Try a speed between 1 and the largest pile. At that maximum each pile takes one hour.","Count hours for each pile separately. Round a partly used hour up and add the times.","If the total fits, try a slower speed. If time runs out, increase the speed. Stop when the bounds meet."],
  trap:"Unused time cannot be carried to the next pile. Two tiny piles still require two hours.",
  term:["Feasible speed","A speed that passes the test of finishing within the allowed hours."],
  approaches:["Testing every speed up to the largest pile M takes O(n × M) time and O(1) space. Once a speed works, every faster speed also works. Binary search finds the first working speed."],
  time:"O(n × log(M + 1)) because each trial scans n piles and cuts the range of M speeds roughly in half.",
  code:rate(true),
  tests:[[[[3,6,7,9],8],4,"At speed 4 the hours are 1 + 2 + 2 + 3. Speed 3 needs 9 hours."],[[[2,9],2],9,"Exactly one hour per pile requires clearing even the largest pile at once."],[[[1,2],8],1,"A single banana per hour is enough."]],
  quiz:["At speed 5, how long do piles of 2 and 3 take?","2 hours","1 hour","5 hours","Koko can visit only one pile per hour."]
}];
