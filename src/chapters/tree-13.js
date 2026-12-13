'use strict';

function buildBits(limited){
  return `    int max = 0;
    for (int i = 0; i < nums.length; i++) {
        max = Math.max(max, nums[i]);
    }
${limited?`    for (int i = 0; i < queries.length; i++) {
        max = Math.max(max, queries[i][0]); // Include the query's high bits.
    }
`:''}    int high = 0;
    while ((max >>> high) > 1) {
        high++; // Locate the highest relevant bit.
    }
    int capacity = 1 + nums.length * (high + 1);
    int[][] child = new int[capacity][];
    child[0] = new int[2]; // A zero branch and a one branch.
    int used = 1;
${limited?`    int[] min = new int[capacity];
    Arrays.fill(min, Integer.MAX_VALUE);
`:''}    for (int i = 0; i < nums.length; i++) {
        int x = nums[i];
        int node = 0;
${limited?'        min[0] = Math.min(min[0], x);\n':''}        for (int bit = high; bit >= 0; bit--) {
            int b = (x >>> bit) & 1;
            if (child[node][b] == 0) {
                child[node][b] = used;
                child[used] = new int[2];
                used++;
            }
            node = child[node][b];
${limited?'            min[node] = Math.min(min[node], x); // Cheapest value on this path.\n':''}        }
    }`;
}

