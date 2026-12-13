'use strict';

module.exports = [
  {
    at:[13,5],bst:true,
    task:"Remove the node whose value equals key from a binary search tree. Keep the ordering rule. Return the updated root or the original tree when the key is missing.",
    story:["The orchard vacancy","Kit removes a numbered orchard post. A lone branch takes its place. When both sides are occupied, Pip brings over the next larger tag and closes the gap where that tag came from.","post","node","tree"],
    plan:["Search for the key. Keep the parent so its link can be repaired. If the search misses, return the tree unchanged.","When both children exist, take the smallest tag in the right subtree. Copy it to the target, then remove that replacement node from its former position. It has no left child.","Now at most one child remains at the position being removed. Connect its parent straight to that child, or to null for a leaf. If the root itself is removed, return the child."],
    trap:"Copying the next larger tag is only half the job. Remove its original node too or the value appears twice.",
    term:["Inorder successor","The next larger value in sorted order. For a node with a right subtree this is the leftmost node of that subtree."],
    approaches:["Making a full sorted list, removing the key and rebuilding costs O(n) work and storage. A search path and a local link repair preserve all unaffected branches. Several valid resulting shapes can exist."],
    time:"O(h) because the search followed by a possible successor walk goes down at most the tree height h.",
    space:"O(1) because a fixed number of references handle every case.",
    code:`static Tree solve(Tree root, int key) {
    Tree parent = null;
    Tree node = root;
    while (node != null && node.val != key) {
        parent = node;
        node = key < node.val ? node.left : node.right;
    }
    if (node == null) {
        return root; // No matching post.
    }
    if (node.left != null && node.right != null) {
        Tree target = node;
        parent = node;
        node = node.right;
        while (node.left != null) {
            parent = node;
            node = node.left; // Find the next larger tag.
        }
        target.val = node.val; // Remove the old copy below.
    }
    Tree child = node.left != null ? node.left : node.right;
    if (parent == null) {
        return child; // The old root leaves directly.
    }
    if (parent.left == node) {
        parent.left = child;
    } else {
        parent.right = child;
    }
    return root;
}`,
    tests:[[[[8,3,12,1,6,10,15],8],[10,3,12,1,6,null,15],"The next higher tag is 10. Move it to the root and remove its old copy."],[[[3,2],3],[2],"Only one child remains. It becomes the new root."],[[[3],3],[],"Deleting a lone root leaves no nodes."],[[[3,1,5],4],[3,1,5],"The key is missing, so the tree stays unchanged."],[[[4,2,6,null,null,null,7],4],[6,2,7],"The immediate right child supplies the replacement and its own child stays connected."]],
    limits:"Use a nonempty BST with up to 12 entries, counting nulls. Choose distinct values and a key from −99 to 99.",
    valid:([a,k])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||Math.abs(x)<=99)&&Math.abs(k)<=99,
    quiz:["Why can the leftmost node of the right subtree be removed with a simple link change?","It has no left child","It has no parent","It always has two children","If it had a left child, we could move farther left."]
  },
  {
    at:[13,6],bst:true,
    task:"Return the kth smallest and the kth largest BST values, in that order. Counting starts at one.",
    story:["The two award queues","Kit hands out numbered medals from the lowest number upwards. Pip starts at the highest number and works down. They each keep the medal handed out on turn k.","medal","node","star"],
    plan:["Inorder visits left, parent, right and gives sorted BST values. Reversing the child order visits largest first.","For each direction, push the chain towards its first extreme onto a stack. Pop the top to collect the next value and decrease the remaining count.","Once the count reaches zero, return that value. Otherwise explore the opposite subtree and continue. Run once in each direction."],
    trap:"A rank differs from an array index. The very first value taken from the stack is rank 1.",
    term:["Rank","A position in sorted order. Rank 1 is the first item in the chosen direction."],
    approaches:["Collecting and sorting all keys uses O(n log n) time. Inorder already sorts a BST in O(n) time. Stopping two directed walks at rank k avoids examining every key when k is small."],
    time:"O(h + k) because each walk pops k values and can have at most h unfinished nodes still on the stack.",
    space:"O(h) for a stack containing a path of height h. The two walks run one after the other.",
    code:`static int[] solve(Tree root, int k) {
    int small = rank(root, k, true);
    int large = rank(root, k, false);
    return new int[]{small, large};
}
static int rank(Tree node, int remaining, boolean ascending) {
    Stack<Tree> path = new Stack<>();
    while (node != null || !path.isEmpty()) {
        while (node != null) {
            path.push(node);
            node = ascending ? node.left : node.right;
        }
        node = path.pop(); // Take one medal in this direction.
        remaining--;
        if (remaining == 0) {
            return node.val;
        }
        node = ascending ? node.right : node.left;
    }
    return -1; // Unreachable for a valid k.
}`,
    tests:[[[[6,3,9,1,4,7,12],2],[3,9],"The first two ascending keys are 1 and 3. The first two descending keys are 12 and 9."],[[[3,1,5],2],[3,3],"The middle rank is the same from both ends."],[[[0],1],[0,0],"Zero is the only available value."]],
    limits:"Use a nonempty BST with up to 12 entries, counting nulls, and distinct numbers from 0 to 99. Choose k from 1 through the number of real nodes.",
    valid:([a,k])=>a.length<=12&&a.every(x=>x==null||x>=0&&x<=99)&&k>=1&&k<=a.filter(x=>x!=null).length,
    quiz:["For the kth largest value, which links should be followed first?","Right links","Left links","Only parent links","BST right subtrees contain the larger keys. Reverse inorder reaches those keys first."]
  },
  {
    at:[13,7],
    task:"Check whether an ordinary binary tree is a strict BST. Every left subtree must hold smaller values, and every right subtree must hold larger ones. Equal values fail.",
    story:["The book inspector","Kit reads numbered books in left-shelf, centre, right-shelf order. Pip remembers just the previous number and rings a bell if the next number fails to rise.","book","node","book"],
    plan:["In a valid BST, an inorder walk lists every key in strictly increasing order because the entire left side precedes its parent and the entire right side follows it.","Use a stack to descend left. Pop the next node and compare it with the previously visited node. A tie or drop means false.","Remember this node and explore its right side. If every adjacent pair rises, every subtree obeys the rule too."],
    trap:"Local parent-child comparisons can miss a value that violates a higher ancestor’s limit. Checking the full inorder sequence catches it.",
    term:["Strictly increasing","Every value must be greater than the value immediately before it. Ties are forbidden."],
    approaches:["Checking every descendant against each ancestor can cost O(n²) on a chain. Saving the whole inorder sequence needs O(n) space. Comparing neighbours as they arrive needs only the active path and the last node."],
    time:"O(n) because a valid tree requires each node to enter and leave the stack once.",
    space:"O(h) for a stack along one path of height h.",
    code:`static boolean solve(Tree root) {
    Stack<Tree> path = new Stack<>();
    Tree node = root;
    Tree previous = null; // Any integer, even the smallest, can come first.
    while (node != null || !path.isEmpty()) {
        while (node != null) {
            path.push(node);
            node = node.left;
        }
        node = path.pop();
        if (previous != null && previous.val >= node.val) {
            return false; // A tie or a drop breaks the order.
        }
        previous = node;
        node = node.right;
    }
    return true;
}`,
    tests:[[[[8,4,12,2,10]],false,"Ten is a right child of 4 but lies in the left subtree of 8. Inorder drops from 10 to 8."],[[[8,4,12,2,6]],true,"The values appear as 2, 4, 6, 8, 12."],[[[5,5]],false,"The repeated value breaks strict ordering."],[[[-9]],true,"A lone negative key is valid."]],
    limits:"Use a nonempty binary tree of up to 12 entries, counting nulls. Values can range from −99 to 99. Repeats are allowed as test input.",
    valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||Math.abs(x)<=99),
    quiz:["Which inorder sequence passes a strict BST test?","1, 3, 5","1, 3, 3","3, 1, 5","Every value in the first sequence is larger than the previous value."]
  },
  {
    at:[13,8],bst:true,
    task:"Find the lowest common ancestor of two keys p and q in a BST. Return the node itself. Its subtree appears in level order with the ancestor first.",
    story:["The shared trail marker","Kit tracks two hikers by their numbered destinations. While both hikers turn the same way, Pip follows them farther down. Their last shared marker is where they split or one stops.","marker","node","flag"],
    plan:["Start at the root. If both destinations are smaller than the current key, their lowest shared stop is in the left subtree.","If both are larger, continue right.","Otherwise the paths separate here or one destination is this node. Return it immediately because no child can then contain both routes."],
    trap:"Using <= to decide a left turn can skip a destination equal to the current key. A node may be its own ancestor.",
    term:["Lowest common ancestor","The deepest node on both routes from the root to the chosen keys."],
    approaches:["Searching the full binary tree or building parent links uses up to O(n) work. Ordering in a BST keeps only one shared search path. A loop follows this path with constant extra space."],
    time:"O(h) because the search follows at most one path of height h.",
    space:"O(1) because no parent table or list of paths is saved.",
    code:`static Tree solve(Tree root, int p, int q) {
    Tree node = root;
    while (node != null) {
        if (p < node.val && q < node.val) {
            node = node.left; // Both hikers turn left.
        } else if (p > node.val && q > node.val) {
            node = node.right; // Both hikers turn right.
        } else {
            return node; // A split or a destination.
        }
    }
    return null; // Both keys are promised to exist.
}`,
    tests:[[[[8,4,12,2,6,10,14],2,6],[4,2,6],"Both hikers turn left at 8 and split at 4. The answer is the node labelled 4."],[[[8,4,12,2,6],4,6],[4,2,6],"The first hiker stops at 4, so that node is shared."],[[[8,4,12],4,12],[8,4,12],"The routes split at the root."]],
    limits:"Use a nonempty BST with up to 12 entries, counting nulls. Use different numbers from 1 to 99 and choose two existing keys.",
    valid:([a,p,q])=>a.length<=12&&a.includes(p)&&a.includes(q)&&a.every(x=>x==null||x>=1&&x<=99),
    quiz:["At key 8 the destinations are 10 and 12. What next?","Move to the right subtree","Stop at 8","Move to the left subtree","Both keys are larger, so a lower common ancestor is on the right."]
  },
  {
    at:[13,9],
    task:"Build a BST from the given valid preorder list of distinct values. Return its root, displayed in level order with null for missing children.",
    story:["The numbered cabin register","Kit rebuilds a forest lodge from the order guests checked in. Smaller numbers open left corridors. When a larger number arrives, Pip backtracks through unfinished corridors to find its right-hand doorway.","cabin","node","house"],
    plan:["Use the first preorder value as the root. A stack keeps the ancestors still waiting for a possible right child.","A smaller value belongs to the left of the stack top. A larger value ends one or more left-side visits.","For a larger value, pop every smaller ancestor. Attach the new node on the right of the last popped one. Push each new node once."],
    trap:"When a value exceeds several unfinished ancestors, stopping after a single pop can attach it below the wrong parent.",
    term:["Preorder","The node is recorded before its left subtree and then its right subtree. BST ordering tells us when a left subtree ends."],
    approaches:["Inserting each value by searching from the root can take O(n²) for sorted input. A stack retains the useful search path so no earlier path needs to be rebuilt."],
    time:"O(n) because each node is pushed once and popped at most once over the whole construction.",
    space:"O(h) extra for the unfinished ancestor stack plus O(n) nodes for the returned tree.",
    code:`static Tree solve(int[] preorder) {
    Tree root = new Tree(preorder[0]);
    Stack<Tree> path = new Stack<>();
    path.push(root);
    for (int i = 1; i < preorder.length; i++) {
        Tree node = new Tree(preorder[i]);
        Tree parent = path.peek();
        if (node.val < parent.val) {
            parent.left = node; // Continue down the left side.
        } else {
            while (!path.isEmpty() && path.peek().val < node.val) {
                parent = path.pop(); // Finish every smaller ancestor.
            }
            parent.right = node; // Use the last ancestor removed.
        }
        path.push(node);
    }
    return root;
}`,
    tests:[[[[8,4,1,6,12,10]],[8,4,12,1,6,10],"Six belongs to the right of 4. Twelve backtracks past 6 and 8 to become the right child of 8."],[[[1,2,3]],[1,null,2,null,3],"Increasing preorder produces only right children."],[[[6]],[6],"The first cabin is the entire lodge."]],
    limits:"Enter a valid BST preorder of 1 to 10 different integers from 1 to 99. After entering a right subtree, you cannot return to its parent’s smaller side.",
    valid:([a])=>{
      if(a.length<1||a.length>10||new Set(a).size!==a.length||a.some(v=>v<1||v>99))return false;
      const s=[];
      let min=0;
      for(const x of a){
        if(x<=min)return false;
        while(s.length&&s.at(-1)<x)min=s.pop();
        s.push(x);
      }
      return true;
    },
    quiz:["What does increasing preorder [2, 4, 6] build?","A chain of right children","A chain of left children","A balanced tree rooted at 4","Two must be the root. Every later value is larger and belongs on the right."]
  }
];
