import type { PythonGuideModule } from '../types';

export const PYTHON_GUIDE_MODULES: PythonGuideModule[] = [
  {
    id: 'py-loops-enumerate',
    order: 1,
    title: 'enumerate(), zip(), and reverse range()',
    usedInSessions: 'Sessions 1, 2, 12, 13, 14, 17, 20',
    summary:
      'Replace awkward `for i in range(len(arr))` loops with clean Python iteration helpers that reduce off-by-one bugs.',
    whyMattersForDsa:
      'Two Sum, Anagrams, Heap Sort, and Sliding Windows constantly need either (index + value), two sequences in lockstep, or backward counting.',
    syntaxExamples: [
      {
        label: 'enumerate() — index + value together',
        code: `nums = [10, 20, 30]
for i, val in enumerate(nums):
    print(i, val)`,
        output: '0 10\n1 20\n2 30',
        note: 'Never write `val = nums[i]` again when you need both.',
      },
      {
        label: 'zip() — lockstep traversal',
        code: `s, t = "ab", "xy"
for c1, c2 in zip(s, t):
    print(c1, "->", c2)`,
        output: 'a -> x\nb -> y',
        note: 'Used in Valid Anagram, Bulls & Cows, and Isomorphic Strings.',
      },
      {
        label: 'Reverse range() — stop is EXCLUSIVE',
        code: `for i in range(3, -1, -1):
    print(i, end=" ")`,
        output: '3 2 1 0',
        note: 'Stopping at `-1` ensures index `0` IS visited (critical for Heap Sort!).',
      },
    ],
    commonMistake: {
      wrong: 'for i in range(n - 1, 0, -1):  # misses index 0!',
      right: 'for i in range(n - 1, -1, -1):  # includes index 0!',
      reason: 'The second argument to `range()` is always excluded, even when counting backward.',
    },
    check: {
      prompt: 'Which indices does `range(4, -1, -1)` produce?',
      options: ['4, 3, 2, 1', '4, 3, 2, 1, 0', '3, 2, 1, 0', '4, 3, 2, 1, 0, -1'],
      correctIndex: 1,
      explanation: 'Start is inclusive (4), stop is exclusive (-1), step is -1.',
    },
  },
  {
    id: 'py-math-inf',
    order: 2,
    title: 'Floor Division //, Ceiling Trick & Infinity',
    usedInSessions: 'Sessions 1, 3, 4, 9, 10, 12, 16',
    summary:
      'Master Python integer arithmetic so binary search midpoints and tree bounds never crash with floats or magic constants.',
    whyMattersForDsa:
      'Using `/` instead of `//` causes `TypeError: list indices must be integers or slices, not float`!',
    syntaxExamples: [
      {
        label: 'Integer floor vs true division',
        code: `print(7 / 2)   # float!
print(7 // 2)  # int!
print((7 + 2 - 1) // 2)  # exact ceil`,
        output: '3.5\n3\n4',
        note: 'Always use `//` for binary search midpoints and heap parent indices.',
      },
      {
        label: 'Unbounded min/max sentinels',
        code: `min_price = float("inf")
prev_val = float("-inf")
print(min_price > 10**18)`,
        output: 'True',
        note: 'Used in Best Time to Buy/Sell Stock and Validate BST.',
      },
    ],
    commonMistake: {
      wrong: 'mid = (low + high) / 2   # produces 2.0 (float!)',
      right: 'mid = (low + high) // 2  # produces 2 (int!)',
      reason: 'Python list indexing strictly rejects floats even if the decimal is `.0`.',
    },
    check: {
      prompt: 'What does `(11 + 4 - 1) // 4` evaluate to (Koko eating 11 bananas at speed 4)?',
      options: ['2', '2.75', '3', '4'],
      correctIndex: 2,
      explanation: '14 // 4 = 3 hours (4 + 4 + 3 = 11).',
    },
  },
  {
    id: 'py-swaps-slicing',
    order: 3,
    title: 'Tuple Swaps, Negative Index & Slicing',
    usedInSessions: 'Sessions 1, 4, 6, 10, 16, 17',
    summary:
      'Swap values in one line, grab end elements directly, reverse lists effortlessly, and know when slicing silently copies memory.',
    whyMattersForDsa:
      'Tuple swaps power Dutch National Flag and Heapify; understanding slice copies keeps recursion O(n) instead of O(n log n).',
    syntaxExamples: [
      {
        label: 'Swap without temp variable',
        code: `a = [10, 20, 30]
a[0], a[2] = a[2], a[0]
print(a)`,
        output: '[30, 20, 10]',
        note: 'Right-hand side evaluates as a tuple BEFORE assigning.',
      },
      {
        label: 'Reverse & copy shortcuts',
        code: `nums = [1, 2, 3, 4]
print(nums[-1])     # last item
print(nums[::-1])   # reversed copy`,
        output: '4\n[4, 3, 2, 1]',
        note: 'Postorder traversal uses `out[::-1]` at the very end.',
      },
    ],
    commonMistake: {
      wrong: 'build(nums[:mid])  # copies half the list every recursive call!',
      right: 'build(l, mid - 1)  # O(1) index pointers, zero copying',
      reason: 'In Sorted Array to BST, slicing adds O(n) copy overhead per level.',
    },
    check: {
      prompt: 'What does `nums[-1]` return for `nums = [4, 7, 9]`?',
      options: ['4', '7', '9', 'IndexError'],
      correctIndex: 2,
      explanation: 'Index -1 always refers to the very last element of a non-empty Python list.',
    },
  },
  {
    id: 'py-dicts-sets',
    order: 4,
    title: 'dict, .get(), Counter & set Operations',
    usedInSessions: 'Sessions 1, 11–15, 18, 20',
    summary:
      'Your single highest-leverage DSA superpower: turn O(n) searches into O(1) lookups with zero KeyError crashes.',
    whyMattersForDsa:
      'Over one-third of all 20 syllabus sessions rely directly on hash maps and hash sets!',
    syntaxExamples: [
      {
        label: 'Safe frequency counting',
        code: `freq = {}
for ch in "aab":
    freq[ch] = freq.get(ch, 0) + 1
print(freq, max(freq, key=freq.get))`,
        output: "{'a': 2, 'b': 1} a",
        note: 'Zero KeyError even on unseen characters.',
      },
      {
        label: 'Counter & Set Intersection',
        code: `from collections import Counter
print(Counter("abaca"))
print(list({1, 2, 3} & {2, 3, 4}))`,
        output: "Counter({'a': 3, 'b': 1, 'c': 1})\n[2, 3]",
        note: '`&` gives intersection, `|` union, `-` difference.',
      },
    ],
    commonMistake: {
      wrong: 'buckets = [[]] * 5   # ALL 5 point to the exact same list!',
      right: 'buckets = [[] for _ in range(5)]  # 5 independent lists',
      reason: 'Multiplying mutable objects copies the pointer, NOT the object inside.',
    },
    check: {
      prompt: 'What is the average time complexity of `x in my_set` vs `x in my_list`?',
      options: ['Both O(1)', 'Both O(n)', 'set: O(1), list: O(n)', 'set: O(log n), list: O(n)'],
      correctIndex: 2,
      explanation: 'Sets and dicts use hashing for O(1) average membership checks.',
    },
  },
  {
    id: 'py-deque',
    order: 5,
    title: 'collections.deque (O(1) Queue & Monotonic Deque)',
    usedInSessions: 'Sessions 5, 6, 8, 18, 19',
    summary:
      'Whenever you need to pop from the FRONT (BFS level order, Sliding Window Maximum), always reach for `deque` instead of `list`.',
    whyMattersForDsa:
      'A regular list takes O(n) for `pop(0)` because it shifts every remaining item left. `deque.popleft()` takes O(1)!',
    syntaxExamples: [
      {
        label: 'BFS Queue operations',
        code: `from collections import deque
q = deque([1, 2, 3])
print(q.popleft())  # O(1)
q.append(4)         # O(1)
print(list(q))`,
        output: '1\n[2, 3, 4]',
        note: 'Also supports `q.pop()` (remove from back) in O(1) for Monotonic Deque.',
      },
    ],
    commonMistake: {
      wrong: 'q = [root]; node = q.pop(0)  # O(n) per pop!',
      right: 'q = deque([root]); node = q.popleft()  # O(1) per pop!',
      reason: 'On a wide tree with 100,000 nodes, `pop(0)` turns a 0.05s solution into a timeout.',
    },
    check: {
      prompt: 'Which two methods on `deque` are both strictly O(1)?',
      options: ['popleft() and pop()', 'sort() and reverse()', 'index() and popleft()', 'remove() and append()'],
      correctIndex: 0,
      explanation: 'Deque is implemented as a doubly-linked block list with O(1) operations at both ends.',
    },
  },
  {
    id: 'py-heapq',
    order: 6,
    title: 'heapq (Min-Heap, Max-Heap Trick & Tuples)',
    usedInSessions: 'Sessions 16, 17, 18',
    summary:
      'Python’s priority queue module works directly on regular lists—and negating values turns it into a Max-Heap in one character.',
    whyMattersForDsa:
      'Essential for Kth Largest, Kth Smallest, Top K Frequent, and dynamic streaming extremes.',
    syntaxExamples: [
      {
        label: 'Min-Heap & Max-Heap',
        code: `import heapq
h = [5, 1, 9]
heapq.heapify(h)
print(heapq.heappop(h))   # min: 1

max_h = [-x for x in [5, 1, 9]]
heapq.heapify(max_h)
print(-heapq.heappop(max_h))  # max: 9`,
        output: '1\n9',
        note: 'Use `heappushpop(h, val)` when size hits k—faster than separate push + pop.',
      },
      {
        label: 'Tuple priority ordering',
        code: `h = []
heapq.heappush(h, (3, "apple"))
heapq.heappush(h, (1, "pear"))
print(heapq.heappop(h))`,
        output: "(1, 'pear')",
        note: 'Tuples compare element 0 first—put frequency/priority FIRST!',
      },
    ],
    commonMistake: {
      wrong: 'heapq.heapify(nums); return nums  # expecting sorted list!',
      right: 'Only nums[0] is guaranteed to be the smallest!',
      reason: 'Heapify establishes parent <= children in O(n), NOT full sorted order.',
    },
    check: {
      prompt: 'How do you simulate a Max-Heap of integers using Python’s `heapq`?',
      options: ['Pass max=True to heapify', 'Negate values on push and negate again on pop', 'Import maxheapq', 'Reverse the list after push'],
      correctIndex: 1,
      explanation: 'Python’s `heapq` is strictly a Min-Heap, so flipping signs flips priority.',
    },
  },
  {
    id: 'py-recursion-nonlocal',
    order: 7,
    title: 'Recursion, nonlocal & is None',
    usedInSessions: 'Sessions 5–10, 19',
    summary:
      'Write bug-free tree functions by mastering base cases, updating outer counters with `nonlocal`, and guarding against falsy `0`.',
    whyMattersForDsa:
      'Nearly every tree problem nests a clean `def dfs(node):` helper inside the main solution.',
    syntaxExamples: [
      {
        label: 'nonlocal for outer scalar updates',
        code: `def solve():
    best = 0
    def dfs(x):
        nonlocal best
        best = max(best, x)
    dfs(42)
    return best
print(solve())`,
        output: '42',
        note: 'Without `nonlocal`, assigning `best = ...` crashes with UnboundLocalError.',
      },
      {
        label: 'is None vs if not x',
        code: `val = 0
print(bool(val))         # False!
print(val is not None)   # True!`,
        output: 'False\nTrue',
        note: 'Always use `is not None` when node values can legally be `0`.',
      },
    ],
    commonMistake: {
      wrong: 'if values[i]: build_node(values[i])  # skips value 0!',
      right: 'if values[i] is not None: build_node(values[i])',
      reason: '0 is falsy in Python even though it is a completely valid integer node value.',
    },
    check: {
      prompt: 'Why is `nonlocal` needed inside `diameter()` when modifying `best`?',
      options: [
        'To make the variable global across all files',
        'Because assigning inside a nested function creates a local variable unless marked nonlocal',
        'To convert int to float',
        'To speed up recursion',
      ],
      correctIndex: 1,
      explanation: '`nonlocal` binds the variable to the enclosing function scope.',
    },
  },
  {
    id: 'py-ord-strings',
    order: 8,
    title: 'ord(), chr(), f-strings & Chained Comparisons',
    usedInSessions: 'Sessions 4, 9, 13, 14, 20',
    summary:
      'Clean string indexing and readable math-style bounds that make interview solutions shine.',
    whyMattersForDsa:
      'Strings are immutable in Python—knowing `ord()` lets you map letters into fast `[0] * 26` frequency signatures.',
    syntaxExamples: [
      {
        label: 'Alphabet index mapping',
        code: `print(ord("a"), ord("d") - ord("a"))
counts = [0] * 26
counts[ord("c") - ord("a")] += 1
print(counts[:4])`,
        output: '97 3\n[0, 0, 1, 0]',
        note: 'Used in Find All Anagrams in a String (Session 20).',
      },
      {
        label: 'Chained comparisons',
        code: `low, val, high = 5, 7, 10
print(low < val < high)`,
        output: 'True',
        note: 'Reads just like math in Validate BST and Rotated Array Search.',
      },
    ],
    commonMistake: {
      wrong: 's[0] = "x"  # TypeError: strings are immutable!',
      right: 'chars = list(s); chars[0] = "x"; s = "".join(chars)',
      reason: 'Modify a list of characters and join back at the end in O(n).',
    },
    check: {
      prompt: 'What does `ord("c") - ord("a")` evaluate to?',
      options: ['0', '1', '2', '3'],
      correctIndex: 2,
      explanation: 'a -> 0, b -> 1, c -> 2.',
    },
  },
];