module.exports = [
  {
    at:[17,4],
    task:"Count the different substrings of a lowercase string. Include the empty substring exactly once. Equal text counts just once even at different positions.",
    story:["The stamp collector’s album","Kit starts a letter trail at every stamp in a strip. Pip adds a page only when the next letter creates a brand-new trail. The empty cover already counts as one page.","page","node","book"],
    plan:["Count the empty substring as the trie’s root. A trie shares identical letter beginnings.","For each starting position, begin at the root and extend right one letter at a time. Every extension describes a continuous substring.","Only create a node when an edge is missing. Each new node represents one new piece of text, so the total number of used nodes is the answer."],
    trap:"Adding one per visit counts repeats. Add one only when making a new node. Keep the root in the count.",
    term:["Substring","Consecutive characters from a word. For example, ab is a substring of cab. Skipping a letter is not allowed."],
    approaches:["Copying every substring into a set can take O(n³) total character work. The trie needs just one edge visit per start-and-end pair. For much longer strings a suffix automaton can group substrings with matching end positions and count them in linear time."],
    time:"O(n²) because the walks have lengths n, n − 1 down to 1, totalling n × (n + 1) / 2.",
    space:"O(n²) because at most one trie node is added per nonempty substring, each with a fixed 26 letter slots. The root adds one more node.",
    code:`static int solve(String s) {
    int n = s.length();
    int capacity = 1 + n * (n + 1) / 2;
    int[][] child = new int[capacity][];
    child[0] = new int[26];
    int used = 1; // The empty cover is already counted.
    for (int start = 0; start < n; start++) {
        int node = 0; // Start a fresh trail.
        for (int end = start; end < n; end++) {
            int c = s.charAt(end) - 'a';
            if (child[node][c] == 0) {
                child[node][c] = used;
                child[used] = new int[26];
                used++; // This letter path is new.
            }
            node = child[node][c];
        }
    }
    return used;
}`,
    tests:[[["aba"],6,"The five nonempty pieces are a, b, ab, ba and aba. Add one for the empty piece."],[["aaaa"],5,"Only the four different lengths and the empty piece matter."],[["z"],2,"There is one nonempty piece plus the root."]],
    limits:"Enter 1 to 6 lowercase English letters so the distinct paths fit the diagram.",
    valid:([s])=>/^[a-z]{1,6}$/.test(s),
    quiz:["What represents the empty substring?","The root","Every leaf","A missing letter","The root is the single path of length zero, before any letter is taken."]
  },
  {
    at:[17,5],
    task:"Find the largest XOR score of two array entries. A number may pair with itself. Each different bit contributes its place value to the score.",
    story:["The reverse-key puzzle","Kit lays out key patterns along zero and one paths. Pip tests each key against the maze, seeking an opposite notch at the most valuable remaining position. The biggest score opens the chest.","notch","node","key"],
    plan:["Find the highest bit needed by any number. Insert each number into a binary trie from that place down to bit zero. Pad shorter patterns with leading zeros.","For each number start at the root. If the opposite bit exists, take that branch and set this score bit. Otherwise take the matching branch.","Continue down that same path so every score belongs to one real partner. Keep the largest score found for any starting number."],
    trap:"A good low bit cannot make up for missing a high bit. Start at the most valuable place. Do not restart at the root between bits of one search.",
    term:["XOR score","The number produced by ^. Each position is 1 only when the two bits in that position differ."],
    approaches:["Testing every pair takes O(n²) time and constant memory. A binary trie groups partners by shared high bits, so each search makes just one decision per bit."],
    time:"O(n × B) because each of n values follows B bits during insertion and again during search. Non-negative Java integers use at most 31 value bits.",
    space:"O(n × B) because each inserted value can create at most B new nodes, each with two child slots.",
    code:`static int solve(int[] nums) {
${buildBits(false)}
    int best = 0;
    for (int i = 0; i < nums.length; i++) {
        int node = 0;
        int score = 0;
        for (int bit = high; bit >= 0; bit--) {
            int b = (nums[i] >>> bit) & 1;
            int other = b ^ 1; // Opposite notch.
            if (child[node][other] != 0) {
                score |= 1 << bit; // Choose the valuable difference.
                node = child[node][other];
            } else {
                node = child[node][b];
            }
        }
        best = Math.max(best, score);
    }
    return best;
}`,
    tests:[[[[2,5,1]],7,"Two is 010 and five is 101. All three positions differ, giving 111 or 7."],[[[9]],0,"Pairing a value with itself gives zero."],[[[0,0]],0,"There is no opposite branch at any position."]],
    limits:"Use 1 to 6 whole numbers from 0 to 31 for a short binary maze.",
    valid:([a])=>a.length>=1&&a.length<=6&&a.every(x=>x>=0&&x<=31),
    quiz:["The current bit is 0. Which available partner bit earns a point here?","1","0","Neither","XOR gives a one only where the bits differ."]
  },
  {
    at:[17,6],
    task:"For every query [x, limit], find the largest x XOR value using one array value at most limit. Return −1 for a query with no eligible value. Keep the query order.",
    story:["The budget gem maze","Kit searches for a gem with a pattern opposite the clue. Pip hangs the lowest price found under each doorway. Kit takes a promising opposite doorway only if a gem inside fits the budget.","doorway","node","gem"],
    plan:["Build a binary trie from high bits to low bits. At every node store the smallest complete array value using that path. Include query values when choosing how many bit places to inspect.","For each query compare the root minimum to the limit. If even the cheapest value costs too much, record −1.","At each bit prefer the opposite branch if it exists and its minimum fits the limit. Otherwise follow the matching branch. Every chosen path retains at least one affordable value. A higher score bit beats all lower bits combined."],
    trap:"Checking only whether a branch exists can choose a value above the limit. Check its stored minimum as well. The limit applies to the array value before XOR.",
    term:["Eligible branch","A branch containing at least one complete value that meets the query’s limit."],
    approaches:["Checking n values for each of q queries costs O(nq) time. Sorting values and queries by limit lets one growing trie answer them in batches. Saving branch minimums instead supports every limit directly and preserves query order."],
    time:"O((n + q) × B) for n values, q queries and B relevant bits. Each insertion or query follows at most one path of B steps.",
    space:"O(n × B) for the binary paths and one minimum per node, plus O(q) answers.",
    code:`static int[] solve(int[] nums, int[][] queries) {
${buildBits(true)}
    int[] answers = new int[queries.length];
    for (int i = 0; i < queries.length; i++) {
        int x = queries[i][0];
        int limit = queries[i][1];
        if (min[0] > limit) {
            answers[i] = -1; // No affordable gem.
            continue;
        }
        int node = 0;
        int score = 0;
        for (int bit = high; bit >= 0; bit--) {
            int b = (x >>> bit) & 1;
            int opposite = child[node][b ^ 1];
            if (opposite != 0 && min[opposite] <= limit) {
                node = opposite;
                score |= 1 << bit; // A difference within budget.
            } else {
                node = child[node][b];
            }
        }
        answers[i] = score;
    }
    return answers;
}`,
    tests:[[[[2,5,7],[[1,1],[1,5],[1,7]]],[-1,4,6],"The first limit lets no value through. A limit of 5 allows 5 for score 4. A limit of 7 allows 7 for score 6."],[[[0],[[9,0]]],[9],"Zero is allowed and keeps all four bits of 9."],[[[2,4],[[7,4],[4,2]]],[5,6],"The first query favours 2 over 4. The second allows only 2."]],
    limits:"Use 1 to 6 array values and 1 to 4 query pairs. All numbers must be from 0 to 31.",
    valid:([a,q])=>a.length>=1&&a.length<=6&&a.every(x=>x>=0&&x<=31)&&q.length>=1&&q.length<=4&&q.every(r=>r.length===2&&r.every(x=>x>=0&&x<=31)),
    quiz:["The opposite doorway exists but its cheapest value is 8. Can it serve a limit of 7?","No, every value inside is too large","Yes, XOR ignores the limit","Yes, if the score would be large","A minimum of 8 proves every candidate there exceeds the budget."]
  }
];
