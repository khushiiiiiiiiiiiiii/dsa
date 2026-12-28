import { ASSETS } from './assets';
import type { DomainInfo, ReferenceBook, SessionInfo } from '../types';

export const DOMAINS: DomainInfo[] = [
  {
    id: 'arrays',
    order: 1,
    title: 'Arrays & Two Pointers',
    techniqueMotif: 'Lapse Blue · Linear Compression',
    summary:
      'Replace nested O(n²) loops with disciplined pointer sweeps, running invariants, and in-place partitioning.',
    sessionIds: [1, 2],
    hours: 4,
    image: ASSETS.domainArrays,
    accentText: 'text-sky-600 dark:text-sky-400',
  },
  {
    id: 'binary-search',
    order: 2,
    title: 'Binary Search',
    techniqueMotif: 'Six Eyes · Halving the Infinite',
    summary:
      'Discard half the search space every step—both on sorted arrays and over monotonic answer ranges.',
    sessionIds: [3, 4],
    hours: 4,
    image: ASSETS.domainSearch,
    accentText: 'text-cyan-600 dark:text-cyan-400',
  },
  {
    id: 'trees',
    order: 3,
    title: 'Binary Trees & BST',
    techniqueMotif: 'Infinite Void · Recursive Depth',
    summary:
      'Think recursively on hierarchical data: traversals, Morris O(1) threads, structural checks, views, and BST invariants.',
    sessionIds: [5, 6, 7, 8, 9, 10, 19],
    hours: 14,
    image: ASSETS.domainTrees,
    accentText: 'text-indigo-600 dark:text-indigo-300',
  },
  {
    id: 'hashmap-window',
    order: 4,
    title: 'HashMaps & Sliding Window',
    techniqueMotif: 'Hollow Convergence · O(1) Lookup',
    summary:
      'Build hash tables from scratch, trade memory for instant lookups, track prefix sums, and glide elastic windows across strings.',
    sessionIds: [11, 12, 13, 14, 15, 20],
    hours: 12,
    image: ASSETS.domainHashmap,
    accentText: 'text-violet-600 dark:text-violet-400',
  },
  {
    id: 'heaps',
    order: 5,
    title: 'Priority Queue & Heaps',
    techniqueMotif: 'Limitless Peak · Instant Extremes',
    summary:
      'Maintain dynamic minimums and maximums in O(log n) using complete binary trees packed tightly inside a flat Python list.',
    sessionIds: [16, 17, 18],
    hours: 6,
    image: ASSETS.domainHeaps,
    accentText: 'text-rose-600 dark:text-rose-400',
  },
];

