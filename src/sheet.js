// Public syllabus snapshot from the linked takeUforward sheet. Group order follows the 20 modules in the app.
// Each row has a slug, title, display level, source type and optional article path.
const SheetData=[
  [
    ["Fundamentals of Programming",[
      ["breaking-the-myth","Breaking The Myth","Concept","learning","/blogs/data-structure-and-algorithm/programming-fundamentals/breaking-the-myth-dsa-is-language-independent"],
      ["programming-and-what-are-computers","Programming and What Are Computers?","Concept","learning","/blogs/data-structure-and-algorithm/programming-fundamentals/programming-and-computers"],
      ["how-to-think-like-a-programmer","How to Think Like a Programmer","Concept","learning","/blogs/data-structure-and-algorithm/programming-fundamentals/how-to-think-like-a-programmer"],
      ["flowcharts-and-pseudocode","Flowcharts and Pseudocode","Concept","learning","/blogs/data-structure-and-algorithm/programming-fundamentals/flowcharts-and-pseudocode"],
      ["flowchart-problem-solving","Flowchart Problem-Solving","Concept","learning","/blogs/data-structure-and-algorithm/programming-fundamentals/flowchart-problem-solving"],
      ["dry-runs-edge-cases-and-debugging","Dry Runs, Edge Cases and Debugging","Concept","learning","/blogs/data-structure-and-algorithm/programming-fundamentals/dry-runs-edge-cases-and-debugging"],
      ["programming-languages-and-choosing-a-path","Programming Languages and Choosing a Path","Concept","learning","/blogs/data-structure-and-algorithm/programming-fundamentals/programming-languages-and-choosing-a-path"]
    ]],
    ["Language Basics",[
      ["learn-cpp","Learn C++","Easy","learning"],
      ["learn-java","Learn Java","Easy","learning"],
      ["learn-python","Learn Python","Easy","learning"]
    ]],
    ["Logic Building (Patterns)",[
      ["easy-and-medium","Easy and Medium","Medium","learning"],
      ["hard","Hard","Hard","learning"]
    ]],
    ["Patterns",[
      ["pattern-1","Pattern 1","Easy","practice"],
      ["pattern-2","Pattern 2","Easy","practice"],
      ["pattern-3","Pattern 3","Easy","practice"],
      ["pattern-4","Pattern 4","Easy","practice"],
      ["pattern-5","Pattern 5","Easy","practice"],
      ["pattern-6","Pattern 6","Easy","practice"],
      ["pattern-7","Pattern 7","Easy","practice"],
      ["pattern-8","Pattern 8","Easy","practice"],
      ["pattern-9","Pattern 9","Easy","practice"],
      ["pattern-10","Pattern 10","Easy","practice"],
      ["pattern-11","Pattern 11","Easy","practice"],
      ["pattern-12","Pattern 12","Easy","practice"],
      ["pattern-13","Pattern 13","Easy","practice"],
      ["pattern-14","Pattern 14","Easy","practice"],
      ["pattern-15","Pattern 15","Easy","practice"],
      ["pattern-16","Pattern 16","Easy","practice"],
      ["pattern-17","Pattern 17","Easy","practice"],
      ["pattern-18","Pattern 18","Easy","practice"],
      ["pattern-19","Pattern 19","Easy","practice"],
      ["pattern-20","Pattern 20","Medium","practice"],
      ["pattern-21","Pattern 21","Medium","practice"],
      ["pattern-22","Pattern 22","Medium","practice"]
    ]],
    ["Time Complexity",[
      ["theory-with-examples","Theory with examples","Medium","learning"]
    ]],
    ["Standard Libraries & Collections",[
      ["stl","STL","Medium","learning"],
      ["java-collections","Java Collections","Medium","learning"],
      ["python-libraries-part-1","Python Libraries Part 1","Easy","learning"],
      ["python-libraries-part-2","Python Libraries Part 2","Medium","learning"]
    ]],
    ["Concept Basics",[
      ["basic-maths","Basic Maths","Easy","learning"],
      ["basic-arrays-hashing-and-strings","Basic Arrays","Easy","learning","/blogs/data-structure-and-algorithm/arrays/array-basics"],
      ["basic-hashing","Basic Hashing","Easy","learning","/blogs/data-structure-and-algorithm/hashing/hashing-data-structures"],
      ["basic-string","Basic String","Easy","learning","/blogs/data-structure-and-algorithm/hashing/string-introduction-vowels-consonants-search-frequency-reverse-and-case-conversion"]
    ]],
    ["Basic Maths",[
      ["count-all-digits-of-a-number","Count all Digits of a Number","Easy","practice"],
      ["count-number-of-odd-digits-in-a-number","Count number of odd digits in a number","Easy","practice"],
      ["reverse-a-number","Reverse a number","Medium","practice"],
      ["palindrome-number","Palindrome Number","Easy","practice"],
      ["return-the-largest-digit-in-a-number","Return the Largest Digit in a Number","Easy","practice"],
      ["factorial-of-a-given-number-i","Factorial of a given number","Easy","practice"],
      ["check-if-the-number-if-armstrong","Check if the Number is Armstrong","Easy","practice"],
      ["check-for-perfect-number","Check for Perfect Number","Easy","practice"],
      ["check-for-prime-number","Check for Prime Number","Medium","practice"],
      ["count-of-prime-numbers-till-n","Count of Prime Numbers till N","Easy","practice"],
      ["gcd-of-two-numbers","GCD of Two Numbers","Medium","practice"],
      ["lcm-of-two-numbers","LCM of two numbers","Medium","practice"],
      ["divisors-of-a-number","Divisors of a Number","Medium","practice"]
    ]],
    ["Basic Arrays",[
      ["sum-of-array-elements","Sum of Array Elements","Easy","practice"],
      ["count-of-odd-numbers-in-array","Count of odd numbers in Array","Easy","practice"],
      ["check-if-the-array-is-sorted-i","Check if the Array is Sorted I","Easy","practice"],
      ["reverse-an-array","Reverse an array","Easy","practice"]
    ]],
    ["Basic Hashing",[
      ["highest-occurring-element-in-an-array","Highest Occurring Element in an Array","Medium","practice"],
      ["second-highest-occurring-element","Second Highest Occurring Element","Medium","practice"],
      ["sum-of-highest-and-lowest-frequency","Sum of Highest and Lowest Frequency","Medium","practice"]
    ]],
    ["Basic Strings",[
      ["reverse-a-string-ii","Reverse a String II","Easy","practice"],
      ["palindrome-check","Palindrome Check","Medium","practice"],
      ["largest-odd-number-in-a-string","Largest Odd Number in a String","Medium","practice"],
      ["longest-common-prefix","Longest Common Prefix","Medium","practice"],
      ["isomorphic-string","Isomorphic Strings","Easy","practice"],
      ["rotate-string","Rotate String","Medium","practice"],
      ["valid-anagram","Valid Anagram","Easy","practice"],
      ["sort-characters-by-frequency","Sort Characters by Frequency","Medium","practice"]
    ]],
    ["Basic Recursion",[
      ["recursion-theory","Recursion Theory","Medium","learning"],
      ["recursion-concepts-with-parameters","Recursion Concepts with Parameters","Medium","learning"],
      ["sum-of-first-n-numbers","Sum of First N Numbers","Easy","practice"],
      ["factorial-of-a-given-number-ii","Factorial of a Given Number","Easy","practice"],
      ["sum-of-array-elements-ii","Sum of Array Elements II","Easy","practice"],
      ["reverse-a-string-i","Reverse a String I","Easy","practice"],
      ["check-if-string-is-palindrome-or-not-","Check if String is Palindrome or Not","Easy","practice"],
      ["check-if-a-number-is-prime-or-not","Check if a Number is Prime or Not","Medium","practice"],
      ["reverse-an-array-ii","Reverse an array 2","Medium","practice"],
      ["check-if-the-array-is-sorted-ii","Check if the Array is Sorted II","Easy","practice"],
      ["sum-of-digits-in-a-given-number","Sum of Digits in a Given Number","Easy","practice"],
      ["fibonacci-number","Fibonacci Number","Medium","practice"]
    ]]
  ],
  [
    ["Algorithms",[
      ["selection-sort","Selection Sort","Medium","practice"],
      ["bubble-sort","Bubble Sort","Medium","practice"],
      ["insertion-sorting","Insertion Sorting","Medium","practice"],
      ["merge-sorting","Merge Sorting","Medium","practice"],
      ["quick-sorting","Quick Sorting","Medium","practice"],
      ["recursive-bubble-sort","Recursive Bubble Sort","Medium","practice"],
      ["recursive-insertion-sort","Recursive Insertion Sort","Medium","practice"]
    ]]
  ],
  [
    ["Fundamentals",[
      ["linear-search","Linear Search","Easy","practice"],
      ["largest-element","Largest Element","Easy","practice"],
      ["second-largest-element","Second Largest Element","Easy","practice"],
      ["maximum-consecutive-ones","Maximum Consecutive Ones","Easy","practice"],
      ["left-rotate-array-by-one","Left Rotate Array by One","Easy","practice"],
      ["left-rotate-array","Left Rotate Array by K Places","Medium","practice"]
    ]],
    ["Logic Building",[
      ["move-zeros-to-end","Move Zeros to End","Easy","practice"],
      ["remove-duplicates-from-sorted-array","Remove duplicates from sorted array","Easy","practice"],
      ["find-missing-number","Find missing number","Easy","practice"],
      ["union-of-two-sorted-arrays","Union of two sorted arrays","Medium","practice"],
      ["intersection-of-two-sorted-arrays","Intersection of two sorted arrays","Medium","practice"]
    ]],
    ["FAQs(Medium)",[
      ["majority-element-i","Majority Element-I","Medium","practice"],
      ["leaders-in-an-array","Leaders in an Array","Medium","practice"],
      ["rearrange-array-elements-by-sign","Rearrange array elements by sign","Medium","practice"],
      ["print-the-matrix-in-spiral-manner","Print the matrix in spiral manner","Medium","practice"],
      ["pascals-triangle-i","Pascal's Triangle I","Medium","practice"],
      ["pascals-triangle-ii","Pascal's Triangle II","Medium","practice"],
      ["pascals-triangle-iii","Pascal's Triangle III","Medium","practice"],
      ["rotate-matrix-by-90-degrees","Rotate matrix by 90 degrees","Medium","practice"],
      ["set-matrix-zeroes","Set Matrix Zeroes","Medium","practice"],
      ["two-sum","Two Sum","Easy","practice"],
      ["3-sum","3 Sum","Medium","practice"],
      ["4-sum","4 Sum","Hard","practice"],
      ["sort-an-array-of-0's-1's-and-2's","Sort an array of 0's 1's and 2's","Medium","practice"],
      ["kadane's-algorithm","Kadane's Algorithm","Medium","practice"],
      ["next-permutation","Next Permutation","Medium","practice"]
    ]],
    ["FAQs(Hard)",[
      ["majority-element-ii","Majority Element-II","Medium","practice"],
      ["find-the-repeating-and-missing-number","Find the repeating and missing number","Medium","practice"],
      ["count-inversions","Count Inversions","Hard","practice"],
      ["reverse-pairs","Reverse Pairs","Hard","practice"],
      ["maximum-product-subarray-in-an-array","Maximum Product Subarray in an Array","Medium","practice"],
      ["merge-two-sorted-arrays-without-extra-space","Merge two sorted arrays without extra space","Medium","practice"]
    ]]
  ],
  [
    ["Theory",[
      ["basic-hashing","Basic Hashing","Easy","learning","/blogs/data-structure-and-algorithm/hashing/hashing-data-structures"]
    ]],
    ["FAQs",[
      ["longest-consecutive-sequence-in-an-array","Longest Consecutive Sequence in an Array","Medium","practice"],
      ["longest-subarray-with-sum-k","Longest subarray with sum K","Medium","practice"],
      ["largest-subarray-with-sum-0","Largest Subarray with Sum 0","Medium","practice"],
      ["count-subarrays-with-given-sum","Count subarrays with given sum","Medium","practice"],
      ["count-subarrays-with-given-xor-k","Count subarrays with given xor K","Hard","practice"]
    ]]
  ],
  [
    ["Fundamentals",[
      ["search-x-in-sorted-array","Search X in sorted array","Easy","practice"],
      ["lower-bound-","Lower Bound","Medium","practice"],
      ["upper-bound","Upper Bound","Medium","practice"]
    ]],
    ["Logic Building",[
      ["search-insert-position","Search insert position","Easy","practice"],
      ["floor-and-ceil-in-sorted-array","Floor and Ceil in Sorted Array","Medium","practice"],
      ["first-and-last-occurrence","First and last occurrence","Medium","practice"],
      ["search-in-rotated-sorted-array-i","Search in rotated sorted array-I","Medium","practice"],
      ["search-in-rotated-sorted-array-2","Search in rotated sorted array-II","Medium","practice"],
      ["find-minimum-in-rotated-sorted-array","Find minimum in Rotated Sorted Array","Medium","practice"],
      ["find-out-how-many-times-the-array-is-rotated","Find out how many times the array is rotated","Medium","practice"],
      ["single-element-in-sorted-array","Single element in sorted array","Medium","practice"],
      ["count-occurrences-in-a-sorted-array","Count Occurrences in a Sorted Array","Medium","practice"]
    ]],
    ["On answers",[
      ["find-square-root-of-a-number","Find square root of a number","Medium","practice"],
      ["find-nth-root-of-a-number","Find Nth root of a number","Medium","practice"],
      ["find-the-smallest-divisor","Find the smallest divisor","Medium","practice"],
      ["koko-eating-bananas","Koko eating bananas","Hard","practice"],
      ["minimum-days-to-make-m-bouquets","Minimum days to make M bouquets","Hard","practice"],
      ["capacity-to-ship-packages-within-d-days","Capacity to Ship Packages Within D Days","Hard","practice"],
      ["kth-missing-positive-number","Kth Missing Positive Number","Hard","practice"],
      ["painters-partition","Painter's Partition","Hard","practice"]
    ]],
    ["FAQs",[
      ["aggressive-cows","Aggressive Cows","Hard","practice"],
      ["book-allocation-problem","Book Allocation Problem","Hard","practice"],
      ["find-peak-element","Find peak element","Medium","practice"],
      ["median-of-2-sorted-arrays","Median of 2 sorted arrays","Hard","practice"],
      ["kth-element-of-2-sorted-arrays","Kth element of 2 sorted arrays","Hard","practice"],
      ["minimise-max-distance-to-gas-stations","Minimize Max Distance to Gas Station","Hard","practice"],
      ["split-array---largest-sum","Split array - largest sum","Hard","practice"]
    ]],
    ["2D Arrays",[
      ["find-row-with-maximum-1's","Find row with maximum 1's","Medium","practice"],
      ["search-in-a-2d-matrix","Search in a 2D Matrix","Medium","practice"],
      ["search-in-2d-matrix-ii","Search in 2D matrix - II","Medium","practice"],
      ["find-peak-element-ii","Find Peak Element - II","Medium","practice"],
      ["matrix-median","Matrix Median","Hard","practice"]
    ]]
  ],
  [
    ["Parentheses",[
      ["remove-outermost-parentheses","Remove Outermost Parentheses","Medium","practice"],
      ["maximum-nesting-depth-of-the-parentheses","Maximum Nesting Depth of the Parentheses","Medium","practice"]
    ]],
    ["String Conversions",[
      ["roman-to-integer","Roman to Integer","Easy","practice"],
      ["string-to-integer-atoi","String to Integer (atoi)","Medium","practice"]
    ]],
    ["Substring Problems",[
      ["count-number-of-substring","Count Number of Substrings","Hard","practice"],
      ["longest-palindromic-substring","Longest Palindromic Substring","Medium","practice"],
      ["sum-of-beauty-of-all-substrings","Sum of Beauty of All Substrings","Medium","practice"]
    ]]
  ],
  [
    ["Implementation Problems",[
      ["pow(x,n)","Pow(x,n)","Medium","practice"],
      ["generate-parentheses","Generate Parentheses","Medium","practice"],
      ["power-set","Power Set","Medium","practice"],
      ["count-good-numbers","Count Good Numbers","Medium","practice"],
      ["reverse-a-stack","Reverse a Stack","Medium","practice"]
    ]],
    ["Subsequence Pattern Problems",[
      ["learn-all-patterns-of-subsequences","Learn All Patterns of Subsequences (Theory)","Concept","learning"],
      ["check-if-there-exists-a-subsequence-with-sum-k","Check if there exists a subsequence with sum K","Medium","practice"],
      ["count-all-subsequences-with-sum-k","Count all subsequences with sum K","Medium","practice"],
      ["generate-binary-strings-without-consecutive-1s","Generate Binary Strings Without Consecutive 1s","Medium","practice"]
    ]],
    ["FAQs (Medium)",[
      ["combination-sum","Combination Sum","Medium","practice"],
      ["combination-sum-ii","Combination Sum II","Medium","practice"],
      ["subsets-i","Subsets I","Medium","practice"],
      ["subsets-ii","Subsets II","Medium","practice"],
      ["combination-sum-iii","Combination Sum III","Hard","practice"]
    ]],
    ["Hard",[
      ["letter-combinations-of-a-phone-number","Letter Combinations of a Phone Number","Hard","practice"]
    ]],
    ["FAQs (Hard)",[
      ["palindrome-partitioning","Palindrome partitioning","Hard","practice"],
      ["word-search","Word Search","Hard","practice"],
      ["n-queen","N Queen","Hard","practice"],
      ["rat-in-a-maze","Rat in a Maze","Hard","practice"],
      ["m-coloring-problem","M Coloring Problem","Hard","practice"],
      ["sudoko-solver","Sudoku Solver","Hard","practice"],
      ["expression-add-operators","Expression Add Operators","Hard","practice"]
    ]]
  ],
  [
    ["Fundamentals (Single LL)",[
      ["introduction-to-singly-linkedlist","Introduction to Singly LinkedList","Easy","learning","/blogs/data-structure-and-algorithm/linked-lists/singly-linked-list"],
      ["traversal-in-linked-list","Traversal in Linked List","Easy","practice"],
      ["deletion-in-linked-list","Deletion in Linked List","Medium","learning"],
      ["insertion-in-linked-list","Insertion in Linked List","Medium","learning"],
      ["deletion-of-the-head-of-ll","Deletion of the head of LL","Medium","practice"],
      ["deletion-of-the-tail-of-ll","Deletion of the tail of Linked List","Medium","practice"],
      ["deletion-of-the-kth-element-of-ll","Deletion of the Kth element of Linked List","Medium","practice"],
      ["delete-the-element-with-value-x","Delete the element with value X","Medium","practice"],
      ["insertion-at-the-head-of-ll","Insertion at the head of Linked List","Medium","practice"],
      ["insertion-at-the-tail-of-ll","Insertion at the tail of Linked List","Medium","practice"],
      ["insertion-at-the-kth-position-of-ll","Insertion at the Kth position of Linked List","Medium","practice"],
      ["insertion-before-the-value-x-in-ll","Insertion before the value X in Linked List","Medium","practice"],
      ["find-the-length-of-the-linked-list","Find the length of the Linked List","Easy","practice"],
      ["search-in-linked-list","Search in Linked List","Medium","practice"]
    ]],
    ["Fundamentals (Doubly LL)",[
      ["introduction-to-doubly-ll","Introduction to Doubly LL","Easy","learning","/blogs/data-structure-and-algorithm/linked-lists/doubly-linked-list"],
      ["deletion-in-doubly-ll","Deletion in Doubly LL","Medium","learning"],
      ["insertion-in-dll","Insertion in DLL","Medium","learning"],
      ["convert-array-to-dll","Convert Array to Doubly Linked List","Medium","practice"],
      ["delete-tail-of-dll","Delete Tail of Doubly Linked List","Medium","practice"],
      ["delete-kth-element-of-dll","Delete Kth Element of Doubly Linked List","Medium","practice"],
      ["removing-given-node-in-dll","Removing given node in Doubly Linked List","Medium","practice"],
      ["insert-node-before-head-in-dll","Insert node before head in Doubly Linked List","Medium","practice"],
      ["insert-node-before-tail-in-dll","Insert node before tail in Doubly Linked List","Medium","practice"],
      ["insert-node-before-kth-node-in-dll","Insert node before (kth node) in Doubly Linked List","Medium","practice"],
      ["insert-before-given-node-in-dll","Insert before given node in Doubly Linked List","Medium","practice"],
      ["delete-head-of-dll","Delete head of Doubly Linked List","Medium","practice"],
      ["reverse-a-doubly-linked-list","Reverse a Doubly Linked List","Medium","practice"]
    ]],
    ["Logic Building",[
      ["add-two-numbers-in-ll","Add two numbers in Linked List","Medium","practice"],
      ["segregate-odd-and-even-nodes-in-ll","Segregate odd and even nodes in Linked List","Medium","practice"],
      ["sort-a-ll-of-0's-1's-and-2's","Sort a Linked List of 0's 1's and 2's","Medium","practice"],
      ["remove-nth-node-from-the-back-of-the-ll","Remove Nth node from the back of the LL","Medium","practice"],
      ["reverse-a-ll","Reverse a LL","Medium","practice"]
    ]],
    ["FAQs (Medium)",[
      ["add-one-to-a-number-represented-by-ll","Add one to a number represented by LL","Medium","practice"],
      ["find-middle-of-linked-list","Find Middle of Linked List","Easy","practice"],
      ["delete-the-middle-node-in-ll","Delete the middle node in LL","Medium","practice"],
      ["check-if-ll-is-palindrome-or-not","Check if LL is palindrome or not","Medium","practice"],
      ["find-the-intersection-point-of-y-ll","Find the intersection point of Y LL","Medium","practice"],
      ["detect-a-loop-in-ll","Detect a loop in LL","Medium","practice"],
      ["find-the-starting-point-in-ll","Find the starting point in LL","Medium","practice"],
      ["length-of-loop-in-ll","Length of loop in LL","Medium","practice"]
    ]],
    ["FAQs (Hard)",[
      ["reverse-ll-in-group-of-given-size-k","Reverse LL in group of given size K","Hard","practice"],
      ["rotate-a-ll","Rotate a LL","Medium","practice"],
      ["merge-sorted-lists-","Merge two Sorted Lists","Easy","practice"],
      ["flattening-of-ll","Flattening of LL","Hard","practice"],
      ["sort-ll","Sort LL","Medium","practice"],
      ["clone-a-ll-with-random-and-next-pointer","Clone a LL with random and next pointer","Hard","practice"]
    ]],
    ["FAQS (DLL)",[
      ["delete-all-occurrences-of-a-key-in-dll","Delete all occurrences of a key in DLL","Medium","practice"],
      ["remove-duplicated-from-sorted-dll","Remove duplicates from sorted DLL","Medium","practice"],
      ["find-pairs-with-given-sum-in-doubly-linked-list","Find Pairs with Given Sum in Doubly Linked List","Medium","practice"]
    ]]
  ],
  [
    ["Theory",[
      ["introduction-to-bits-and-tricks","Introduction to Bits and Tricks","Easy","learning","/blogs/data-structure-and-algorithm/programming-fundamentals/bit-basics-and-operators"]
    ]],
    ["Bit Fundamentals",[
      ["check-if-the-i-th-bit-is-set-or-not","Check if the i-th bit is Set or Not","Easy","practice"],
      ["check-if-a-number-is-odd-or-not","Check if a Number is Odd or Not","Easy","practice"],
      ["check-if-a-number-is-power-of-2-or-not","Check if a Number is Power of 2 or Not","Easy","practice"],
      ["count-the-number-of-set-bits","Count the Number of Set Bits","Easy","practice"],
      ["set-the-rightmost-unset-bit","Set the Rightmost Unset Bit","Easy","practice"],
      ["swap-two-numbers","Swap Two Numbers","Easy","practice"]
    ]],
    ["Problems",[
      ["minimum-bit-flips-to-convert-number","Minimum Bit Flips to Convert Number","Easy","practice"],
      ["single-number---i","Single Number - I","Easy","practice"],
      ["single-number---ii","Single Number - II","Medium","practice"],
      ["single-number---iii","Single Number - III","Hard","practice"],
      ["divide-two-numbers-without-multiplication-and-division","Divide two numbers without multiplication and division","Medium","practice"],
      ["power-set-bit-manipulation","Power Set Bit Manipulation","Medium","practice"],
      ["xor-of-numbers-in-a-given-range","XOR of numbers in a given range","Medium","practice"]
    ]]
  ],
  [
    ["Easy",[
      ["assign-cookies","Assign Cookies","Medium","practice"],
      ["lemonade-change","Lemonade Change","Medium","practice"],
      ["fractional-knapsack","Fractional Knapsack","Medium","practice"],
      ["jump-game---i","Jump Game - I","Medium","practice"]
    ]],
    ["Scheduling and Interval Problems",[
      ["shortest-job-first","Shortest Job First","Medium","practice"],
      ["job-sequencing-problem","Job sequencing Problem","Medium","practice"],
      ["n-meetings-in-one-room","N meetings in one room","Medium","practice"],
      ["non-overlapping-intervals","Non-overlapping Intervals","Medium","practice"],
      ["insert-interval","Insert Interval","Medium","practice"],
      ["merge-intervals","Merge Intervals","Medium","practice"],
      ["minimum-number-of-platforms-required-for-a-railway","Minimum number of platforms required for a railway","Medium","practice"]
    ]],
    ["Hard",[
      ["valid-paranthesis-checker","Valid Parenthesis Checker","Hard","practice"],
      ["candy","Candy","Hard","practice"],
      ["jump-game-ii","Jump Game II","Hard","practice"]
    ]]
  ],
  [
    ["Pattern and Template",[
      ["theory","Theory","Medium","learning","/blogs/data-structure-and-algorithm/sliding-window-and-two-pointers/template-mental-model"]
    ]],
    ["Constant Window",[
      ["maximum-points-you-can-obtain-from-cards-","Maximum Points You Can Obtain from Cards","Medium","practice"]
    ]],
    ["Longest and Smallest Window Problems",[
      ["longest-substring-without-repeating-characters","Longest Substring Without Repeating Characters","Medium","practice"],
      ["max-consecutive-ones-iii","Max Consecutive Ones III","Medium","practice"],
      ["fruit-into-baskets","Fruit Into Baskets","Medium","practice"],
      ["longest-substring-with-at-most-k-distinct-characters","Longest Substring With At Most K Distinct Characters","Hard","practice"],
      ["longest-repeating-character-replacement","Longest Repeating Character Replacement","Hard","practice"],
      ["minimum-window-substring-","Minimum Window Substring","Hard","practice"],
      ["minimum-window-subsequence","Minimum Window Subsequence","Hard","practice"]
    ]],
    ["Counting Subarrays / Substrings Problems",[
      ["number-of-substrings-containing-all-three-characters","Number of Substrings Containing All Three Characters","Medium","practice"],
      ["binary-subarrays-with-sum","Binary Subarrays With Sum","Medium","practice"],
      ["count-number-of-nice-subarrays","Count number of Nice subarrays","Hard","practice"],
      ["subarrays-with-k-different-integers","Subarrays with K Different Integers","Hard","practice"]
    ]]
  ],
  [
    ["Implementation",[
      ["implementation-using-different-ds","Implementation using different DS","Medium","learning"],
      ["implement-stack-using-arrays","Implement Stack using Arrays","Medium","practice"],
      ["implement-queue-using-arrays","Implement Queue using Arrays","Medium","practice"],
      ["implement-stack-using-queue","Implement Stack using Queue","Medium","practice"],
      ["implement-queue-using-stack","Implement Queue using Stack","Medium","practice"],
      ["implement-stack-using-linkedlist","Implement stack using Linkedlist","Medium","practice"],
      ["implement-queue-using-linkedlist","Implement queue using Linkedlist","Medium","practice"],
      ["balanced-paranthesis","Balanced Paranthesis","Medium","practice"]
    ]],
    ["Prefix, Infix and Postfix Conversions",[
      ["infix-to-postfix-conversion","Infix to Postfix Conversion","Medium","practice"],
      ["infix-to-prefix-conversion","Infix to Prefix Conversion","Medium","practice"],
      ["prefix-to-infix-conversion","Prefix to Infix Conversion","Medium","practice"],
      ["prefix-to-postfix-conversion","Prefix to Postfix Conversion","Medium","practice"],
      ["postfix-to-infix-conversion","Postfix to Infix Conversion","Medium","practice"],
      ["postfix-to-prefix-conversion","Postfix to Prefix Conversion","Medium","practice"]
    ]],
    ["Monotonic Stack",[
      ["next-greater-element","Next Greater Element","Medium","practice"],
      ["next-greater-element---2","Next Greater Element - 2","Medium","practice"],
      ["asteroid-collision","Asteroid Collision","Medium","practice"],
      ["sum-of-subarray-minimums","Sum of Subarray Minimums","Medium","practice"],
      ["sum-of-subarray-ranges","Sum of Subarray Ranges","Medium","practice"],
      ["remove-k-digits","Remove K Digits","Medium","practice"],
      ["next-smaller-element","Next Smaller Element","Medium","practice"]
    ]],
    ["FAQs",[
      ["implement-min-stack","Implement Min Stack","Medium","practice"],
      ["sliding-window-maximum","Sliding Window Maximum","Hard","practice"],
      ["trapping-rainwater","Trapping Rainwater","Hard","practice"],
      ["largest-rectangle-in-a-histogram","Largest rectangle in a histogram","Hard","practice"],
      ["maximum-rectangles","Maximum Rectangles","Hard","practice"],
      ["stock-span-problem","Stock span problem","Medium","practice"],
      ["celebrity-problem","Celebrity Problem","Medium","practice"],
      ["lru-cache","LRU Cache","Hard","practice"],
      ["lfu-cache","LFU Cache","Hard","practice"],
      ["number-of-greater-elements-to-the-right","Number of Greater Elements to the Right","Medium","practice"]
    ]]
  ],
  [
    ["Theory/Traversals",[
      ["introduction-","Introduction","Easy","learning","/blogs/data-structure-and-algorithm/trees/binary-tree-data-structure"],
      ["inorder-traversal","Inorder Traversal","Easy","practice"],
      ["preorder-traversal","Preorder Traversal","Easy","practice"],
      ["postorder-traversal","Postorder Traversal","Easy","practice"],
      ["level-order-traversal","Level Order Traversal","Medium","practice"],
      ["pre,-post,-inorder-in-one-traversal","Pre, Post, Inorder in one traversal","Medium","practice"]
    ]],
    ["Medium Problems",[
      ["maximum-depth-in-bt","Maximum Depth in BT","Medium","practice"],
      ["check-if-two-trees-are-identical-or-not","Check if two trees are identical or not","Medium","practice"],
      ["check-for-balanced-binary-tree","Check for balanced binary tree","Medium","practice"],
      ["diameter-of-binary-tree","Diameter of Binary Tree","Medium","practice"],
      ["maximum-path-sum-","Maximum path sum","Hard","practice"],
      ["check-for-symmetrical-bts","Check for symmetrical BTs","Medium","practice"],
      ["children-sum-property-in-binary-tree","Children Sum Property in Binary Tree","Medium","practice"]
    ]],
    ["FAQs",[
      ["zig-zag-or-spiral-traversal","Zig Zag or Spiral Traversal","Medium","practice"],
      ["boundary-traversal","Boundary Traversal","Medium","practice"],
      ["vertical-order-traversal","Vertical Order Traversal","Hard","practice"],
      ["top-view-of-bt","Top View of BT","Medium","practice"],
      ["bottom-view-of-bt","Bottom view of BT","Medium","practice"],
      ["right-left-view-of-bt","Right/Left View of BT","Medium","practice"],
      ["print-root-to-leaf-path-in-bt","Print root to leaf path in BT","Medium","practice"],
      ["lca-in-bt","Lowest Common Ancestor in BT","Hard","practice"],
      ["maximum-width-of-bt","Maximum Width of BT","Hard","practice"],
      ["print-all-nodes-at-a-distance-of-k-in-bt","Print all nodes at a distance of K in BT","Hard","practice"],
      ["minimum-time-taken-to-burn-the-bt-from-a-given-node","Minimum time taken to burn the BT from a given Node","Hard","practice"],
      ["count-total-nodes-in-a-complete-bt","Count total nodes in a complete BT","Medium","practice"],
      ["flatten-binary-tree-to-linked-list","Flatten Binary Tree to Linked List","Hard","practice"]
    ]],
    ["Construction Problems",[
      ["requirements-needed-to-construct-a-unique-bt","Requirements needed to construct a unique BT","Medium","practice"],
      ["construct-a-bt-from-preorder-and-inorder","Construct a BT from Preorder and Inorder","Medium","practice"],
      ["construct-a-bt-from-postorder-and-inorder","Construct a BT from Postorder and Inorder","Medium","practice"],
      ["serialize-and-de-serialize-bt","Serialize and De-serialize BT","Hard","practice"]
    ]],
    ["Traversal in Constant Space",[
      ["morris-inorder-traversal-","Morris Inorder Traversal","Hard","practice"],
      ["morris-preorder-traversal-","Morris Preorder Traversal","Hard","practice"]
    ]]
  ],
  [
    ["Theory and Basics",[
      ["introduction-to-bst","Introduction to BST","Easy","learning","/blogs/data-structure-and-algorithm/binary-search-trees/binary-search-tree"],
      ["search-in-bst","Search in BST","Easy","practice"],
      ["floor-and-ceil-in-a-bst","Floor and Ceil in a BST","Medium","practice"],
      ["minimum-and-maximum-in-bst","Minimum and Maximum in BST","Easy","practice"]
    ]],
    ["Medium",[
      ["insert-a-given-node-in-bst","Insert a given node in BST","Medium","practice"],
      ["delete-a-node-in-bst","Delete a node in BST","Medium","practice"],
      ["kth-smallest-and-largest-element-in-bst","Kth Smallest and Largest element in BST","Medium","practice"],
      ["check-if-a-tree-is-a-bst-or-not","Check if a tree is a BST or not","Medium","practice"],
      ["lca-in-bst","LCA in BST","Medium","practice"],
      ["construct-a-bst-from-a-preorder-traversal","Construct a BST from a preorder traversal","Medium","practice"],
      ["inorder-successor-and-predecessor-in-bst","Inorder successor and predecessor in BST","Medium","practice"]
    ]],
    ["FAQs",[
      ["bst-iterator","BST iterator","Medium","practice"],
      ["two-sum-in-bst","Two sum in BST","Medium","practice"],
      ["correct-bst-with-two-nodes-swapped","Correct BST with two nodes swapped","Hard","practice"],
      ["largest-bst-in-binary-tree","Largest BST in Binary Tree","Hard","practice"]
    ]]
  ],
  [
    ["Theory and Implementation",[
      ["heaps-theory","Heaps (Theory Video)","Medium","learning","/blogs/data-structure-and-algorithm/heaps-and-priority-queues/introduction-to-heap"],
      ["heapify-algorithm","Heapify Algorithm","Medium","practice"],
      ["build-heap-from-a-given-array","Build heap from a given Array","Medium","practice"],
      ["implement-min-heap","Implement Min Heap","Medium","practice"],
      ["implement-max-heap","Implement Max Heap","Medium","practice"],
      ["check-if-an-array-represents-a-min-heap-","Check if an array represents a min heap","Medium","practice"],
      ["convert-min-heap-to-max-heap","Convert Min Heap to Max Heap","Medium","practice"],
      ["heap-sort","Heap Sort","Hard","practice"],
      ["k-th-largest-element-in-an-array","K-th Largest element in an array","Hard","practice"]
    ]],
    ["FAQs",[
      ["kth-largest-element-in-a-stream-of-running-integers","Kth largest element in a stream of running integers","Hard","practice"],
      ["sort-a-k-sorted-array","Sort a K-Sorted Array","Medium","practice"],
      ["merge-k-sorted-lists","Merge K sorted Lists","Hard","practice"],
      ["replace-elements-by-their-rank","Replace Elements by Their Rank","Medium","practice"],
      ["task-scheduler","Task Scheduler","Medium","practice"],
      ["hand-of-straights","Hand of Straights","Medium","practice"],
      ["design-twitter","Design Twitter","Medium","practice"],
      ["minimum-cost-to-connect-sticks","Minimum Cost to Connect Sticks","Medium","practice"],
      ["maximum-sum-combination","Maximum Sum Combination","Medium","practice"],
      ["find-median-from-data-stream","Find Median from Data Stream","Hard","practice"],
      ["top-k-frequent-elements","Top K Frequent Elements","Medium","practice"]
    ]]
  ],
  [
    ["Theory and traversals",[
      ["introduction-to-graph","Introduction to Graph","Easy","learning","/blogs/data-structure-and-algorithm/graphs/introduction-to-graph"],
      ["traversal-techniques","Traversal Techniques","Medium","practice"],
      ["connected-components","Connected Components","Medium","practice"]
    ]],
    ["Traversal Problems",[
      ["number-of-provinces","Number of provinces","Medium","practice"],
      ["number-of-islands","Number of islands","Medium","practice"],
      ["flood-fill-algorithm","Flood fill algorithm","Medium","practice"],
      ["number-of-enclaves","Number of enclaves","Medium","practice"],
      ["rotten-oranges","Rotten Oranges","Medium","practice"],
      ["distance-of-nearest-cell-having-one","Distance of nearest cell having one","Medium","practice"],
      ["surrounded-regions","Surrounded Regions","Medium","practice"],
      ["number-of-distinct-islands","Number of distinct islands","Medium","practice"]
    ]],
    ["Cycles",[
      ["detect-a-cycle-in-an-undirected-graph","Detect a cycle in an undirected graph","Medium","practice"],
      ["bipartite-graph","Bipartite graph","Medium","practice"],
      ["topological-sort-or-kahns-algorithm","Topological sort or Kahn's algorithm","Medium","practice"],
      ["detect-a-cycle-in-a-directed-graph","Detect a cycle in a directed graph","Medium","practice"]
    ]],
    ["Hard Problems",[
      ["find-eventual-safe-states","Find eventual safe states","Hard","practice"],
      ["course-schedule-i","Course Schedule I","Hard","practice"],
      ["course-schedule-ii","Course Schedule II","Hard","practice"],
      ["alient-dictionary","Alien Dictionary","Hard","practice"],
      ["shortest-path-in-dag","Shortest path in DAG","Medium","practice"],
      ["shortest-path-in-undirected-graph-with-unit-weights","Shortest path in undirected graph with unit weights","Medium","practice"],
      ["word-ladder-i","Word ladder I","Hard","practice"],
      ["word-ladder-ii","Word ladder II","Hard","practice"]
    ]],
    ["Shortest Path Algorithms",[
      ["dijkstra's-algorithm","Dijkstra's algorithm","Medium","practice"],
      ["print-shortest-path-","Print Shortest Path","Medium","practice"],
      ["shortest-path-with-minimum-effort","Shortest Distance in a Binary Maze","Medium","practice"],
      ["path-with-minimum-effort","Path with minimum effort","Medium","practice"],
      ["cheapest-flight-within-k-stops","Cheapest flight within K stops","Hard","practice"],
      ["minimum-multiplications-to-reach-end","Minimum multiplications to reach end","Hard","practice"],
      ["number-of-ways-to-arrive-at-destination","Number of ways to arrive at destination","Hard","practice"],
      ["bellman-ford-algorithm","Bellman ford algorithm","Hard","practice"],
      ["floyd-warshall-algorithm","Floyd warshall algorithm","Hard","practice"],
      ["find-the-city-with-the-smallest-number-of-neighbors","Find the city with the smallest number of neighbors","Hard","practice"],
      ["network-delay-time","Network Delay Time","Medium","practice"],
      ["swim-in-rising-water","Swim in Rising Water","Hard","practice"]
    ]],
    ["Minimum Spanning Tree",[
      ["mst-theory","MST theory","Medium","learning"],
      ["disjoint-set-","Disjoint Set","Medium","practice"],
      ["find-the-mst-weight","Find the MST weight","Medium","practice"]
    ]],
    ["Hard Problems II",[
      ["number-of-operations-to-make-network-connected","Number of operations to make network connected","Medium","practice"],
      ["accounts-merge","Accounts merge","Medium","practice"],
      ["number-of-islands-ii","Number of islands II","Hard","practice"],
      ["making-a-large-island","Making a large island","Hard","practice"],
      ["most-stones-removed-with-same-row-or-column","Most stones removed with same row or column","Hard","practice"]
    ]],
    ["Additional Algorithms",[
      ["kosaraju's-algorithm","Kosaraju's algorithm","Hard","practice"],
      ["bridges-in-graph","Bridges in graph","Hard","practice"],
      ["articulation-point-in-graph","Articulation point in graph","Hard","practice"]
    ]]
  ],
  [
    ["Introduction",[
      ["introduction-to-dp","Introduction to DP","Easy","learning","/blogs/data-structure-and-algorithm/dynamic-programming/dynamic-programming-memoization-tabulation"]
    ]],
    ["1D DP",[
      ["climbing-stairs","Climbing stairs","Medium","practice"],
      ["frog-jump","Frog Jump","Medium","practice"],
      ["frog-jump-with-k-distances","Frog jump with K distances","Medium","practice"],
      ["maximum-sum-of-non-adjacent-elements","Maximum sum of non adjacent elements","Medium","practice"],
      ["house-robber","House robber","Medium","practice"]
    ]],
    ["2D DP",[
      ["ninja's-training","Ninja's training","Medium","practice"]
    ]],
    ["DP on grids",[
      ["grid-unique-paths","Grid unique paths","Medium","practice"],
      ["unique-paths-ii","Unique paths II","Hard","practice"],
      ["minimum-falling-path-sum","Minimum Falling Path Sum","Medium","practice"],
      ["triangle","Triangle","Medium","practice"],
      ["cherry-pickup-ii","Cherry pickup II","Hard","practice"],
      ["count-square-submatrices-with-all-one","Count Square Submatrices with All Ones","Hard","practice"]
    ]],
    ["DP on stocks",[
      ["best-time-to-buy-and-sell-stock","Best time to buy and sell stock","Medium","practice"],
      ["best-time-to-buy-and-sell-stock-ii","Best time to buy and sell stock II","Medium","practice"],
      ["best-time-to-buy-and-sell-stock-iii","Best time to buy and sell stock III","Hard","practice"],
      ["best-time-to-buy-and-sell-stock-iv","Best time to buy and sell stock IV","Hard","practice"],
      ["best-time-to-buy-and-sell-stock-with-cooldown-and-transaction-fees","Best time to buy and sell stock with transaction fees","Medium","practice"],
      ["best-time-to-buy-and-sell-stock-with-cooldown","Best Time to Buy and Sell Stock with Cooldown","Medium","practice"]
    ]],
    ["DP on subsequences",[
      ["subset-sum-equals-to-target","Subset sum equals to target","Medium","practice"],
      ["partition-equal-subset-sum","Partition equal subset sum","Medium","practice"],
      ["partition-a-set-into-two-subsets-with-minimum-absolute-sum-difference","Partition a set into two subsets with minimum absolute sum difference","Hard","practice"],
      ["count-subsets-with-sum-k","Count subsets with sum K","Medium","practice"],
      ["count-partitions-with-given-difference","Count partitions with given difference","Medium","practice"],
      ["0-and-1-knapsack","0 and 1 Knapsack","Medium","practice"],
      ["minimum-coins","Minimum coins","Medium","practice"],
      ["target-sum","Target sum","Medium","practice"],
      ["coin-change-ii","Coin change II","Hard","practice"],
      ["unbounded-knapsack","Unbounded knapsack","Medium","practice"],
      ["rod-cutting-problem","Rod cutting problem","Hard","practice"]
    ]],
    ["LIS",[
      ["longest-increasing-subsequence","Longest Increasing Subsequence","Medium","practice"],
      ["print-longest-increasing-subsequence","Print Longest Increasing Subsequence","Hard","practice"],
      ["largest-divisible-subset","Largest Divisible Subset","Medium","practice"],
      ["longest-string-chain","Longest String Chain","Medium","practice"],
      ["longest-bitonic-subsequence","Longest Bitonic Subsequence","Medium","practice"],
      ["number-of-longest-increasing-subsequences","Number of Longest Increasing Subsequences","Medium","practice"]
    ]],
    ["DP on strings",[
      ["longest-common-subsequence","Longest common subsequence","Medium","practice"],
      ["longest-common-substring","Longest common substring","Medium","practice"],
      ["longest-palindromic-subsequence","Longest palindromic subsequence","Medium","practice"],
      ["minimum-insertions-to-make-string-palindrome","Minimum insertions to make string palindrome","Hard","practice"],
      ["minimum-insertions-or-deletions-to-convert-string-a-to-b","Minimum insertions or deletions to convert string A to B","Medium","practice"],
      ["shortest-common-supersequence","Shortest common supersequence","Hard","practice"],
      ["distinct-subsequences","Distinct subsequences","Hard","practice"],
      ["edit-distance","Edit distance","Hard","practice"],
      ["wildcard-matching","Wildcard matching","Hard","practice"],
      ["word-break","Word Break","Medium","practice"],
      ["count-palindromic-subsequences","Count Palindromic Subsequences","Hard","practice"]
    ]],
    ["MCM DP",[
      ["matrix-chain-multiplication","Matrix chain multiplication","Hard","practice"],
      ["burst-balloons","Burst balloons","Hard","practice"],
      ["palindrome-partitioning-ii-","Palindrome partitioning II","Hard","practice"],
      ["partition-array-for-maximum-sum","Partition Array for Maximum Sum","Hard","practice"],
      ["minimum-cost-to-cut-the-stick","Minimum cost to cut the stick","Hard","practice"],
      ["different-ways-to-evaluate-a-boolean-expression","Different Ways to Evaluate a Boolean Expression","Hard","practice"]
    ]]
  ],
  [
    ["Theory",[
      ["bit-prerequisites-for-trie-problems","Bit PreRequisites for TRIE Problems","Concept","learning"],
      ["trie-implementation-and-operations","Trie Implementation and Operations","Medium","practice"],
      ["trie-implementation-and-advanced-operations","Trie Implementation and Advanced Operations","Medium","practice"]
    ]],
    ["Problems",[
      ["longest-word-with-all-prefixes","Longest Word with All Prefixes","Medium","practice"],
      ["number-of-distinct-substrings-in-a-string","Number of distinct substrings in a string","Hard","practice"],
      ["maximum-xor-of-two-numbers-in-an-array","Maximum XOR of two numbers in an array","Medium","practice"],
      ["maximum-xor-with-an-element-from-an-array","Maximum Xor with an element from an array","Hard","practice"]
    ]]
  ],
  [
    ["Medium Problems",[
      ["reverse-every-word-in-a-string","Reverse every word in a string","Medium","practice"],
      ["minimum-number-of-bracket-reversals-to-make-an-expression-balanced","Minimum number of bracket reversals to make an expression balanced","Medium","practice"],
      ["count-and-say","Count and say","Medium","practice"]
    ]],
    ["Advanced Problems (Less asked)",[
      ["hashing-in-strings-theory","Hashing In Strings | Theory","Concept","learning","/blogs/data-structure-and-algorithm/hashing/string-hashing-rolling-hash"],
      ["rabin-karp-algorithm","Rabin Karp Algorithm","Hard","practice"],
      ["z-function","Z function","Hard","practice"],
      ["kmp-algorithm-or-lps-array","KMP Algorithm or LPS array","Hard","practice"],
      ["shortest-palindrome","Shortest Palindrome","Hard","practice"],
      ["longest-happy-prefix","Longest happy prefix","Hard","practice"]
    ]]
  ],
  [
    ["Sieve of Eratosthenes",[
      ["print-all-primes-till-n","Print all primes till N","Medium","practice"],
      ["prime-factorisation-of-a-number","Prime factorisation of a Number","Medium","practice"],
      ["count-primes-in-range-l-to-r","Count primes in range L to R","Hard","practice"]
    ]]
  ]
];
if(typeof module!=='undefined')module.exports=SheetData;
