'use strict';

// Build reverse links without changing the input tree.
function parents(find){
  return `    HashMap<Tree, Tree> parent = new HashMap<>();
    ArrayDeque<Tree> queue = new ArrayDeque<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        Tree node = queue.remove();
${find}
        if (node.left != null) {
            parent.put(node.left, node); // A way back from the left.
            queue.add(node.left);
        }
        if (node.right != null) {
            parent.put(node.right, node); // A way back from the right.
            queue.add(node.right);
        }
    }`;
}
const seed = `    Tree start = null;
` + parents(`        if (node.val == target) {
            start = node;
        }`) + `
    HashSet<Tree> seen = new HashSet<>();
    seen.add(start);
    queue.add(start);`;
const spread = `        int size = queue.size(); // One whole wave.
        for (int i = 0; i < size; i++) {
            Tree node = queue.remove();
            Tree[] near = {node.left, node.right, parent.get(node)};
            for (int j = 0; j < 3; j++) {
                Tree next = near[j];
                if (next != null && seen.add(next)) {
                    queue.add(next); // Visit each neighbour just once.
                }
            }
        }`;
const unique = {
  limits:"Use a nonempty tree with at most 12 entries, counting nulls. Use different numbers from −99 to 99. Pick a target that exists.",
  valid:([a,target])=>a.length<=12&&a.includes(target)&&a.every(x=>x==null||Math.abs(x)<=99&&a.indexOf(x)===a.lastIndexOf(x))
};

