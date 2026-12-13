'use strict';
module.exports=[{
 at:[14,15],visuals:{recent:'heap'},
 task:"Process postTweet, follow, unfollow and getNewsFeed. A feed shows up to ten latest post IDs by that user or the users they currently follow, newest first. Changes return null. All actions happen inside the example.",
 story:["The woodland news desk","Kit pins each writer’s newest letter over their earlier ones. Pip collects the newest visible letter from each writer. Each time Kit picks the freshest, Pip uncovers that writer’s previous letter.","news action","ops","letter"],
 plan:["Use each command’s position as its time. Remember every writer’s latest post and link it to their previous post.","Update the user’s follow list on a follow or unfollow. To read a feed, add the latest post from each visible writer to a heap.","Take the newest post and add its preceding post from the same writer. Stop after ten or when no visible posts remain."],
 term:["News feed","An ordered list of posts visible to one reader. More recent means a later posting time, regardless of the post number."],
 trap:"Do not sort by post ID. Also include the reader’s own posts even when their follow list is empty.",
 approaches:["A backward scan of the complete post history may examine many hidden posts. Merging only the latest visible posts avoids reading unrelated writers."],
 time:"O(f log f) for a feed with f visible writers above one, plus at most ten heap removals and replacements. Posting and following take expected constant time. Unfollowing scans up to f entries.",
 space:"O(q) for q operations. Saved post links, follow lists and results with at most ten IDs per feed grow linearly.",
 code:`static Object[] solve(String[] ops, int[][] data) {
    HashMap<Integer, Integer> latest = new HashMap<>();
    HashMap<Integer, ArrayList<Integer>> follows = new HashMap<>();
    int[] older = new int[ops.length];
    Object[] answer = new Object[ops.length];
    for (int i = 0; i < ops.length; i++) {
        int user = data[i][0];
        String op = ops[i];
        if (op.equals("postTweet")) {
            older[i] = latest.getOrDefault(user, -1);
            latest.put(user, i); // Remember posting time.
            continue;
        }
        if (!follows.containsKey(user)) {
            follows.put(user, new ArrayList<>());
        }
        ArrayList<Integer> writers = follows.get(user);
        if (op.equals("follow")) {
            writers.add(data[i][1]);
        } else if (op.equals("unfollow")) {
            writers.remove(Integer.valueOf(data[i][1])); // Remove by ID.
        } else {
            PriorityQueue<Integer> recent = new PriorityQueue<>();
            for (int j = -1; j < writers.size(); j++) {
                int author = j == -1 ? user : writers.get(j);
                if (latest.containsKey(author)) {
                    recent.offer(-latest.get(author)); // Negate to take newest first.
                }
            }
            int[] feed = new int[10];
            int used = 0;
            while (!recent.isEmpty() && used < 10) {
                int time = -recent.poll();
                feed[used++] = data[time][1];
                if (older[time] >= 0) {
                    recent.offer(-older[time]);
                }
            }
            answer[i] = Arrays.copyOf(feed, used);
        }
    }
    return answer;
}`,
 tests:[[[["postTweet","postTweet","follow","getNewsFeed","unfollow","getNewsFeed"],[[1,8],[2,3],[1,2],[1],[1,2],[1]]],[null,null,null,[3,8],null,[8]],"Post 3 appears first while following user 2. It vanishes after unfollowing."],[[["getNewsFeed","postTweet","postTweet","getNewsFeed"],[[1],[1,7],[1,4],[1]]],[[],null,null,[4,7]],"An empty feed becomes two posts ordered by time."]],
 limits:"Use 1 to 15 actions. Pair postTweet with [user,unique post ID], getNewsFeed with [user], and follow or unfollow with [reader,other writer]. Use IDs from 1 to 99. Follow once before unfollowing.",
 valid:([ops,rows])=>{
  if(!ops.length||ops.length>15||ops.length!==rows.length)return false;
  const links=new Set(),posts=new Set();
  return ops.every((op,i)=>{
   const r=rows[i],key=r.join(',');
   if(!r.every(x=>x>=1&&x<=99))return false;
   if(op==='getNewsFeed')return r.length===1;
   if(r.length!==2)return false;
   if(op==='postTweet')return !posts.has(r[1])&&!!posts.add(r[1]);
   if(r[0]===r[1])return false;
   if(op==='follow')return !links.has(key)&&!!links.add(key);
   return op==='unfollow'&&links.delete(key);
  });
 },
 quiz:["Whose posts can appear with no follows?","Only the reader’s own","Everyone’s","Only the newest writer’s","The reader always sees their own posts, regardless of follow links."]
},{
 at:[14,16],visuals:{heap:'heap'},
 task:"Join all sticks into one. Every join costs the sum of the two lengths. Return the smallest possible total cost.",
 story:["The footbridge builders","Kit takes the two shortest planks from a rack. Pip charges for their combined length and puts the longer joined plank back on the rack for later rounds.","plank","a","stair"],
 plan:["Put every length in a min-heap.","Remove the two smallest lengths. Add their sum to the cost and put that sum back as a new length.","Stop when one remains. Joining short pieces early limits the cost of counting those pieces again in later joins."],
 term:["Merge cost","The fee for one join. The resulting length can be charged again when that piece is reused."],
 trap:"The final length alone misses earlier fees. Add the cost of every join.",
 approaches:["Searching the whole pile for the two smallest lengths each time takes O(n²) time. A heap finds them with logarithmic updates. In an optimal joining tree the two shortest pieces can share the deepest pair, so combining them first is safe."],
 time:"O(n log n). Each of n − 1 joins removes twice and inserts once in a heap of at most n items.",
 space:"O(n). The heap starts with n lengths.",
 code:`static long solve(int[] a) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int i = 0; i < a.length; i++) {
        heap.offer(a[i]);
    }
    long cost = 0;
    while (heap.size() > 1) {
        int joined = heap.poll() + heap.poll();
        cost += joined; // Pay for this join.
        heap.offer(joined);
    }
    return cost;
}`,
 tests:[[[[1,5,2,3]],20,"Join 1 and 2 for 3, then 3 and 3 for 6, then 5 and 6 for 11. The total is 20."],[[[7]],0,"One plank requires no join."]],
 limits:"Use 1 to 10 lengths from 1 to 99.",valid:([a])=>a.length>=1&&a.length<=10&&a.every(x=>x>=1&&x<=99),
 quiz:["For [2, 3, 9], which pair joins first?","2 and 3","2 and 9","3 and 9","The two shortest pieces make the cheapest first join."]
},{
 at:[14,17],visuals:{heap:'heap'},
 task:"Given two equal-length rows, take one entry from each to form a sum. Return the largest k sums in descending order. Each pair of positions can be used once.",
 story:["The prize pair auction","Kit matches each prize card in the first row with the highest bonus in the second. Pip picks the richest pair and replaces it with that same card’s next lower bonus. Equal bids still count.","prize card","a","card"],
 plan:["Sort both rows. Each first-row entry starts a descending list of sums made with bonuses from largest to smallest.","Place the first sum from each useful list in a heap. Store the negative sum multiplied by n plus the row index so the highest sum comes out first. The remainder tells us its row.","After choosing a pair, advance only that row to its next smaller bonus. Repeat until k pairs are chosen."],
 term:["K-way merge","Combining several ordered lists by keeping just their current front items ready."],
 trap:"Equal totals made by different positions are separate pairs. Do not discard a sum just because it has appeared before.",
 approaches:["Listing and sorting all n² sums takes O(n² log n) time and quadratic space. Ordered rows let the heap hold only one candidate per row. If k is smaller than n, the k largest rows already supply k leading choices."],
 time:"O(n log n + k log n) for n above one. Sort both rows, then update a heap with up to n entries for every result.",
 space:"O(n + k). Each row has a current bonus position, the heap holds up to n pairs and k sums are returned.",
 code:`static int[] solve(int[] a, int[] b, int k) {
    Arrays.sort(a);
    Arrays.sort(b);
    int n = a.length;
    int[] col = new int[n];
    PriorityQueue<Long> heap = new PriorityQueue<>();
    for (int i = n - 1; i >= Math.max(0, n - k); i--) {
        col[i] = n - 1;
        long sum = a[i] + b[n - 1];
        heap.offer(-sum * n + i); // Pack priority and row into one number.
    }
    int[] answer = new int[k];
    for (int j = 0; j < k; j++) {
        long entry = heap.poll();
        int row = (int) ((entry % n + n) % n); // Positive remainder.
        answer[j] = a[row] + b[col[row]];
        col[row]--;
        if (col[row] >= 0) {
            long sum = a[row] + b[col[row]];
            heap.offer(-sum * n + row);
        }
    }
    return answer;
}`,
 tests:[[[[1,5],[2,4],3],[9,7,5],"Pairs 5 + 4, 5 + 2 and 1 + 4 win."],[[[2,2],[1,1],4],[3,3,3,3],"All four position pairs are different even with equal totals."]],
 limits:"Use two rows of the same length n from 1 to 6, with entries from 1 to 99. Choose k from 1 to n × n.",
 valid:([a,b,k])=>a.length>=1&&a.length<=6&&a.length===b.length&&[...a,...b].every(x=>x>=1&&x<=99)&&k>=1&&k<=a.length*a.length,
 quiz:["After choosing a sum from one row, which list advances?","Only the chosen row","Every row","Only the row with the smallest card","The other candidates are still available and unchanged."]
},{
 at:[14,18],visuals:{low:'heap',high:'heap'},
 task:"Maintain a running median. In this player each arrival calls addNum and then findMedian. Return all of those medians in order. For an even count average the two middle values.",
 story:["A balancing act at the museum","Kit sorts gems into a light tray and a heavy tray. Pip moves the boundary gem between trays until the light tray holds either the same number or one more. Their touching edges reveal the middle.","gem","a","gem"],
 plan:["Keep lower values in a max-heap and upper values in a min-heap. Java’s min-heap can act like a max-heap if we store negatives.","Add an arrival to the lower group. Move its largest value to the upper group. If the upper group is bigger, move its smallest back.","For odd size read the lower group’s largest value. For even size average it with the upper group’s smallest value."],
 term:["Median","The middle value in sorted order, or the average of the middle two when the count is even."],
 trap:"Use 2.0 when averaging. Dividing two integers by 2 can lose the half.",
 approaches:["Sorting the whole history after every arrival repeats earlier work. Two heaps maintain the two central values without completely sorting either half."],
 time:"O(log n) to add among n entries and O(1) to read the median. Each addition repairs only a few heap paths.",space:"O(n). Both heaps together hold every received number.",
 code:`static double[] solve(int[] a) {
    PriorityQueue<Integer> low = new PriorityQueue<>();
    PriorityQueue<Integer> high = new PriorityQueue<>();
    double[] medians = new double[a.length];
    for (int i = 0; i < a.length; i++) {
        low.offer(-a[i]); // Negative numbers reverse priority.
        high.offer(-low.poll());
        if (high.size() > low.size()) {
            low.offer(-high.poll());
        }
        int lower = -low.peek();
        if (low.size() == high.size()) {
            medians[i] = (lower + high.peek()) / 2.0;
        } else {
            medians[i] = lower;
        }
    }
    return medians;
}`,
 tests:[[[[5,2,7,1]],[5,3.5,5,3.5],"The final ordered values are 1, 2, 5 and 7. Average 2 and 5."],[[[-3]],[-3],"A single arrival is its own median."]],
 limits:"Enter 1 to 12 numbers from −99 to 99.",valid:([a])=>a.length>=1&&a.length<=12&&a.every(x=>Math.abs(x)<=99),
 quiz:["What is the median of [2, 5, 8, 9]?","6.5","5","8","The two central values are 5 and 8. Half of 13 is 6.5."]
},{
 at:[14,19],
 task:"Return the k different values occurring most often. Any output order is fine. The chosen set must be unique, so no tie crosses the cutoff.",
 story:["The fan favourite awards","Kit counts votes for each contestant. Pip hangs contestant badges on hooks labelled by vote total. They start at the highest occupied hook and award medals until k are gone.","vote","a","star"],
 plan:["Count occurrences with a table. A count can never be higher than the row length.","Make one hook per possible count. Hang each different value once by linking it to the previous badge at that hook.","Visit hooks from high to low, following links until k values have been collected."],
 term:["Bucket","A group of entries sharing one key. Each bucket here holds all values with the same vote count."],
 trap:"Place each value in its bucket only once. Adding each copy can award several medals to one contestant.",
 approaches:["Sorting counts may take O(n log n) time. A size-k heap costs O(n log k), which can still reach O(n log n). Direct count buckets avoid sorting."],
 time:"O(n) on average. Two scans count and place values. At most n hooks and n unique badges are visited.",
 space:"O(n). The count table, hooks, links and output grow at most linearly.",
 code:`static int[] solve(int[] a, int k) {
    HashMap<Integer, Integer> freq = new HashMap<>();
    for (int i = 0; i < a.length; i++) {
        freq.put(a[i], freq.getOrDefault(a[i], 0) + 1);
    }
    int[] head = new int[a.length + 1];
    Arrays.fill(head, -1); // Empty hooks.
    int[] next = new int[a.length];
    for (int i = 0; i < a.length; i++) {
        if (freq.containsKey(a[i])) {
            int votes = freq.remove(a[i]); // Place this value once.
            next[i] = head[votes];
            head[votes] = i;
        }
    }
    int[] answer = new int[k];
    int used = 0;
    for (int votes = a.length; votes > 0 && used < k; votes--) {
        for (int i = head[votes]; i != -1 && used < k; i = next[i]) {
            answer[used++] = a[i];
        }
    }
    return answer;
}`,
 tests:[[[[4,1,2,1,4,4],2],[4,1],"The 4 has three votes, 1 has two and 2 has one."],[[[-3,-3],1],[-3],"Only one different number appears."]],
 limits:"Use 1 to 12 values from −99 to 99. Choose k from 1 to the number of distinct values. Avoid a tie across the cutoff.",
 valid:([a,k])=>{const f=[...new Set(a)].map(x=>a.filter(y=>x===y).length).sort((x,y)=>y-x);return a.length>=1&&a.length<=12&&a.every(x=>Math.abs(x)<=99)&&k>=1&&k<=f.length&&(k===f.length||f[k-1]!==f[k])},
 quiz:["What determines the hook number?","How often the value appears","The value itself","Its first position","Entries with the same frequency share a hook."]
}];
