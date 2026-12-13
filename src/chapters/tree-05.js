'use strict';

const tree = {
  limits:"Choose a nonempty tree of up to 12 entries, counting nulls, with values from −99 to 99.",
  valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||Math.abs(x)<=99)
};

// The same level-order walk supplies both views. The tie rule determines
// whether we keep the earliest or the latest visitor to each column.
function view(fromAbove){
  return `static ArrayList<Integer> solve(Tree root) {
    ArrayDeque<Tree> nodes = new ArrayDeque<>();
    ArrayDeque<Integer> positions = new ArrayDeque<>();
    HashMap<Integer, Integer> visible = new HashMap<>();
    nodes.add(root);
    positions.add(0);
    int low = 0;
    int high = 0;
    while (!nodes.isEmpty()) {
        Tree node = nodes.remove();
        int col = positions.remove();
        visible.${fromAbove?'putIfAbsent':'put'}(col, node.val); // Keep the ${fromAbove?'first':'latest'} visitor here.
        low = Math.min(low, col);
        high = Math.max(high, col);
        if (node.left != null) {
            nodes.add(node.left);
            positions.add(col - 1); // One column left.
        }
        if (node.right != null) {
            nodes.add(node.right);
            positions.add(col + 1); // One column right.
        }
    }
    ArrayList<Integer> answer = new ArrayList<>();
    for (int col = low; col <= high; col++) {
        answer.add(visible.get(col));
    }
    return answer;
}`;
}
const columnWork = {
  time:"O(n) on average because every node is queued once and each column is read once with normally constant-time lookups.",
  space:"O(n) because the waiting line and the column records together hold at most a linear number of entries.",
  term:["Horizontal distance","A column number starting at zero at the root. Each left turn subtracts one and each right turn adds one."]
};

