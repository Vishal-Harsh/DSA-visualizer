'use strict';

module.exports = [
  {
    at:[12,24],
    task:"Count the nodes of a complete binary tree. Every level except possibly the last is full, and the last level fills from the left without gaps.",
    story:["The packed theatre balcony","Kit checks the left and right ends of a tiered theatre. If both stairways reach the same floor, Pip counts that entire full section from its height. Only uneven sections need another visit.","section","root","stair"],
    plan:["From the root of this section, count the nodes on the path taking only left links. Then count the path taking only right links.","If both heights match, completeness guarantees a full section. Its levels contain 1, 2, 4 and successively doubled counts, totalling 2 raised to its height minus 1.","If the heights differ, count this root and ask both children for their counts. At most one child can have a partly filled last level."],
    trap:"Equal outside heights prove fullness only under the complete-tree promise. Interior holes in a general tree can hide between these paths.",
    term:["Perfect binary tree","A tree whose every level is completely filled. It has 2 to the power h minus 1 nodes when its height is h levels."],
    approaches:["Visiting every node once needs O(n) time. Checking the outside paths lets us count a perfect section without visiting all of its interior nodes."],
    time:"O(log² n) in the worst case. There are O(log n) partly filled levels, and each height check walks at most O(log n) links.",
    space:"O(log n) because recursive calls wait along one path of a complete tree.",
    code:`static int solve(Tree root) {
    int left = 0;
    Tree node = root;
    while (node != null) {
        left++; // Count the leftmost path.
        node = node.left;
    }
    int right = 0;
    node = root;
    while (node != null) {
        right++; // Count the rightmost path.
        node = node.right;
    }
    if (left == right) {
        return (1 << left) - 1; // A full section, including an empty one.
    }
    int a = solve(root.left);
    int b = solve(root.right);
    return 1 + a + b; // Include this root once.
}`,
    tests:[[[[8,3,2,6,1,7]],6,"There is one root, a full left section of three nodes and a right section of two."],[[[1,2,3,4,5,6,7]],7,"Both outside heights equal 3, so the shortcut gives 8 minus 1."],[[[5]],1,"One level gives two minus one."]],
    limits:"Use 1 to 12 values from −99 to 99 in level order. Leave out all nulls, since this tree fills from the left.",
    valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>x!=null&&Math.abs(x)<=99),
    quiz:["How many nodes are in a perfect tree of four levels?","15","16","8","The four levels hold 1, 2, 4 and 8 nodes. Add them to get 15."]
  },
  {
    at:[12,25],
    task:"Rearrange the original tree into a single chain in preorder. Each right link points to the next node. Clear every left link. Do not create any replacement nodes. The result uses level order with null for missing left links.",
    story:["The branching train yard","Kit uncouples the right train and hooks it to the far right of the left train. Pip moves that joined train onto the main line. Repeat at the next carriage until no side tracks remain.","carriage","node","train"],
    plan:["Stand at the current node. If there is no left train, simply follow the right link.","Otherwise follow the right links inside the left subtree until a free right connector appears. Attach the old right subtree there before changing the current links.","Move the left subtree onto the current right link and clear the left link. Advancing right now visits the original left subtree before the original right one."],
    trap:"Reassigning node.right before saving its old train would disconnect a whole branch. Attach that branch to the free connector first.",
    term:["Preorder","Visit the current node, then everything on the left, then everything on the right."],
    approaches:["Saving all nodes in preorder and reconnecting them costs O(n) extra references. An explicit stack reduces this to O(h) for height h. Reusing a free right link stores the return route inside the existing tree."],
    time:"O(n) because the main walk advances once per node and each original right edge is scanned for a free connector at most once.",
    space:"O(1) because two moving references are enough and no new nodes are made.",
    code:`static Tree solve(Tree root) {
    Tree node = root;
    while (node != null) {
        if (node.left != null) {
            Tree end = node.left;
            while (end.right != null) {
                end = end.right; // Find a free right connector.
            }
            end.right = node.right; // Preserve the old right branch first.
            node.right = node.left;
            node.left = null; // No side track remains here.
        }
        node = node.right;
    }
    return root;
}`,
    tests:[[[[1,2,5,3,4]],[1,null,2,null,3,null,4,null,5],"The new right links follow 1, 2, 3, 4, 5. All left links are null."],[[[7,null,8]],[7,null,8],"An existing right-only train needs no change."],[[[]],[],"There are no carriages to join."]],
    limits:"Use up to 10 entries, counting nulls, with values from −99 to 99. Use [] for an empty tree.",
    valid:([a])=>a.length<=10&&a.every(x=>x==null||Math.abs(x)<=99),
    quiz:["Which branch must come immediately after the root if it exists?","The left subtree","The right subtree","Whichever value is smaller","Preorder records the root before the entire left subtree and then the entire right subtree."]
  },
  {
    at:[12,26],diagram:"Traversal clues",
    task:"Which two traversal types guarantee one binary tree when values are distinct? The codes are 1 for preorder, 2 for inorder and 3 for postorder. Return true only for a pair that always suffices.",
    story:["The two missing map clues","Kit sorts two clue cards. The inorder card divides the map into left and right regions. Pip needs a different card to identify the starting landmark. Can they rebuild the whole map?","clue","a","card"],
    plan:["In preorder the first value identifies the root. In postorder the last value identifies it. A second copy of the same traversal adds no new clue.","Inorder places the left subtree before the root and the right subtree after it. Distinct values let us locate the root exactly once.","Check for two different types with one inorder card. Without inorder, even a parent with one child can place that child on either side and keep the same preorder and postorder."],
    trap:"Preorder and postorder together cannot always tell a lone left child from a lone right child. The question needs a guarantee for all trees.",
    term:["Unique reconstruction","Only one possible tree with these values and child positions matches the supplied traversals."],
    approaches:["Listing every ordered pair of types also takes constant work because there are only nine pairs. The two-part rule explains the reason and handles both input orders without enumerating cases."],
    time:"O(1) because the method checks only two traversal codes.",
    space:"O(1) because it remembers just two true-or-false facts.",
    code:`static boolean solve(int a, int b) {
    boolean different = a != b; // Repeating a clue adds no information.
    boolean split = a == 2 || b == 2; // Inorder reveals the left-right split.
    return different && split;
}`,
    tests:[[[2,3],true,"Postorder identifies the root. Inorder separates its children."],[[1,3],false,"A lone child may be on either side without changing these two visits."],[[2,2],false,"Two inorder copies do not identify the root."],[[1,2],true,"Preorder gives each root first. Inorder splits the two sides."]],
    limits:"Choose two codes from 1, 2 and 3.",
    valid:([a,b])=>a>=1&&a<=3&&b>=1&&b<=3,
    quiz:["Which clue divides the two subtrees once the root is known?","Inorder","Preorder","Postorder","Inorder lists all left-side values before the root and all right-side values after it."]
  }
];
