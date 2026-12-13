'use strict';
const {branch,subsets}=require('../../compiler/branch.js');
module.exports=[
subsets(9,'Find combinations of distinct positive candidates that add to target. You may use each number as many times as needed.',
 ['Refill the gem bag','Kit may revisit the current gem jar to reach the exact weight. Pip closes each earlier jar so the same bag is never weighed in another order.','gem','path','gem'],
 ['Sort the jars by weight.','Choose a weight no larger than the remaining target. Allow the next call to start at the same jar.','At zero remaining save the chosen weights. Return and try the next jar.'],
 'Advancing past the chosen jar would forbid repeats that are allowed here.',
 'Generating every ordering repeats solutions. Keeping jar indices in increasing order with ties gives each bag one path.',
 [[[[2,3,5],8],[[2,2,2,2],[2,3,3],[3,5]],'The jar with 2 can be used four times.'],[[[3],2],[],'The smallest available weight is already too big.']],
 ['Where does the next call start?','At the chosen index','At zero every time','After the chosen index','That jar can supply another gem.']),
subsets(10,'Return all different sorted combinations adding to target. Each position can be used once and different positions can hold the same value.',
 ['One ticket per passenger','Kit lines tickets up by price and uses each physical ticket at most once. Pip skips a repeated starting price while still allowing a second matching ticket later.','ticket','path','ticket'],
 ['Sort prices so duplicates sit together.','Try each different first price once at the current depth. Continue only with later tickets.','Record an exact total. Stop the loop when even the cheapest remaining choice is too big.'],
 'Skipping equal prices everywhere would incorrectly block two matching tickets in a single answer.',
 'Collecting all selections in a set removes duplicates after spending time on them. Skip equivalent choices as soon as possible.',
 [[[[1,1,2,3],4],[[1,1,2],[1,3]],'Two separate ones can be used together, but [1,3] appears once.'],[[[2],4],[],'There is only one physical 2.']],
 ['When do we skip an equal price?','At the same choice depth','At every depth','Only after reaching the sum','Siblings with equal prices lead to duplicate paths.']),
branch(11,'List the sum of every subset. Different subsets may have the same sum, so keep those repeats.',
 ['The basket scale','At every stall Kit picks one fruit or passes it by. Pip keeps a scale reading and copies it only at the exit.','fruit','a','fruit'],
 ['Start with total zero.','At each index try skipping the fruit, then taking it and adding its weight.','At the exit write the running total into the next answer slot.'],
 'Do not erase repeated totals. Different choices can give the same weight.',
 'Adding the chosen values from scratch for every selection costs O(n × 2ⁿ). Updating the running sum takes constant work at each branch.',
 'O(2ⁿ). The full binary choice tree has 2ⁿ leaves and one fewer internal calls.','O(n) for active calls beyond the 2ⁿ result slots.',
 `static int[] solve(int[] a) {
    int[] out = new int[1 << a.length]; // Two choices per item.
    sums(a, 0, 0, out, 0);
    return out;
}

static int sums(int[] a, int i, int total, int[] out, int slot) {
    if (i == a.length) {
        out[slot] = total;
        return slot + 1;
    }
    int next = sums(a, i + 1, total, out, slot);
    return sums(a, i + 1, total + a[i], out, next);
}`,
 [[[[3,5]],[0,5,3,8],'The empty basket weighs 0 and the full one weighs 8.'],[[[0]],[0,0],'Both selecting and skipping zero give zero.']],
 ['How many answers for three items?','8','6','3','Each item doubles the number of selections.'],
 'Use 1 to 6 numbers from 0 to 99.',([a])=>a.length>=1&&a.length<=6&&a.every(v=>v>=0&&v<=99)),
subsets(12,'Return each different subset once, even when the array contains repeated numbers.',
 ['The sticker album','Kit opens a page for each new set of stickers. Pip prevents two identical pages by skipping duplicate stickers at the same choice step.','sticker','path','star'],
 ['Sort to bring matching stickers together.','Record a copy of the current selection.','Try each distinct next value. Allow later equal copies inside a longer selection.'],
 'A single global set of used values would prevent taking two equal copies together.',
 'Saving every subset then filtering duplicates takes extra memory. At one decision, only the earliest copy needs a separate branch.',
 [[[[1,1,3]],[[],[1],[1,1],[1,1,3],[1,3],[3]],'There are three possible counts of 1 and two counts of 3.'],[[[2,2]],[[],[2],[2,2]],'Keep zero, one or two copies.']],
 ['Should [2,2] be kept if both positions contain 2?','Yes, once','No','Yes, twice','It uses two real positions and describes one distinct subset.']),
subsets(13,'Pick exactly k different digits from 1 through 9 that add up to n. Give each combination once.',
 ['The lock with k keys','Kit tries numbered keys in increasing order. Pip accepts only a ring with exactly k keys and the right total.','key','path','key'],
 ['Start with the nine digits in order.','Choose only a later digit on the next call. Reduce the amount still needed.','Save the ring only when its size and sum are both exact.'],
 'Reaching the sum too soon is not a success. Count the keys too.',
 'Trying every order repeats rings. Increasing digit order removes those repeats, and positive digits let us stop after exceeding the sum.',
 [[[3,9],[[1,2,6],[1,3,5],[2,3,4]],'All three rings use three different digits.'],[[2,2],[],'The smallest different pair adds to 3.']],
 ['Does [1,1,5] fit k = 3 and n = 7?','No, 1 repeats','Yes, its total is 7','Yes, it has three keys','The keys must also be different.'])
];