export const SESSIONS: SessionInfo[] = [
  {
    id: 1,
    title: 'Advance Array-I',
    syllabusLabel: 'Session 1',
    domainId: 'arrays',
    hours: 2,
    coreIdea:
      'Most beginner array solutions scan twice in O(n²). Advance Array-I teaches you how to keep one moving memory or partition boundary so you solve problems in a single linear pass.',
    mentalModel:
      'Imagine three clean lanes (0s, 1s, 2s) or a sliding best-buy price marker walking left to right. Every step expands what you know and shrinks the unexamined middle.',
    keyTakeaways: [
      'A pair-sum problem drops from O(n²) to O(n) with either a hash map or sorted two pointers.',
      'Track a running minimum (`min_price`) whenever future values depend on the best past choice.',
      'Dutch National Flag keeps three invariants: `< low` are 0s, `low..mid-1` are 1s, `> high` are 2s.',
    ],
    pythonToolsUsed: ['enumerate()', 'dict lookup', 'tuple swap a, b = b, a', 'float("inf")'],
    commonPitfalls: [
      'Incrementing `mid` after swapping with `high` in Dutch National Flag—you must re-check the swapped element!',
      'Using the same array index twice in Two Sum.',
      'Selling a stock on a day earlier than you bought it.',
    ],
    templateCode: `low, mid, high = 0, 0, len(nums) - 1
while mid <= high:
    if nums[mid] == 0:
        nums[low], nums[mid] = nums[mid], nums[low]
        low += 1
        mid += 1
    elif nums[mid] == 1:
        mid += 1
    else:
        nums[mid], nums[high] = nums[high], nums[mid]
        high -= 1`,
    templateCaption: 'Three-way in-place partitioning invariant used in Sort Colors.',
    problemIds: ['two-sum', 'best-time-stocks', 'sort-colors'],
    diagramType: 'pointers',
  },
  {
    id: 2,
    title: 'Advance Array-II',
    syllabusLabel: 'Session 2',
    domainId: 'arrays',
    hours: 2,
    coreIdea:
      'Opposite-end two pointers let you eliminate suboptimal pairs in O(1) per step instead of checking every pair.',
    mentalModel:
      'Water between two walls is always limited by the shorter wall. Moving the taller wall can only shrink width without raising height—so always advance the bottleneck.',
    keyTakeaways: [
      'Two converging pointers (`left`, `right`) evaluate optimal areas and trapped water in O(n) time and O(1) space.',
      'Merge Sorted Array works cleanly from the back (`p = m + n - 1`) so you never overwrite unread elements.',
      'Water at bar `i` equals `min(left_max, right_max) - height[i]`.',
    ],
    pythonToolsUsed: ['while left < right', 'min() / max()', 'negative-free reverse indexing'],
    commonPitfalls: [
      'Merging forward into `nums1` and accidentally overwriting elements you still need.',
      'Forgetting to copy remaining elements from `nums2` when `nums1` finishes first.',
      'Allowing negative water depth—always compare against running max wall.',
    ],
    templateCode: `left, right = 0, len(height) - 1
best = 0
while left < right:
    h = min(height[left], height[right])
    best = max(best, h * (right - left))
    if height[left] < height[right]:
        left += 1
    else:
        right -= 1`,
    templateCaption: 'Opposite-end pointer squeeze that discards dominated heights safely.',
    problemIds: ['container-water', 'merge-sorted-array', 'trapping-rain-water'],
    diagramType: 'pointers',
  },
  {
    id: 3,
    title: 'Binary Search-I',
    syllabusLabel: 'Session 3',
    domainId: 'binary-search',
    hours: 2,
    coreIdea:
      'Binary search is not just for finding an exact number—it finds the exact boundary where a condition flips from False to True.',
    mentalModel:
      'Picture a monotonic sequence: `False, False, False, True, True, True`. Checking `mid` immediately tells you which entire half cannot hold the first `True`.',
    keyTakeaways: [
      'Lower bound finds the first index with `arr[i] >= target`; upper bound finds the first index with `arr[i] > target`.',
      'Binary Search on Answer turns optimization problems (like Koko Eating Bananas) into simple yes/no feasibility checks.',
      'Always define clearly whether `high` is inclusive (`while low <= high`) or exclusive (`while low < high`).',
    ],
    pythonToolsUsed: ['integer floor division //', 'math.ceil()', 'sum(generator)', 'helper predicates'],
    commonPitfalls: [
      'Infinite loop when `high = mid` and `low = mid` without `+1` or proper `while low < high`.',
      'Using `/` instead of `//` in Python, which produces a float index and raises `TypeError`.',
      'Returning `low` vs `high` inconsistently across templates.',
    ],
    templateCode: `low, high = 0, len(nums)
while low < high:
    mid = low + (high - low) // 2
    if nums[mid] >= target:   # condition turns True here
        high = mid            # keep mid as candidate
    else:
        low = mid + 1         # mid is definitely False
return low`,
    templateCaption: 'Boundary-finding binary search template that avoids infinite loops.',
    problemIds: ['lower-bound', 'upper-bound', 'koko-bananas', 'first-bad-version'],
    diagramType: 'search-space',
  },
  {
    id: 4,
    title: 'Binary Search-II',
    syllabusLabel: 'Session 4',
    domainId: 'binary-search',
    hours: 2,
    coreIdea:
      'Even when an array is rotated—or when placing cows at maximum distance—some invariant remains cleanly searchable in logarithmic time.',
    mentalModel:
      'Split any rotated sorted array at `mid`: at least one side (left or right) is guaranteed to be cleanly sorted. Check if `target` lies inside that sorted side.',
    keyTakeaways: [
      'In Search in Rotated Sorted Array, compare `nums[low] <= nums[mid]` to identify the sorted half.',
      'With duplicates (`nums[low] == nums[mid] == nums[high]`), you can safely shrink both ends by 1.',
      'Aggressive Cows maximizes the minimum distance using a greedy placement check inside binary search on answer.',
    ],
    pythonToolsUsed: ['list.sort()', 'chained comparisons low <= target < mid', 'greedy boolean helper'],
    commonPitfalls: [
      'Using strict `<` instead of `<=` when comparing `nums[low] <= nums[mid]` for a 2-element range.',
      'Forgetting to sort stall positions before running Aggressive Cows.',
      'Setting the wrong upper bound on distance (`stalls[-1] - stalls[0]`).',
    ],
    templateCode: `while low <= high:
    mid = (low + high) // 2
    if nums[mid] == target:
        return mid
    if nums[low] <= nums[mid]:            # left half sorted
        if nums[low] <= target < nums[mid]:
            high = mid - 1
        else:
            low = mid + 1
    else:                                 # right half sorted
        if nums[mid] < target <= nums[high]:
            low = mid + 1
        else:
            high = mid - 1`,
    templateCaption: 'Identifying the guaranteed sorted half in a rotated array.',
    problemIds: ['search-rotated-1', 'search-rotated-2', 'aggressive-cows'],
    diagramType: 'search-space',
  },
  {
    id: 5,
    title: 'Binary Tree Introduction',
    syllabusLabel: 'Session 5',
    domainId: 'trees',
    hours: 2,
    coreIdea:
      'Trees model hierarchy. A binary tree is simply a node object holding a value and two optional references: `left` and `right`.',
    mentalModel:
      'Think of a family chart or folder tree where every folder can contain at most two subfolders. Every child is itself the root of a smaller tree.',
    keyTakeaways: [
      'Know the 6 key types: Full, Complete, Perfect, Balanced, Degenerate/Skewed, and Binary Search Tree.',
      'A Complete Binary Tree packs cleanly into an array (used later by Heaps!).',
      'Height of a balanced tree with `n` nodes is O(log n); a skewed tree degrades to a linked list of height O(n).',
    ],
    pythonToolsUsed: ['class Node', '__init__(self, val)', 'Optional references (None)', 'deque for level-build'],
    commonPitfalls: [
      'Confusing depth (distance from root) with height (longest path down to a leaf).',
      'Forgetting the `if node is None:` base case in recursive functions.',
      'Confusing Full Tree (0 or 2 children) with Complete Tree (filled left-to-right).',
    ],
    templateCode: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right`,
    templateCaption: 'Standard Python binary tree node blueprint used across all tree sessions.',
    problemIds: ['tree-intro-types', 'tree-implementation'],
    diagramType: 'tree-structure',
  },
  {
    id: 6,
    title: 'Binary Tree Traversal',
    syllabusLabel: 'Session 6',
    domainId: 'trees',
    hours: 2,
    coreIdea:
      'To read every node in a tree, you choose a visiting order: Depth-First (Pre, In, Post), Breadth-First (Level Order), or Space-Optimal Morris threading.',
    mentalModel:
      'DFS dives straight down a branch using a call stack (or explicit list stack). BFS ripples outward ring by ring using a queue. Morris temporarily borrows empty right pointers to climb back up with zero stack.',
    keyTakeaways: [
      'Preorder: Root -> Left -> Right. Inorder: Left -> Root -> Right. Postorder: Left -> Right -> Root.',
      'Inorder traversal of a BST always visits values in sorted ascending order.',
      'Morris Traversal achieves O(n) time with O(1) extra space by creating and removing temporary threads.',
    ],
    pythonToolsUsed: ['collections.deque', 'stack.append() / pop()', 'nested dfs()', 'while curr:'],
    commonPitfalls: [
      'Using `list.pop(0)` instead of `deque.popleft()` (O(n) vs O(1) per pop!).',
      'Pushing left before right in iterative preorder—LIFO reverses them, so push right first!',
      'Forgetting to restore `pred.right = None` in Morris Traversal, which leaves a cycle in the tree.',
    ],
    templateCode: `def inorder(root):
    result = []
    def dfs(node):
        if not node:
            return
        dfs(node.left)
        result.append(node.val)
        dfs(node.right)
    dfs(root)
    return result`,
    templateCaption: 'Classic recursive DFS skeleton—rearrange the 3 lines to switch Pre, In, or Post.',
    problemIds: [
      'preorder-traversal',
      'inorder-traversal',
      'postorder-traversal',
      'level-order-traversal',
      'morris-traversal',
    ],
    diagramType: 'traversal-orders',
  },
  {
    id: 7,
    title: 'Binary Tree-III',
    syllabusLabel: 'Session 7',
    domainId: 'trees',
    hours: 2,
    coreIdea:
      'Tree properties are easiest when you trust recursion to answer the exact same question for the left and right subtrees, then combine the two answers.',
    mentalModel:
      'Never trace 50 recursive calls in your head. Ask one node: "If my left child and right child already know their answers, how do I compute mine?"',
    keyTakeaways: [
      'Height = `1 + max(height(left), height(right))` with base case `0` for `None`.',
      'Same Tree compares `(p.left, q.left)` and `(p.right, q.right)`.',
      'Symmetric Tree is just Same Tree flipped: compare `(a.left, b.right)` and `(a.right, b.left)`.',
    ],
    pythonToolsUsed: ['and / or short-circuiting', 'simultaneous base checks', 'helper function inside method'],
    commonPitfalls: [
      'Returning `True` if values match without checking that both children are structurally equal.',
      'Checking `if not p or not q:` before `if not p and not q:` (wrong order!).',
      'Confusing edge-based height (empty = -1, leaf = 0) with node-based height (empty = 0, leaf = 1).',
    ],
    templateCode: `def is_mirror(a, b):
    if not a and not b:
        return True
    if not a or not b or a.val != b.val:
        return False
    return is_mirror(a.left, b.right) and is_mirror(a.right, b.left)`,
    templateCaption: 'Mirror comparison pattern powering both Same Tree and Symmetric Tree.',
    problemIds: ['height-of-tree', 'same-tree', 'symmetric-tree'],
    diagramType: 'tree-structure',
  },
  {
    id: 8,
    title: 'Binary Tree-IV',
    syllabusLabel: 'Session 8',
    domainId: 'trees',
    hours: 2,
    coreIdea:
      'Some tree answers pass right *through* a node instead of ending at the root, while side views capture the first or last node at every level.',
    mentalModel:
      'Standing on the left of the tree, you only see the first node glowing on each horizontal floor. Standing on the right, you see the last node on each floor.',
    keyTakeaways: [
      'Compute Diameter inside the Height recursion so you get O(n) instead of O(n²).',
      'Path Sum subtracts `node.val` from `target` as you walk down and checks only at leaf nodes.',
      'Left view records index `0` of each BFS level; right view records index `level_size - 1`.',
    ],
    pythonToolsUsed: ['nonlocal keyword', 'for _ in range(len(q))', 'leaf check not node.left and not node.right'],
    commonPitfalls: [
      'Checking `target == 0` at a `None` node instead of a true leaf (breaks single-child roots!).',
      'Recomputing height inside diameter at every node, turning O(n) into O(n²).',
      'Forgetting `nonlocal best` when updating a scalar variable from inside a nested Python function.',
    ],
    templateCode: `best = 0
def height(node):
    nonlocal best
    if not node:
        return 0
    lh = height(node.left)
    rh = height(node.right)
    best = max(best, lh + rh)   # path passing through node
    return 1 + max(lh, rh)      # height returned to parent`,
    templateCaption: 'Single-pass height recursion tracking global diameter via `nonlocal`.',
    problemIds: ['diameter-of-tree', 'path-sum', 'left-right-view'],
    diagramType: 'traversal-orders',
  },
  {
    id: 9,
    title: 'Binary Search Tree',
    syllabusLabel: 'Session 9',
    domainId: 'trees',
    hours: 2,
    coreIdea:
      'A BST adds one strict global rule: every node in the left subtree is smaller, and every node in the right subtree is larger—enabling O(h) search and insert.',
    mentalModel:
      'Think of every node as inheriting an allowed interval `(low, high)` from all its ancestors—not just its immediate parent.',
    keyTakeaways: [
      'Checking only `node.left.val < node.val < node.right.val` is WRONG—you must pass `(low, high)` bounds!',
      'Every step down a balanced BST cuts candidates roughly in half, like Binary Search.',
      'Inorder traversal of a valid BST produces a strictly increasing sequence.',
    ],
    pythonToolsUsed: ['float("-inf") / float("inf")', 'chained comparison low < val < high', 'default arguments'],
    commonPitfalls: [
      'Validating only parent-child pairs and missing a deep right-descendant violating an ancestor.',
      'Allowing duplicate values when strict inequality `<` is required.',
      'Assuming BST operations are always O(log n) when skewed input makes `h = n`.',
    ],
    templateCode: `def validate(node, low=float("-inf"), high=float("inf")):
    if not node:
        return True
    if not (low < node.val < high):
        return False
    return (validate(node.left, low, node.val) and
            validate(node.right, node.val, high))`,
    templateCaption: 'Ancestor-range propagation guaranteeing global BST validity.',
    problemIds: ['bst-implementation', 'validate-bst'],
    diagramType: 'bst-invariant',
  },
  {
    id: 10,
    title: 'Binary Search Tree-II',
    syllabusLabel: 'Session 10',
    domainId: 'trees',
    hours: 2,
    coreIdea:
      'The BST ordering rule lets you build height-balanced trees from sorted arrays, delete nodes while preserving order, and find the Lowest Common Ancestor without backtracking.',
    mentalModel:
      'For LCA in a BST, walk down from the root: the moment `p` and `q` split onto opposite sides (or one equals the current node), you have found their split point.',
    keyTakeaways: [
      'Sorted Array to BST picks the middle index as root so left and right halves stay balanced.',
      'Deleting a node with 2 children replaces its value with the inorder successor (smallest in right subtree), then deletes that successor.',
      'BST LCA runs in O(h) time and O(1) space iteratively.',
    ],
    pythonToolsUsed: ['divide-and-conquer recursion', 'returning modified subtree root', 'while loop descent'],
    commonPitfalls: [
      'Forgetting to assign `root.left = delete(root.left, key)` when deleting recursively.',
      'Using list slicing `nums[:mid]` inside recursion (adds O(n) copy overhead) instead of passing `(l, r)` indices.',
      'Returning `None` for two-child deletion instead of cleaning up the inorder successor node.',
    ],
    templateCode: `def lca_bst(root, p, q):
    curr = root
    while curr:
        if p < curr.val and q < curr.val:
            curr = curr.left
        elif p > curr.val and q > curr.val:
            curr = curr.right
        else:
            return curr`,
    templateCaption: 'O(1)-space iterative split-point descent for Lowest Common Ancestor.',
    problemIds: ['sorted-array-to-bst', 'delete-node-bst', 'lca-bst'],
    diagramType: 'bst-invariant',
  },
  {
    id: 11,
    title: 'HashMap Introduction',
    syllabusLabel: 'Session 11',
    domainId: 'hashmap-window',
    hours: 2,
    coreIdea:
      'A HashMap achieves O(1) average lookup by passing each key through a hash function that jumps directly to a bucket index inside an underlying array.',
    mentalModel:
      'Instead of searching every drawer in a cabinet, a hash function instantly computes the exact drawer number from the label name. When two keys share a drawer, a small linked list (chain) holds them together.',
    keyTakeaways: [
      'Core operations: `put(key, val)`, `get(key)`, `containsKey(key)`, and `keySet()`.',
      'Collisions are resolved via Separate Chaining (buckets hold lists/nodes) or Open Addressing.',
      'Rehashing doubles the bucket array when load factor (`size / capacity`) crosses ~0.75 to preserve O(1) speed.',
    ],
    pythonToolsUsed: ['built-in hash()', 'modulo % capacity', 'list of buckets [[] for _ in range(cap)]', 'dict methods'],
    commonPitfalls: [
      'Writing `[[]] * cap` in Python—that makes EVERY bucket point to the EXACT SAME list!',
      'Forgetting to update the existing key value inside `put` instead of appending a duplicate.',
      'Using unhashable types (like a Python `list` or `dict`) as dictionary keys.',
    ],
    templateCode: `class HashMap:
    def __init__(self, cap=8):
        self.cap = cap
        self.buckets = [[] for _ in range(cap)]

    def _idx(self, key):
        return hash(key) % self.cap`,
    templateCaption: 'Independent bucket allocation using a list comprehension—never `[[]] * cap`.',
    problemIds: ['hashmap-implementation'],
    diagramType: 'hash-buckets',
  },
  {
    id: 12,
    title: 'HashMap-II',
    syllabusLabel: 'Session 12',
    domainId: 'hashmap-window',
    hours: 2,
    coreIdea:
      'HashMaps turn "have I seen this before?" and "how many times did this appear?" into instant O(1) questions.',
    mentalModel:
      'As you scan each element once, keep a smart notebook (Python `dict`). Every lookup answers a question about the entire prefix you already passed.',
    keyTakeaways: [
      'In Two Sum, store `value -> index` and check if `target - value` is already in the map.',
      'Frequency counting uses `freq[ch] = freq.get(ch, 0) + 1` or `collections.Counter`.',
      'Missing Number can be solved via HashSet, Gauss sum `n*(n+1)//2`, or XOR.',
    ],
    pythonToolsUsed: ['dict.get(k, 0)', 'in operator (O(1) on dict/set)', 'Counter', 'max(d, key=d.get)'],
    commonPitfalls: [
      'Accessing `freq[key]` directly before initializing it—triggers `KeyError`!',
      'Checking `target - num` AFTER inserting `num` in Two Sum (can accidentally match itself).',
      'Forgetting that `in` on a `list` is O(n), while `in` on a `dict`/`set` is O(1).',
    ],
    templateCode: `freq = {}
for ch in s:
    freq[ch] = freq.get(ch, 0) + 1
best_char = max(freq, key=freq.get)`,
    templateCaption: 'Idiomatic Python frequency table pattern used across dozens of interview problems.',
    problemIds: ['two-sum-hashmap', 'highest-freq-char', 'missing-number'],
    diagramType: 'hash-buckets',
  },
  {
    id: 13,
    title: 'HashMap-III',
    syllabusLabel: 'Session 13',
    domainId: 'hashmap-window',
    hours: 2,
    coreIdea:
      'Sets and marker maps let you compare collections cleanly, spot structural duplicates, and flag matrix rows and columns in O(1) extra space.',
    mentalModel:
      'In Set Matrix Zeroes, treat the matrix’s own first row and first column as built-in sticky notes marking which lines must be wiped.',
    keyTakeaways: [
      'Python `set` intersection `set(a) & set(b)` finds unique common elements instantly.',
      'Valid Anagram verifies identical character counts—O(n) beats O(n log n) sorting.',
      'Set Matrix Zeroes marks row/column flags before zeroing so newly written zeros do not chain-react.',
    ],
    pythonToolsUsed: ['set()', 'list(s1 & s2)', 'range(rows)', 'boolean flags first_row_zero'],
    commonPitfalls: [
      'Zeroing matrix rows immediately during scanning, wiping out the entire matrix!',
      'Using `first_row` as markers without saving whether row 0 originally contained a zero.',
      'Assuming anagram comparison is case-insensitive or ignoring differing lengths.',
    ],
    templateCode: `if len(s) != len(t):
    return False
counts = {}
for c1, c2 in zip(s, t):
    counts[c1] = counts.get(c1, 0) + 1
    counts[c2] = counts.get(c2, 0) - 1
return all(v == 0 for v in counts.values())`,
    templateCaption: 'Single balance-dictionary check using `zip()` and `all()` for Valid Anagram.',
    problemIds: ['intersection-arrays', 'set-matrix-zeros', 'valid-anagram'],
    diagramType: 'hash-buckets',
  },
  {
    id: 14,
    title: 'HashMap / Sliding Window-I',
    syllabusLabel: 'Session 14',
    domainId: 'hashmap-window',
    hours: 2,
    coreIdea:
      'Combine instant lookup sets with a dynamic window `[left, right]` that expands to explore and shrinks whenever a constraint breaks.',
    mentalModel:
      'Think of a caterpillar gliding across a string: the head (`right`) always steps forward to eat a new character; whenever there is a duplicate inside, the tail (`left`) pulls forward until the belly is valid again.',
    keyTakeaways: [
      'Longest Consecutive Sequence only starts counting from `x` if `x - 1` is NOT in the set—guaranteeing O(n) total work!',
      'Sliding window jumps `left` directly past the previous occurrence of a duplicate character.',
      'Bulls and Cows separates exact matches (bulls) from remaining unmatched frequency overlaps (cows).',
    ],
    pythonToolsUsed: ['set(nums)', 'last_seen dict', 'max(left, last_seen[ch] + 1)', 'f-string formatting'],
    commonPitfalls: [
      'In Longest Substring, setting `left = last_seen[ch] + 1` instead of `max(left, ...)` lets `left` jump backward!',
      'Iterating `nums` instead of `num_set` in Longest Consecutive Sequence (causes TLE on many duplicates).',
      'Double-counting a bull as a cow in Bulls and Cows.',
    ],
    templateCode: `last = {}
left = best = 0
for right, ch in enumerate(s):
    if ch in last and last[ch] >= left:
        left = last[ch] + 1
    last[ch] = right
    best = max(best, right - left + 1)`,
    templateCaption: 'Variable-size sliding window keeping all characters strictly unique.',
    problemIds: ['longest-consecutive-seq', 'longest-substring-no-repeat', 'bulls-and-cows'],
    diagramType: 'sliding-window',
  },
  {
    id: 15,
    title: 'HashMap / Sliding Window-II',
    syllabusLabel: 'Session 15',
    domainId: 'hashmap-window',
    hours: 2,
    coreIdea:
      'When arrays contain negative numbers, sliding window shrinks break—so Prefix Sum + HashMap steps in to detect zero-sum segments in O(n).',
    mentalModel:
      'If your bank balance is `₹500` on Day 2 and `₹500` again on Day 7, the net change across Days 3–7 must be `0`!',
    keyTakeaways: [
      'Seed the prefix map with `{0: -1}` (for max length) or `{0: 1}` (for count) to catch subarrays starting at index 0.',
      'Largest zero-sum subarray keeps only the FIRST index where each prefix sum appeared.',
      'A subarray `arr[i..j]` has contiguous elements iff it has no duplicates and `max - min == j - i`.',
    ],
    pythonToolsUsed: ['prefix_sum accumulator', 'defaultdict(int)', 'set duplicate guard'],
    commonPitfalls: [
      'Overwriting `first_seen[prefix]` on repeat—you must keep the earliest index for maximum length!',
      'Forgetting the initial `{0: 1}` entry when counting zero-sum subarrays.',
      'Trying to use two-pointer sliding window on arrays containing negative numbers.',
    ],
    templateCode: `first_seen = {0: -1}
prefix = best = 0
for i, val in enumerate(arr):
    prefix += val
    if prefix in first_seen:
        best = max(best, i - first_seen[prefix])
    else:
        first_seen[prefix] = i`,
    templateCaption: 'Prefix-sum collision technique for finding zero-sum ranges in linear time.',
    problemIds: [
      'largest-subarray-zero-sum',
      'count-zero-sum-subarrays',
      'largest-contiguous-subarray',
    ],
    diagramType: 'hash-buckets',
  },
  {
    id: 16,
    title: 'Priority Queue',
    syllabusLabel: 'Session 16',
    domainId: 'heaps',
    hours: 2,
    coreIdea:
      'A Priority Queue always serves the most urgent item first. Underneath, a Binary Heap stores a complete binary tree inside a flat list with zero node pointers.',
    mentalModel:
      'Index math replaces pointers: for any node at index `i`, parent is `(i - 1) // 2`, left child is `2*i + 1`, right child is `2*i + 2`.',
    keyTakeaways: [
      'Insert appends at the end and sifts UP (`heapify_up`) in O(log n).',
      'Pop swaps root with last element, pops end, and sifts DOWN (`heapify_down`) in O(log n).',
      'Python’s `heapq` is a Min-Heap by default; negate values (`-x`) to simulate a Max-Heap.',
    ],
    pythonToolsUsed: ['import heapq', 'heappush / heappop', 'parent = (i - 1) // 2', 'negation trick -val'],
    commonPitfalls: [
      'Using `heapq` thinking it gives the maximum—it ALWAYS returns the minimum unless negated!',
      'Using `arr[0]` assumption after inserting without sifting up.',
      'Forgetting to check `left < n` / `right < n` boundaries inside `sift_down`.',
    ],
    templateCode: `import heapq
min_h = []
heapq.heappush(min_h, 5)
heapq.heappush(min_h, 2)
smallest = heapq.heappop(min_h)  # 2

# Max-heap via negation:
max_h = []
heapq.heappush(max_h, -5)
largest = -heapq.heappop(max_h)  # 5`,
    templateCaption: 'Python `heapq` quick pattern for both Min-Heap and Max-Heap.',
    problemIds: ['pq-implementation', 'min-max-heap'],
    diagramType: 'heap-array',
  },
  {
    id: 17,
    title: 'Priority Queue-II',
    syllabusLabel: 'Session 17',
    domainId: 'heaps',
    hours: 2,
    coreIdea:
      'Heaps sort an array in-place in guaranteed O(n log n) with O(1) space, and find Kth extremes in O(n log k) without sorting everything.',
    mentalModel:
      'To guard the TOP `k` largest numbers, keep a Min-Heap of size `k`. Think of a VIP club with `k` seats—whenever someone arrives, kick out the smallest person sitting inside!',
    keyTakeaways: [
      'Building a heap bottom-up from `(n // 2) - 1` down to `0` takes O(n), not O(n log n).',
      'In-place Heap Sort repeatedly swaps max root `arr[0]` with the end of the unsorted region.',
      'Kth Largest uses a size-`k` **Min**-Heap; Kth Smallest uses a size-`k` **Max**-Heap.',
    ],
    pythonToolsUsed: ['heapq.heappushpop()', 'range(n // 2 - 1, -1, -1)', 'in-place list mutation'],
    commonPitfalls: [
      'Using a Max-Heap for Kth Largest when a size-`k` Min-Heap is smaller and faster.',
      'Forgetting to pass the shrinking heap size `end` to `sift_down` during Heap Sort.',
      'Thinking `heapq.heapify()` sorts the entire list—it only satisfies the heap property!',
    ],
    templateCode: `import heapq
def kth_largest(nums, k):
    heap = []
    for num in nums:
        if len(heap) < k:
            heapq.heappush(heap, num)
        elif num > heap[0]:
            heapq.heappushpop(heap, num)
    return heap[0]`,
    templateCaption: 'Size-k Min-Heap keeping only the top `k` largest values seen so far.',
    problemIds: ['inplace-heap-sort', 'kth-largest', 'kth-smallest'],
    diagramType: 'heap-array',
  },
  {
    id: 18,
    title: 'Priority Queue-III',
    syllabusLabel: 'Session 18',
    domainId: 'heaps',
    hours: 2,
    coreIdea:
      'Verify heap properties in O(n), rank frequencies with tuple heaps, and track rolling window extremes with monotonic structures or lazy-deletion heaps.',
    mentalModel:
      'For Sliding Window Maximum, a monotonic deque keeps only contenders in decreasing order—any smaller older element is useless because the new bigger one will outlast it!',
    keyTakeaways: [
      'Check Max Heap only needs to verify internal nodes `0..(n - 2) // 2` against their valid children.',
      'Top K Frequent Elements pairs `Counter` counts with a Min-Heap of `(freq, num)` tuples (or bucket sort in O(n)).',
      'Sliding Window Maximum runs in O(n) with a decreasing `deque` of indices, or O(n log n) with a lazy-deletion max heap.',
    ],
    pythonToolsUsed: ['Counter(nums)', 'tuple ordering (freq, val)', 'deque storing indices', 'while dq and ...'],
    commonPitfalls: [
      'Storing values instead of indices in the Sliding Window Maximum deque (then you cannot tell when an element expires!).',
      'Comparing `nums[i]` before checking `dq` is non-empty.',
      'Assuming `heapq` compares the second element only if counts tie—yes, tuples compare left-to-right!',
    ],
    templateCode: `from collections import deque
dq = deque()  # indices in decreasing order of nums[idx]
out = []
for i, val in enumerate(nums):
    while dq and dq[0] <= i - k:
        dq.popleft()
    while dq and nums[dq[-1]] <= val:
        dq.pop()
    dq.append(i)
    if i >= k - 1:
        out.append(nums[dq[0]])`,
    templateCaption: 'O(n) monotonic deque delivering the maximum of every sliding window.',
    problemIds: ['check-max-heap', 'top-k-frequent', 'sliding-window-max'],
    diagramType: 'heap-array',
  },
  {
    id: 19,
    title: 'Sum up Binary Tree & BST',
    syllabusLabel: 'Session 19',
    domainId: 'trees',
    hours: 2,
    coreIdea:
      'Capstone synthesis of tree geometry: combine leaf detection with vertical column coordinates (`hd` = horizontal distance) to look down from above or up from below.',
    mentalModel:
      'Assign root column `hd = 0`. Going left shifts to `hd - 1`; going right shifts to `hd + 1`. Top View picks the FIRST node reaching each column in BFS order; Bottom View keeps the LAST node!',
    keyTakeaways: [
      'A node is a leaf iff `not node.left and not node.right`.',
      'BFS (level order) ensures Top View always records the shallowest node at every `hd`.',
      'Sorting dictionary keys (`sorted(hd_map.keys())`) prints views cleanly from leftmost column to rightmost column.',
    ],
    pythonToolsUsed: ['deque([(root, 0)])', 'tuple unpacking node, hd = q.popleft()', 'sorted(dict.keys())'],
    commonPitfalls: [
      'Using DFS without depth tracking for Top View—a deeper node visited earlier can wrongly overwrite a shallower node!',
      'Returning `root.val` in Sum of Left Leaves when the tree has only one node (a root is not a *left* leaf).',
      'Forgetting to pass `hd` sorted order at the end.',
    ],
    templateCode: `q = deque([(root, 0)])
hd_map = {}
while q:
    node, hd = q.popleft()
    if hd not in hd_map:        # remove this 'if' for Bottom View!
        hd_map[hd] = node.val
    if node.left:
        q.append((node.left, hd - 1))
    if node.right:
        q.append((node.right, hd + 1))
return [hd_map[k] for k in sorted(hd_map)]`,
    templateCaption: 'One single `if` toggle turns Top View into Bottom View.',
    problemIds: ['sum-of-leaves', 'top-view-tree', 'bottom-view-tree'],
    diagramType: 'traversal-orders',
  },
  {
    id: 20,
    title: 'Sum up HashMap / Sliding Window',
    syllabusLabel: 'Session 20',
    domainId: 'hashmap-window',
    hours: 2,
    coreIdea:
      'Final synthesis of fixed-size frequency windows and two-way bijection maps—two patterns that appear constantly in FAANG and product-company coding rounds.',
    mentalModel:
      'For Isomorphic Strings, imagine a secret cipher: every letter in `s` must lock onto exactly one partner in `t`, and no two different letters may share the same partner.',
    keyTakeaways: [
      'Find All Anagrams maintains a fixed window of size `len(p)` and compares frequency maps in O(1) per slide using a `matches` counter or 26-slot array.',
      'Isomorphic Strings requires BOTH directions (`s -> t` and `t -> s`) to catch many-to-one collisions like `"ab"` vs `"aa"`.',
      'A single loop `zip(s, t)` handles both mappings cleanly.',
    ],
    pythonToolsUsed: ['ord(c) - ord("a")', 'fixed-size list [0] * 26', 'list equality in Python', 'two dicts'],
    commonPitfalls: [
      'Checking only `s -> t` mapping for Isomorphic Strings (fails `"ab"` and `"aa"`!).',
      'Re-sorting every substring window inside Find All Anagrams (slow O(n * m log m)).',
      'Forgetting to decrement the outgoing left character when sliding a fixed-size window.',
    ],
    templateCode: `s_to_t, t_to_s = {}, {}
for c1, c2 in zip(s, t):
    if s_to_t.get(c1, c2) != c2 or t_to_s.get(c2, c1) != c1:
        return False
    s_to_t[c1] = c2
    t_to_s[c2] = c1
return True`,
    templateCaption: 'Compact two-way bijection check for Isomorphic Strings.',
    problemIds: ['find-all-anagrams', 'isomorphic-strings'],
    diagramType: 'sliding-window',
  },
];

