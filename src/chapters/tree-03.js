'use strict';

// Save a child's result until both sides are ready, then release both entries.
// Explicit stacks also handle long single branches without Java recursion.
function combine(type,initial,join,result){
  return `static ${type} solve(Tree root) {
${initial}
    Stack<Tree> path = new Stack<>();
    HashMap<Tree, Integer> done = new HashMap<>();
    path.push(root);
    while (!path.isEmpty()) {
        Tree node = path.peek(); // Keep this place while children work.
        if (node.left != null && !done.containsKey(node.left)) {
            path.push(node.left);
        } else if (node.right != null && !done.containsKey(node.right)) {
            path.push(node.right);
        } else {
            int left = done.getOrDefault(node.left, 0);
            int right = done.getOrDefault(node.right, 0);
${join}
            done.remove(node.left); // Their parent has used both reports.
            done.remove(node.right);
            path.pop();
        }
    }
    return ${result};
}`;
}
const small = {
  limits:"Choose a nonempty tree with at most 12 entries, counting nulls. Use values from −99 to 99.",
  valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||Math.abs(x)<=99)
};
const work = {
  time:"O(n) on average. Each node enters and leaves the stack once. Looking up a saved child report usually takes constant time.",
  space:"O(h) for a path of height h and the completed child reports still needed along that path."
};

