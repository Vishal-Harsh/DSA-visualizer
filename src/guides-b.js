'use strict';

// Topics 10–19 in sheet order. Each watch reads the state after its statement.
const GuidesB = [
  {
    intro:'A sliding window is a group of neighbours in a list. Two positions, called pointers, can mark its left and right ends.',
    analogy:'Kit adds up sales for two days at a time. To move ahead one day, Kit takes away the oldest day and adds the new one.',
    spot:'Look for words like “consecutive” or “in a row”. A fixed window works well for the sum of every group of k neighbours.',
    pattern:'Find the first sum once. Slide both ends one place, subtract the value leaving the window and add the one entering.',
    mistake:'The sum of a window changes when either end moves. Adding the new value without removing the old one makes the window grow.',
    question:'Why can we find all fixed-width sums in O(n) time for n numbers?',
    answer:'The first sum takes at most n additions. Each later move needs just one subtraction and one addition, and there are fewer than n moves.',
    steps:[
      {code:'int[] a = {4, 1, 7, 2};',watch:'Arrays.toString(a)',value:'[4, 1, 7, 2]',
       picture:'day   0  1  2  3\nsale  4  1  7  2',note:'The first day is at position 0. We want every two-day total.',cost:'O(n) to store all n daily sales.'},
      {code:'int sum = a[0] + a[1];',watch:'sum',value:'5',
       picture:'[4  1]  7  2\n 4 + 1 = 5',note:'The brackets mark our window. Start with the first two sales.',cost:'O(1) for two reads and one addition.'},
      {code:'sum = sum - a[0] + a[2];',watch:'sum',value:'8',
       picture:' 4 [1  7]  2\n 5 - 4 + 7 = 8',note:'Keep the 1. Remove the 4 and bring in the 7.',cost:'O(1) because only the two ends change.'},
      {code:'sum = sum - a[1] + a[3];',watch:'sum',value:'9',
       picture:' 4  1 [7  2]\n 8 - 1 + 2 = 9',note:'The last pair is 7 and 2. The three window sums are 5, 8 and 9.',cost:'O(1) for one more slide.'}
    ]
  },
  {
    intro:'A stack serves the newest item first. A queue serves the oldest item first.',
    analogy:'Lift the top plate off a pile to see a stack. Serve the first person in a ticket line to see a queue.',
    spot:'Undo and matching brackets often need a stack. Waiting lists and jobs handled in arrival order need a queue.',
    pattern:'A deque is a line you can use from both ends. Add at the back, then take from the back for a stack or the front for a queue.',
    mistake:'A peek only reads an item. To move the line forward you must also remove the item you served.',
    question:'The numbers 3 and 8 arrive in that order. Which one comes out first?',
    answer:'A stack removes 8 because it arrived last. A queue removes 3 because it arrived first.',
    steps:[
      {code:'Deque<Integer> d = new ArrayDeque<>();',watch:'d',value:'[]',
       picture:'front  [ ]  back',note:'Make an empty deque. Integer means the items will be whole numbers.',cost:'O(1) to create a small empty container.'},
      {code:'d.addLast(3);',watch:'d',value:'[3]',
       picture:'front → [3] ← back',note:'The first arrival is at both ends because it is alone.',cost:'O(1) here because there is room at the back.'},
      {code:'d.addLast(8);',watch:'d',value:'[3, 8]',
       picture:'front → [3][8] ← back',note:'Put 8 behind 3. We can now compare the two ways to serve them.',cost:'O(1) per addition over many additions. An occasional resize copies the items.'},
      {code:'int top = d.peekLast();',watch:'top',value:'8',
       picture:'front → [3][8] ← top\n             8 stays',note:'Look at the newest arrival as a stack would. Both numbers stay in the deque.',cost:'O(1) because the back is directly available.'},
      {code:'int served = d.removeFirst();',watch:'served',value:'3',
       picture:'served 3     line [8]',note:'Now act as a queue. Serve the oldest arrival and leave 8 waiting.',cost:'O(1) because the front advances one place.'}
    ]
  },
  {
    intro:'A binary tree starts at one node called the root. Each node holds a value and can link to a left child and a right child.',
    analogy:'A quiz can branch into a yes question on the left and a no question on the right. A final answer with no children is a leaf.',
    spot:'Think of a tree when choices branch, or a question asks about parents, children, paths or depth.',
    pattern:'To visit every value, read the root, then explore its left and right branches. Apply the same rule at each child and stop at an empty link.',
    mistake:'A binary tree has no required number order. A large value can be on the left.',
    question:'Why does a complete visit to a tree with n nodes take O(n) time?',
    answer:'Each node is reached once through its parent, apart from the root where we begin. Reading its value and checking its two links takes a fixed amount of work.',
    helper:'static class Node {\n  int key;\n  Node left, right;\n  Node(int value) { key = value; }\n}',
    steps:[
      {code:'Node root = new Node(4);',watch:'root.key',value:'4',
       picture:'root → [4]\n       ↙ ↘\n      ∅   ∅',note:'A Node is a box with a value called key and two links. The symbol ∅ means an empty link.',cost:'O(1) to make one fixed-size node.'},
      {code:'root.left = new Node(8);',watch:'root.left.key',value:'8',
       picture:'    [4]\n    ↙\n  [8]',note:'Attach 8 to the left link of the root. The dot follows a named field in a box.',cost:'O(1) to create and attach one child.'},
      {code:'root.right = new Node(1);',watch:'root.right.key',value:'1',
       picture:'    [4]\n    ↙ ↘\n  [8] [1]',note:'Attach 1 on the right. The root now has two children.',cost:'O(1) because the root is already in hand.'},
      {code:'root.left.right = new Node(6);',watch:'root.left.right.key',value:'6',
       picture:'    [4]\n    ↙ ↘\n  [8] [1]\n    ↘ [6]',note:'Go left to 8. Attach 6 as its right child, making 6 and 1 the two leaves.',cost:'O(1) here because the path is exactly two links long.'},
      {code:'int leaf = root.left.right.key;',watch:'leaf',value:'6',
       picture:'4 → left → 8\n8 → right → 6\nleaf = 6',note:'Follow the two links again and copy the number. The tree stays unchanged.',cost:'O(1) for this fixed path. A path of d links takes O(d).'}
    ]
  },
  {
    intro:'A binary search tree keeps keys in order. With distinct keys, every value in a node’s left branch is smaller, and every value in its right branch is larger.',
    analogy:'Imagine a number hunt with signs at each fork. A sign reading 8 sends a search for 6 to the left.',
    spot:'Look for an ordered tree and a request to find a key, the next larger value or the next smaller value.',
    pattern:'Check for a match at each node. If the key differs, choose one branch and continue until a match or an empty link.',
    mistake:'The order rule covers a whole branch. A value under the left child must also be smaller than the root.',
    question:'Why can a search take O(n) time even in a binary search tree?',
    answer:'The cost follows the height, the number of levels on a longest path. A balanced tree has about log₂ n levels, but a chain can have n.',
    steps:[
      {code:'int[] t = {8, 3, 11, 1, 6};',watch:'Arrays.toString(t)',value:'[8, 3, 11, 1, 6]',
       picture:'      8\n    ↙   ↘\n   3     11\n  1 6',note:'This small tree fits in an array, one level at a time. We will search for 6.',cost:'O(n) to fill the array with n keys.'},
      {code:'int i = 0;',watch:'t[i]',value:'8',
       picture:'index  0  1  2   3  4\nkey   [8] 3  11  1  6',note:'Start at position 0, the root. The brackets mark our current key.',cost:'O(1) to choose the root.'},
      {code:'if (6 < t[i]) i = 2*i + 1;',watch:'t[i]',value:'3',
       picture:'      8\n    ↙\n  [3]   11\n  1 6',note:'Six is smaller than 8. The left child of position i is at 2 × i + 1, so move to position 1.',cost:'O(1) for one comparison and a move.'},
      {code:'if (6 > t[i]) i = 2*i + 2;',watch:'t[i]',value:'6',
       picture:'      8\n    ↙\n   3     11\n  1 ↘ [6]',note:'Six is larger than 3. The right child is at 2 × i + 2, which gives position 4.',cost:'O(1) to follow the right branch.'},
      {code:'boolean found = t[i] == 6;',watch:'found',value:'true',
       picture:'path  8 → 3 → 6\nfound = true',note:'The key matches at position 4. In a general search, check that a child exists before reading it.',cost:'O(1) for the final equality check.'}
    ]
  },
  {
    intro:'A min-heap keeps its smallest number at the top. Each parent is at most as large as either child, and the bottom level fills from the left.',
    analogy:'A clinic calls the ticket with the smallest priority number. A more urgent ticket can move to the front when it arrives.',
    spot:'Think of a heap when items keep arriving and you repeatedly need the smallest or largest one.',
    pattern:'Insert at the next open position and move the new value upward while it is smaller than its parent. After removing the top, move the last value there and let it move down as needed.',
    mistake:'The heap rule compares parents and children. It gives no order between the two children.',
    question:'What is the cost of reading the minimum and then removing it?',
    answer:'Reading the top takes O(1). Removal takes O(log n) in the worst case because a replacement may move down one path in a tree of n items.',
    steps:[
      {code:'Queue<Integer> h = new PriorityQueue<>();',watch:'h.size()',value:'0',
       picture:'heap [ ]\nsize = 0',note:'Java’s priority queue for whole numbers puts the smallest number first by default.',cost:'O(1) to make an empty heap with a fixed starting size.'},
      {code:'h.offer(6);',watch:'h.peek()',value:'6',
       picture:'top → [6]',note:'Offer adds a value. Peek reads the top without removing it.',cost:'O(1) for the first item with no parent to check.'},
      {code:'h.offer(2);',watch:'h.peek()',value:'2',
       picture:'    [2]\n    ↙\n  [6]',note:'The new 2 starts below 6. It is smaller, so the two swap places.',cost:'O(log n) for moving up at most one path in the heap.'},
      {code:'h.offer(4);',watch:'h.peek()',value:'2',
       picture:'    [2]\n    ↙ ↘\n  [6] [4]',note:'Four fits below 2. The left child 6 can be larger than the right child 4.',cost:'O(1) here because the first parent check succeeds.'},
      {code:'int first = h.poll();',watch:'first',value:'2',
       picture:'out → 2\n    [4]\n    ↙\n  [6]',note:'Poll removes 2. The last item, 4, moves to the top and is already smaller than 6.',cost:'O(log n) in the worst case for checking one path down.'}
    ]
  },
  {
    intro:'A graph has points called vertices and links called edges. A directed edge has an arrow that tells you which way you may go.',
    analogy:'Three stops A, B and C have one-way bus rides. Each arrow means you can ride directly to the next stop.',
    spot:'Look for routes, friendships, dependencies or a question asking which places can reach each other.',
    pattern:'A table called an adjacency matrix records direct links from a row to a column. For a route with one change, check both links through the middle stop.',
    mistake:'A ride from A to B gives no promise of a ride from B to A. Check the direction before following a link.',
    question:'Can there be a path from A to C when the direct entry is false?',
    answer:'Yes. If A leads to B and B leads to C, those two edges form a path from A to C.',
    steps:[
      {code:'boolean[][] road = new boolean[3][3];',watch:'road.length',value:'3',
       picture:'    A B C\nA   0 0 0\nB   0 0 0\nC   0 0 0',note:'Use 0, 1 and 2 for A, B and C. Every cell starts false, drawn as 0.',cost:'O(n²) because n stops need n rows of n cells.'},
      {code:'road[0][1] = true;',watch:'road[0][1]',value:'true',
       picture:'    A B C\nA   0 1 0\nB   0 0 0\nC   0 0 0',note:'Mark row A, column B with true, drawn as 1. This adds the ride A to B.',cost:'O(1) to set one known cell.'},
      {code:'road[1][2] = true;',watch:'road[1][2]',value:'true',
       picture:'    A B C\nA   0 1 0\nB   0 0 1\nC   0 0 0',note:'Add a ride from B to C. Keep the first ride unchanged.',cost:'O(1) to set one more cell.'},
      {code:'boolean direct = road[0][2];',watch:'direct',value:'false',
       picture:'A → B → C\nA → C directly? No',note:'Read row A, column C. It is false, so there is no direct bus.',cost:'O(1) to read one entry.'},
      {code:'boolean viaB = road[0][1] && road[1][2];',watch:'viaB',value:'true',
       picture:'A → B  yes\nB → C  yes\nA → B → C  yes',note:'The two ampersands mean both conditions must be true. We can reach C by changing at B.',cost:'O(1) to test two known rides through one chosen stop.'}
    ]
  },
  {
    intro:'Dynamic programming, or DP, saves answers to smaller problems. When the same question comes up again, you can reuse its answer.',
    analogy:'Kit climbs stairs one or two steps at a time. A note on each stair says how many ways there are to reach it.',
    spot:'Look for counting ways, a minimum cost or a best choice where different paths lead back to the same smaller problem.',
    pattern:'Define what each saved value means, fill the starting cases, then build larger answers from earlier ones.',
    mistake:'There is one way to stay at the starting point, by taking no steps. Writing zero there loses the first two-step jump.',
    question:'Why do we add the counts from the previous two stairs?',
    answer:'The last move is either a one-step move or a two-step move. Every route belongs to exactly one of these groups.',
    steps:[
      {code:'int[] ways = new int[4];',watch:'Arrays.toString(ways)',value:'[0, 0, 0, 0]',
       picture:'stair  0  1  2  3\nways   0  0  0  0',note:'Make a box for each stair from 0 to 3. Java fills these integer boxes with zeros.',cost:'O(n) to prepare n boxes.'},
      {code:'ways[0] = 1;',watch:'ways[0]',value:'1',
       picture:'stair  0  1  2  3\nways   1  0  0  0',note:'Standing at the start counts as one route with no moves.',cost:'O(1) to write the first starting case.'},
      {code:'ways[1] = 1;',watch:'ways[1]',value:'1',
       picture:'stair  0  1  2  3\nways   1  1  0  0',note:'Only the one-step move reaches stair 1.',cost:'O(1) to write the second starting case.'},
      {code:'ways[2] = ways[1] + ways[0];',watch:'ways[2]',value:'2',
       picture:'stair  0  1  2  3\nways   1  1  2  0\n       1 + 1 ↑',note:'Two routes reach stair 2. Take two single steps or one double step.',cost:'O(1) to read two earlier answers and add them.'},
      {code:'ways[3] = ways[2] + ways[1];',watch:'ways[3]',value:'3',
       picture:'stair  0  1  2  3\nways   1  1  2  3\n          1 + 2 ↑',note:'The three routes are 1+1+1, 1+2 and 2+1. The earlier answers gave us their count.',cost:'O(1) for this addition. Filling all n boxes takes O(n).'}
    ]
  },
  {
    intro:'A trie is a tree of letters. Words with the same beginning, called a prefix, share the same path from the root.',
    analogy:'A library sign sends every word starting with a down one aisle. The next signs split an and at into different paths.',
    spot:'Use a trie for repeated prefix searches, word suggestions or checking whether a full word was stored.',
    pattern:'Follow one link per letter and create missing links when inserting. Mark the last node so you can tell where a word ends.',
    mistake:'A path can exist just because it starts a longer word. Check the final word marker when searching for a complete word.',
    question:'After inserting only “an”, what should a search for “a” report?',
    answer:'The prefix exists, but the full word is absent. Only the node after n has its word marker turned on.',
    helper:'static class Letter {\n  Letter[] next = new Letter[26];\n  boolean word;\n}',
    steps:[
      {code:'Letter root = new Letter();',watch:'root.word',value:'false',
       picture:'root ○\n○ = no word ends here',note:'Each node has 26 links for lowercase English letters. Its word marker starts false.',cost:'O(1) per new node because the alphabet has a fixed size.'},
      {code:'root.next[0] = new Letter();',watch:'root.next[0].word',value:'false',
       picture:'root ○ ─a→ ○',note:'The links start at position 0 for a. Make the first node on the path for “an”.',cost:'O(1) to create one node at a known link.'},
      {code:'Letter a = root.next[0];',watch:'a == root.next[0]',value:'true',
       picture:'root ○ ─a→ ○ ← a',note:'Give the same node a short name, a. No extra node is created.',cost:'O(1) to copy a link.'},
      {code:'a.next[13] = new Letter();',watch:'a.next[13].word',value:'false',
       picture:'root ○ ─a→ ○ ─n→ ○',note:'The letter n is the 14th letter, so use position 13. The path now spells “an”.',cost:'O(1) to attach a node for n.'},
      {code:'a.next[13].word = true;',watch:'a.next[13].word',value:'true',
       picture:'root ○ ─a→ ○ ─n→ ●\n● = word ends here',note:'Mark the end of “an”. The node for “a” still has a false marker.',cost:'O(1) to change one marker after reaching the last node.'}
    ]
  },
  {
    intro:'A prefix starts at the first letter and a suffix ends at the last letter. A border is a shorter piece that is both a prefix and a suffix.',
    analogy:'Stamp “ababa” twice on a ribbon. The last “aba” of the first stamp can also start the second stamp.',
    spot:'Look for repeated patterns, overlapping matches or the longest beginning that also appears at the end.',
    pattern:'The Knuth–Morris–Pratt search, called KMP, records the longest border length for each prefix. After a match, it reuses the overlap to continue searching.',
    mistake:'A proper border must be shorter than the full string. Matching a string with itself would give a shift of zero.',
    question:'Why can two copies of “ababa” start only two positions apart?',
    answer:'The last three letters match the first three. A shift of 5 − 3 = 2 keeps that overlap, giving “abababa”.',
    steps:[
      {code:'String s = "ababa";',watch:'s.length()',value:'5',
       picture:'index  0 1 2 3 4\ntext   a b a b a',note:'Test whether three letters can overlap. The first letter is at position 0.',cost:'O(1) to refer to this existing string literal.'},
      {code:'String front = s.substring(0, 3);',watch:'front',value:'aba',
       picture:'[a b a] b a\n prefix',note:'Take positions 0, 1 and 2. Java leaves out the ending position 3.',cost:'O(k) to copy a piece of k characters.'},
      {code:'String back = s.substring(2);',watch:'back',value:'aba',
       picture:' a b [a b a]\n      suffix',note:'Start at position 2 and keep everything through the final letter.',cost:'O(k) to copy the last k characters.'},
      {code:'boolean same = front.equals(back);',watch:'same',value:'true',
       picture:'front  a b a\nback   a b a\n       ✓ ✓ ✓',note:'Compare the letters using equals. The shared “aba” is a border.',cost:'O(k) because equal pieces need all k characters checked.'},
      {code:'int shift = s.length() - front.length();',watch:'shift',value:'2',
       picture:'ababa\n  ababa\n  ↑ shift by 2',note:'Since the two pieces matched, the second copy can start at position 2.',cost:'O(1) because Java stores both lengths.'}
    ]
  },
  {
    intro:'A prime is a whole number above 1 with exactly two positive divisors, 1 and itself. The Sieve of Eratosthenes finds primes up to a limit by crossing out multiples.',
    analogy:'Kit lays out number cards from 2 to 7. Crossing out larger multiples of 2 leaves the prime cards 2, 3, 5 and 7.',
    spot:'Use a sieve when you need all primes up to a limit or many prime checks within the same range.',
    pattern:'For each uncrossed number p starting at 2, cross out multiples from p × p onward. Stop when p × p passes the limit.',
    mistake:'Start reading the answers at 2. The unused boxes for 0 and 1 do not represent primes.',
    question:'Why is it safe to begin crossing out at p × p?',
    answer:'Each smaller multiple of p above p has a factor smaller than p. A smaller prime has already crossed out that multiple.',
    steps:[
      {code:'boolean[] out = new boolean[8];',watch:'out.length',value:'8',
       picture:'number 2 3 4 5 6 7\nout    · · · · · ·',note:'Use positions 2 through 7. A dot means the number is still a candidate.',cost:'O(n) to prepare a box for every number up to n.'},
      {code:'int p = 2;',watch:'p',value:'2',
       picture:'number 2 3 4 5 6 7\n       ↑\np = 2',note:'Begin at 2, the smallest prime. Its square is 4, within the limit of 7.',cost:'O(1) to set the first candidate.'},
      {code:'out[p * p] = true;',watch:'out[4]',value:'true',
       picture:'number 2 3 4 5 6 7\nout    · · × · · ·',note:'Cross out 4 because 2 × 2 makes 4.',cost:'O(1) for one multiplication and one mark.'},
      {code:'out[p * p + p] = true;',watch:'out[6]',value:'true',
       picture:'number 2 3 4 5 6 7\nout    · · × · × ·',note:'Jump by 2 to mark 6. The next multiple is 8 and the next prime square is 9, both past 7.',cost:'O(1) to calculate and mark this position.'},
      {code:'boolean seven = !out[7];',watch:'seven',value:'true',
       picture:'primes [2] [3] [5] [7]',note:'The exclamation mark flips false to true. Seven survived the sieve, so it is prime.',cost:'O(1) for one prime check once the table is ready.'}
    ]
  }
];

if(typeof module!=='undefined')module.exports=GuidesB;
