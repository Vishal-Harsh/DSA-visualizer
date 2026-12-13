'use strict';

module.exports = [
  {
    at:[0,71],diagram:"Call tree",
    task:"Practise recursion. There are n nested boxes. Every box hides two gems and the next smaller box. How many gems are inside altogether?",
    story:["The nested treasure boxes","Kit opens a box, sets two gems aside, then opens the next box inside it. At the empty centre Pip calls out zero. Kit adds each waiting pair on the way out.","box","n","box"],
    plan:["Solve the simplest case first. With no box left, return zero gems immediately.","For n boxes, ask the same method to count the gems inside n − 1 boxes. This call waits while the smaller one works.","When the smaller call returns, add the two gems belonging to this box. Each waiting call adds its pair exactly once."],
    trap:"Calling solve(n) again would keep the same number of boxes forever. Decrease n so the stopping case can be reached.",
    term:["Recursion","A method solving a problem by calling itself on a smaller version. The base case is the input it can finish without another call."],
    approaches:["Opening each box in a loop uses O(n) time and constant space. Here recursion makes the waiting steps visible. If only the final number matters, 2 × n gives it in constant time."],
    time:"O(n) because one call opens each box and one final call handles zero.",
    space:"O(n) because each unfinished call keeps its own place in the call stack, the list of waiting calls.",
    code:`static int solve(int n) {
    if (n == 0) {
        return 0; // No boxes, no gems.
    }
    int inside = solve(n - 1); // Wait for the smaller box.
    return inside + 2; // Collect this box's pair on the way out.
}`,
    tests:[[[3],6,"The calls reach 0, then return 2, 4 and 6."],[[0],0,"The base case finishes immediately."],[[1],2,"The empty centre gives 0. One waiting box adds 2."]],
    limits:"Choose a whole number from 0 to 9.",
    valid:([n])=>n>=0&&n<=9,
    quiz:["What happens immediately after solve(0) returns zero?","The call for one box adds 2","All boxes reopen","The outermost box returns zero","The most recent waiting call resumes first. It belongs to the innermost box."]
  },
  {
    at:[0,72],diagram:"Call tree",
    task:"Practise passing information to a recursive helper. A jar already contains start coins. Add three coins at each of n stops and return the final count.",
    story:["The travelling tip jar","Kit passes a jar down a line of market stalls. Each friend drops in three coins and passes along the jar and the number of stops left. Pip checks the final total.","jar","coins","jar"],
    plan:["Give the helper two parameters, the stops left and the current number of coins. The first call receives the starting amount.","When no stops remain, return the amount already in the jar.","Otherwise pass one fewer stop and three more coins to the next call. Each earlier call passes the finished answer back unchanged."],
    trap:"A total kept outside the method might carry over between runs. Pass the current amount in each call so every run starts with the given value.",
    term:["Accumulator","A parameter carrying the result built so far. Here coins is the accumulator."],
    approaches:["Adding three after each call returns also works. Passing the total forward lets us see it at every stop. A loop would keep O(n) time with O(1) memory, and start + 3 × n gives the final total directly."],
    time:"O(n) because each call handles one of n stops.",
    space:"O(n) because Java keeps each call waiting even when it only needs to return the helper’s answer.",
    code:`static int solve(int n, int start) {
    return visit(n, start); // Begin with the existing coins.
}
static int visit(int left, int coins) {
    if (left == 0) {
        return coins; // The jar already holds the answer.
    }
    return visit(left - 1, coins + 3); // Pass both updated values.
}`,
    tests:[[[3,2],11,"The amounts passed forward are 2, 5, 8 and 11."],[[0,7],7,"No new coins arrive. The original seven stay in the jar."],[[1,0],3,"One stop adds three coins to an empty jar."]],
    limits:"Choose 0 to 8 stops and 0 to 20 starting coins.",
    valid:([n,start])=>n>=0&&n<=8&&start>=0&&start<=20,
    quiz:["Which call follows visit(2, 5)?","visit(1, 8)","visit(2, 8)","visit(1, 5)","One stop has been used and three coins added."]
  },
  {
    at:[0,73],diagram:"Call tree",
    task:"Use recursion to add the first n natural numbers, starting at 1 and including n.",
    story:["The staircase lantern count","Kit hangs one lantern on step one, two on step two and one more on each higher step. Pip counts the lower steps first, then adds each higher step’s lanterns.","step","n","stair"],
    plan:["A staircase with just one step has one lantern. Return 1 for that base case.","For a taller staircase, ask for the sum on the first n − 1 steps.","Add n lanterns for the top step. The lower steps and the top step cover the entire staircase exactly once."],
    trap:"The base case n == 1 assumes n is positive. Starting at zero with that rule would keep moving away from 1.",
    term:["Recurrence","A rule expressing an answer through smaller answers. Here sum(n) equals sum(n − 1) + n."],
    approaches:["The requested recursive method adds one step per call. A loop needs the same number of additions but only constant extra space. Pairing first and last gives the shortcut n × (n + 1) / 2 in O(1) time for these inputs."],
    time:"O(n) because reducing the step count by one produces n calls.",
    space:"O(n) because each call remembers its own step number while waiting.",
    code:`static int solve(int n) {
    if (n == 1) {
        return 1; // The first step holds one lantern.
    }
    int below = solve(n - 1); // Count the lower steps.
    return below + n; // Include this step as well.
}`,
    tests:[[[5],15,"The returned totals are 1, 3, 6, 10 and 15."],[[1],1,"The first call reaches the base case."]],
    limits:"Choose 1 to 12 steps for the call tree.",
    valid:([n])=>n>=1&&n<=12,
    quiz:["If solve(4) returned 10, what does solve(5) do next?","Add 5","Add 4 again","Multiply by 5","Ten already includes step 4. Only the fifth step remains."]
  },
  {
    at:[0,74],diagram:"Call tree",
    task:"Calculate n factorial recursively. Multiply the positive integers through n and return a 64-bit Java long. Zero factorial equals one.",
    story:["The prize drawing tree","Kit chooses a prize winner from n names, then asks Pip how many ways the remaining prizes can be assigned, one per person. Every first choice allows the same number of later arrangements.","name","n","ticket"],
    plan:["With no names left there is exactly one way to finish, by assigning nothing. Return 1.","Ask how many ways there are to assign the remaining n − 1 prizes after choosing one winner.","Multiply that smaller answer by n, the number of choices for this winner. Keep the product in a long throughout."],
    trap:"Returning zero for the empty case makes every later product zero. An int can also overflow starting at 13!, so use long.",
    term:["long","Java’s signed 64-bit whole-number type. It can hold every factorial from 0! through the sheet’s maximum, 15!."],
    approaches:["Listing every arrangement takes at least n! visits. Recursion counts them by multiplying the choices. A loop makes the same products without keeping a stack of waiting calls."],
    time:"O(n) because each positive input leads to one smaller call and one multiplication.",
    space:"O(n) because n calls can be waiting when the base case is reached.",
    code:`static long solve(int n) {
    if (n == 0) {
        return 1L; // One way to assign no prizes.
    }
    long fewer = solve(n - 1); // Count the remaining assignments.
    return n * fewer; // A long keeps the large product.
}`,
    tests:[[[4],24,"Each of four first choices leaves six ways to assign the rest."],[[0],1,"One empty assignment is possible."],[[13],6227020800,"Thirteen times 12! exceeds the maximum value of an int but fits in a long."]],
    limits:"Choose a whole number from 0 to 15.",
    valid:([n])=>n>=0&&n<=15,
    quiz:["Why is the starting answer 1 at n = 0?","An empty assignment is one valid finish","Multiplication must start at zero","Zero has one digit","There is exactly one way to arrange no remaining names. Multiplying by 1 preserves every later choice."]
  }
];
