'use strict';
const sorted={
  limits:"Use two sorted rows of 1 to 7 numbers from −99 to 99 each. Equal neighbours are allowed.",
  valid:args=>args.every(a=>a.length>=1&&a.length<=7&&a.every((x,i)=>Math.abs(x)<=99&&(!i||x>=a[i-1])))
};
module.exports=[{
  at:[2,8],
  task:"A row of length n holds different numbers from 0 through n, including either endpoint when present. Find the single number that is missing.",
  story:["The missing locker key","Pip marks the total value of all expected key tags. Kit picks up each returned key and subtracts its tag. The number left on the board tells them which locker is still locked.","key","a","key"],
  plan:["Count the entries to find n. The expected numbers are 0 through n.","Calculate their total as n × (n + 1) ÷ 2 by pairing the smallest and largest values.","Subtract each actual number. Every returned tag cancels, leaving the missing tag."],
  term:["Arithmetic series","A list of numbers with a fixed step between neighbours. Here the step is 1."],
  trap:"There are n + 1 possible keys. Include n itself or a missing final key will look like 0.",
  approaches:["Searching the row for each possible tag can take O(n²) time.","Marking seen tags in a yes or no array takes O(n) time and O(n) space. One total avoids that array because exactly one distinct tag is missing."],
  time:"O(n). The formula takes a fixed number of operations and every tag is subtracted once.",
  space:"O(1). A length, a running total and an index are enough.",
  code:`static int solve(int[] a) {
    int n = a.length;
    int missing = n * (n + 1) / 2; // Total for 0 through n.
    for (int i = 0; i < n; i++) {
        missing -= a[i]; // Cancel a returned tag.
    }
    return missing;
}`,
  tests:[[[[4,0,1,3]],2,"The expected sum is 10. The returned tags add up to 8."],[[[1,2]],0,"The sum is complete even though tag 0 is absent."],[[[0]],1,"The possible tags are 0 and 1."]],
  limits:"Enter 1 to 10 different integers. For a row of length n, every number must be from 0 to n.",
  valid:([a])=>a.length>=1&&a.length<=10&&new Set(a).size===a.length&&a.every(x=>x>=0&&x<=a.length),
  quiz:["If the row has 5 entries, how many tags are possible?","6","5","4","The list includes 0, 1, 2, 3, 4 and 5."]
},{
  ...sorted, at:[2,9],
  task:"Combine two sorted rows. List every number found in either row in increasing order, printing each number only once.",
  story:["Two libraries share a shelf","Kit and Pip roll in two carts of numbered books. Kit takes the lower front number and puts a book on the shelf only if the previous book has a different number.","book","a","book"],
  plan:["Keep one reading position per row and a count of different books on the shelf.","Take the smaller available front. If one row ends, take the other row’s front. Move only the position you used.","Add the number only if the shelf is empty or the last saved number differs. Return the used part of the shelf."],
  term:["Union","All different values belonging to at least one of the groups."],
  trap:"Continue while either row has books. Stopping when the shorter one ends can drop values found only in the longer row.",
  approaches:["Combine the rows, sort again and remove neighbours that repeat. With N total numbers, an efficient comparison sort costs O(N log N) time. Reading the two sorted fronts keeps the order without sorting again."],
  time:"O(n + m). Every step consumes one of the n or m input entries. Trimming the result copies at most n + m entries.",
  space:"O(n + m). A spare shelf holds at most all input numbers before we copy just the used part.",
  code:`static int[] solve(int[] a, int[] b) {
    int[] shelf = new int[a.length + b.length];
    int i = 0;
    int j = 0;
    int used = 0;
    while (i < a.length || j < b.length) {
        int book;
        if (j == b.length || (i < a.length && a[i] <= b[j])) {
            book = a[i];
            i++;
        } else {
            book = b[j];
            j++;
        }
        if (used == 0 || shelf[used - 1] != book) {
            shelf[used] = book; // Save just one copy.
            used++;
        }
    }
    return Arrays.copyOf(shelf, used); // Trim empty slots.
}`,
  tests:[[[[1,3,3,7],[2,3,6]],[1,2,3,6,7],"All three copies of 3 share one place."],[[[0,0],[0]],[0],"The first 0 is a real value and must be kept."],[[[-2,1],[4,5]],[-2,1,4,5],"Continue through the whole second row."]],
  quiz:["Why check only the last book on the shelf for duplicates?","Merged values arrive in sorted order.","Each cart is the same size.","Duplicates occur only across carts.","Copies of a number arrive together when we always choose the smaller front."]
},{
  ...sorted, at:[2,10],
  task:"Find the common numbers in two sorted rows. Each matching pair contributes one copy. Keep the result sorted.",
  story:["Matching skates at the rink","Kit lines up left skates by size. Pip brings a sorted line of right skates. They tie equal sizes together, or put aside the smaller front skate when sizes disagree.","skate","a","box"],
  plan:["Point to the first size in each line.","If sizes differ, move past the smaller one because the other line will only get larger.","For a match, record one pair and move both positions. Stop as soon as either line ends."],
  term:["Intersection with repeats","Values present on both sides, using each copy at most once."],
  trap:"Advance both positions after a match. Advancing just one can pair the same skate twice.",
  approaches:["For every left skate, search every right skate and mark used ones. This costs O(nm) time and O(m) space for marks. Sorted lines let us discard impossible matches at once."],
  time:"O(n + m). The two positions move only forwards through n and m entries. Copying the pairs is also linear.",
  space:"O(min(n, m)). The spare row holds at most as many pairs as the shorter line.",
  code:`static int[] solve(int[] a, int[] b) {
    int[] pairs = new int[Math.min(a.length, b.length)];
    int i = 0;
    int j = 0;
    int used = 0;
    while (i < a.length && j < b.length) {
        if (a[i] < b[j]) {
            i++; // No right skate this small remains.
        } else if (a[i] > b[j]) {
            j++;
        } else {
            pairs[used] = a[i]; // Tie one matching pair.
            used++;
            i++;
            j++;
        }
    }
    return Arrays.copyOf(pairs, used);
}`,
  tests:[[[[1,2,2,2,4],[2,2,3,4]],[2,2,4],"Three left 2s and two right 2s make two pairs."],[[[1,2],[3,4]],[],"No size occurs on both sides."],[[[-1],[-1]],[-1],"One pair is enough."]],
  quiz:["How many 5s do [5, 5] and [5, 5, 5] contribute?","2","3","1","The shorter supply runs out after two pairs."]
}];
