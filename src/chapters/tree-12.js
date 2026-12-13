'use strict';

// Trie edges contain integer node IDs. ID zero is reserved for the root.
// No edge can lead back to that root, so an empty child slot can use zero.
function insert(advanced){
  return `static int insert(String word, int[][] child, int[] end, ${advanced?'int[] pass, ':''}int used) {
    int node = 0;
    for (int j = 0; j < word.length(); j++) {
        int c = word.charAt(j) - 'a';
        if (child[node][c] == 0) {
            child[node][c] = used;
            child[used] = new int[26]; // Give the new node its letter slots.
            used++;
        }
        node = child[node][c];
${advanced?'        pass[node]++; // One more word shares this prefix.\n':''}    }
    end[node]++; // A complete word ends here.
    return used;
}`;
}
const find = `static int find(String word, int[][] child) {
    int node = 0;
    for (int j = 0; j < word.length(); j++) {
        int c = word.charAt(j) - 'a';
        node = child[node][c];
        if (node == 0) {
            return -1; // The requested edge is missing.
        }
    }
    return node;
}`;
const setup = `    int capacity = 1; // Slot zero is the root.
    for (int i = 0; i < ops.length; i++) {
        if (ops[i].equals("insert")) {
            capacity += words[i].length();
        }
    }
    int[][] child = new int[capacity][];
    child[0] = new int[26]; // Slots a through z.
    int[] end = new int[capacity];
    int used = 1;`;

