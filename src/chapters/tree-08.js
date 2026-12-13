'use strict';

// Reading postorder backwards mirrors an ordinary preorder construction.
// The validation below also rejects pairs describing incompatible shapes.
function construct(reverse){
  const order=reverse?'postorder':'preorder';
  const first=reverse?'n - 1':'0';
  const side=reverse?'right':'left',other=reverse?'left':'right';
  return `static Tree solve(int[] ${order}, int[] inorder) {
    int n = inorder.length;
    Tree root = new Tree(${order}[${first}]); // The first root is known.
    Stack<Tree> path = new Stack<>();
    path.push(root);
    int next = ${first}; // The next inorder landmark.
    for (${reverse?'int i = n - 2; i >= 0; i--':'int i = 1; i < n; i++'}) {
        Tree child = new Tree(${order}[i]);
        Tree parent = path.peek();
        if (parent.val != inorder[next]) {
            parent.${side} = child; // Still exploring the ${side} side.
        } else {
            while (!path.isEmpty() && path.peek().val == inorder[next]) {
                parent = path.pop(); // Finish this side before turning.
                next${reverse?'--':'++'};
            }
            parent.${other} = child; // Begin the remaining side.
        }
        path.push(child);
    }
    return root;
}`;
}
const construction={
  limits:"Use 1 to 9 different integers from −99 to 99 in each list. Both walks must describe the same binary tree.",
  time:"O(n) because each new node joins the stack once and leaves it at most once.",
  space:"O(h) extra for the stack of unfinished ancestors, where h is the height. The returned tree holds n nodes."
};
function morris(pre){
  return `static ArrayList<Integer> solve(Tree root) {
    ArrayList<Integer> order = new ArrayList<>();
    Tree node = root;
    while (node != null) {
        if (node.left == null) {
            order.add(node.val); // No left visit is needed.
            node = node.right;
        } else {
            Tree end = node.left;
            while (end.right != null && end.right != node) {
                end = end.right; // Look for a free link or our own thread.
            }
            if (end.right == null) {
${pre?'                order.add(node.val); // First arrival, before going left.\n':''}                end.right = node; // Leave a temporary way back.
                node = node.left;
            } else {
                end.right = null; // Restore the original tree.
${pre?'':'                order.add(node.val); // The left visit is complete.\n'}                node = node.right;
            }
        }
    }
    return order;
}`;
}
const threaded={
  limits:"Use a nonempty tree with at most 12 entries, counting nulls. Values must be from −100 to 100.",
  valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||Math.abs(x)<=100),
  term:["Thread","A temporary link from the rightmost node of the current node’s left subtree back to the current node. It lets the walk return without a stack."],
  time:"O(n) because each edge is followed a bounded number of times while finding, using and removing the return links.",
  space:"O(1) extra because only two node references are kept. The returned visit list uses O(n) output space."
};