module.exports = [
  {
    ...tree,...columnWork,at:[12,16],code:view(true),
    task:"Return the tree’s top view, ordered from the leftmost column to the rightmost. For equal depth in one column, prefer the first node reached in a left-to-right level walk.",
    story:["The aerial garden photo","Kit flies above rows of flowers. In each column the first flower from the top blocks the ones below. Pip pins that first photo in place and never covers it.","flower","node","flower"],
    plan:["Queue the root and column zero. Each node and its column arrive together. Visit all shallower nodes before deeper nodes and put left children in line first.","Save a column’s value only when the column is new. Later nodes in this column are hidden from above.","Remember the outermost columns. Read the saved values from the smallest column through the largest."],
    trap:"An ordinary put would overwrite the first value. Use putIfAbsent so a deeper node cannot cover the visible one.",
    approaches:["Rescanning every node per column can cost O(n²). A sorted map brings this to O(n log n). A hash map plus the column limits avoids sorting because each branch moves one column at a time."],
    tests:[[[[8,2,9,1,7,3,6]],[1,2,8,9,6],"The 7 and 3 share column zero with the higher 8, so 8 stays visible."],[[[5,null,2,4]],[5,2],"The 4 sits directly below 5."],[[[3]],[3],"The only column holds the root."]],
    quiz:["Why keep the first value seen in a column?","The queue visits shallower nodes first","The first value is always largest","The last value is always a leaf","The earliest visit is the highest node, with the leftmost one winning equal-depth ties."]
  },
  {
    ...tree,...columnWork,at:[12,17],code:view(false),
    task:"Return the bottom view of a tree, reading columns from left to right. In a tie at the same depth, keep the later node from a left-to-right level walk.",
    story:["A view from the pond","Pip looks up through hanging lanterns from a pond. As Kit lowers each row, a nearer lantern blocks the previous one in that column. The latest lantern wins a tie.","lantern","node","lamp"],
    plan:["Queue each node alongside its column number. Start at zero, move one column per edge, and put left children into the queue first.","Each visit replaces the old value in that column. A later visit comes from deeper down or later in the same row.","After the queue empties, read the latest values from the smallest column to the largest."],
    trap:"A first-visit-only rule gives the top view. For this question replace the old value even on an equal-depth tie.",
    approaches:["Scanning every node again per column can require quadratic time. A sorted map costs O(n log n) overall. Level order plus a hash map needs only the first and last column numbers to reproduce the order."],
    tests:[[[[8,2,9,1,7,3,6]],[1,2,3,9,6],"At column zero, 8 gives way to 7 and then to the later 3."],[[[5,null,2,4]],[4,2],"From below, the deeper 4 hides 5."],[[[6]],[6],"The root alone is visible."]],
    quiz:["At the same row and column, 7 arrives before 3. What remains visible?","3","7","Both values","A later arrival wins a bottom-view tie even if its value is smaller."]
  },
  {
    ...tree,at:[12,18],
    task:"The linked exercise asks for the right view. Return the rightmost visible value on each level, starting at the top.",
    story:["The east window parade","Kit watches each row of parade balloons through the right-hand window. Pip walks the row from left to right and raises the final balloon for Kit to see.","balloon","node","ball"],
    plan:["Begin a queue with the root. Its front holds the next node to process.","Remember the number of nodes in the current level. Visit exactly that many from left to right, adding children in the usual left-first order.","Keep just the last value of each row. For the left view the same queue would keep the first value instead."],
    trap:"Following only right child links can miss a deeper level that exists solely in the left subtree.",
    term:["Right view","One value per occupied depth, namely the last node in that row when reading from left to right."],
    approaches:["Building all level lists and taking their last entries works in O(n) time but stores all n values. Recording only each row’s final node avoids retaining those full lists."],
    time:"O(n) because each node joins and leaves the queue once.",
    space:"O(w) for the waiting line where w is the widest row, plus one output value per level.",
    code:`static ArrayList<Integer> solve(Tree root) {
    ArrayList<Integer> view = new ArrayList<>();
    ArrayDeque<Tree> queue = new ArrayDeque<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        int size = queue.size(); // Hold the current row length fixed.
        for (int i = 0; i < size; i++) {
            Tree node = queue.remove();
            if (i == size - 1) {
                view.add(node.val); // Last balloon in this row.
            }
            if (node.left != null) {
                queue.add(node.left);
            }
            if (node.right != null) {
                queue.add(node.right);
            }
        }
    }
    return view;
}`,
    tests:[[[[1,2,3,4,5]],[1,3,5],"Node 3 hides 2. The next row exists only below 2 and its rightmost value is 5."],[[[8,7, null,6]],[8,7,6],"Each level contains exactly one visible node."]],
    quiz:["How would the same queue give the left view?","Save the first value of each row","Save every second value","Only visit left children","In a left-to-right row the first value is the leftmost one."]
  },
  {
    ...tree,at:[12,19],
    task:"Return every path that starts at the root and ends at a leaf. List a left branch’s paths before the right branch’s paths.",
    story:["The forest trail postcards","Kit adds a landmark to a route card at every turn. At a trail end Pip copies the card onto a postcard. Kit erases the last landmark before exploring a different branch.","landmark","path","card"],
    plan:["Start with an empty route. Each call adds its node’s value to the end of the current route.","At a leaf copy the complete route into the result. Otherwise visit left and right children with the same working list.","Remove the most recently added value before returning to the parent. The next branch starts from the correct shared route."],
    trap:"Saving the working list itself lets later erasures change old postcards. Make a separate copy only at a leaf.",
    term:["Backtracking","Trying a choice and undoing it before exploring the next one. Removing the last landmark undoes the latest step."],
    approaches:["Copying every partial route can cost quadratic time even along one straight branch. One shared working route needs a copy only when a completed path must appear in the result."],
    time:"O(n + S) because each of n nodes is visited once and S total output values are copied into the completed paths.",
    space:"O(h) extra for the working path and waiting calls along a branch of height h, plus O(S) required output.",
    code:`static ArrayList<ArrayList<Integer>> solve(Tree root) {
    ArrayList<ArrayList<Integer>> routes = new ArrayList<>();
    ArrayList<Integer> path = new ArrayList<>();
    visit(root, path, routes);
    return routes;
}
static void visit(Tree node, ArrayList<Integer> path, ArrayList<ArrayList<Integer>> routes) {
    if (node == null) {
        return;
    }
    path.add(node.val); // Walk forward one landmark.
    if (node.left == null && node.right == null) {
        routes.add(new ArrayList<>(path)); // Copy before erasing.
    } else {
        visit(node.left, path, routes);
        visit(node.right, path, routes);
    }
    path.remove(path.size() - 1); // Undo only this visit.
}`,
    tests:[[[[1,2,3,4,5]],[[1,2,4],[1,2,5],[1,3]],"The first two routes share 1 and 2. The last returns to 1 before taking 3."],[[[4]],[[4]],"The root is itself a trail end."]],
    quiz:["When is a route copied?","At a leaf","At every left turn","Only at the root","A complete route ends where neither child exists."]
  }
];