module.exports = [
  {
    ...work,at:[12,8],
    task:"Check whether the tree is height-balanced. At every node, the two subtree heights must differ by at most one.",
    story:["The treehouse safety check","Kit inspects the lowest balconies first. Pip hands up the heights of the two completed wings. A difference of two or more anywhere stops the inspection.","balcony","node","house"],
    plan:["An empty tree passes. Put the root on a stack, which keeps the last unfinished balcony on top.","Finish its left and right children before reading their heights from a map. A missing wing has height zero.","Return false if the absolute difference exceeds one. Otherwise save one plus the taller height for the parent. Discard the used child reports and go back up."],
    trap:"Checking the root alone can miss an unbalanced wing lower down. Every balcony needs its own check.",
    term:["Height","The number of nodes on a longest downward path. Here an empty subtree has height zero."],
    approaches:["Recomputing the height below every node can revisit a long branch many times and cost O(n²). A bottom-up walk computes each height once. The explicit stack also avoids deeply nested Java calls."],
    code:combine("boolean",`    if (root == null) {
        return true; // An empty tree has no failing node.
    }`,`            if (Math.abs(left - right) > 1) {
                return false; // The two heights are too far apart.
            }
            done.put(node, 1 + Math.max(left, right));`,"true"),
    tests:[[[[5,3,8,1]],true,"The root’s left and right heights are 2 and 1. Every other difference also fits."],[[[5,3,8,1,null,7,null,2]],false,"At 3 the left height is 2 and the right height is zero, even though the root differs by just one."],[[[]],true,"There is no node breaking the balance rule."]],
    limits:"Use up to 12 entries, counting nulls, with values from 1 to 99. Use [] for no tree.",
    valid:([a])=>a.length<=12&&a.every(x=>x==null||x>=1&&x<=99),
    quiz:["Which pair of heights fails the test?","3 and 1","2 and 1","0 and 0","The absolute difference of 3 and 1 is 2, larger than the allowed one."]
  },
  {
    ...small,...work,at:[12,9],
    task:"Find the longest simple path anywhere in the tree. Return its length in edges, the links between nodes. The path may avoid the root.",
    story:["The longest forest zipline","Kit measures the longest rope dropping down each side of a fork. Pip ties both ropes there to test a record route, but passes just the longer rope upwards for the next fork.","fork","node","tree"],
    plan:["Use a stack to keep unfinished forks. Visit both children before combining their saved heights. Treat a missing side as zero.","The height in nodes of each child subtree is the number of edges reachable from this fork on that side. Add the two heights to test the best path turning here.","Update the longest path seen anywhere. Send one plus the larger height upwards. A path going to a parent can keep only one downward side."],
    trap:"A single node has height one but diameter zero. Count only links when measuring the diameter.",
    term:["Diameter","The largest number of edges on any path that never visits a node twice."],
    approaches:["Starting a search at every node can take O(n²) work. Every simple path has one highest node. Testing the best two sides at each possible high point avoids all those searches."],
    code:combine("int","    int best = 0;",`            best = Math.max(best, left + right); // Test a path through this fork.
            done.put(node, 1 + Math.max(left, right)); // Pass a single arm up.`,"best"),
    tests:[[[[1,2,3,4,5]],3,"The route 4 to 2 to 1 to 3 uses three edges."],[[[7]],0,"There is no edge to travel."],[[[1,2,null,3,4,5,null,null,6]],4,"The path 5 to 3 to 2 to 4 to 6 lies entirely below the root."]],
    quiz:["What is the diameter of a straight chain of four nodes?","3","4","1","Three links connect the four consecutive nodes."]
  },
  {
    ...small,...work,at:[12,10],
    task:"Return the largest sum along a path of one or more connected nodes. You may start and end anywhere. A node can appear only once.",
    story:["The treasure toll trail","Kit collects coins on some trails and pays tolls on others. At every crossing Pip tries both profitable branches for a record trip. Only one branch can continue uphill.","crossing","node","coin"],
    plan:["Keep unfinished crossings on a stack. Save the best downward sum for each finished child. Start the record with a real node so an all-negative tree still gives a valid trip.","A negative branch would only reduce the sum. Replace each negative child report with zero. Combine both remaining reports with the current node to test a record.","Send only the node and its more profitable side to the parent. Passing both sides upwards would create a fork instead of a path."],
    trap:"Starting the answer at zero would allow an empty trip. If every node is negative, the answer is the least negative single node.",
    term:["Downward gain","The greatest sum on a path starting at the current node and moving down through at most one child at a time."],
    approaches:["Trying all possible starting points can cost O(n²) time. Each path has a highest point where its sides meet. Testing the best two sides there covers all possible winners in one walk."],
    code:combine("int","    int best = root.val; // A trip must contain at least one node.",`            left = Math.max(0, left); // Skip a losing branch.
            right = Math.max(0, right);
            best = Math.max(best, node.val + left + right);
            done.put(node, node.val + Math.max(left, right)); // Extend one side only.`,"best"),
    tests:[[[[-8,3,9,null,null,6,4]],19,"The best route is 6 to 9 to 4. Visiting −8 would lower the total."],[[[-6,-2,-9]],-2,"Taking just −2 beats every other nonempty trip."],[[[0]],0,"A single real zero node is a valid trip."]],
    quiz:["Why can only one child’s gain go upwards?","A path cannot split into three directions","One child always has a negative gain","Only left links count","Adding the parent link to two child links would make three branches at one node."]
  },
  {
    ...small,at:[12,11],
    task:"Check whether folding the tree down its centre makes both halves match in shape and values.",
    story:["The reflection pond","Kit follows the left branch of a garden while Pip follows its reflection on the right. When Kit turns left, Pip turns right. Both must reach matching trees or matching gaps.","reflection","a","tree"],
    plan:["Put the left and right children into a waiting line as one pair. A missing child can occupy one place in the pair.","If both are missing, skip them. If only one is missing or the values differ, the reflection fails.","Pair the outside children together and the inside children together. An empty waiting line means all reflected positions matched."],
    trap:"Pairing left with left checks equality in the same orientation. Reflection reverses left and right.",
    term:["Mirror symmetry","The left side has the same shape and labels as the right side after exchanging every left and right turn."],
    approaches:["Making a reversed copy of one side before comparing requires O(n) extra nodes. Comparing pairs directly avoids copying and can stop at the first mismatched position."],
    time:"O(n) because each mirrored pair is examined once, including empty gaps.",
    space:"O(w) because the queue keeps pairs from adjacent levels, with w the widest level.",
    code:`static boolean solve(Tree root) {
    ArrayDeque<Tree[]> pairs = new ArrayDeque<>();
    pairs.add(new Tree[]{root.left, root.right});
    while (!pairs.isEmpty()) {
        Tree[] pair = pairs.remove();
        Tree a = pair[0];
        Tree b = pair[1];
        if (a == null && b == null) {
            continue; // Two empty reflections agree.
        }
        if (a == null || b == null || a.val != b.val) {
            return false;
        }
        pairs.add(new Tree[]{a.left, b.right}); // Outside pair.
        pairs.add(new Tree[]{a.right, b.left}); // Inside pair.
    }
    return true;
}`,
    tests:[[[[8,4,4,1,6,6,1]],true,"The outer 1s and inner 6s match across the centre."],[[[8,4,4,null,6,null,6]],false,"Both 6s are right children. They do not reflect each other."],[[[5]],true,"Both sides of the root are empty."]],
    quiz:["Which child mirrors the left child of the left subtree?","The right child of the right subtree","The left child of the right subtree","The root itself","The two outermost turns must be opposites."]
  },
  {
    ...small,at:[12,12],
    task:"Check that every non-leaf value equals the sum of its immediate children. Missing children count as zero. Leaves pass automatically.",
    story:["The branch bank audit","Kit visits each branch office. Pip adds the two child accounts and checks the parent’s ledger. A tiny office with no smaller branches needs no audit.","office","node","coin"],
    plan:["Begin with the root in a waiting line. Remove one office at a time.","Skip a leaf. For any other office start at zero, then add each existing child’s value and put that child in line.","Compare only this local sum with the current value. Return false on the first mismatch or true when the line is empty."],
    trap:"Adding all descendant values would count money from several generations together. Only immediate children contribute to this check.",
    term:["Leaf","A real node with neither a left child nor a right child."],
    approaches:["Saving every parent and child triple to inspect later needs a second pass and O(n) storage. Checking each node as it leaves the queue lets us stop early and retain just the waiting offices."],
    time:"O(n) because each node enters and leaves the queue at most once.",
    space:"O(w) because the queue holds parts of at most two adjoining levels of maximum width w.",
    code:`static boolean solve(Tree root) {
    ArrayDeque<Tree> queue = new ArrayDeque<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        Tree node = queue.remove();
        if (node.left == null && node.right == null) {
            continue; // A leaf always passes.
        }
        int sum = 0;
        if (node.left != null) {
            sum += node.left.val;
            queue.add(node.left);
        }
        if (node.right != null) {
            sum += node.right.val;
            queue.add(node.right);
        }
        if (sum != node.val) {
            return false; // This office fails its audit.
        }
    }
    return true;
}`,
    tests:[[[[10,4,6,1,3]],true,"Four plus six gives 10, and one plus three gives 4. The three leaves pass automatically."],[[[8,3,5,2]],false,"The root passes, but 3 differs from its only child’s value of 2."],[[[-3]],true,"A negative leaf is still exempt."]],
    quiz:["A node with value 6 has just a right child valued 6. Does this local check pass?","Yes, the missing side contributes zero","No, two children are required","Only when 6 is the root","The child sum is zero plus six, exactly the parent value."]
  }
];
