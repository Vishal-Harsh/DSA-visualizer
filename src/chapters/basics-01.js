'use strict';

module.exports = [
  {
    at:[0,34],restricted:true,
    task:"Practise time complexity. Count the rounds needed to shrink a pile of n cards to one. Each round keeps half the cards, rounded down.",
    story:["The shrinking card trick","Kit cuts a deck in half and slides the bigger half to Pip. When the halves tie, Pip may take either one. How many cuts leave Kit with one card?","card","n","card"],
    plan:["Start a round counter at zero. A single card already meets the goal.","Divide the pile by 2 while more than one card remains. Java integer division drops the fraction, so 7 becomes 3.","Count one round per division. Doubling the starting pile adds just one round. This is how logarithmic work grows."],
    trap:"A single loop need not take n rounds. Check how the amount of work still left changes after each round.",
    term:["Time complexity","How the number of steps grows with the size of the input. Big O gives an upper bound on that growth."],
    approaches:["Removing one card per round takes n − 1 cuts, or O(n) time. Removing half per round gives a different process that reaches one much faster. Both processes use only counters."],
    time:"O(log n) because each division cuts the remaining pile in half. For example, 16 needs four cuts.",
    space:"O(1) because two numbers record the whole process.",
    code:`static int solve(int n) {
    int rounds = 0;
    while (n > 1) {
        n /= 2; // Keep the smaller half.
        rounds++; // Count one cut.
    }
    return rounds;
}`,
    tests:[[[13],3,"The pile sizes are 13, 6, 3 and 1. Only the three changes count."],[[1],0,"One card needs no cut."],[[8],3,"Three cuts halve 8 to 4, then 2, then 1."]],
    limits:"Choose 1 to 1000 cards.",
    valid:([n])=>n>=1&&n<=1000,
    quiz:["If 32 cards need five cuts, how many cuts do 64 need?","6","10","32","The first cut leaves 32 cards. Then the familiar five cuts remain."]
  },
  {
    at:[0,35],restricted:true,diagram:"Array scan",
    task:"Practise an idea from the C++ Standard Template Library (STL) in Java. Like std::max_element, find the first position holding the largest value. Report its index, counting from zero.",
    story:["The tallest tree ribbon","Kit walks along a nursery row. The tallest tree seen so far wears the ribbon. Pip moves the ribbon only when a strictly taller tree appears.","tree","heights","tree"],
    plan:["The first tree is the best candidate before we inspect the others. Store its position.","Walk through the remaining positions. Replace the stored position only when its height is beaten.","Return the position. The C++ library returns an iterator, a way to refer to a position. Here a Java index plays that role."],
    trap:"Using >= transfers the ribbon on a tie, losing the first position. Compare with >.",
    term:["Standard library","Reusable tools supplied with a language. C++ STL algorithms such as std::max_element work across ranges of items."],
    approaches:["Comparing every tree against every other tree takes up to O(n²) checks. A single scan remembers the best position. Sorting first would require extra work and could lose the original positions."],
    time:"O(n) because there are n − 1 height comparisons.",
    space:"O(1) because only the current position and the best position are needed.",
    code:`static int solve(int[] heights) {
    int best = 0; // The ribbon starts at the first tree.
    for (int i = 1; i < heights.length; i++) {
        if (heights[i] > heights[best]) {
            best = i; // A taller tree wins the ribbon.
        }
    }
    return best;
}`,
    tests:[[[[3,7,4,7]],1,"Both 7s are tallest. The first one is at index 1."],[[[9]],0,"The only tree is at position zero."]],
    limits:"Choose 1 to 9 positive heights from 1 to 99.",
    valid:([h])=>h.length>=1&&h.length<=9&&h.every(x=>x>=1&&x<=99),
    quiz:["What should you store to report the first maximum’s position?","Its index","Only its height","The sum of all heights","An index tells you where to place the ribbon. You can still read the height from the array."]
  },
  {
    at:[0,36],restricted:true,diagram:"Set",
    task:"Use a Java collection called a HashSet to count how many different visitor IDs have entered the park.",
    story:["One badge per visitor","Kit hands out badges at the park gate. Pip checks each visitor number against a set of earlier visitors. A returning visitor keeps the old badge.","badge","ids","ticket"],
    plan:["Create an empty HashSet<Integer>. A set keeps just one copy of each value. Integer lets the collection hold whole numbers.","Add each visitor ID. Java uses a calculated location called a hash to find likely matches. A repeated ID leaves the set unchanged.","Ask for the set’s size. It counts just the different IDs."],
    trap:"The size of the input counts all visits. Ask the set for its size to count visitors.",
    term:["Collection","A Java object that groups values. A set prevents duplicate values. A list can keep several copies."],
    approaches:["Checking all earlier IDs before handing out each badge can take O(n²) time with constant extra space. A HashSet stores the distinct IDs to speed up these checks."],
    time:"O(n) on average because each of n additions usually takes constant time with well-spread hashes.",
    space:"O(u) for the u distinct visitor IDs kept in the set.",
    code:`static int solve(int[] ids) {
    HashSet<Integer> seen = new HashSet<>(); // No visitor has arrived yet.
    for (int i = 0; i < ids.length; i++) {
        seen.add(ids[i]); // Add a new ID or keep the existing one.
    }
    return seen.size();
}`,
    tests:[[[[7,2,7,3,2]],3,"Only 7, 2 and 3 need badges."],[[[8,8,8]],1,"The same visitor entered three times."],[[[]],0,"An empty gate log leaves the set empty."]],
    limits:"Enter up to 9 visitor IDs from 1 to 99. Leave blank for no visitors.",
    valid:([ids])=>ids.length<=9&&ids.every(x=>x>=1&&x<=99),
    quiz:["What happens when you add 7 twice to an empty set?","Its size is 1","Its size is 2","The second add removes 7","A set can contain only one copy of the same ID."]
  },
  {
    at:[0,37],restricted:true,diagram:"Frequency table",
    task:"Practise the counting idea behind Python’s collections.Counter in Java. Build counts for sticker numbers, then report how many times a requested number appeared.",
    story:["The sticker exchange","Kit sorts stickers by number. Pip keeps a tally card for each number. When a friend asks about one design, the tally gives an immediate answer.","sticker","stickers","star"],
    plan:["Create a HashMap. Each entry connects a sticker number, the key, to its count, the value.","Visit each sticker. Read its count or use zero for a new key. Add one and store the new count.","Look up the requested key. If that design never appeared, return zero."],
    trap:"Calling get on a missing key returns null, meaning no value. getOrDefault supplies a zero so adding one is safe.",
    term:["Frequency table","A record of how many times each different item appears. Python provides Counter. Here Java’s HashMap stores the same information."],
    approaches:["For a single request, a plain scan takes O(n) time with constant memory. For q requests, scanning every time costs O(nq). A shared count table answers q requests in O(n + q) expected total time."],
    time:"O(n) on average to build the table from n stickers, then an expected constant-time lookup.",
    space:"O(u) because u different sticker designs each need one count.",
    code:`static int solve(int[] stickers, int wanted) {
    HashMap<Integer, Integer> counts = new HashMap<>();
    for (int i = 0; i < stickers.length; i++) {
        int key = stickers[i];
        int old = counts.getOrDefault(key, 0); // Start a new tally at zero.
        counts.put(key, old + 1); // Update this design only.
    }
    return counts.getOrDefault(wanted, 0);
}`,
    tests:[[[[3,1,3,5,3],3],3,"The design numbered 3 appears in the first, third and fifth positions."],[[[4,4],8],0,"No tally card exists for 8, so use zero."]],
    limits:"Enter 1 to 9 stickers and a wanted design. Use numbers from 1 to 99.",
    valid:([a,w])=>a.length>=1&&a.length<=9&&a.every(x=>x>=1&&x<=99)&&w>=1&&w<=99,
    quiz:["Which part of a table entry tells us how many copies exist?","The value","The key","The number of keys","The key identifies the design. Its value records the count."]
  },
  {
    at:[0,38],restricted:true,diagram:"Insertion range",
    task:"Recreate Python’s bisect_right search in Java. In a sorted list of prices, find the position for a new price after every equal price. Positions start at zero.",
    story:["The fair-price bookshelf","Kit brings a new book to a shelf sorted by price. Pip checks the middle book, moving the search markers until the new book can sit after all the books with the same price.","book","prices","book"],
    plan:["Start with possible insertion positions from 0 through the length of the shelf. The last position means after all books.","Check the middle book. A price at or below the new price belongs on its left, so skip through that book. For a bigger price, keep its position as a possible answer.","When the two markers meet, return that position. Every earlier book is at most the new price and every later book costs more."],
    trap:"If you move right only for smaller prices, equal books may end up after the new book. Include equality when moving the left marker.",
    term:["Bisection","Using a middle position to rule out about half the remaining possibilities. Python’s bisect library searches sorted lists this way."],
    approaches:["Walking past every price at or below the new one costs O(n) time. A sorted shelf permits halving instead. Actually sliding books to insert a new one can still take linear time."],
    time:"O(log n) because each comparison roughly halves the remaining search range on a nonempty shelf.",
    space:"O(1) because three positions describe the search.",
    code:`static int solve(int[] prices, int price) {
    int left = 0;
    int right = prices.length; // The new book could go at the very end.
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (prices[mid] <= price) {
            left = mid + 1; // Keep equal books before the new one.
        } else {
            right = mid; // This position might be the answer.
        }
    }
    return left;
}`,
    tests:[[[[2,4,4,7],4],3,"Both books costing 4 stay before the new one."],[[[3,8],9],2,"The new book belongs after the whole shelf."],[[[],5],0,"The first and last possible positions coincide on an empty shelf."]],
    limits:"Use up to 9 prices from 1 to 99 in increasing order, allowing ties. The new price must also be from 1 to 99.",
    valid:([a,p])=>a.length<=9&&a.every((x,i)=>x>=1&&x<=99&&(!i||a[i-1]<=x))&&p>=1&&p<=99,
    quiz:["Where does a new 5 go in [5, 5, 5]?","Position 3","Position 0","Position 2","Every old 5 belongs to the left. The insertion position is one past the final index."]
  }
];