module.exports = [
  {
    at:[12,20],
    task:"Find the lowest common ancestor of two different nodes identified by their unique values p and q. A node counts as its own ancestor. Return the actual node. The animation shows its subtree with the answer first.",
    story:["The family reunion","Kit and Pip start at different family cottages. Kit puts a flag at every stop going up towards the root. Pip walks up from the other cottage until reaching the first flag.","cottage","node","house"],
    plan:["Walk the tree once. Remember each child’s parent in a map and find both requested nodes.","From p, mark the node itself and every parent back to the root. All these marks are ancestors of p.","Starting at q, go upwards until a marked node is found. The first match is the lowest place both routes share."],
    trap:"Start marking at p itself. Skipping it would miss the answer when p is already an ancestor of q.",
    term:["Lowest common ancestor","The deepest node that lies on both paths from the root to the chosen nodes."],
    approaches:["Searching the tree again for each possible ancestor may cost O(n²). A parent map supports both climbs after one scan. A recursive bottom-up search can use O(h) stack space instead, but a long chain risks running out of Java call space."],
    time:"O(n) on average because the initial walk sees all n nodes once and each climb uses at most n usually constant-time map lookups.",
    space:"O(n) for the parent map, waiting line and marked ancestors.",
    code:`static Tree solve(Tree root, int p, int q) {
    Tree first = null;
    Tree second = null;
`+parents(`        if (node.val == p) {
            first = node;
        }
        if (node.val == q) {
            second = node;
        }`)+`
    HashSet<Tree> flags = new HashSet<>();
    while (first != null) {
        flags.add(first); // Include p itself.
        first = parent.get(first);
    }
    while (!flags.contains(second)) {
        second = parent.get(second); // Stop at the first shared stop.
    }
    return second;
}`,
    tests:[[[[8,4,9,1,6],1,6],[4,1,6],"The first shared cottage is 4. Its subtree has children 1 and 6."],[[[8,4,9,1,6],4,1],[4,1,6],"Node 4 already lies on the path to 1."],[[[2,1,3],1,3],[2,1,3],"Only the root belongs to both paths."]],
    limits:"Use 2 to 12 entries, counting nulls. Use unique values from −99 to 99. Choose two different existing values.",
    valid:([a,p,q])=>a.length<=12&&p!==q&&a.includes(p)&&a.includes(q)&&a.every(x=>x==null||Math.abs(x)<=99&&a.indexOf(x)===a.lastIndexOf(x)),
    quiz:["If p is the parent of q, which node is their lowest shared ancestor?","p","q","Always the root","The route from q meets p before reaching any higher ancestor."]
  },
  {
    at:[12,21],
    task:"Return the greatest width of any tree level. Count all positions from its first real node through its last real node, including missing positions between them.",
    story:["The theatre seat planner","Kit numbers a row of theatre seats, leaving room for missing guests. Pip stretches a tape from the first occupied seat to the last, including any empty seats between them.","seat","index","ticket"],
    plan:["Queue the root with position zero. Each node at position i has possible child positions 2i and 2i + 1 in the next row.","At the start of a level subtract the first position from every position in that level. This keeps the first index at zero without changing any gaps.","The last adjusted position plus one gives the row width. Save the greatest width seen. Only queue real children."],
    trap:"Counting queue entries ignores empty seats between occupied seats. Use position differences instead.",
    term:["Normalising positions","Subtracting the same first position from every index in a row so distances stay unchanged and numbers stay smaller."],
    approaches:["Building every empty seat can require exponentially many entries on sparse trees. Position labels preserve those gaps without storing missing nodes. Like the sheet’s 64-bit result, this Java method assumes the answer fits in a long."],
    time:"O(n) because each of the n real nodes receives one position and one queue visit.",
    space:"O(w) where w counts the most real nodes in one level. Empty positions take no queue space.",
    code:`static long solve(Tree root) {
    ArrayDeque<Tree> nodes = new ArrayDeque<>();
    ArrayDeque<Long> seats = new ArrayDeque<>();
    nodes.add(root);
    seats.add(0L);
    long best = 0;
    while (!nodes.isEmpty()) {
        int size = nodes.size();
        long first = seats.peek(); // Measure from this row's first seat.
        long index = 0;
        for (int i = 0; i < size; i++) {
            Tree node = nodes.remove();
            index = seats.remove() - first;
            if (node.left != null) {
                nodes.add(node.left);
                seats.add(2L * index);
            }
            if (node.right != null) {
                nodes.add(node.right);
                seats.add(2L * index + 1);
            }
        }
        best = Math.max(best, index + 1); // Include both end seats.
    }
    return best;
}`,
    tests:[[[[1,2,3,4,null,null,5]],4,"The last row occupies positions 0 and 3. The two empty positions between them count."],[[[1,null,2,null,3]],1,"Each row has just one occupied seat. Empty seats outside it do not count."]],
    limits:"Use a nonempty tree with up to 12 entries, counting nulls, and values from −99 to 99.",
    valid:([a])=>a.length<=12&&a[0]!=null&&a.every(x=>x==null||Math.abs(x)<=99),
    quiz:["Occupied positions run from 2 to 6 inclusive. What is the width?","5","4","6","Subtract the first position and add one to include both seats. Six minus two plus one gives five."]
  },
  {
    at:[12,22],
    task:"Starting at the node with value target, return values exactly k edges away. Values are unique. You can move to a parent or child. Any answer order is allowed.",
    story:["The treehouse invitation wave","Kit starts a message at one treehouse. Every friend passes it once to neighbouring houses. Pip photographs only the friends receiving it on wave k.","house","node","letter"],
    plan:["Find the target and store each child’s parent. This lets messages travel up as well as down.","Queue the target at distance zero. A set records who has already received a message. Each wave visits all current houses and queues their unvisited neighbours.","After k waves, the waiting line holds exactly the houses at distance k. If it empties early, no house is that far away."],
    trap:"Mark a house as soon as it joins the line. Otherwise the next wave could send the message straight back to its sender.",
    term:["Distance in a tree","The number of edges on the unique route joining two nodes."],
    approaches:["Finding a separate path to every possible destination can take O(n²). Recording parent links and expanding one wave at a time shares the path work across all destinations."],
    time:"O(n) on average because each node is visited at most once in each walk and has at most three neighbours.",
    space:"O(n) for saved parent links, the set of reached houses and the waiting line.",
    code:`static ArrayList<Integer> solve(Tree root, int target, int k) {
`+seed+`
    int distance = 0;
    while (!queue.isEmpty() && distance < k) {
`+spread+`
        distance++;
    }
    ArrayList<Integer> answer = new ArrayList<>();
    while (!queue.isEmpty()) {
        answer.add(queue.remove().val); // Only the requested wave remains.
    }
    return answer;
}`,
    tests:[[[[1,2,3,4,5,null,6],2,2],[3],"The first wave reaches 4, 5 and 1. Only 3 is new in the second wave."],[[[1,2,3],1,1],[2,3],"Both children are one edge away."],[[[7],7,0],[7],"Distance zero means the starting house itself."],[[[7],7,2],[],"No house is two edges away."]],
    limits:unique.limits+" Choose a distance from 0 to 12.",
    valid:([a,t,k])=>a.length<=12&&a.includes(t)&&k>=0&&k<=12&&a.every(x=>x==null||Math.abs(x)<=99&&a.indexOf(x)===a.lastIndexOf(x)),
    quiz:["Which node has distance zero from the target?","The target itself","Its parent","Every leaf","Reaching the starting house requires no edge at all."]
  },
  {
    ...unique,at:[12,23],
    task:"A tree starts burning at a chosen node at second zero. Each second the effect spreads to adjacent children and parents. Find the first second when every node has been reached.",
    story:["The festival light relay","Kit lights the starting lantern at second zero. Its glow reaches every adjacent lantern one second later. Pip watches the clock until the final lantern lights up.","lantern","node","lamp"],
    plan:["Find the start and remember each child’s parent so a signal can also travel upward.","Put the starting lantern in a queue and mark it seen. Work on all lanterns lit at the same time before advancing the clock.","Queue every unseen neighbour exactly once. The final wave’s time is the answer because no signal can arrive sooner than one second per edge."],
    trap:"The starting lantern lights at time zero. Counting a full second for the first lantern would add one second to every answer.",
    term:["Wave","All the nodes first reached at the same distance from a starting point."],
    approaches:["Finding the target-to-node path separately for every node can take O(n²). A single outward traversal measures all distances together."],
    time:"O(n) on average because parent links are recorded once and each signal crosses a constant number of links per node.",
    space:"O(n) for parent records, the set of lit lanterns and the waiting line.",
    code:`static int solve(Tree root, int target) {
`+seed+`
    int seconds = -1; // The first wave will be time zero.
    while (!queue.isEmpty()) {
        seconds++;
`+spread+`
    }
    return seconds;
}`,
    tests:[[[[1,2,3,4,null,null,5],4],4,"The signal follows 4 to 2 to 1 to 3 to 5. Four links take four seconds."],[[[1,2,3],1],1,"Both children light during the same second."],[[[8],8],0,"The starting lantern is the entire tree."]],
    quiz:["A parent and both children are one link from the start. How long to reach all three?","One second","Three seconds","Zero seconds","The signal goes to all adjacent nodes during the same second."]
  }
];
