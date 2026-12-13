'use strict';

const search = {
  bst:true,
  limits:"Use a nonempty binary search tree of up to 12 entries, including nulls. Use distinct values from 1 to 99. Choose a key from 1 to 99.",
  valid:([a,k])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||x>=1&&x<=99)&&k>=1&&k<=99,
  time:"O(h) because each comparison descends one level of a tree of height h. A balanced tree gives O(log n), while one long chain can take O(n).",
  space:"O(1) because a few moving references or values track the search."
};

module.exports = [
  {
    ...search,at:[13,0],
    task:"Explore a binary search tree, or BST. Return the sequence of labels visited when searching for a key. Include the matching label if found. Otherwise stop just before the empty link.",
    story:["The orchard address hunt","Kit follows numbered cottage signs. Every cottage on the left has a smaller address, and every cottage on the right has a larger one. Pip writes each visited address on a route card.","cottage","node","house"],
    plan:["Begin at the root and write down its label. Stop if it equals the requested key.","When the key is smaller, follow the left link. Every label on the right is too large. For a larger key follow the right link instead.","Repeat until the key is found or a missing link ends the path. Return the route including every real node inspected."],
    trap:"Check the ordering rule throughout both subtrees. A larger value anywhere in a left subtree could send a search the wrong way.",
    term:["Binary search tree","A binary tree in which every value on the left of each node is smaller than its value and every value on the right is larger."],
    approaches:["A general tree may require visiting all n nodes. The BST rule excludes one whole side at each comparison. A balanced tree can eliminate about half the remaining nodes at once."],
    space:"O(1) extra for a moving reference, plus at most O(h) values in the returned route.",
    code:`static ArrayList<Integer> solve(Tree root, int key) {
    ArrayList<Integer> route = new ArrayList<>();
    Tree node = root;
    while (node != null) {
        route.add(node.val); // Record this sign before deciding.
        if (node.val == key) {
            break;
        }
        node = key < node.val ? node.left : node.right;
    }
    return route;
}`,
    tests:[[[[8,3,12,1,6,10,15],6],[8,3,6],"Six is smaller than 8 and larger than 3, so the route goes left then right."],[[[8,3,12],4],[8,3],"The right path from 3 is empty. Record only the two real signs."],[[[5],5],[5],"The first sign is already the goal."]],
    quiz:["What does a search for 9 do at a node labelled 12?","Go left","Go right","Stop with a match","Nine is smaller than 12, so only the left side can contain it."]
  },
  {
    ...search,at:[13,1],
    task:"Find a key in a binary search tree. Return the matching node with its entire subtree, or null when absent. The picture shows the subtree in level order and uses [] for null.",
    story:["The garden parcel delivery","Kit carries a box to a numbered garden. Smaller numbers are along the left path and larger numbers along the right. Pip opens the matching garden gate to reveal every tree beneath it.","gate","node","box"],
    plan:["Start at the root. A missing node means the key has no place left to hide.","If this value matches the key, return the existing node. Its child links already hold the requested subtree.","Otherwise follow exactly one link according to whether the key is smaller or larger. Repeat the check."],
    trap:"Returning just node.val discards the children. Return the node itself to preserve the entire matching subtree.",
    term:["Reference","A way to reach an existing object. Returning the reference to a node also gives access to both of its children."],
    approaches:["A full scan can take O(n) time on any tree. Following the BST ordering rule visits only a root-to-target path. Using a loop also avoids waiting recursive calls."],
    code:`static Tree solve(Tree root, int key) {
    Tree node = root;
    while (node != null) {
        if (key == node.val) {
            return node; // Keep this garden and all its branches.
        }
        if (key < node.val) {
            node = node.left;
        } else {
            node = node.right;
        }
    }
    return null; // The selected link was empty.
}`,
    tests:[[[[8,3,12,1,6],3],[3,1,6],"The garden at 3 still has children 1 and 6."],[[[8,3,12],5],[],"Go left at 8, then right at 3. The empty link means no match."],[[[4],4],[4],"The root itself is returned."]],
    quiz:["What should a successful search return here?","The matching node and its subtree","Only true","A copy of the key without children","The caller needs the node so it can follow its child links."]
  },
  {
    ...search,at:[13,2],
    task:"Find the floor and ceiling of a key in a BST. Return the largest value at or below the key first, then the smallest value at or above it. Use −1 for a missing side.",
    story:["The two lift stops","Kit requests a floor in a tower with an express lift. At each sign Pip saves the closest lower or higher stop seen so far. An exact stop meets both needs.","stop","node","stair"],
    plan:["Start with both answers missing. An exact match is both floor and ceiling.","At a smaller value, save it as the new floor and move right. Everything to its left is further below the target.","At a larger value, save it as the new ceiling and move left. When the path ends, return the saved pair."],
    trap:"An equal value belongs to both answers. Looking only for strictly lower and higher neighbours would solve a different problem.",
    term:["Floor and ceiling","The nearest available values below and above the key, including the key itself when present."],
    approaches:["Listing all n values in sorted order requires O(n) work and storage. Two independent searches find each bound in O(h). One search updates both candidates on the same path."],
    code:`static int[] solve(Tree root, int key) {
    int floor = -1;
    int ceil = -1;
    Tree node = root;
    while (node != null) {
        if (node.val == key) {
            return new int[]{key, key}; // Exact stop for both.
        }
        if (node.val < key) {
            floor = node.val;
            node = node.right; // Look for a closer lower stop.
        } else {
            ceil = node.val;
            node = node.left; // Look for a closer higher stop.
        }
    }
    return new int[]{floor, ceil};
}`,
    tests:[[[[8,4,12,2,6,10,14],9],[8,10],"Eight is the last available value below 9. Ten is the first above it."],[[[5,2,7],2],[2,2],"An exact key answers both questions."],[[[5,2,7],1],[-1,2],"There is no stop at or below 1."],[[[5],8],[5,-1],"There is no stop at or above 8."]],
    quiz:["A node holds 6 and the key is 8. What can improve next?","A larger floor in its right subtree","A larger floor in its left subtree","Six must be the ceiling","Every left value is below 6. A value between 6 and 8 can only be on the right."]
  },
  {
    ...search,at:[13,3],
    task:"Return the smallest value in a nonempty BST followed by its largest value.",
    story:["The two end flags","Kit follows left paths to plant a flag at the lowest trail number. Pip starts again at the entrance and takes only right paths to find the largest number.","trail","low","flag"],
    plan:["Start two references at the root. The smallest possible value is always further left when a left child exists.","Follow left links until the next one is empty. Keep this last real node as the minimum.","From the root follow right links until the next one is empty. Return the two endpoint values, lower first."],
    trap:"The leftmost node can still have a right child. Stop when its left link is missing, even if it is not a leaf.",
    term:["Extreme values","The minimum and maximum. The BST rule puts them at the two ends of the inorder walk."],
    approaches:["A general tree needs O(n) checks to guarantee its smallest and largest values. In a BST both can be reached without visiting any inner branches."],
    code:`static int[] solve(Tree root) {
    Tree low = root;
    Tree high = root;
    while (low.left != null) {
        low = low.left; // A smaller value exists.
    }
    while (high.right != null) {
        high = high.right; // A larger value exists.
    }
    return new int[]{low.val, high.val};
}`,
    tests:[[[[4,-2,9,null,1,7]],[-2,9],"The two extreme nodes still have inner children. Their outside links are empty."],[[[-5]],[-5,-5],"The same node is both minimum and maximum."]],
    limits:"Use a nonempty BST of up to 12 entries, including nulls, with distinct values from −99 to 99.",
    valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||Math.abs(x)<=99),
    quiz:["When does the minimum search stop?","At a node with no left child","Only at a leaf","At the root every time","If a smaller value existed beneath this node it would be on the left."]
  },
  {
    ...search,at:[13,4],
    task:"Insert a new value into a nonempty BST. The new value must be absent. Keep the search ordering and return the root of the updated tree.",
    story:["The new orchard sapling","Kit carries a numbered sapling through the orchard. Smaller tags send it left and larger tags right. At the first empty planting spot Pip digs a hole and sets the sapling there.","sapling","node","tree"],
    plan:["Begin at the root and compare the new value to the current label. Choose left for smaller or right for larger.","If that child already exists, continue the search there. Every choice narrows the allowed range for the new label.","At the first empty child link, attach a new node and stop. All older links stay in place. Return the original root."],
    trap:"Changing a local variable to point at a new node does not attach it to the tree. Write into the parent’s left or right field.",
    term:["Insertion","Adding a new node while keeping the rules of the data structure true."],
    approaches:["Collecting the values, sorting again and rebuilding the whole tree changes its shape and needs at least O(n) work. Following one search path changes just one child link."],
    space:"O(1) extra because the loop remembers one moving node and creates one new tree node.",
    code:`static Tree solve(Tree root, int value) {
    Tree node = root;
    while (true) {
        if (value < node.val) {
            if (node.left == null) {
                node.left = new Tree(value); // Plant on the left.
                break;
            }
            node = node.left;
        } else {
            if (node.right == null) {
                node.right = new Tree(value); // Plant on the right.
                break;
            }
            node = node.right;
        }
    }
    return root;
}`,
    tests:[[[[8,3,12,1,6],10],[8,3,12,1,6,10],"Ten is larger than 8 and smaller than 12. Plant it to the left of 12."],[[[3],-1],[3,-1],"A negative key can be a left child."],[[[2],5],[2,null,5],"A larger key fills the empty right link."]],
    limits:"Use a nonempty BST of up to 11 entries, counting nulls. Use distinct values from −99 to 99. Choose a new value in that range.",
    valid:([a,v])=>a[0]!=null&&a.length<=11&&a.every(x=>x==null||Math.abs(x)<=99)&&Math.abs(v)<=99&&!a.includes(v),
    quiz:["How many old child links must be replaced with new nonempty links in this insertion?","One","Two","Every link on the path","A new leaf occupies exactly one previously empty position."]
  }
];