module.exports = [
  {
    ...construction,at:[12,27],code:construct(false),
    task:"Build the unique binary tree described by its preorder and inorder lists. Values are distinct. The returned root is shown in level order, using null for missing children.",
    story:["The new woodland campsite","Kit reads the order in which cabins were first visited. Pip reads a second checklist that marks when each left trail ends. Together they rebuild every path between the cabins.","cabin","child","house"],
    plan:["Preorder starts with the root, then left, then right. Put that root on a stack of unfinished ancestors. Inorder visits left, root, then right.","Read the next preorder value. If the stack top has not reached its inorder turn, attach the new node as its left child.","Otherwise pop every top that matches the next inorder value. Each pop finishes a left side. Attach the new node to the right of the last popped node, then push the new node."],
    trap:"One pop may be too few. Several ancestors may finish their left sides at once, so keep checking the new stack top.",
    term:["Ancestor","A node on the path from the root to another node. A stack keeps the most recently visited unfinished ancestor on top."],
    approaches:["Searching the whole inorder segment for each root can cost O(n²). A map of positions enables expected O(n) recursive construction with O(n) map storage. A stack reads both lists in order and avoids that map."],
    tests:[[[[8,3,1,6,9],[1,3,6,8,9]],[8,3,9,1,6],"Eight is first in preorder. Its left side contains 1, 3 and 6. Its right child is 9."],[[[4,5,6],[4,5,6]],[4,null,5,null,6],"Every node reaches its inorder turn immediately. Each new child goes to the right."],[[[7],[7]],[7],"The first node is the entire tree."]],
    valid:([a,b])=>{
      if(a.length<1||a.length>9||b.length!==a.length||new Set(a).size!==a.length||a.some(v=>Math.abs(v)>99))return false;
      const stack=[];
      let i=0;
      for(const v of a){
        stack.push(v);
        while(stack.length&&stack.at(-1)===b[i]){stack.pop();i++;}
      }
      return i===b.length;
    },
    quiz:["Which value is the root in preorder?","The first","The last","Always the middle","Preorder records a parent before either subtree, so it begins at the root."]
  },
  {
    ...construction,at:[12,28],code:construct(true),
    task:"Reconstruct the binary tree from its postorder and inorder lists of distinct values. The returned root is shown in level order, with null for missing children.",
    story:["The trail closing log","Kit reads the forest closing log backwards. The last gate to close becomes the entrance. Pip retraces the map from the right edge and tells Kit where to attach a left trail.","gate","child","flag"],
    plan:["Read postorder backwards to meet each parent before its right and then its left subtree. Put the final postorder value on the stack as the root.","Read inorder backwards too. If the top gate differs from the next inorder value, the right side is unfinished. Attach the new gate on the right.","Otherwise pop matching gates until the next one differs or the stack empties. Attach the new gate on the left of the last one removed. Push it for the next turn."],
    trap:"With postorder read backwards, the right subtree comes first. Building the left side first can exchange entire branches.",
    term:["Postorder","A visit that records the complete left subtree, then the right subtree, then the parent. The final entry is the root."],
    approaches:["Searching for each root anew in inorder may take O(n²) time. A map can find positions quickly but needs O(n) storage. A stack reading both lists backwards keeps only the unfinished path."],
    tests:[[[[1,6,3,9,8],[1,3,6,8,9]],[8,3,9,1,6],"Eight closes last, so it is the root. Moving backwards reaches 9 before the left branch rooted at 3."],[[[1,2,3],[1,2,3]],[3,2,null,1],"Every new node belongs to the left of its predecessor in the backwards walk."],[[[5],[5]],[5],"A single gate is the entire tree."]],
    valid:([a,b])=>{
      if(a.length<1||a.length>9||b.length!==a.length||new Set(a).size!==a.length||a.some(v=>Math.abs(v)>99))return false;
      const stack=[];
      let i=b.length-1;
      for(let j=a.length-1;j>=0;j--){
        stack.push(a[j]);
        while(stack.length&&stack.at(-1)===b[i]){stack.pop();i--;}
      }
      return i===-1;
    },
    quiz:["Why start at the final postorder entry?","It is the root","It must be the largest value","It must be a leaf","A parent closes after both subtrees. The root closes last."]
  },
  {
    at:[12,29],
    task:"Save a nonempty binary tree as text and rebuild the same values and shape from that text. Return the rebuilt root, displayed in level order.",
    story:["The pocket orchard map","Kit writes one line of tree labels row by row, with a gap mark for every missing branch. Pip unfolds the message in another garden and plants a matching tree at each real spot.","tree","node","tree"],
    plan:["Write the root, then the child slots of each real node in arrival order. Put a comma between tokens and # at a missing position. Empty positions have no children of their own.","Remember where the last real value ends. Drop the final run of # marks, since any unreported child at the end must be missing.","Read the first token as the root. Take the next waiting parent and read up to two tokens for its children. Queue only real children. The same reading order restores every link."],
    trap:"An interior gap must stay in the text. Without it, a right child might be mistaken for a left child.",
    term:["Serialization","Saving a structure in a sequence of symbols. Deserialization reads those symbols to rebuild the structure."],
    approaches:["Writing out every possible empty subtree position can grow exponentially with height. Writing just the two child slots of each real node is linear. Trimming trailing gaps shortens the stored message further."],
    time:"O(n) for n nodes with the sheet’s bounded integer labels. Each real node and each child slot is processed a fixed number of times.",
    space:"O(n) for the message, waiting nodes and tokens, plus the rebuilt tree.",
    code:`static Tree solve(Tree root) {
    String text = serialize(root);
    return deserialize(text); // Return a new tree built only from text.
}
static String serialize(Tree root) {
    ArrayList<Tree> places = new ArrayList<>();
    places.add(root);
    StringBuilder text = new StringBuilder();
    int end = 0;
    for (int i = 0; i < places.size(); i++) {
        Tree node = places.get(i);
        if (i > 0) {
            text.append(",");
        }
        if (node == null) {
            text.append("#"); // Keep an interior gap.
        } else {
            text.append(node.val);
            end = text.length(); // The latest real label ends here.
            places.add(node.left);
            places.add(node.right);
        }
    }
    text.setLength(end); // Forget trailing gaps.
    return text.toString();
}
static Tree deserialize(String text) {
    if (text.isEmpty()) {
        return null;
    }
    String[] labels = text.split(",");
    Tree root = new Tree(Integer.parseInt(labels[0]));
    ArrayDeque<Tree> waiting = new ArrayDeque<>();
    waiting.add(root);
    int i = 1;
    while (i < labels.length) {
        Tree node = waiting.remove();
        if (!labels[i].equals("#")) {
            node.left = new Tree(Integer.parseInt(labels[i]));
            waiting.add(node.left);
        }
        i++;
        if (i < labels.length && !labels[i].equals("#")) {
            node.right = new Tree(Integer.parseInt(labels[i]));
            waiting.add(node.right);
        }
        i++;
    }
    return root;
}`,
    tests:[[[[12,4,8,null,6]],[12,4,8,null,6],"The message 12,4,8,#,6 leaves the left slot of 4 empty before planting 6 on its right."],[[[0]],[0],"The single token 0 is a real value. A gap would use #."],[[[5,null,10]],[5,null,10],"The message 5,#,10 preserves the right-only child."]],
    limits:"Use a nonempty tree of up to 10 entries, counting nulls. Values must be from 0 to 99.",
    valid:([a])=>a[0]!=null&&a.length<=10&&a.every(x=>x==null||x>=0&&x<=99),
    quiz:["What does 7,#,9 describe?","A root 7 with a right child 9","A root 7 with a left child 9","Two unrelated roots","The first child token is a gap. The second child token goes on the right."]
  },
  {
    ...threaded,at:[12,30],code:morris(false),
    task:"Return the inorder values, left then parent then right, without recursion or an external stack. Restore every changed link before finishing.",
    story:["The borrowed bridge walk","Kit needs to finish the left island before stamping the parent’s passport. Pip borrows a spare bridge from the last left-side island for the return trip, then removes it before Kit travels right.","island","node","island"],
    plan:["When there is no left child, record the current node and take the right link. That link may be a temporary way back.","Otherwise find the rightmost node in the left subtree. If its right link is free, point it back to the current node and turn left without recording the parent.","If the link already leads back here, the left trip is finished. Remove the link, record the parent and move right."],
    trap:"Stop the search for the rightmost node when the link leads back to the current node. Following the temporary bridge again could trap the walk in a cycle.",
    approaches:["A recursive walk or external stack uses O(h) extra memory for a height h tree. Morris traversal borrows links that were originally empty, then restores them to remove this extra storage."],
    tests:[[[[5,2,8,1,3]],[1,2,3,5,8],"The bridge from 3 returns to 5 after 1, 2 and 3 have been recorded."],[[[9,null,4]],[9,4],"There are no left trips, so no temporary bridges are needed."]],
    quiz:["When should a parent with a left child be recorded?","On returning through its temporary link","Before entering its left side","After its right side","Inorder puts the parent after the left visit and before the right visit."]
  },
  {
    ...threaded,at:[12,31],code:morris(true),
    task:"Return preorder values, parent then left then right, without recursion or a separate stack. Leave the original tree unchanged after the walk.",
    story:["The forest entrance stamps","Kit stamps every trail’s entrance ticket on the first visit. Pip ties a return ribbon to a spare sign in the left grove. A second arrival only removes the ribbon before the right-hand trip.","entrance","node","ticket"],
    plan:["At a node with no left branch, stamp it straight away and follow the right link.","For a node with a left branch, find the rightmost node of that branch. On finding a free right link, record the parent, connect the spare link back to it and walk left.","On finding an existing return link, clear it and turn right. The first visit already recorded this parent."],
    trap:"A parent with a left subtree is encountered twice. Stamping it again when removing the return link creates a duplicate.",
    approaches:["Recursion and explicit stacks keep a route of up to h nodes. Morris preorder uses spare right links inside the tree for this route and restores each one after use."],
    tests:[[[[5,2,8,1,3]],[5,2,1,3,8],"Stamp 5 before any left trip. Returning from 3 only removes the ribbon before going to 8."],[[[4]],[4],"A lone node needs one stamp and no return ribbon."]],
    quiz:["What changes from Morris inorder to Morris preorder?","Record the parent when creating its thread","Never remove the threads","Always follow right links first","Preorder visits a parent before its left subtree, so recording moves to the first arrival."]
  }
];
