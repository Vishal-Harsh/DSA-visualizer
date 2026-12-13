'use strict';

const tree = {
  limits:"Use a nonempty tree of up to 12 entries, including nulls, with values from −99 to 99.",
  valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||Math.abs(x)<=99)
};

module.exports = [
  {
    ...tree,at:[12,13],
    task:"Return the tree in rows from top to bottom. The first row reads left to right, the second right to left, and every following row changes direction.",
    story:["The winding orchard ladder","Kit walks across one row of apple crates, climbs down a rung and walks back across the next row. Pip keeps the next crates waiting in normal left-to-right order.","crate","row","fruit"],
    plan:["Put the root in a queue. Work through one row at a time by saving the queue size before any children join.","Write this row left to right. Always queue the left child before the right child, even on a backwards row.","Reverse only the finished rows that need it. Change the direction once per row."],
    trap:"Reversing the whole waiting line can mix up the next row. Change only the order shown in the current row.",
    term:["Zigzag","A level-by-level visit with alternating reading directions."],
    approaches:["Scanning from the root separately for every row can take quadratic time. A queue visits each node once. Reversing alternate rows adds at most one extra swap per pair of values."],
    time:"O(n) because each node is queued once, written once and reversed at most once.",
    space:"O(w) extra for the waiting line, where w is the widest row. The returned lists contain n values.",
    code:`static ArrayList<ArrayList<Integer>> solve(Tree root) {
    ArrayList<ArrayList<Integer>> rows = new ArrayList<>();
    ArrayDeque<Tree> queue = new ArrayDeque<>();
    queue.add(root);
    boolean backwards = false;
    while (!queue.isEmpty()) {
        int size = queue.size();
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
        if (backwards) {
            Collections.reverse(row); // Change only this finished row.
        }
        rows.add(row);
        backwards = !backwards; // Switch for the next level.
    }
    return rows;
}`,
    tests:[[[[8,3,9,1,4,null,7]],[[8],[9,3],[1,4,7]],"Reverse the second row. Read the third normally and skip the missing child."],[[[6]],[[6]],"A single crate needs one row."]],
    quiz:["If the second row reads right to left, how should we queue its children?","Left child first as usual","Always right child first","Skip the left child","The queue preserves ordinary row order. Reversal affects finished rows only."]
  },
  {
    at:[12,14],
    task:"Walk around the outside of the tree anticlockwise. Return the root, the left edge downwards, all leaves left to right, then the right edge upwards. Include each boundary node once.",
    story:["The castle wall patrol","Kit leaves the castle gate, walks down the left wall and checks every outer lookout. Pip saves the right-wall flags in a stack so Kit can climb back up in reverse order.","lookout","node","flag"],
    plan:["Record the root once. Walk down from the left child, preferring a left turn and using a right turn only when needed. Skip leaves for now.","Find all leaves with a stack. Push the right child first so the left child comes out first. Record only the leaves.","Walk down from the right child, preferring right turns. Save non-leaves in a stack and remove them in reverse order."],
    trap:"A leaf can also sit at the end of a wall. Exclude leaves from both wall walks so they appear exactly once.",
    term:["Boundary","The root, the two outside paths and every leaf, listed in the required direction."],
    approaches:["Collecting a complete path to every leaf can use quadratic space. Walking the two outside paths directly and scanning leaves once avoids saving repeated path sections."],
    time:"O(n) because the leaf scan visits n nodes once and each separate wall walk is at most n nodes long.",
    space:"O(h) extra for stacks of height h, excluding the returned boundary.",
    code:`static ArrayList<Integer> solve(Tree root) {
    ArrayList<Integer> edge = new ArrayList<>();
    if (root == null) {
        return edge;
    }
    edge.add(root.val);
    if (leaf(root)) {
        return edge; // The root already counts as the only leaf.
    }
    Tree node = root.left;
    while (node != null && !leaf(node)) {
        edge.add(node.val); // Down the left wall.
        node = node.left != null ? node.left : node.right;
    }
    Stack<Tree> todo = new Stack<>();
    todo.push(root);
    while (!todo.isEmpty()) {
        node = todo.pop();
        if (leaf(node)) {
            edge.add(node.val);
        }
        if (node.right != null) {
            todo.push(node.right); // Push right first so left comes out first.
        }
        if (node.left != null) {
            todo.push(node.left);
        }
    }
    node = root.right;
    while (node != null && !leaf(node)) {
        todo.push(node); // Save the right wall for the return trip.
        node = node.right != null ? node.right : node.left;
    }
    while (!todo.isEmpty()) {
        edge.add(todo.pop().val);
    }
    return edge;
}
static boolean leaf(Tree node) {
    return node.left == null && node.right == null;
}`,
    tests:[[[[1,2,3,4,5,6,7]],[1,2,4,5,6,7,3],"Visit 1, descend past 2, cross leaves 4 through 7, then climb past 3."],[[[1,null,2,null,3]],[1,3,2],"The left wall is absent. Leaf 3 comes before the right wall 2."],[[[7]],[7],"Only the gate exists. Report it once."],[[[]],[],"An empty castle has no boundary."]],
    limits:"Use up to 12 entries, counting nulls, with values from −99 to 99. Use [] for no tree.",
    valid:([a])=>a.length<=12&&a.every(x=>x==null||Math.abs(x)<=99),
    quiz:["Why save the right edge in a stack?","To read it from bottom to top","To sort by value","To mark every leaf twice","The last wall node reached on the way down is the first to report on the way up."]
  },
  {
    ...tree,at:[12,15],
    task:"Group values into vertical columns from left to right. Read each column from top to bottom. When several nodes share both row and column, list those values from smallest to largest.",
    story:["The apartment mail chutes","Kit visits one floor at a time and sorts co-located parcels by their numbers. Pip drops each sorted bundle into its column’s mail chute before Kit moves down a floor.","parcel","node","box"],
    plan:["Give the root column zero. Use a waiting line to process one row at a time. Moving left subtracts one from the column and moving right adds one.","For this row, put values with the same column into one list. Sort each such list, then append it to that column’s permanent record. This keeps earlier rows above later rows.","Track the smallest and largest columns. Every column between them exists because each edge moves just one column. Read these records left to right."],
    trap:"Sorting an entire column can move a low node above its ancestors. Only sort a group with both row and column in common.",
    term:["Coordinate","A pair describing a position. Here the row counts downward steps, and the column counts right steps minus left steps."],
    approaches:["Searching the tree separately for every column may take O(n²). Sorting all triples of column, row and value takes O(n log n). A level queue fixes row order, so only exact location ties need sorting."],
    time:"O(n log n) as an upper bound with ordinary hash lookups. Each value enters just one sorted group, and no group contains more than n values.",
    space:"O(n) because the queue, maps and column lists remember at most a linear number of entries.",
    code:`static ArrayList<ArrayList<Integer>> solve(Tree root) {
    HashMap<Integer, ArrayList<Integer>> columns = new HashMap<>();
    ArrayDeque<Tree> nodes = new ArrayDeque<>();
    ArrayDeque<Integer> positions = new ArrayDeque<>();
    nodes.add(root);
    positions.add(0); // The root is in column zero.
    int low = 0;
    int high = 0;
    while (!nodes.isEmpty()) {
        int size = nodes.size();
        HashMap<Integer, ArrayList<Integer>> row = new HashMap<>();
        ArrayList<Integer> touched = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            Tree node = nodes.remove();
            int col = positions.remove();
            low = Math.min(low, col);
            high = Math.max(high, col);
            if (!row.containsKey(col)) {
                row.put(col, new ArrayList<>());
                touched.add(col); // Handle this location just once.
            }
            row.get(col).add(node.val);
            if (node.left != null) {
                nodes.add(node.left);
                positions.add(col - 1);
            }
            if (node.right != null) {
                nodes.add(node.right);
                positions.add(col + 1);
            }
        }
        for (int i = 0; i < touched.size(); i++) {
            int col = touched.get(i);
            ArrayList<Integer> group = row.get(col);
            Collections.sort(group); // Sort only the exact ties.
            if (!columns.containsKey(col)) {
                columns.put(col, new ArrayList<>());
            }
            for (int j = 0; j < group.size(); j++) {
                columns.get(col).add(group.get(j));
            }
        }
    }
    ArrayList<ArrayList<Integer>> result = new ArrayList<>();
    for (int col = low; col <= high; col++) {
        result.add(columns.get(col));
    }
    return result;
}`,
    tests:[[[[8,2,9,null,7,3]],[[2],[8,3,7],[9]],"The lower centre holds 7 and 3. Sort them to 3 and 7, keeping 8 above both."],[[[5]],[[5]],"One node occupies column zero alone."]],
    quiz:["A 9 sits above a 2 in the same column. Which appears first?","9","2","Only the smaller one appears","Row order wins before value order. Sorting by value happens only within one row and column."]
  }
];
