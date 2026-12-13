'use strict';

module.exports = [
  {
    at:[13,10],bst:true,
    task:"Find an existing BST key’s inorder predecessor and successor. Return the largest value strictly below the key, then the smallest value strictly above it. Use −1 for a missing neighbour.",
    story:["The neighbouring library lockers","Kit looks for the occupied lockers immediately before and after a chosen number. Pip keeps a lower and an upper ticket, replacing either as soon as a closer number appears.","locker","node","book"],
    plan:["To find the previous value, move left whenever the current number is at least the key. On a smaller number, save it and try right for a closer one.","Return to the root. To find the next value, move right whenever the current number is at most the key. On a larger number, save it and try left.","Return the two saved labels. A label never updated stays −1."],
    trap:"This time equal numbers are excluded. The key itself is neither its predecessor nor its successor.",
    term:["Inorder neighbours","The entries immediately before and after a key in the sorted list produced by a BST inorder walk."],
    approaches:["Writing the whole sorted traversal takes O(n) time and memory. A pair of directed searches finds the neighbours without materialising the list."],
    time:"O(h) because two searches visit at most twice the tree height h.",
    space:"O(1) because both searches reuse the same moving reference and two candidate values.",
    code:`static int[] solve(Tree root, int key) {
    int before = -1;
    int after = -1;
    Tree node = root;
    while (node != null) {
        if (node.val < key) {
            before = node.val;
            node = node.right; // Try a closer smaller label.
        } else {
            node = node.left;
        }
    }
    node = root;
    while (node != null) {
        if (node.val > key) {
            after = node.val;
            node = node.left; // Try a closer larger label.
        } else {
            node = node.right;
        }
    }
    return new int[]{before, after};
}`,
    tests:[[[[6,3,10,1,5,8,12],6],[5,8],"Five and eight stand immediately beside 6 in the sorted walk."],[[[6,3,10],3],[-1,6],"The first key has no predecessor."],[[[5],5],[-1,-1],"A one-key tree has no neighbours."]],
    limits:"Use a nonempty BST of up to 12 entries, including nulls, with different values from 1 to 99. Choose an existing key.",
    valid:([a,k])=>a.length<=12&&a.includes(k)&&a.every(x=>x==null||x>=1&&x<=99),
    quiz:["How does a predecessor differ from a floor for an existing key?","It must be strictly smaller","It equals the key","It must be larger","The floor may be the key itself. A predecessor must occur earlier in sorted order."]
  },
  {
    at:[13,11],bst:true,
    task:"Walk a BST in increasing order, one request at a time. hasNext checks if a value remains. next returns that value and moves forward. This Java driver starts the iterator and displays each reply as text.",
    story:["The bookmark dispenser","Kit wants just one numbered page at a time. Pip stacks bookmarks down the left edge. After handing over a page, Pip adds bookmarks from its right-hand book before taking another request.","bookmark","stack","book"],
    plan:["At setup, push the root and every left descendant onto a stack. Its top is the next smallest unread key.","For hasNext, check whether the stack contains anything without removing a value.","For next, pop the top node, then push the left path of its right subtree. Return the popped key. The driver keeps the same stack across requests."],
    trap:"Calling hasNext must never advance the pointer. Calling next requires at least one unread key.",
    term:["Iterator","An object that remembers where a walk paused and supplies the next item on demand. Here the stack keeps that state explicitly."],
    approaches:["Saving all n inorder values gives constant-time requests but needs O(n) setup and memory. A path stack starts in O(h) and stores only unfinished ancestors.","For the class interface, store stack as a field of BSTIterator. Its constructor calls pushLeft(root, stack). The public hasNext() and next() methods share this field. The driver only simulates the caller."],
    time:"O(h + q) across q requests after starting on a path of height h. Each node is pushed and popped at most once. A single next can take O(h) but hasNext is constant.",
    space:"O(h) for the iterator stack plus the driver’s q recorded replies.",
    code:`static String[] solve(Tree root, String[] requests) {
    Stack<Tree> stack = new Stack<>();
    pushLeft(root, stack); // Set up the iterator.
    String[] replies = new String[requests.length];
    for (int i = 0; i < requests.length; i++) {
        if (requests[i].equals("hasNext")) {
            replies[i] = hasNext(stack) ? "true" : "false";
        } else {
            replies[i] = Integer.toString(next(stack));
        }
    }
    return replies;
}
static void pushLeft(Tree node, Stack<Tree> stack) {
    while (node != null) {
        stack.push(node); // Bookmark an unfinished page.
        node = node.left;
    }
}
static boolean hasNext(Stack<Tree> stack) {
    return !stack.isEmpty(); // Look without removing.
}
static int next(Stack<Tree> stack) {
    Tree node = stack.pop(); // The smallest unread page.
    pushLeft(node.right, stack);
    return node.val;
}`,
    tests:[[[[5,2,9,1,3],["next","next","hasNext","next"]],["1","2","true","3"],"The first two pages are 1 and 2. The check leaves page 3 ready."],[[[4],["hasNext","hasNext","next","hasNext"]],["true","true","4","false"],"Two checks leave 4 untouched. Once it is handed over, the stack is empty."]],
    limits:"Use a nonempty BST of up to 10 entries, counting nulls, with distinct values from 0 to 99. Enter 1 to 12 requests in double quotes, either next or hasNext. Use next at most once per node.",
    valid:([a,r])=>a[0]!=null&&a.length<=10&&a.every(x=>x==null||x>=0&&x<=99)&&r.length>=1&&r.length<=12&&r.every(s=>s==='next'||s==='hasNext')&&r.filter(s=>s==='next').length<=a.filter(x=>x!=null).length,
    quiz:["What happens if hasNext is called twice in a row?","The same answer is returned twice","Two pages are removed","The walk restarts","Only next removes the current bookmark."]
  },
  {
    at:[13,12],bst:true,
    task:"Return true if two different nodes of the BST have values adding up to k.",
    story:["The two-price market","Kit starts with the cheapest fruit while Pip checks the costliest fruit. They trade just one item at a time until their total reaches the budget or the two shoppers reach the same basket.","basket","low","fruit"],
    plan:["Use two stacks as bookmarks for opposite inorder walks. The first starts at the smallest key and the second at the largest.","If the sum is too small, even pairing this lowest price with the highest remaining one fails. Take the next larger low price. If it is too high, take the next smaller high price.","Return true on an exact sum. Stop when the prices meet or cross, since one node cannot supply both items."],
    trap:"Check that the two prices come from different nodes before accepting the sum. A single 5 cannot supply both halves of 10.",
    term:["Two pointers","Two positions that move through an ordered sequence. The two stacks let us move in opposite directions without building the full sequence."],
    approaches:["Testing every pair takes O(n²) time. An inorder array and two indices reduce this to O(n) time with O(n) space. Two directional iterators store only the active paths."],
    time:"O(n) because each direction pushes and pops a node at most once.",
    space:"O(h) because each of the two stacks holds at most one path of height h.",
    code:`static boolean solve(Tree root, int k) {
    Stack<Tree> up = new Stack<>();
    Stack<Tree> down = new Stack<>();
    push(root, up, true);
    push(root, down, false);
    while (!up.isEmpty() && !down.isEmpty()) {
        Tree low = up.peek();
        Tree high = down.peek();
        if (low.val >= high.val) {
            break; // The two searches met or crossed.
        }
        int sum = low.val + high.val;
        if (sum == k) {
            return true;
        }
        if (sum < k) {
            up.pop();
            push(low.right, up, true); // Increase the low price.
        } else {
            down.pop();
            push(high.left, down, false); // Decrease the high price.
        }
    }
    return false;
}
static void push(Tree node, Stack<Tree> path, boolean ascending) {
    while (node != null) {
        path.push(node);
        node = ascending ? node.left : node.right;
    }
}`,
    tests:[[[[6,3,9,1,4,7],11],true,"The pair 4 and 7 reaches 11 after both ends move."],[[[5],10],false,"The one basket cannot be chosen twice."],[[[2,-3,6],3],true,"A negative price still works with the sorted comparison. The values −3 and 6 sum to 3."]],
    limits:"Use a nonempty BST of up to 12 entries, counting nulls, with distinct values from −99 to 99. Use a target from −200 to 200.",
    valid:([a,k])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||Math.abs(x)<=99)&&Math.abs(k)<=200,
    quiz:["Which price changes when the current pair costs too much?","Decrease the higher price","Increase the lower price","Keep both prices","Every remaining partner for the current highest price costs at least the current lowest price. Discard the highest one."]
  },
  {
    at:[13,13],
    task:"Exactly two node values in a strict BST were exchanged. Restore the original search ordering without changing any child links.",
    story:["The mixed-up museum labels","Kit checks the numbered exhibits from left to right. On the first drop Pip marks the earlier label. On every drop Kit marks the later label. The final two marks reveal the labels to exchange.","label","node","card"],
    plan:["Use an inorder walk to read the numbers in the order that should be increasing. Borrow a temporary link back from a left subtree when a return route is needed.","At the first decrease, save the larger previous node. At every decrease, save the smaller current node. Adjacent swaps give one decrease. Separated swaps give two.","Remove every borrowed link during the walk. Exchange only the two saved values after the walk is complete."],
    trap:"Stopping after the first drop can miss the second wrong label and leave a borrowed link in the tree. Finish the full walk.",
    term:["Drop in inorder","Two successive values in an inorder walk where the first is larger than the second."],
    approaches:["Sorting all collected values and copying them back takes O(n log n) work and O(n) space. Detecting the two misplaced labels during an inorder walk takes linear time. Temporary return links remove the external stack."],
    time:"O(n) because every link is inspected a bounded number of times and each node is checked once in inorder.",
    space:"O(1) because a fixed set of references identifies the two labels and all borrowed links are restored.",
    code:`static Tree solve(Tree root) {
    Tree node = root;
    Tree previous = null;
    Tree first = null;
    Tree second = null;
    while (node != null) {
        if (node.left != null) {
            Tree end = node.left;
            while (end.right != null && end.right != node) {
                end = end.right;
            }
            if (end.right == null) {
                end.right = node; // Borrow a way back.
                node = node.left;
                continue;
            }
            end.right = null; // Restore it before reading this label.
        }
        if (previous != null && previous.val > node.val) {
            if (first == null) {
                first = previous; // Larger label at the first drop.
            }
            second = node; // Smaller label at the latest drop.
        }
        previous = node;
        node = node.right;
    }
    int saved = first.val;
    first.val = second.val;
    second.val = saved;
    return root;
}`,
    tests:[[[[4,6,2,1,3,5,7]],[4,2,6,1,3,5,7],"Inorder goes down at 6 to 3 and 5 to 2. Exchange 6 and 2."],[[[3,1,2]],[2,1,3],"The inorder sequence 1, 3, 2 has one drop. Exchange the neighbouring 3 and 2."]],
    limits:"Use 2 to 12 entries, counting nulls, with distinct numbers from −99 to 99. Start from a BST and swap exactly two labels.",
    valid:([a])=>{
      if(a.length>12||a[0]==null||a.some(x=>x!=null&&Math.abs(x)>99))return false;
      const nodes=a.map(x=>x==null?null:{x}),q=[nodes[0]],order=[];
      for(let i=1;i<a.length;){
        const node=q.shift();
        if(!node)return false;
        node.left=nodes[i++];
        node.right=nodes[i++];
        if(node.left)q.push(node.left);
        if(node.right)q.push(node.right);
      }
      function read(n){if(n){read(n.left);order.push(n.x);read(n.right);}}
      read(nodes[0]);
      const sorted=[...order].sort((x,y)=>x-y);
      return new Set(order).size===order.length&&order.filter((v,i)=>v!==sorted[i]).length===2;
    },
    quiz:["How many drops occur after exchanging two adjacent keys of a sorted sequence?","One","Two","None","Only the reversed neighbouring pair falls. Both wrong values belong to this one drop."]
  },
  {
    at:[13,14],
    task:"Find the number of nodes in the largest whole subtree that obeys the strict BST rule. Choosing a node includes all its descendants.",
    story:["The orchard inspection prize","Kit checks every grove for correctly ordered number tags. Pip sends its smallest tag, largest tag and size uphill. A larger grove earns a prize only when both smaller groves also pass.","grove","node","tree"],
    plan:["Finish both child groves first using a stack. Save the minimum, maximum and size for each result. An empty grove has size zero. An invalid grove has size −1.","Both children must be valid. Every left value must be smaller than the current value, so check the left maximum. Check the right minimum in the opposite direction.","A passing grove combines both sizes plus one. Update the largest passing size and pass its limits up. A failing parent still leaves earlier prizes intact."],
    trap:"A small child root can hide a much larger grandchild. Use the maximum and minimum across entire child subtrees.",
    term:["Subtree size","The number of actual nodes in the chosen node’s branch, including that node and every descendant."],
    approaches:["Testing each possible root by inspecting its whole subtree can cost O(n²) time. A three-number report lets each parent decide using just its two children’s results."],
    time:"O(n) on average because each node is pushed once and examined a fixed number of times with usually constant-time map lookups.",
    space:"O(h) extra because completed child reports are discarded after their parent uses them and only a path of height h is waiting.",
    code:`static int solve(Tree root) {
    Stack<Tree> path = new Stack<>();
    HashMap<Tree, int[]> done = new HashMap<>();
    int[] empty = {Integer.MAX_VALUE, Integer.MIN_VALUE, 0};
    int best = 0;
    path.push(root);
    while (!path.isEmpty()) {
        Tree node = path.peek();
        if (node.left != null && !done.containsKey(node.left)) {
            path.push(node.left);
        } else if (node.right != null && !done.containsKey(node.right)) {
            path.push(node.right);
        } else {
            int[] a = done.getOrDefault(node.left, empty);
            int[] b = done.getOrDefault(node.right, empty);
            int x = node.val;
            if (a[2] >= 0 && b[2] >= 0 && a[1] < x && x < b[0]) {
                int size = a[2] + b[2] + 1;
                best = Math.max(best, size);
                done.put(node, new int[]{Math.min(x, a[0]), Math.max(x, b[1]), size});
            } else {
                done.put(node, new int[]{0, 0, -1}); // This whole grove fails.
            }
            done.remove(node.left);
            done.remove(node.right);
            path.pop(); // The report is ready for the parent.
        }
    }
    return best;
}`,
    tests:[[[[8,4,9,1,10]],3,"The branch rooted at 4 has three ordered nodes. Its 10 breaks the ordering at 8."],[[[5,3,7]],3,"The entire tree passes, so all three count."],[[[2,2]],1,"Equal labels fail the strict test. Only the leaf passes."],[[[4]],1,"A single leaf is a valid BST of size one."]],
    limits:"Use a nonempty binary tree of up to 12 entries, counting nulls. Values must be from 1 to 99. This tree need not be a BST.",
    valid:([a])=>a[0]!=null&&a.length<=12&&a.every(x=>x==null||x>=1&&x<=99),
    quiz:["Which left-side number must be below the parent?","The maximum of the entire left side","Only the left child","Only the smallest left value","If the left maximum is smaller, every value on that side is smaller."]
  }
];
