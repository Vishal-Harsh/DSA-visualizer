'use strict';

module.exports = [
  {
    at:[0,39],restricted:true,
    task:"Practise integer division and remainder. Given a pile of apples and a basket capacity, return the number of full baskets followed by the number of loose apples.",
    story:["The harvest packing shed","Kit fills equal baskets with apples. Pip counts full baskets, then puts the apples too few to fill another basket on a small tray.","apple","apples","fruit"],
    plan:["A whole basket needs capacity apples. Count how many complete groups fit using integer division.","Read the leftover count with %. It must be smaller than one basket.","Return both values. Check that full × capacity + loose equals the starting amount."],
    trap:"A basket holding zero apples would make division undefined. Capacity must be positive.",
    term:["Remainder","The amount left after taking as many full groups as possible."],
    approaches:["Removing one full basket at a time uses one subtraction per basket and constant memory. Integer division and remainder give both counts directly."],
    time:"O(1) because two fixed-size integer operations give the answer.",
    space:"O(1) because the method holds just two counts.",
    code:`static int[] solve(int apples, int capacity) {
    int full = apples / capacity; // Count complete groups.
    int loose = apples % capacity; // Keep what remains.
    return new int[]{full, loose};
}`,
    tests:[[[17,5],[3,2],"Three baskets hold 15 apples. Two remain."],[[3,6],[0,3],"There are too few apples for one full basket."],[[0,4],[0,0],"An empty pile gives no baskets and no leftovers."]],
    limits:"Use 0 to 99 apples and a capacity from 1 to 10.",
    valid:([a,c])=>a>=0&&a<=99&&c>=1&&c<=10,
    quiz:["With capacity 4, which loose count is impossible?","4","0","3","Four loose apples would fill another basket."]
  },
  {
    at:[0,40],diagram:"Array cells",
    task:"Read and change an array cell. Add a delivery of books to the shelf at a chosen index and return the updated array.",
    story:["The library delivery cart","Kit rolls the cart to one numbered shelf. Pip checks the books already there, then slides the new books into that same shelf.","shelf","shelves","book"],
    plan:["Read the shelf label as an index. The first position is zero, and the final one is length − 1.","Use shelves[index] to get the current count directly. Add the delivery.","Write the total into the same cell. Every other cell stays unchanged."],
    trap:"The length is a count. Using it as the last index would reach past the end of the array.",
    term:["Array","A fixed number of ordered cells holding values of one type. An index chooses a cell by position."],
    approaches:["Walking from the first shelf until its position equals the index can take O(n) time. An array already supports jumping directly to the index, so no search is necessary."],
    time:"O(1) because one indexed read, one addition and one indexed write update any position.",
    space:"O(1) because the original array is changed and returned without copying.",
    code:`static int[] solve(int[] shelves, int index, int delivery) {
    int old = shelves[index]; // Read the current count.
    int total = old + delivery;
    shelves[index] = total; // Write to the same shelf.
    return shelves;
}`,
    tests:[[[[3,8,2],1,4],[3,12,2],"Index 1 is the second shelf. Its count rises from 8 to 12."],[[[0],0,3],[3],"The only valid index for one shelf is zero."]],
    limits:"Use 1 to 8 shelves with 0 to 20 books each. Pick an index from 0 through length − 1 and deliver 1 to 10 books.",
    valid:([a,i,d])=>a.length>=1&&a.length<=8&&a.every(x=>x>=0&&x<=20)&&i>=0&&i<a.length&&d>=1&&d<=10,
    quiz:["What is the last valid index for five shelves?","4","5","1","Five cells use indices 0, 1, 2, 3 and 4."]
  },
  {
    at:[0,41],diagram:"Hash lookup",
    task:"Use hashing to find the first value that appears for a second time as you read left to right. Return −1 if every value is different.",
    story:["The double-entry ticket gate","Kit scans ticket numbers in arrival order. Pip keeps a record of used tickets and raises a flag the moment someone tries a used number.","ticket","tickets","ticket"],
    plan:["Start with an empty set. It holds exactly the numbers already scanned.","Before adding a ticket, check whether the set contains it. If yes, return that ticket immediately.","Add a fresh ticket and continue. If the line ends without a repeat, return −1."],
    trap:"Checking after adding makes every ticket look used. Check first or inspect the result of add.",
    term:["Hashing","Using a calculation on a key to choose where to look for it. When keys share a location, Java also checks equality."],
    approaches:["Looking through every earlier ticket each time takes O(n²) work in the worst case. A hash set stores previously seen tickets so each check is usually quick."],
    time:"O(n) on average because each of n tickets needs at most one lookup and one insertion with well-spread hashes.",
    space:"O(n) because all n tickets might be different.",
    code:`static int solve(int[] tickets) {
    HashSet<Integer> used = new HashSet<>();
    for (int i = 0; i < tickets.length; i++) {
        int ticket = tickets[i];
        if (used.contains(ticket)) {
            return ticket; // This is the earliest second arrival.
        }
        used.add(ticket); // Remember a fresh ticket.
    }
    return -1;
}`,
    tests:[[[[4,7,7,4]],7,"Ticket 7 returns before ticket 4 does."],[[[2,9,8]],-1,"Every ticket is new."],[[[5,5]],5,"The next visitor immediately repeats the first ticket."]],
    limits:"Enter 1 to 9 ticket numbers from 1 to 99.",
    valid:([a])=>a.length>=1&&a.length<=9&&a.every(x=>x>=1&&x<=99),
    quiz:["In [2, 3, 4, 3, 2] which ticket triggers the flag?","3","2","4","We stop at the first repeated arrival. Ticket 3 returns at index 3."]
  },
  {
    at:[0,42],diagram:"Letters",
    task:"Count the lowercase vowels a, e, i, o and u in a word. Repeated vowels each count.",
    story:["The vowel post office","Kit opens a line of letter envelopes. Pip stamps every vowel and keeps a running stamp count, even when two envelopes hold the same letter.","letter","word","letter"],
    plan:["Start with zero stamps. Use length() to find how many letters are present.","Read one letter at a time with charAt. A pair of vertical bars means OR, so any one match is enough.","Add one for a vowel. Return the stamp count after visiting every letter."],
    trap:"A string begins at index zero. Stop before length() or the next read will be outside the word.",
    term:["String","A sequence of characters treated as one value. Each English letter here is one Java char."],
    approaches:["Reading the whole word separately for each vowel works in five scans. A single pass tests the five choices at each position and counts without building a new string."],
    time:"O(n) because each of n characters needs at most five comparisons.",
    space:"O(1) because only a counter, an index and one letter are stored.",
    code:`static int solve(String word) {
    int stamps = 0;
    for (int i = 0; i < word.length(); i++) {
        char c = word.charAt(i); // Open one envelope.
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            stamps++; // Count this vowel once.
        }
    }
    return stamps;
}`,
    tests:[[["banana"],3,"The letter a appears three times."],[["sky"],0,"None of the five vowels appears."],[["a"],1,"A one-letter word needs just one check."]],
    limits:"Enter 1 to 12 lowercase English letters.",
    valid:([s])=>/^[a-z]{1,12}$/.test(s),
    quiz:["What does charAt(0) read from the word kite?","k","i","e","Index zero holds the first letter."]
  }
];