module.exports = [
  {
    at:[17,0],restricted:true,diagram:"Bit choices",
    task:"Practise bit choices for a binary trie. For two numbers from 0 to 15, build their XOR score one bit at a time, starting at the most valuable position.",
    story:["The four-door light maze","Kit walks through four doorways from the most valuable to the least. Each time Kit and Pip choose different doors, a lamp turns on and its value goes into the score.","door","bit","lamp"],
    plan:["Four binary places have values 8, 4, 2 and 1. Read each place from left to right by shifting it to the far right and using & 1.","When the two bits differ, XOR gives 1. Switch on that position in the result with | and a single-bit mask.","Keep the score from all positions. A higher 1 is worth more than every lower position together, which explains why a binary trie prefers an opposite high bit."],
    trap:"Java’s ^ compares bits using XOR. To make the mask for position bit, shift 1 left by bit places.",
    term:["Binary trie","A tree with one path for each sequence of bits. Each step can follow a 0 edge or a 1 edge."],
    approaches:["The direct Java expression a ^ b computes all four choices together. This exercise separates them to show which tree branch would improve an XOR score."],
    time:"O(1) because this exercise examines exactly four positions.",
    space:"O(1) because the method keeps the score and a few bits.",
    code:`static int solve(int a, int b) {
    int score = 0;
    for (int bit = 3; bit >= 0; bit--) {
        int first = (a >> bit) & 1; // Read Kit's door.
        int second = (b >> bit) & 1; // Read Pip's door.
        if (first != second) {
            score |= 1 << bit; // Light this position.
        }
    }
    return score;
}`,
    tests:[[[10,6],12,"1010 and 0110 differ only in the 8 and 4 places. The score is 12."],[[7,7],0,"Equal choices never turn a lamp on."],[[0,15],15,"All four choices differ."]],
    limits:"Choose two whole numbers from 0 to 15.",
    valid:([a,b])=>a>=0&&a<=15&&b>=0&&b<=15,
    quiz:["Why prefer a score bit worth 8 before all the lower ones?","The lower bits together are worth at most 7","Low bits are always zero","The score ignores the last three bits","The other positions add to 4 + 2 + 1, which is only 7."]
  },
  {
    at:[17,1],
    task:"Build a trie that can insert a lowercase word, search for an exact word and check startsWith for a prefix. Pair each operation with one word. The first null in the reply represents construction. Insert also returns null.",
    story:["The branching post office","Kit builds a letter trail for each delivery address. Pip hangs a mailbox only where a complete address ends. A trail without a mailbox is still a possible beginning.","mailbox","node","letter"],
    plan:["Start at node zero, the root. Each node has a slot for every letter. Slot c stores the next node number or zero when no edge exists.","During insertion follow existing edges and create only the missing ones. Add an end mark after the final letter. The Java driver passes this shared tree to each operation.","Find a word by following its letters from the root. startsWith needs only the path. search also requires an end mark. Return false as soon as a needed edge is absent."],
    trap:"Inserting cart creates a path for car but does not mark car as a complete word. Test the end mark for an exact search.",
    term:["Trie","A tree that shares the beginning of words. Moving along one edge reads one letter."],
    approaches:["Scanning every stored word can compare many letters for one prefix. A hash set speeds up exact matches but has no built-in index of shared beginnings. A trie visits only the requested path.","For a Trie class, keep child, end and used as fields. The methods below receive them explicitly so the animation shows the shared state. The driver reserves enough slots for the given inserts."],
    time:"O(L) per operation for a word or prefix of length L. The setup reserves a linear number of slots in the total inserted letters.",
    space:"O(S) for S inserted letters, with one 26-slot row per distinct nonempty prefix plus the root. The driver also records one reply per operation.",
    code:`static Boolean[] solve(String[] ops, String[] words) {
${setup}
    Boolean[] reply = new Boolean[ops.length + 1]; // Slot zero represents setup.
    for (int i = 0; i < ops.length; i++) {
        if (ops[i].equals("insert")) {
            used = insert(words[i], child, end, used);
        } else if (ops[i].equals("search")) {
            reply[i + 1] = search(words[i], child, end);
        } else {
            reply[i + 1] = startsWith(words[i], child);
        }
    }
    return reply;
}
${insert(false)}
${find}
static boolean search(String word, int[][] child, int[] end) {
    int node = find(word, child);
    return node >= 0 && end[node] > 0; // Look for the mailbox.
}
static boolean startsWith(String prefix, int[][] child) {
    return find(prefix, child) >= 0; // A trail is enough.
}`,
    tests:[[[["insert","search","startsWith","insert","search"],["cart","car","car","car","car"]],[null,null,false,true,null,true],"The car path exists before its own mailbox is added. The final search sees the new end mark."],[[["search","insert","startsWith"],["a","a","b"]],[null,false,null,false],"An empty trie contains no word. Inserting a does not create a b path."]],
    limits:"Use 1 to 7 operations in double quotes, choosing insert, search or startsWith. Supply the same number of lowercase words, each with 1 to 5 letters. Use at most 20 letters in total.",
    valid:([ops,w])=>ops.length>=1&&ops.length<=7&&ops.length===w.length&&ops.every(s=>['insert','search','startsWith'].includes(s))&&w.every(x=>/^[a-z]{1,5}$/.test(x))&&w.join('').length<=20,
    quiz:["If only candle was inserted, which check succeeds for can?","startsWith","search","Neither check","The path for can exists, but only candle has an end mark."]
  },
  {
    at:[17,2],
    task:"Insert lowercase words, count copies of a word, count words beginning with a prefix and erase one existing copy. Pair each operation with its word. The reply uses null for setup, insertion and erasure.",
    story:["The shared library corridor","Kit carries one book along a corridor of letters. Every doorway counts passing books. Pip puts a separate count at the final shelf. Returning one book lowers both kinds of counts along its route.","doorway","node","book"],
    plan:["On insertion add one to pass at every letter reached. Add one to end only at the last letter. Repeated words increase both records again.","Find a path from the root. A missing path gives zero. For a full-word count read end, and for a prefix count read pass.","For an erase request follow the existing word once, reducing each pass and then the final end by one. Keep the path available to other words."],
    trap:"Deleting a whole path to remove one copy can lose a longer word with the same beginning. Reduce counters instead.",
    term:["Prefix count","How many currently stored word copies start with a particular beginning, including exact matches."],
    approaches:["A list can store duplicate words but every prefix request may scan the full list. A trie with two counters per node answers both types by following just the requested letters.","To expose a Trie object, keep child, pass, end and used as fields. Here a driver passes this state explicitly and records each operation’s reply."],
    time:"O(L) per operation on L letters, since insertion, lookup and erasure follow a single path. The driver first reserves space for the inserted letters.",
    space:"O(S) for S inserted letters, including stored paths and two counts per node. There is also one driver reply per operation.",
    code:`static Integer[] solve(String[] ops, String[] words) {
${setup}
    int[] pass = new int[capacity];
    Integer[] reply = new Integer[ops.length + 1];
    for (int i = 0; i < ops.length; i++) {
        String word = words[i];
        if (ops[i].equals("insert")) {
            used = insert(word, child, end, pass, used);
        } else if (ops[i].equals("erase")) {
            erase(word, child, end, pass);
        } else if (ops[i].equals("countWordsEqualTo")) {
            reply[i + 1] = countWordsEqualTo(word, child, end);
        } else {
            reply[i + 1] = countWordsStartingWith(word, child, pass);
        }
    }
    return reply;
}
${insert(true)}
${find}
static int countWordsEqualTo(String word, int[][] child, int[] end) {
    int node = find(word, child);
    return node < 0 ? 0 : end[node];
}
static int countWordsStartingWith(String prefix, int[][] child, int[] pass) {
    int node = find(prefix, child);
    return node < 0 ? 0 : pass[node];
}
static void erase(String word, int[][] child, int[] end, int[] pass) {
    int node = 0; // The driver only accepts existing words here.
    for (int j = 0; j < word.length(); j++) {
        node = child[node][word.charAt(j) - 'a'];
        pass[node]--; // One fewer copy uses this corridor.
    }
    end[node]--; // Remove exactly one final copy.
}`,
    tests:[[[["insert","insert","countWordsEqualTo","countWordsStartingWith","erase","countWordsStartingWith"],["at","ate","at","at","at","at"]],[null,null,null,1,2,null,1],"One exact at and one longer ate share the prefix. Removing at leaves ate."],[[["insert","insert","erase","countWordsEqualTo","countWordsStartingWith"],["a","a","a","a","b"]],[null,null,null,null,1,0],"Only one copy of a is erased. No book begins with b."]],
    limits:"Enter 1 to 7 operations in double quotes, choosing insert, erase, countWordsEqualTo or countWordsStartingWith. Pair each with a lowercase word of 1 to 5 letters, at most 20 letters total. Only erase a word currently present.",
    valid:([ops,w])=>{
      if(ops.length<1||ops.length>7||ops.length!==w.length||!w.every(x=>/^[a-z]{1,5}$/.test(x))||w.join('').length>20)return false;
      const freq=new Map();
      for(let i=0;i<w.length;i++){
        const n=freq.get(w[i])||0;
        if(ops[i]==='insert')freq.set(w[i],n+1);
        else if(ops[i]==='erase'&&n>0)freq.set(w[i],n-1);
        else if(!['countWordsEqualTo','countWordsStartingWith'].includes(ops[i]))return false;
      }
      return true;
    },
    quiz:["After inserting to and top, which count belongs to the prefix to?","2","1","0","Both words pass through to. Only one ends exactly there."]
  },
  {
    at:[17,3],
    task:"Find the longest word whose every nonempty prefix is also in the array. Break length ties using alphabetical order. Return the text None if no word qualifies.",
    story:["The complete flower trail","Kit plants a flower at every exact word ending. Pip can walk a trail only if every letter stop has a flower. The longest fully planted trail wins, with alphabetical order breaking ties.","flower","node","flower"],
    plan:["Insert every word into a trie, marking its last position. Finish planting before judging any word, since a needed prefix may appear later.","Follow each word from the root. As soon as a letter position has no end mark, reject that word. Reaching the end without a gap makes it complete.","Keep a longer complete word or the alphabetically earlier one if lengths tie. Return None only if the winner stayed empty."],
    trap:"A path can exist because of a longer word. Every prefix must have an end mark, including the first letter.",
    term:["Lexicographic order","Dictionary order. At the first differing letter, the word with the earlier letter comes first."],
    approaches:["Constructing and checking every prefix separately repeatedly copies beginnings. A trie stores each beginning as a shared path. One pass down the path checks all prefixes of a word."],
    time:"O(S) for S total letters. Each letter is inserted once and checked at most once. Even tie comparisons scan at most the length of the word being checked.",
    space:"O(S) because there are no more new trie nodes than inserted letters plus the root.",
    code:`static String solve(String[] words) {
    int capacity = 1;
    for (int i = 0; i < words.length; i++) {
        capacity += words[i].length();
    }
    int[][] child = new int[capacity][];
    child[0] = new int[26];
    int[] end = new int[capacity];
    int used = 1;
    for (int i = 0; i < words.length; i++) {
        used = insert(words[i], child, end, used);
    }
    String best = "";
    for (int i = 0; i < words.length; i++) {
        String word = words[i];
        int node = 0;
        boolean complete = true;
        for (int j = 0; j < word.length(); j++) {
            node = child[node][word.charAt(j) - 'a'];
            if (end[node] == 0) {
                complete = false; // A flower is missing.
                break;
            }
        }
        if (complete) {
            boolean tie = word.length() == best.length();
            if (word.length() > best.length() || (tie && word.compareTo(best) < 0)) {
                best = word;
            }
        }
    }
    return best.isEmpty() ? "None" : best;
}
${insert(false)}`,
    tests:[[[["cat","car","ca","c"]],"car","Every stop of cat and car has a flower. Car comes earlier alphabetically."],[[["sun","star"]],"None","Both trails lack the first prefix s."],[[["b","bee"]],"b","The missing be breaks bee, but b is complete."]],
    limits:"Use 1 to 7 words, each with 1 to 6 lowercase English letters. Keep the total at most 20 letters.",
    valid:([w])=>w.length>=1&&w.length<=7&&w.every(s=>/^[a-z]{1,6}$/.test(s))&&w.join('').length<=20,
    quiz:["With only a and ant present, which prefix stops ant from qualifying?","an","a","ant","The two-letter beginning an has a path but no word ending there."]
  }
];
