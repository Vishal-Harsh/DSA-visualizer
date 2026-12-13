'use strict';

const small = {
  limits:"Choose a nonempty tree with at most 12 entries, counting nulls. Use values from −100 to 100.",
  valid:([a])=>a[0]!=null&&a.length<=12&&a.every(v=>v==null||Math.abs(v)<=100)
};

// Each walk visits a node once. The point at which the visitor records it
// determines the order. Build the three Java examples from that distinction.
function walk(when){
  const steps=[
    '    walk(node.left, order); // Finish the left branch.',
    '    walk(node.right, order); // Finish the right branch.'
  ];
  steps.splice(when,0,'    order.add(node.val); // Record this node here.');
  return `static ArrayList<Integer> solve(Tree root) {
    ArrayList<Integer> order = new ArrayList<>();
    walk(root, order);
    return order;
}
static void walk(Tree node, ArrayList<Integer> order) {
    if (node == null) {
        return; // A missing branch adds nothing.
    }
`+steps.join('\n')+`
}`;
}
const dfs = {
  ...small,
  time:"O(n) because each of n nodes is visited once and contributes one value.",
  space:"O(h) for the chain of waiting calls, where h is the height in nodes, plus O(n) returned values."
};

module.exports = [
  {
    at:[12,0],
    task:"Explore a binary tree by counting its leaves. Each node has up to two children. A leaf has no children. An empty tree has zero leaves.",
    story:["The orchard nest census","Kit starts at the trunk and follows every fork. Pip places a nest only at a branch tip. Together they count the tips on both sides.","branch","root","tree"],
    plan:["Begin at the root, the top node. A missing branch, written null in Java, adds zero.","At a real node check its left and right links. If both are missing, count one leaf.","Otherwise ask for the leaf count in each child’s smaller tree. Add those two counts."],
    trap:"One missing child is not enough for a leaf. Check both links with &&, which means both conditions must hold.",
    term:["Subtree","A node together with everything reachable below it. A binary tree has a left and a right subtree, each of which may be empty."],
    approaches:["Listing all leaves before counting them also visits every node, but can store many unnecessary values. Combining just two counts avoids that list."],
    time:"O(n) because each of n nodes is inspected once.",
    space:"O(h) because at most one path of h waiting calls is needed.",
    code:`static int solve(Tree root) {
    if (root == null) {
        return 0; // No branch here.
    }
    if (root.left == null && root.right == null) {
        return 1; // A real branch tip.
    }
    int left = solve(root.left);
    int right = solve(root.right);
    return left + right;
}`,
    tests:[[[[6,2,9,null,5]],2,"Nodes 5 and 9 have no children. Node 2 has a right child."],[[[3]],1,"A lone root is also a leaf."],[[[]],0,"No nodes means no leaves."]],
    limits:"Use up to 12 entries, counting nulls. Values can be 0 to 99. Use [] for no tree.",
    valid:([a])=>a.length<=12&&a.every(v=>v==null||(v>=0&&v<=99)),
    quiz:["Can a root also be a leaf?","Yes, if it has no children","No, roots always have two children","Yes, if it has one child","A single-node tree starts and ends at the same node."]
  },
  {
    ...dfs,at:[12,1],code:walk(1),
    task:"Return the values from an inorder walk. For each node visit its left subtree, record this node, then visit its right subtree.",
    story:["The forest photo panorama","Kit photographs the left grove first. Pip takes a picture of the clearing next. Only then do they cross to the right grove. Every smaller grove follows the same rule.","clearing","node","tree"],
    plan:["Follow left links until the next branch is empty. Each unfinished call remembers its clearing.","On returning from the left, write the current value into the shared list.","Visit the right subtree. Stop at each null link without adding anything."],
    trap:"Inorder is sorted only when the tree follows the binary search tree ordering rule. A general binary tree may have any values.",
    term:["Inorder","A tree traversal that records each parent between its two subtrees. Traversal means visiting all the nodes in a chosen order."],
    approaches:["Combining separately copied lists can take O(n²) time on one long branch. Append each value once to a shared list. A later Morris traversal uses temporary links to avoid the call stack."],
    tests:[[[[8,4,9,null,6]],[4,6,8,9],"The left subtree finishes with 4 then 6. Record 8 before 9."],[[[3,5]],[5,3],"Following the left link comes before recording 3, even when its child is larger."],[[[7]],[7],"Both child visits return immediately."]],
    quiz:["When does a node enter an inorder list?","After its left subtree","Before both subtrees","After both subtrees","Inorder places the parent between the left and right visits."]
  },
  {
    ...dfs,at:[12,2],code:walk(0),
    task:"Return the values from a preorder walk. Record each node before visiting its left and then right subtree.",
    story:["The welcome sign trail","Kit puts a welcome sign at every trail entrance before exploring it. Pip writes the entrance numbers in order as they take the left path first at every fork.","sign","node","flag"],
    plan:["Start at the root. If a path has no node, go back to the previous fork.","Write the current value immediately. This guarantees the parent appears before every node below it.","Visit the whole left side, then the whole right side. Each call writes to the same list."],
    trap:"Recording both immediate children before exploring the left child’s descendants would mix two different walking orders.",
    term:["Preorder","A walk that records a parent first, followed by its complete left subtree and then its right subtree."],
    approaches:["Creating a new list per subtree and copying it upwards can take quadratic time on a chain. A shared list avoids those copies. A stack can also hold the next places to visit."],
    tests:[[[[8,4,9,null,6]],[8,4,6,9],"Record the entrance 8 first. Finish 4 and 6 before crossing to 9."],[[[2,null,5,3]],[2,5,3],"The missing left branch contributes no sign."],[[[7]],[7],"One entrance gives one record."]],
    quiz:["Which node always comes first in a nonempty preorder walk?","The root","The lowest left leaf","The rightmost leaf","The parent is recorded before either child. The root is the first parent visited."]
  },
  {
    ...dfs,at:[12,3],code:walk(2),
    task:"Return the values from a postorder walk. Visit both child subtrees, left first, before recording their parent.",
    story:["Closing the forest library","Kit closes each left reading room and then its right neighbour. Pip turns off the parent hall’s lamp only after both wings have closed. The main hall closes last.","room","node","lamp"],
    plan:["An empty room needs no work. Stop a call when the node is null.","Finish every room in the left wing, then finish every room in the right wing.","Record the current room only after both calls return. That makes each parent come after all of its descendants."],
    trap:"A right child may have its own rooms. Finish its whole subtree before recording the parent.",
    term:["Postorder","A walk that records a node after both its subtrees. This order is useful when a parent needs results from both children."],
    approaches:["Returning and copying separate lists can take O(n²) on a chain. Appending to one shared list after each pair of calls avoids copying and keeps only the active path."],
    tests:[[[[8,4,9,null,6]],[6,4,9,8],"Close 6 before 4, then close 9 and finally the main hall 8."],[[[3,null,5]],[5,3],"The right room closes before its parent."],[[[7]],[7],"There are no child rooms to wait for."]],
    quiz:["Which value appears last in postorder?","The root value","The first left leaf","Always the largest value","Both subtrees of the root finish before the root is recorded."]
  },
  {
    at:[12,4],
    task:"Return one list per tree level. Read each level from left to right, starting with the root.",
    story:["The treehouse delivery lift","Kit loads a lift with the houses on one floor. Pip delivers to that floor while writing the next floor’s addresses at the back of a waiting line.","house","queue","house"],
    plan:["Put the root in a queue. A queue removes items in their arrival order. With no root, return an empty list.","Before starting a floor, remember exactly how many houses are waiting. Remove that many, adding each value to this floor’s list.","Put each real left child and then each real right child at the back. After finishing this floor, only the next floor remains."],
    trap:"The queue changes as children join. Save its size before the loop or children may appear in their parents’ row.",
    term:["Breadth-first search","Visiting all nodes at one distance from the start before moving one step farther away."],
    approaches:["Scanning down from the root separately for each floor can take O(n²) on a long chain. Keeping the next floor’s addresses in a queue avoids those return trips."],
    time:"O(n) because every node joins and leaves the queue once.",
    space:"O(w) extra for the queue, where w is the largest number of nodes on one level. The output holds n values.",
    code:`static ArrayList<ArrayList<Integer>> solve(Tree root) {
    ArrayList<ArrayList<Integer>> floors = new ArrayList<>();
    ArrayDeque<Tree> queue = new ArrayDeque<>();
    if (root != null) {
        queue.add(root); // Begin at the first floor.
    }
    while (!queue.isEmpty()) {
        int size = queue.size(); // Freeze this floor's count.
        ArrayList<Integer> row = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            Tree node = queue.remove();
            row.add(node.val);
            if (node.left != null) {
                queue.add(node.left);
            }
            if (node.right != null) {
                queue.add(node.right);
            }
        }
        floors.add(row); // Everyone left in line belongs to the next floor.
    }
    return floors;
}`,
    tests:[[[[6,2,9,null,5,7]],[[6],[2,9],[5,7]],"First deliver to 6. Then deliver to 2 and 9. The final line contains 5 and 7."],[[[]],[],"Without a root the queue never starts."],[[[4]],[[4]],"One house still needs its own row."]],
    limits:"Use up to 12 entries, counting nulls. Values may range from −99 to 99. Use [] for no tree.",
    valid:([a])=>a.length<=12&&a.every(v=>v==null||Math.abs(v)<=99),
    quiz:["Why do we read the queue size before starting each row?","To separate parents from their children","To sort the node values","To skip the root","New children join the back while the current row is being processed."]
  }
];
