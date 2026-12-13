const GuidesA = [
  {
    intro: 'A program is a set of instructions. Start with one small job, like adding the two digits on a parcel label.',
    analogy: 'Kit copies the last digit of 47 onto a sticky note. Now Kit can peel it off the parcel without forgetting it.',
    spot: 'If a question asks about the digits of a number, check whether you can handle the rightmost digit first.',
    pattern: 'For a positive whole number, % 10 gives the remainder after division by ten, which is the last digit. Integer division by ten removes it.',
    mistake: 'Save the digit before you shorten the number. Once 47 becomes 4, the 7 is gone.',
    question: 'How would you extend this idea to a label with many digits?',
    answer: 'Start a sum at zero. While the number is positive, add its last digit to the sum and remove that digit.',
    steps: [
      {code:'int label = 47;', watch:'label', value:'47', picture:'label\n[4][7]', note:'An int stores a whole number. Put the two-digit label in a variable named label.', cost:'O(1) time for one assignment.'},
      {code:'int ones = label % 10;', watch:'ones', value:'7', picture:'label    ones\n[4][7] → [7]', note:'Four tens use 40. The remaining 7 is the digit to save.', cost:'O(1) time for one remainder on an int.'},
      {code:'label /= 10;', watch:'label', value:'4', picture:'label    ones\n[4]      [7]', note:'Divide by 10 and drop the fraction. The label now holds 4 and the saved 7 is safe.', cost:'O(1) time for one integer division and update.'},
      {code:'int sum = label + ones;', watch:'sum', value:'11', picture:'[4] + [7] → [11]', note:'Add the two saved values. The digit sum of 47 is 11.', cost:'O(1) time for one addition.'}
    ]
  },
  {
    intro: 'Sorting puts values into a chosen order. Try arranging two cards from smaller to larger without losing either number.',
    analogy: 'Kit holds the left card on a spare clipboard while the smaller card moves into its place.',
    spot: 'Look for requests to put values in order or bring equal values together. Sorting is useful if changing the original order is allowed.',
    pattern: 'Compare neighbours and swap them if the left one is larger. In bubble sort, a complete pass moves a largest remaining value to the right end.',
    mistake: 'Copying the right value over the left one too soon destroys the old left value. Keep a temporary copy first.',
    question: 'Does one left-to-right pass of bubble sort always finish a longer row?',
    answer: 'No. One pass on 3, 2, 1 gives 2, 1, 3, so the first two numbers still need another comparison.',
    steps: [
      {code:'int[] cards = {7, 2};', watch:'Arrays.toString(cards)', value:'[7, 2]', picture:'index   0   1\ncards  [7] [2]', note:'An array keeps values in numbered positions. Index 0 is the first position.', cost:'O(n) time to fill n positions, here two.'},
      {code:'boolean swap = cards[0] > cards[1];', watch:'swap', value:'true', picture:'[7] > [2]  →  swap', note:'A boolean is true or false. Seven is larger, so these cards should switch.', cost:'O(1) time for one comparison.'},
      {code:'int saved = cards[0];', watch:'saved', value:'7', picture:'[7] [2]\n ↓\n[7] saved', note:'Copy 7 before changing the first position.', cost:'O(1) time to copy one value.'},
      {code:'if (swap) cards[0] = cards[1];', watch:'Arrays.toString(cards)', value:'[2, 2]', picture:'[2] [2]    saved [7]', note:'Move 2 into the first position. The two copies of 2 are temporary.', cost:'O(1) time for a test and one write.'},
      {code:'if (swap) cards[1] = saved;', watch:'Arrays.toString(cards)', value:'[2, 7]', picture:'[2] [7] ← saved [7]', note:'Fill the second position with the saved 7. Both cards are now in order.', cost:'O(1) time to complete this swap.'}
    ]
  },
  {
    intro: 'An array stores a fixed number of values in numbered slots. A prefix sum is a total from the first slot through a chosen slot.',
    analogy: 'Kit counts shells on three beaches. To find the last two beaches’ total, subtract the first beach from the whole trip.',
    spot: 'When many questions ask for sums over consecutive positions in unchanged data, prepare running totals once.',
    pattern: 'Replace each value with itself plus the total just before it. For a range that starts after index 0, subtract the total immediately before the range from the total at its end.',
    mistake: 'Updating the array in place replaces the original counts. Make a separate array if you still need those counts.',
    question: 'What if the requested range begins at index 0?',
    answer: 'Use the running total at the last requested index directly. There are no earlier values to subtract.',
    steps: [
      {code:'int[] totals = {3, 1, 4};', watch:'Arrays.toString(totals)', value:'[3, 1, 4]', picture:'beach   0   1   2\nshells [3] [1] [4]', note:'These slots still hold individual counts. Java starts numbering them at 0.', cost:'O(n) time to fill n slots.'},
      {code:'totals[1] += totals[0];', watch:'Arrays.toString(totals)', value:'[3, 4, 4]', picture:'[3] → [4]   [4]\n      3+1   unchanged', note:'Add the first count to the second. Slot 1 now holds the total for beaches 0 and 1.', cost:'O(1) time to update one slot by its index.'},
      {code:'totals[2] += totals[1];', watch:'Arrays.toString(totals)', value:'[3, 4, 8]', picture:'[3]   [4] → [8]\n 0   0..1  0..2', note:'Add the two-beach total to the last count. Slot 2 now covers the whole trip.', cost:'O(1) for this update. Building all n totals takes O(n) time.'},
      {code:'int lastTwo = totals[2] - totals[0];', watch:'lastTwo', value:'5', picture:'whole trip [8]\n   beach 0 [3] −\n last two  [5]', note:'Remove the first beach’s 3 shells from the total of 8. The last two beaches contributed 5.', cost:'O(1) time for two reads and a subtraction, whatever the range length.'}
    ]
  },
  {
    intro: 'A hash map stores pairs. A key is a name you look up, and its value is the information kept under that name.',
    analogy: 'Kit keeps a birdwatching notebook with one count per bird. Each owl sighting changes the number on the owl page.',
    spot: 'Phrases like “how often”, “seen before” and “find by name” suggest keeping a map of what you have seen.',
    pattern: 'Read the count for the current key, using zero if it is missing. Add one and store the result under the same key.',
    mistake: 'Reading a missing count with get can give null, meaning no value. Use getOrDefault when a missing key should count as zero.',
    question: 'How does hashing help a map find a key?',
    answer: 'A hash is a number calculated from the key. The map uses it to choose a storage group, then checks keys in that group for a match.',
    steps: [
      {code:'Map<String, Integer> birds = new HashMap<>();', watch:'birds.size()', value:'0', picture:'bird name → count\n  (empty)', note:'Start with no sightings. String means text and Integer holds a whole-number count.', cost:'O(1) time to create an empty map.'},
      {code:'int old = birds.getOrDefault("owl", 0);', watch:'old', value:'0', picture:'owl → missing\nold = 0', note:'There is no owl entry yet. Reading the fallback value leaves the map empty.', cost:'O(1) average time for a lookup with a short key.'},
      {code:'birds.put("owl", old + 1);', watch:'birds.get("owl")', value:'1', picture:'[owl] → [1]', note:'Add the first sighting to the saved zero and create the owl entry.', cost:'O(1) average time per insertion across many entries.'},
      {code:'birds.put("owl", birds.get("owl") + 1);', watch:'birds.get("owl")', value:'2', picture:'[owl] → [2]\n1 key, 2 sightings', note:'A second owl appears. The key already exists, so update its count in place.', cost:'O(1) average time for a lookup and update.'}
    ]
  },
  {
    intro: 'Binary search finds a target in sorted data by checking the middle. One comparison can rule out half of the remaining positions.',
    analogy: 'Kit looks for locker 8 in a row of even-numbered lockers. Opening locker 6 tells Kit to look only to its right.',
    spot: 'Look for sorted values or a yes-or-no test that changes from false to true only once as candidates increase.',
    pattern: 'Keep the first and last possible indices. If the middle value is too small, move the first index past it, and if it is too large, move the last index before it.',
    mistake: 'Keeping a rejected middle position can leave the same range forever. Exclude it by moving one step beyond it.',
    question: 'Why can binary search fail on an unsorted row?',
    answer: 'A smaller middle value does not tell you which side holds the target. Throwing away the left side might discard the answer.',
    steps: [
      {code:'int[] locks = {2, 4, 6, 8, 10};', watch:'Arrays.toString(locks)', value:'[2, 4, 6, 8, 10]', picture:' 0   1   2   3   4\n[2] [4] [6] [8] [10]', note:'The numbers increase from left to right. Our target is 8.', cost:'O(n) time to load n sorted values for this example.'},
      {code:'int low = 0, high = locks.length - 1;', watch:'low + ".." + high', value:'0..4', picture:'low             high\n ↓                ↓\n[2] [4] [6] [8] [10]', note:'Start with all five positions. Both ends of the range are included.', cost:'O(1) time to set two boundaries.'},
      {code:'int mid = low + (high - low) / 2;', watch:'locks[mid]', value:'6', picture:'        mid\n         ↓\n[2] [4] [6] [8] [10]', note:'Move halfway from low towards high. At index 2 we find 6.', cost:'O(1) time to calculate one index and read its value.'},
      {code:'if (locks[mid] < 8) low = mid + 1;', watch:'low', value:'3', picture:'ruled out   low high\n ×   ×   ×  [8] [10]', note:'The middle and everything before it are below 8. The new first possible position is 3.', cost:'O(1) time for this comparison and boundary change.'},
      {code:'mid = low + (high - low) / 2;', watch:'locks[mid]', value:'8', picture:'index        3    4\n            [8] [10]\n             ↑ target', note:'Integer division drops the fraction in 1 divided by 2. The new middle is index 3, whose value matches 8.', cost:'O(1) for this check. A full search takes O(log n) time because the range keeps halving.'}
    ]
  },
  {
    intro: 'A Java String holds text. You can read a character by position or copy a section into a new string.',
    analogy: 'Kit moves the first letter tile in “kite” to the end. The remaining letters stay in order, making “itek”.',
    spot: 'If a task mentions a word, part of a word or characters in order, mark their positions starting at zero.',
    pattern: 'To rotate a nonempty word left by one place, save its first character. Join the remaining text and the saved character in that order.',
    mistake: 'Java strings are immutable, meaning their characters cannot be changed in place. Keep the result of a text operation in a variable.',
    question: 'How should we compare two Java strings for the same text?',
    answer: 'Use equals on a non-null string. The == operator checks whether two references point to the same object.',
    steps: [
      {code:'String word = "kite";', watch:'word', value:'kite', picture:'index   0  1  2  3\nword   [k][i][t][e]', note:'The word refers to a fixed piece of text. The first letter sits at index 0.', cost:'O(1) time to store a reference to this text literal.'},
      {code:'char first = word.charAt(0);', watch:'first', value:'k', picture:'[k][i][t][e]\n ↓\n[k] first', note:'Read the first letter. A char can hold one of these English letters.', cost:'O(1) time to read a character by index.'},
      {code:'String rest = word.substring(1);', watch:'rest', value:'ite', picture:'first    rest\n [k]    [i][t][e]', note:'Take the part starting at index 1 and continuing to the end.', cost:'O(n) time to copy the remaining characters of a word of length n.'},
      {code:'String rotated = rest + first;', watch:'rotated', value:'itek', picture:'word     [k][i][t][e]\nrotated  [i][t][e][k]', note:'Join the remaining text to the saved letter. The original word still reads kite.', cost:'O(n) time to write n characters into the new string.'}
    ]
  },
  {
    intro: 'Recursion means a method calls itself on a smaller task. A base case is the smallest task it can answer immediately.',
    analogy: 'To light three steps, Kit needs three lights for step 3 plus the answer for two steps. Each smaller question waits for the one below it.',
    spot: 'Try recursion when one smaller version of the same question can help solve the original, and you know where to stop.',
    pattern: 'Answer the zero case first. Move towards zero on each call, then use the answers as the calls finish in reverse order.',
    mistake: 'Calling the method again with the same positive input keeps adding unfinished calls. Reduce the input so it reaches the stopping case.',
    question: 'Why does the last call finish first?',
    answer: 'Each caller waits for its smaller task. The call stack stores these unfinished tasks, and the most recent one resumes first.',
    helper:'static int lights(int n, List<Integer> calls, List<Integer> totals) {\n  calls.add(n);\n  int sum = 0;\n  if (n > 0) sum = n + lights(n - 1, calls, totals);\n  totals.add(sum);\n  return sum;\n}',
    steps: [
      {code:'List<Integer> calls = new ArrayList<>();', watch:'calls.toString()', value:'[]', picture:'questions → [ ]', note:'Make an empty list to record the number of steps in each question. A list can grow as we add values.', cost:'O(1) time to create an empty list.'},
      {code:'List<Integer> totals = new ArrayList<>();', watch:'totals.toString()', value:'[]', picture:'questions → [ ]\n answers  → [ ]', note:'Use a second list for the answers in the order the calls finish.', cost:'O(1) time for the second empty list.'},
      {code:'int total = lights(3, calls, totals);', watch:'calls + " / " + totals', value:'[3, 2, 1, 0] / [0, 1, 3, 6]', picture:'asked   3 → 2 → 1 → 0\n                    ↓\nanswers 6 ← 3 ← 1 ← 0', note:'The method reaches zero and returns 0. The waiting calls add 1, then 2, then 3 to reach 6.', cost:'O(n) time and O(n) space for n smaller calls and the two records.'},
      {code:'boolean fits = total <= 6;', watch:'fits', value:'true', picture:'needed [6]  supply [6]\n        6 ≤ 6  →  true', note:'All calls have finished. Compare their final result with the six lights Kit brought.', cost:'O(1) time for a single comparison.'}
    ]
  },
  {
    intro: 'A linked list is a chain of nodes, each holding a value and a link to the next node. Java’s LinkedList links in both directions.',
    analogy: 'Kit connects train coaches A and C, then fits B between them. Only the nearby couplings change.',
    spot: 'Consider a linked list for frequent changes at either end or next to a position you already hold.',
    pattern: 'To insert between two neighbours, connect the new node to both, then update the neighbours to point back to it. Java handles these links for us.',
    mistake: 'Getting an item by its index may require walking through many nodes. Repeatedly looking up every index can make a simple walk much slower.',
    question: 'Why can adding a node in the middle take longer than adding one at the front?',
    answer: 'The list already knows the front. Finding a numbered middle position takes a walk before the nearby links can change.',
    steps: [
      {code:'LinkedList<String> train = new LinkedList<>();', watch:'train.size()', value:'0', picture:'front → empty ← back', note:'Create a chain of text labels. There are no coaches yet.', cost:'O(1) time to create an empty list.'},
      {code:'train.addFirst("A");', watch:'train.toString()', value:'[A]', picture:'front → [A] ← back', note:'A is the only node, so both ends point to it.', cost:'O(1) time because the front is known.'},
      {code:'train.addLast("C");', watch:'train.toString()', value:'[A, C]', picture:'front → [A] ⇄ [C] ← back', note:'Link C after A. Each double arrow means the coaches link to each other.', cost:'O(1) time because Java keeps a link to the back.'},
      {code:'train.add(1, "B");', watch:'train.toString()', value:'[A, B, C]', picture:'front → [A] ⇄ [B] ⇄ [C]\n                     ↑ back', note:'Insert B at index 1, the second position. A and C now connect through B.', cost:'O(n) worst case to find an index in n nodes, then O(1) to adjust the links.'},
      {code:'train.removeFirst();', watch:'train.toString()', value:'[B, C]', picture:'front → [B] ⇄ [C] ← back', note:'Detach A. B becomes the front and C stays at the back.', cost:'O(1) time to change a few links at the front.'}
    ]
  },
  {
    intro: 'A bit is a digit that can be 0 or 1. You can use separate bits of one number as independent switches.',
    analogy: 'Kit has four garden lamps. One button can turn the second lamp on without disturbing the other three.',
    spot: 'If several independent yes-or-no flags must fit in one number, assign a bit position to each flag.',
    pattern: 'A mask is a number with a 1 at the position you want to change. Use bitwise OR to turn it on, AND to test it and XOR to flip it.',
    mistake: 'Count bit positions from zero on the right. The second lamp from the right uses position 1.',
    question: 'What happens if we apply the same XOR mask twice?',
    answer: 'The marked bit flips twice and returns to its original value. Every unmarked bit stays unchanged.',
    steps: [
      {code:'int lamps = 5;', watch:'lamps', value:'5', picture:'position  3  2  1  0\nlamps    [0][1][0][1]', note:'The four rightmost bits have values 8, 4, 2 and 1. Five is 4 plus 1, so two lamps are on.', cost:'O(1) time to store one int.'},
      {code:'int mask = 1 << 1;', watch:'mask', value:'2', picture:'start   0001\nshift ← 0010   mask', note:'The left shift moves the single 1 one place left. The mask now selects the lamp worth 2.', cost:'O(1) time to shift a fixed-width Java int.'},
      {code:'lamps = lamps | mask;', watch:'lamps', value:'7', picture:'lamps  0101\nmask   0010\nOR     0111', note:'OR keeps a bit on if either input has a 1 there. The selected lamp turns on.', cost:'O(1) time for a bitwise OR on two ints.'},
      {code:'boolean on = (lamps & mask) != 0;', watch:'on', value:'true', picture:'lamps  0111\nmask   0010\nAND    0010 → on', note:'AND keeps a 1 only where both inputs have one. A nonzero result means this lamp is on.', cost:'O(1) time for one bitwise AND and one comparison.'},
      {code:'lamps = lamps ^ mask;', watch:'lamps', value:'5', picture:'lamps  0111\nmask   0010\nXOR    0101', note:'XOR gives 1 where the two bits differ. This flips the selected lamp off and leaves the others alone.', cost:'O(1) time for one bitwise XOR on two ints.'}
    ]
  },
  {
    intro: 'A greedy algorithm makes one choice at a time and keeps it. To see the most complete shows in one hall, take the available show that finishes earliest.',
    analogy: 'Kit has three shows to choose from. A ends at 3, B overlaps A, and C can start exactly when A ends.',
    spot: 'Look for a request to fit the largest number of non-overlapping activities into one schedule, with each activity worth the same.',
    pattern: 'Sort by finishing time. Scan once, taking a show when its start is at or after the end of the last one taken.',
    mistake: 'Choosing the earliest start can block several short shows. Compare finishing times when the goal is the number of shows.',
    question: 'Why is the earliest finishing available show a safe first choice?',
    answer: 'Replace the first show in a best schedule with this one. It finishes no later, so every later show still fits and the count stays just as high.',
    steps: [
      {code:'int[][] shows = {{1, 3}, {2, 4}, {3, 5}};', watch:'Arrays.deepToString(shows)', value:'[[1, 3], [2, 4], [3, 5]]', picture:'    1  2  3  4  5\nA   ●─────●\nB      ●─────●\nC         ●─────●', note:'Each pair gives a start and finish. The three pairs already appear in order of increasing finish time.', cost:'O(n) time to load n pairs. Unsorted pairs would first need sorting.'},
      {code:'int free = 0;', watch:'free', value:'0', picture:'time  0  1  2  3  4  5\nfree  ↑', note:'Kit is free from time 0. A new show may begin exactly when the previous one finishes.', cost:'O(1) time to set the starting time.'},
      {code:'if (shows[0][0] >= free) free = shows[0][1];', watch:'free', value:'3', picture:'A  [1 ─── 3]  taken\n          ↑ free', note:'Show A starts at 1, after time 0. Take it and remember that Kit is next free at 3.', cost:'O(1) time for one comparison and update.'},
      {code:'if (shows[1][0] >= free) free = shows[1][1];', watch:'free', value:'3', picture:'A  [1 ─── 3]  taken\nB     [2 ─── 4]  skipped', note:'Show B starts at 2 while Kit is watching A. Skip B and keep the free time at 3.', cost:'O(1) time to reject one overlapping show.'},
      {code:'if (shows[2][0] >= free) free = shows[2][1];', watch:'free', value:'5', picture:'A  [1 ─── 3]  taken\nC         [3 ─── 5] taken\n                 ↑ free', note:'Show C starts at 3, exactly when A ends. Kit can watch A and C and be free again at 5.', cost:'O(1) time for this check. A scan of n shows in finish order takes O(n) time.'}
    ]
  }
];
if(typeof module!=='undefined')module.exports=GuidesA;
