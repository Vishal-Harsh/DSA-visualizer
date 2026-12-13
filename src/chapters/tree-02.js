'use strict';

module.exports = [
  {
    at:[12,5],
    task:"Collect three walks in a single tour of the tree. Return the inorder list first, followed by preorder and then postorder.",
    story:["The three travel diaries","Kit carries three diaries. At each station Pip stamps the arrival book, the halfway book after the left trip and the departure book after the right trip. One journey fills all three books.","station","node","book"],
    plan:["Give every station three moments. A stack holds the stations still waiting, with the most recent station on top. A second stack holds the matching moment numbers.","At moment 1 record preorder. Save moment 2 before going left. At moment 2 record inorder. Save moment 3 before going right.","At moment 3 record postorder and remove the station. Present the books in the order requested, starting with inorder."],
    trap:"The first record goes into the preorder list even though inorder must be returned first. Keep the moments and output rows separate.",
    term:["Stack","A collection where the most recently added item comes out first. Push adds an item, peek reads the top, and pop removes it."],
    approaches:["Three independent walks still cost O(n) total time but follow every edge on three separate tours. Remembering each node’s next action combines the walks and avoids deep Java recursion."],
    time:"O(n) because each of the n nodes takes exactly three moments.",
    space:"O(h) extra for two stacks along a path of height h, plus three returned lists of n values.",
    code:`static ArrayList<ArrayList<Integer>> solve(Tree root) {
    ArrayList<Integer> in = new ArrayList<>();
    ArrayList<Integer> pre = new ArrayList<>();
    ArrayList<Integer> post = new ArrayList<>();
    Stack<Tree> path = new Stack<>();
    Stack<Integer> moment = new Stack<>();
    path.push(root);
    moment.push(1);
    while (!path.isEmpty()) {
        Tree node = path.peek();
        int step = moment.pop();
        if (step == 1) {
            pre.add(node.val); // Arrival.
            moment.push(2);
            if (node.left != null) {
                path.push(node.left);
                moment.push(1);
            }
        } else if (step == 2) {
            in.add(node.val); // The left trip is done.
            moment.push(3);
            if (node.right != null) {
                path.push(node.right);
                moment.push(1);
            }
        } else {
            post.add(node.val); // Both trips are done.
            path.pop();
        }
    }
    ArrayList<ArrayList<Integer>> books = new ArrayList<>();
    books.add(in);
    books.add(pre);
    books.add(post);
    return books;
}`,
    tests:[[[[5,3,7,1]],[[1,3,5,7],[5,3,1,7],[1,3,7,5]],"The root 5 is between its subtrees in the first book, first in the second and last in the third."],[[[8]],[[8],[8],[8]],"The only station earns all three stamps."]],
    limits:"Use a nonempty tree of up to 12 entries, counting nulls, with values from 0 to 99.",
    valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||x>=0&&x<=99),
    quiz:["Which book receives a stamp after the left visit but before the right one?","Inorder","Postorder","Preorder","Inorder records the parent between its two child trips."]
  },
  {
    at:[12,6],
    task:"Return the largest number of nodes on a path from the root to a leaf. Count the root itself.",
    story:["The tallest treehouse lift","Kit takes a lift through a treehouse. At each floor Pip collects the addresses of every higher room. Count the floors visited before no address remains.","room","queue","house"],
    plan:["Put the root in a queue, a waiting line where the first arrival is served first. Start the floor count at zero.","Remember the current queue size. Remove exactly that many rooms, adding their children to the back of the line.","Increase the depth once per completed floor. When no rooms remain, the deepest floor has been counted."],
    trap:"Adding one for each removed node counts all rooms. Increase the depth only once after a complete level.",
    term:["Depth in this problem","The number of nodes along a path starting at the root. A path containing only the root has depth one."],
    approaches:["Building all root-to-leaf paths can copy O(n²) values. A recursive height calculation visits each node once and needs O(h) waiting calls. A queue also visits each node once and avoids a deep call stack on a long chain."],
    time:"O(n) because each room enters and leaves the waiting line once.",
    space:"O(w) for a queue holding parts of two adjacent floors, where w is the widest floor’s room count.",
    code:`static int solve(Tree root) {
    ArrayDeque<Tree> queue = new ArrayDeque<>();
    queue.add(root);
    int depth = 0;
    while (!queue.isEmpty()) {
        int rooms = queue.size(); // Only these rooms belong to this floor.
        for (int i = 0; i < rooms; i++) {
            Tree node = queue.remove();
            if (node.left != null) {
                queue.add(node.left);
            }
            if (node.right != null) {
                queue.add(node.right);
            }
        }
        depth++; // The whole floor is finished.
    }
    return depth;
}`,
    tests:[[[[5,1,6,null,null,8,null,9]],4,"The longest chain is 5, 6, 8, 9. Count the four rooms."],[[[0]],1,"A zero label still marks a real root."]],
    limits:"Use 1 to 12 entries, counting nulls. Values must be from 0 to 99.",
    valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||x>=0&&x<=99),
    quiz:["A root has two leaf children. What is the maximum depth?","2","1","3","There are three rooms but only two levels."]
  },
  {
    at:[12,7],
    task:"Decide whether two binary trees have exactly the same shape and the same value at each matching position.",
    story:["The twin model gardens","Kit and Pip inspect two model gardens at the same time. At each fork they compare tree tags and turn in the same direction. Even a missing branch must match.","tree","root","tree"],
    plan:["If either position is empty, both must be empty. A branch in only one garden proves a shape mismatch.","Compare the two current tags. Stop on the first different value.","Check left against left, then right against right. Both answers must be true."],
    trap:"Equal lists of values alone can hide a shape difference. A left child and a right child at the same depth are different positions.",
    term:["Identical trees","Two trees with a matching node or matching empty space at every position, and equal values on all matching nodes."],
    approaches:["Writing out each tree with explicit empty markers and comparing the descriptions takes linear time and extra lists. Comparing corresponding positions directly can stop at the first mismatch."],
    time:"O(n) for up to n nodes per tree. In the worst case every matching position is checked once.",
    space:"O(h) for the chain of waiting checks along a path of height h.",
    code:`static boolean solve(Tree root, Tree other) {
    if (root == null || other == null) {
        return root == other; // Both must be missing together.
    }
    if (root.val != other.val) {
        return false; // Different tags at the same position.
    }
    if (!solve(root.left, other.left)) {
        return false;
    }
    return solve(root.right, other.right);
}`,
    tests:[[[[2,5,9],[2,5,9]],true,"All three tags and all missing children match."],[[[1,2],[1,null,2]],false,"The value 2 appears on opposite sides."],[[[],[]],true,"Two empty gardens match."],[[[2],[3]],false,"The roots have different values."]],
    limits:"Use up to 9 entries per tree, counting nulls, with values from −99 to 99. Use [] for an empty tree.",
    valid:([a,b])=>[a,b].every(t=>t.length<=9&&t.every(x=>x==null||Math.abs(x)<=99)),
    quiz:["If two roots match but just one has a left child, are the trees identical?","No, the shape differs","Yes, the roots match","Yes, if the other tree has a right child","Left and right are distinct child positions. Both shapes must agree."]
  }
];
