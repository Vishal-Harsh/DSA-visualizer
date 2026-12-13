'use strict';

const frequency = {
  diagram:"Frequency table",
  limits:"Use 1 to 10 whole numbers from 1 to 99.",
  valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=99),
  space:"O(u) because each of the u different numbers gets one count."
};

const start = `static int solve(int[] nums) {
    HashMap<Integer, Integer> freq = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int x = nums[i];
        int old = freq.getOrDefault(x, 0); // A new number starts at zero.
        freq.put(x, old + 1); // Record this occurrence.
    }`;

module.exports = [
  {
    ...frequency,at:[0,60],
    task:"Find the number that appears most often. If several numbers tie, return the smallest of them.",
    story:["The garden show vote","Kit drops one vote into a jar labelled with each garden number. Pip compares the filled jars. If two jars have the same winning count, the smaller label gets the ribbon.","vote","nums","jar"],
    plan:["Use a HashMap to connect each number to its count. Add one vote for every occurrence.","Start with the first label as winner. Revisit each label and compare its final count with the winner’s count.","A higher count wins. On an equal count choose the smaller label. Return the label."],
    trap:"Keep track of both the count and its label. The question asks for the winning number, which may differ from the number of votes.",
    term:["Frequency","The number of times a value occurs in the input."],
    approaches:["Recounting each candidate by scanning the array costs O(n²) time. Sorting to group equal labels takes O(n log n) time. A hash table avoids sorting by remembering counts as it scans."],
    time:"O(n) on average because two scans perform a fixed number of usually constant-time map operations per item.",
    code:start+`
    int winner = nums[0];
    for (int i = 1; i < nums.length; i++) {
        int x = nums[i];
        int count = freq.get(x);
        int best = freq.get(winner);
        if (count > best || (count == best && x < winner)) {
            winner = x; // More votes win. Break ties by smaller label.
        }
    }
    return winner;
}`,
    tests:[[[[8,3,8,5,3]],3,"Both 3 and 8 have two votes. The smaller label is 3."],[[[9]],9,"A single label wins with one vote."],[[[2,5,5,5]],5,"Label 5 wins with three votes. Return 5."]],
    quiz:["What wins in [7, 4, 9] when each appears once?","4","7","1","All three counts tie. The smallest label wins."]
  },
  {
    ...frequency,at:[0,61],
    task:"Return the smallest number with the second-highest distinct count. Return −1 if no lower count exists below the highest.",
    story:["The silver medal stand","Kit counts stars on each performer’s scorecard. Pip gives gold to everyone with the top score, then finds the smallest performer number on the next lower step.","scorecard","nums","star"],
    plan:["Count all occurrences in a map. Only the final counts decide medal positions.","Find the largest count. Ignore every number tied at this count in the next scan.","Keep the highest count below the winner. On a tie, choose the smaller number. If no qualifying count is found, leave the answer at −1."],
    trap:"Two gold medallists share first place. Another copy of the largest count cannot be the second distinct count.",
    term:["Distinct count","A different count value. The counts 3, 3, 2, 2 have just two levels, 3 and 2."],
    approaches:["Nested counting takes O(n²) time. Sorting a list of final counts takes O(u log u) extra time for u different numbers. Finding the two levels with separate scans avoids ordering every count."],
    time:"O(n) on average because three scans of n items use usually constant-time map lookups.",
    code:start+`
    int highest = 0;
    for (int i = 0; i < nums.length; i++) {
        highest = Math.max(highest, freq.get(nums[i]));
    }
    int second = 0;
    int answer = -1; // Keep this if every count ties.
    for (int i = 0; i < nums.length; i++) {
        int x = nums[i];
        int count = freq.get(x);
        if (count == highest) {
            continue; // Skip every gold medallist.
        }
        if (count > second || (count == second && x < answer)) {
            second = count;
            answer = x; // The best silver label so far.
        }
    }
    return answer;
}`,
    tests:[[[[5,2,7,2,5,8,6]],6,"Labels 2 and 5 both have two votes. Among 7, 8 and 6 with one vote, 6 is smallest."],[[[4,4,9,9]],-1,"Both labels tie at the highest count. There is no second level."],[[[2,3,3,4,4,4]],3,"Label 3 appears twice, below the count of three but above one."]],
    quiz:["Counts are 4, 4, 2, 1. Which count earns silver?","2","4","1","The largest count below 4 is 2. Both fours are at the same level."]
  },
  {
    ...frequency,at:[0,62],
    task:"Find the largest and smallest counts among numbers that appear. Add those two counts, even if they are equal.",
    story:["The bakery tower total","Kit stacks cakes by flavour number. When all cakes are on the counter, Pip measures the tallest and shortest occupied stacks and adds the two heights.","cake","nums","cake"],
    plan:["Count the cakes of each flavour. A key in the map identifies one flavour and its value is the height.","Start the lowest count at the length of the array and the highest at zero. Read the final height for each flavour present.","Lower the minimum or raise the maximum whenever needed. Add the two final counts."],
    trap:"Choosing the minimum while the stacks are still growing can leave an old minimum of 1. Finish counting before measuring.",
    term:["Minimum and maximum","The smallest and largest values in a collection. Here the collection consists of positive counts."],
    approaches:["Scanning the whole input again for each flavour costs O(n²) time. Sorting can group equal flavours in O(n log n) time. A map stores all heights and avoids repeated counting."],
    time:"O(n) on average because there are two scans and each map operation usually takes constant time.",
    code:start+`
    int low = nums.length;
    int high = 0;
    for (int i = 0; i < nums.length; i++) {
        int count = freq.get(nums[i]); // Read only occupied stacks.
        low = Math.min(low, count);
        high = Math.max(high, count);
    }
    return low + high; // Add the two frequency counts.
}`,
    tests:[[[[8,5,8,3,5,8]],4,"Flavours 8, 5 and 3 have heights 3, 2 and 1. Add 3 and 1."],[[[9,9,9]],6,"The only height, 3, is both the lowest and the highest. Add 3 twice."],[[[5,6]],2,"Each height is 1, so the sum is 2."]],
    quiz:["Why can an absent flavour never set the minimum?","Only present numbers count","The minimum must be the biggest label","An absent flavour counts once","The problem compares frequencies of values in the array. Empty stacks are excluded."]
  }
];
