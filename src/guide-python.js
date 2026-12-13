'use strict';

// The two languages share the story, diagram and checkpoints. Each Python
// example supplies the statements and expressions used at those checkpoints.
const GuidePython=(()=>{
  const step=(code,watch,note,cost)=>({code,watch,note,cost});
  const examples=[
    {
      steps:[
        step('label = 47','label','Store 47 in a variable named label. Python recognises it as a whole number.'),
        step('ones = label % 10','ones'),
        step('label //= 10','label','The // operator divides and rounds down. After dividing 47 by 10 we keep 4. The saved 7 is safe.'),
        step('total = label + ones','total')
      ]
    },
    {
      steps:[
        step('cards = [7, 2]','cards','A list keeps values in numbered positions. Its first position is index 0.'),
        step('swap = cards[0] > cards[1]','swap','A comparison gives True or False. Seven is larger, so swap is True.'),
        step('saved = cards[0]','saved'),
        step('if swap:\n    cards[0] = cards[1]','cards','The indented line runs because swap is True. It copies 2 to position 0.'),
        step('if swap:\n    cards[1] = saved','cards')
      ]
    },
    {
      intro:'Use a list of numbers as an array. A prefix sum is a total from the first slot through a chosen slot.',
      steps:[
        step('totals = [3, 1, 4]','totals','These slots still hold individual counts. Python starts numbering them at 0.'),
        step('totals[1] += totals[0]','totals'),
        step('totals[2] += totals[1]','totals'),
        step('last_two = totals[2] - totals[0]','last_two')
      ]
    },
    {
      intro:'A Python dictionary is a hash map. A key is a name you look up. Its value is the information kept under that name.',
      mistake:'Looking up a missing key with square brackets raises a KeyError. Use birds.get("owl", 0) to get zero if the key is missing.',
      steps:[
        step('birds = {}','len(birds)','Start a dictionary with no sightings. len counts the keys in it.'),
        step('old = birds.get("owl", 0)','old'),
        step('birds["owl"] = old + 1','birds["owl"]'),
        step('birds["owl"] += 1','birds["owl"]')
      ]
    },
    {
      steps:[
        step('locks = [2, 4, 6, 8, 10]','locks'),
        step('low, high = 0, len(locks) - 1','f"{low}..{high}"','Assign both ends at once. len counts the lockers. Subtract 1 to get the last index.'),
        step('mid = low + (high - low) // 2','locks[mid]','The // operator rounds down to a whole number. We find 6 at the middle index, 2.'),
        step('if locks[mid] < 8:\n    low = mid + 1','low'),
        step('mid = low + (high - low) // 2','locks[mid]')
      ]
    },
    {
      intro:'A string holds text. You can read a character by position or copy a section into a new string.',
      mistake:'Strings are immutable. This means their characters cannot be changed in place. Save the new string after a change.',
      question:'How do we check whether two Python strings contain the same text?',
      answer:'Use == to compare the text. The word is checks whether two names refer to the same object.',
      steps:[
        step('word = "kite"','word'),
        step('first = word[0]','first','Read the first letter. In Python a single character is a string of length 1.'),
        step('rest = word[1:]','rest','A slice copies part of the word. Start at position 1 and keep the rest.'),
        step('rotated = rest + first','rotated')
      ]
    },
    {
      intro:'Recursion means a function calls itself on a smaller task. A base case is the smallest task it can answer immediately.',
      mistake:'Calling the function again with the same positive input keeps adding unfinished calls. Reduce the input so it reaches the stopping case.',
      helper:`def lights(n, calls, totals):
    calls.append(n)
    total = 0
    if n > 0:
        total = n + lights(n - 1, calls, totals)
    totals.append(total)
    return total`,
      steps:[
        step('calls = []','calls'),
        step('totals = []','totals'),
        step('total = lights(3, calls, totals)','f"{calls} / {totals}"','The function reaches zero and returns 0. The waiting calls add 1, then 2, then 3 to reach 6.'),
        step('fits = total <= 6','fits')
      ]
    },
    {
      intro:'In a doubly linked list, each node holds a value and two links. One leads to the next node and one leads back to the previous node.',
      pattern:'To insert a coach, save its two neighbours. Connect it to both, then change their links to point back to it.',
      helper:`class Coach:
    def __init__(self, label):
        self.label = label
        self.prev = None
        self.next = None

def insert_after(left, label):
    right = left.next
    coach = Coach(label)
    coach.prev = left
    coach.next = right
    left.next = coach
    if right is not None:
        right.prev = coach
    return coach

def remove_first(head):
    new_head = head.next
    head.next = None
    if new_head is not None:
        new_head.prev = None
    return new_head

# Read the labels for the display.
def labels(head):
    result = []
    while head is not None:
        result.append(head.label)
        head = head.next
    return result`,
      steps:[
        step('head = tail = None','len(labels(head))','The front is called head and the back is called tail. None means there is no coach there yet.'),
        {...step('head = tail = Coach("A")','labels(head)'),value:"['A']"},
        {...step('tail = insert_after(tail, "C")','labels(head)','Join C to A and make C the new back. Each double arrow means the coaches link to each other.','O(1) to attach a coach at the known back. Displaying all n labels takes O(n).'),value:"['A', 'C']"},
        {...step('insert_after(head, "B")','labels(head)','Join B to the right of A. Both A and C now link to B.','O(1) to change nearby links because we already have A. Finding a position by number can take O(n).'),value:"['A', 'B', 'C']"},
        {...step('head = remove_first(head)','labels(head)'),value:"['B', 'C']"}
      ]
    },
    {
      steps:[
        step('lamps = 5','lamps'),
        step('mask = 1 << 1','mask',null,'O(1) for this small number. Python integers can grow, so shifts of very large numbers can cost more.'),
        step('lamps = lamps | mask','lamps'),
        step('on = (lamps & mask) != 0','on'),
        step('lamps = lamps ^ mask','lamps')
      ]
    },
    {
      steps:[
        step('shows = [[1, 3], [2, 4], [3, 5]]','shows'),
        step('free = 0','free'),
        step('if shows[0][0] >= free:\n    free = shows[0][1]','free'),
        step('if shows[1][0] >= free:\n    free = shows[1][1]','free'),
        step('if shows[2][0] >= free:\n    free = shows[2][1]','free')
      ]
    },
    {
      steps:[
        step('a = [4, 1, 7, 2]','a'),
        step('total = a[0] + a[1]','total'),
        step('total = total - a[0] + a[2]','total'),
        step('total = total - a[1] + a[3]','total')
      ]
    },
    {
      helper:'from collections import deque',
      steps:[
        step('d = deque()','list(d)','A deque is a line with two open ends. We show its contents as a list.'),
        step('d.append(3)','list(d)'),
        step('d.append(8)','list(d)',null,'O(1) to add at the back of a deque.'),
        step('top = d[-1]','top','Index −1 means the last item. Read the newest arrival without removing it.'),
        step('served = d.popleft()','served','The popleft operation removes the oldest arrival, 3. Only 8 is left.')
      ]
    },
    {
      helper:`class Node:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None`,
      steps:[
        step('root = Node(4)','root.key'),
        step('root.left = Node(8)','root.left.key'),
        step('root.right = Node(1)','root.right.key'),
        step('root.left.right = Node(6)','root.left.right.key'),
        step('leaf = root.left.right.key','leaf')
      ]
    },
    {
      steps:[
        step('t = [8, 3, 11, 1, 6]','t','This small tree fits in a list, one level at a time. We will search for 6.'),
        step('i = 0','t[i]'),
        step('if 6 < t[i]:\n    i = 2 * i + 1','t[i]'),
        step('if 6 > t[i]:\n    i = 2 * i + 2','t[i]'),
        step('found = t[i] == 6','found')
      ]
    },
    {
      helper:'from heapq import heappush, heappop',
      steps:[
        step('h = []','len(h)','Start with an empty list. The heapq tools keep its smallest value at position 0.'),
        step('heappush(h, 6)','h[0]','Use heappush to add 6. Read position 0 to see the top without removing it.'),
        step('heappush(h, 2)','h[0]'),
        step('heappush(h, 4)','h[0]'),
        step('first = heappop(h)','first','Use heappop to remove 2. The last item, 4, moves to the top and is already smaller than 6.')
      ]
    },
    {
      steps:[
        step('road = [[False] * 3 for _ in range(3)]','len(road)','Make three separate rows. False means no ride and appears as 0. The stops A, B and C use positions 0, 1 and 2.'),
        step('road[0][1] = True','road[0][1]','Mark row A, column B with True, drawn as 1. This adds the ride from A to B.'),
        step('road[1][2] = True','road[1][2]'),
        step('direct = road[0][2]','direct'),
        step('via_b = road[0][1] and road[1][2]','via_b','The word and requires both rides to exist. We can reach C by changing at B.')
      ]
    },
    {
      steps:[
        step('ways = [0] * 4','ways','Repeat a list containing one zero four times. This makes a box for each stair from 0 to 3.'),
        step('ways[0] = 1','ways[0]'),
        step('ways[1] = 1','ways[1]'),
        step('ways[2] = ways[1] + ways[0]','ways[2]'),
        step('ways[3] = ways[2] + ways[1]','ways[3]')
      ]
    },
    {
      helper:`class Letter:
    def __init__(self):
        self.next = [None] * 26
        self.word = False`,
      steps:[
        step('root = Letter()','root.word'),
        step('root.next[0] = Letter()','root.next[0].word'),
        step('a = root.next[0]','a is root.next[0]','Use is to check that a and root.next[0] lead to the same node. No extra node is created.'),
        step('a.next[13] = Letter()','a.next[13].word'),
        step('a.next[13].word = True','a.next[13].word')
      ]
    },
    {
      steps:[
        step('s = "ababa"','len(s)'),
        step('front = s[:3]','front','Take positions 0, 1 and 2. The slice stops just before position 3.'),
        step('back = s[2:]','back'),
        step('same = front == back','same','The == operator compares the letters. The shared “aba” is a border.'),
        step('shift = len(s) - len(front)','shift',null,'O(1) because Python stores both lengths.')
      ]
    },
    {
      steps:[
        step('out = [False] * 8','len(out)'),
        step('p = 2','p'),
        step('out[p * p] = True','out[4]'),
        step('out[p * p + p] = True','out[6]'),
        step('seven = not out[7]','seven','The word not flips False to True. Seven survived the sieve, so it is prime.')
      ]
    }
  ];
  const boolText=s=>s.replace(/\b(true|false)\b/g,v=>v==='true'?'True':'False');
  function make(index,guide){
    const py=examples[index];
    const steps=py.steps.map((line,i)=>{
      const frame=guide.steps[i];
      return {
        code:line.code,watch:line.watch,
        value:line.value??boolText(frame.value),picture:boolText(frame.picture),
        note:line.note??frame.note,cost:line.cost??frame.cost
      };
    });
    return {...guide,...py,helper:py.helper||'',steps};
  }
  function source(guide){
    const start=guide.helper?guide.helper+'\n\n':'';
    return start+guide.steps.map(s=>s.code+'\nprint('+s.watch+')').join('\n\n');
  }
  return {make,source};
})();
if(typeof module!=='undefined')module.exports=GuidePython;