export const REFERENCE_BOOKS: ReferenceBook[] = [
  {
    title: 'Introduction to Algorithms (CLRS)',
    authors: 'Cormen, Leiserson, Rivest, and Stein',
    shortTag: 'Theory & Proofs',
    focus: 'Deep asymptotic analysis, loop invariants, binary search trees, hashing theory, and binary heap proofs.',
    mappedSessions: 'Sessions 3–4, 9–11, 16–17',
    howToRead: 'Read the Heap (Ch. 6), Hash Tables (Ch. 11), and BST (Ch. 12) chapters alongside our visualizers when you want formal correctness proofs.',
  },
  {
    title: 'Cracking the Coding Interview',
    authors: 'Gayle Laakmann McDowell',
    shortTag: 'Interview Readiness',
    focus: 'Pattern recognition, clean communication, handling edge cases, and thinking aloud under time pressure.',
    mappedSessions: 'Sessions 1–2, 5–8, 12–15, 20',
    howToRead: 'After finishing each problem here, try answering the Related Questions tab out loud before revealing the hint.',
  },
  {
    title: 'Elements of Programming Interviews',
    authors: 'Adnan Aziz, Tsung-Hsien Lee, and Amit Prakash',
    shortTag: 'Competitive Drills',
    focus: 'Tighter edge cases, space-optimal tricks (like Dutch National Flag, Morris-style thinking, and Heap drills).',
    mappedSessions: 'Sessions 1–4, 6, 10, 14–19',
    howToRead: 'Focus on the variant problems listed at the end of each chapter to build transfer skill across unseen twists.',
  },
];

export const getSessionById = (id: number) => SESSIONS.find((s) => s.id === id);
export const getDomainById = (id: string) => DOMAINS.find((d) => d.id === id);
export const TOTAL_HOURS = SESSIONS.reduce((acc, s) => acc + s.hours, 0);
