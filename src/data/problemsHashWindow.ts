import type { Problem } from '../types';

export const PROBLEMS_HASH_WINDOW: Problem[] = [
  // ================= SESSION 11: HashMap Introduction =================
  {
    id: 'hashmap-implementation',
    sessionId: 11,
    domainId: 'hashmap-window',
    title: 'HashMap Implementation (Chaining)',
    difficulty: 'Medium',
    pattern: 'Bucket Array + Separate Chaining + Rehash',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Design a HashMap from scratch supporting put(key, val), get(key), containsKey(key), and keySet() with collision handling and automatic resizing.',
    exampleInput: 'put("gojo", 100), put("geto", 80), put("yuji", 75), get("gojo")',
    exampleOutput: '100 | keySet: ["gojo", "geto", "yuji"]',
    intuition:
      'Turn any key into an array slot via `hash(key) % capacity`. If two keys land on the same slot (a collision), store both inside that bucket’s tiny list (Separate Chaining). Double capacity whenever load factor `size / capacity > 0.75`!',
    bruteForce: { approach: 'Store (key, val) pairs in one flat list and scan linearly.', time: 'O(n) per op', space: 'O(n)' },
    optimal: {
      approach: 'Bucket array using independent lists + dynamic rehashing.',
      time: 'O(1) average per op',
      space: 'O(n)',
      steps: [
        'Create independent empty buckets via `[[] for _ in range(cap)]`.',
        'Hash key to bucket index `hash(key) % cap`.',
        'In put: update existing pair if found, else append `(key, val)` and rehash if load > 0.75.',
        'In get / containsKey: scan only that single bucket chain.',
      ],
    },
    pythonCode: `class MyHashMap:
    def __init__(self, cap=8):
        self.cap = cap
        self.size = 0
        self.buckets = [[] for _ in range(cap)]

    def _idx(self, key):
        return hash(key) % self.cap

    def put(self, key, val):
        bucket = self.buckets[self._idx(key)]
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, val)
                return
        bucket.append((key, val))
        self.size += 1

    def get(self, key, default=None):
        for k, v in self.buckets[self._idx(key)]:
            if k == key:
                return v
        return default

    def contains_key(self, key):
        return any(k == key for k, _ in self.buckets[self._idx(key)])

    def key_set(self):
        return [k for b in self.buckets for k, _ in b]`,
    lineNotes: [
      { line: 5, explanation: 'MUST use a list comprehension so every bucket is its OWN distinct list! Writing `[[]] * cap` shares the exact same list everywhere!', pythonConcept: 'Independent buckets' },
      { line: 8, explanation: 'Built-in hash() turns strings/ints/tuples into integers; `% self.cap` wraps it into [0..cap-1].', pythonConcept: 'hash() + modulo %' },
      { line: 12, explanation: 'Unpacks index i AND the tuple `(k, _)` right inside the loop header!', pythonConcept: 'Nested unpacking' },
      { line: 26, explanation: 'Generator inside `any()` stops immediately upon finding a match—super clean and fast.', pythonConcept: 'any()' },
      { line: 29, explanation: 'Nested list comprehension flattens every bucket into one list of all keys.', pythonConcept: 'Nested comprehension' },
    ],
    pythonConceptsUsed: [
      {
        term: 'List Comprehension vs * Multiplication',
        syntax: '[[] for _ in range(cap)]',
        whyUsed: 'Creates `cap` SEPARATE empty lists instead of `cap` references to one single shared list.',
        beginnerAnalogy: 'Giving 8 students 8 separate notebooks instead of making them all write inside 1 notebook.',
      },
      {
        term: 'any() built-in',
        syntax: 'any(k == key for k, _ in bucket)',
        whyUsed: 'Returns True as soon as the very first matching key is seen.',
        beginnerAnalogy: 'Walking away the second you spot your friend in a room.',
      },
    ],
    edgeCases: [
      'Overwriting an existing key must NOT increment `self.size`!',
      'Using mutable lists as keys raises TypeError (unhashable).',
    ],
    relatedQuestions: [
      {
        question: 'What is the difference between Separate Chaining and Linear Probing?',
        difficulty: 'Medium',
        hint: 'Where does a colliding key go?',
        answerOutline: 'Chaining attaches a linked list/array at the same slot; Linear Probing scans forward to the next empty slot directly in the array (better cache locality, needs tombstones on delete).',
      },
      {
        question: 'Why are Python `list` and `dict` unhashable as dict keys, while `tuple` is hashable?',
        difficulty: 'Easy',
        hint: 'What happens if a key mutates after being inserted?',
        answerOutline: 'If a mutable key changes, its hash changes and it becomes lost in the wrong bucket! Only immutable objects (str, int, tuple of immutables) can be safely hashed.',
      },
    ],
    quickCheck: {
      prompt: 'What bug happens if you initialize buckets with `self.buckets = [[]] * 8`?',
      options: [
        'SyntaxError',
        'Every bucket references the exact same list, so putting into bucket 0 also appears in buckets 1..7!',
        'Only works for integer keys',
        'Cannot be resized',
      ],
      correctIndex: 1,
      explanation: 'List multiplication copies the reference, not the underlying list object.',
    },
  },

  // ================= SESSION 12: HashMap-II =================
  {
    id: 'two-sum-hashmap',
    sessionId: 12,
    domainId: 'hashmap-window',
    title: 'Two Sum (HashMap Pattern)',
    difficulty: 'Easy',
    pattern: 'Complement HashMap',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Solve Two Sum specifically focusing on the HashMap mental model: store value -> index in one pass to detect target - val instantly.',
    exampleInput: 'nums = [3, 8, 12, 4, 15], target = 16',
    exampleOutput: '[2, 3] (12 + 4 = 16)',
    intuition:
      'Think of your HashMap as memory of every number you already met. Each step checks `target - val` in O(1)—no sorting required, original indices preserved!',
    bruteForce: { approach: 'Double nested loop checking every pair.', time: 'O(n²)', space: 'O(1)' },
    optimal: {
      approach: 'Single pass recording seen[num] = index.',
      time: 'O(n)',
      space: 'O(n)',
      steps: [
        'Initialize seen = {}.',
        'For i, x in enumerate(nums): check if (target - x) in seen.',
        'If yes return [seen[target - x], i]; else store seen[x] = i.',
      ],
    },
    pythonCode: `def two_sum_map(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        comp = target - x
        if comp in seen:
            return [seen[comp], i]
        seen[x] = i
    return []`,
    lineNotes: [
      { line: 2, explanation: 'Dictionary stores key = number value, value = its original array index.', pythonConcept: 'Key/Value design' },
      { line: 5, explanation: 'O(1) average lookup replaces the entire inner for-loop!', pythonConcept: 'Hash lookup' },
      { line: 7, explanation: 'Even duplicate numbers work cleanly because we check before overwriting.', pythonConcept: 'Insert after check' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Choosing What Becomes the KEY',
        syntax: 'seen[x] = i',
        whyUsed: 'Ask yourself "what do I want to search for fast?" Here we search by value (`target - x`), so value MUST be the key.',
        beginnerAnalogy: 'Index a dictionary by the word you look up, not by page number.',
      },
    ],
    edgeCases: ['Multiple occurrences of target / 2.', 'Negative targets and values.'],
    relatedQuestions: [
      {
        question: 'How would you COUNT all pairs summing to target (including duplicates)?',
        difficulty: 'Medium',
        hint: 'Store frequency instead of index!',
        answerOutline: 'Keep `freq = defaultdict(int)`, add `freq[target - x]` to count BEFORE doing `freq[x] += 1`.',
      },
    ],
    quickCheck: {
      prompt: 'When storing info for Two Sum in a HashMap, what should be the KEY and what should be the VALUE?',
      options: ['Key = index, Value = number', 'Key = number, Value = index', 'Key = target, Value = pair', 'Key = sum, Value = count'],
      correctIndex: 1,
      explanation: 'We search for a complement NUMBER fast, so the number must be the key.',
    },
  },
  {
    id: 'highest-freq-char',
    sessionId: 12,
    domainId: 'hashmap-window',
    title: 'Highest Frequency Character',
    difficulty: 'Easy',
    pattern: 'Frequency Table',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given a non-empty string s, return the character that appears most frequently (and its count).',
    exampleInput: 's = "abracadabra"',
    exampleOutput: '"a" (count = 5)',
    intuition:
      'Count every character in one pass with a dictionary, then pick the key with the highest stored count.',
    bruteForce: { approach: 'Call s.count(c) inside a loop over every character.', time: 'O(n²)', space: 'O(1)' },
    optimal: {
      approach: 'Single-pass dictionary frequency map + max(freq, key=freq.get).',
      time: 'O(n)',
      space: 'O(k) distinct characters',
      steps: [
        'Loop through each char in s.',
        'Update freq[ch] = freq.get(ch, 0) + 1.',
        'Pick best = max(freq, key=freq.get).',
      ],
    },
    pythonCode: `def highest_freq_char(s):
    if not s:
        return None
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    return max(freq, key=freq.get)`,
    lineNotes: [
      { line: 6, explanation: '`freq.get(ch, 0)` safely returns 0 if `ch` is new instead of crashing with KeyError!', pythonConcept: 'dict.get(k, default)' },
      { line: 7, explanation: 'Asks `max()` to rank dictionary keys by their VALUE (`freq.get`) instead of alphabetical order!', pythonConcept: 'max(d, key=d.get)' },
    ],
    pythonConceptsUsed: [
      {
        term: 'dict.get(key, default)',
        syntax: 'freq[ch] = freq.get(ch, 0) + 1',
        whyUsed: 'The single most useful line for Python DSA frequency maps—zero KeyErrors ever.',
        beginnerAnalogy: 'Opening a jar labeled `ch` if it exists, or grabbing a fresh empty jar starting at 0.',
      },
      {
        term: 'max() with key=',
        syntax: 'max(freq, key=freq.get)',
        whyUsed: 'Finds the winning character by looking up each character’s frequency score.',
        beginnerAnalogy: 'Picking the player with the highest points instead of the one whose name starts with Z.',
      },
    ],
    edgeCases: ['Empty string returns None.', 'Ties return the first character reaching the max count in insertion order.'],
    relatedQuestions: [
      {
        question: 'How would you find the FIRST non-repeating character in a string?',
        difficulty: 'Easy',
        hint: 'Build frequency map first, then loop `s` a second time returning the first `ch` with `freq[ch] == 1`.',
        answerOutline: 'Two clean O(n) passes with O(k) space.',
      },
    ],
    quickCheck: {
      prompt: 'What does `freq.get("z", 0)` return when `"z"` is NOT inside `freq`?',
      options: ['Raises KeyError', 'None', '0', 'False'],
      correctIndex: 2,
      explanation: 'The second argument to `.get()` provides the fallback default when the key is absent.',
    },
  },
  {
    id: 'missing-number',
    sessionId: 12,
    domainId: 'hashmap-window',
    title: 'Missing Number',
    difficulty: 'Easy',
    pattern: 'HashSet / Gauss Formula / XOR',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given an array containing n distinct numbers in the range [0, n], return the single number missing from the array.',
    exampleInput: 'nums = [3, 0, 1]',
    exampleOutput: '2',
    intuition:
      'The complete range `0..n` adds up to `n * (n + 1) // 2`. Subtract the actual sum of `nums`—what’s left is the exact missing number! (Or use a HashSet to check each number from 0..n in O(1).)',
    bruteForce: { approach: 'Sort nums and look for gap.', time: 'O(n log n)', space: 'O(1)' },
    optimal: {
      approach: 'Gauss Sum Formula (O(n) time, O(1) space) or HashSet membership check.',
      time: 'O(n)',
      space: 'O(1)',
      steps: [
        'Set n = len(nums).',
        'Compute expected = n * (n + 1) // 2.',
        'Return expected - sum(nums).',
      ],
    },
    pythonCode: `def missing_number(nums):
    n = len(nums)
    expected = n * (n + 1) // 2
    return expected - sum(nums)

# Alternative HashSet version:
def missing_number_set(nums):
    seen = set(nums)
    for x in range(len(nums) + 1):
        if x not in seen:
            return x`,
    lineNotes: [
      { line: 3, explanation: 'Gauss formula computes sum of 0 + 1 + ... + n instantly in O(1)!', pythonConcept: 'Math formula + //' },
      { line: 8, explanation: 'Converting nums to a `set` enables O(1) membership tests with `not in`.', pythonConcept: 'set()' },
    ],
    pythonConceptsUsed: [
      {
        term: 'sum() and set()',
        syntax: 'seen = set(nums)',
        whyUsed: 'Demonstrates the classic trade-off: HashSet uses O(n) memory for clarity; Math/XOR uses O(1) memory.',
        beginnerAnalogy: 'Weighing the box instead of reading every roll-call name on a checklist.',
      },
    ],
    edgeCases: ['Missing 0: [1, 2, 3] -> 0.', 'Missing n: [0, 1, 2] -> 3.'],
    relatedQuestions: [
      {
        question: 'How does the XOR solution avoid integer overflow in C++/Java?',
        difficulty: 'Easy',
        hint: 'Remember `x ^ x == 0` and `x ^ 0 == x`.',
        answerOutline: 'XOR all indices `0..n` together with all elements of `nums`—every present number cancels itself out, leaving only the missing one!',
      },
    ],
    quickCheck: {
      prompt: 'For nums = [0, 1, 3, 4], what is `expected = n * (n + 1) // 2`?',
      options: ['6', '8', '10', '12'],
      correctIndex: 2,
      explanation: 'n = 4, so 4 * 5 // 2 = 10. Subtracting sum(nums) = 8 gives missing number 2.',
    },
  },

  // ================= SESSION 13: HashMap-III =================
  {
    id: 'intersection-arrays',
    sessionId: 13,
    domainId: 'hashmap-window',
    title: 'Intersection of Two Arrays',
    difficulty: 'Easy',
    pattern: 'HashSet Intersection',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given two integer arrays nums1 and nums2, return a list of their unique common elements.',
    exampleInput: 'nums1 = [4, 9, 5], nums2 = [9, 4, 9, 8, 4]',
    exampleOutput: '[4, 9]',
    intuition:
      'Convert both arrays to HashSets so duplicates vanish and membership drops to O(1)—then take their mathematical intersection `set1 & set2`!',
    bruteForce: { approach: 'Loop nums1 checking `if x in nums2` (O(n*m)).', time: 'O(n * m)', space: 'O(n)' },
    optimal: {
      approach: 'Python set intersection in linear time.',
      time: 'O(n + m)',
      space: 'O(n + m)',
      steps: [
        'Build set1 = set(nums1) and set2 = set(nums2).',
        'Intersect with set1 & set2.',
        'Convert result back to a list.',
      ],
    },
    pythonCode: `def intersection(nums1, nums2):
    set1 = set(nums1)
    set2 = set(nums2)
    return list(set1 & set2)`,
    lineNotes: [
      { line: 2, explanation: 'Removes duplicates automatically and enables O(1) lookups.', pythonConcept: 'set()' },
      { line: 4, explanation: 'The `&` operator computes mathematical set intersection cleanly in one expression!', pythonConcept: 'Set & operator' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Set Operators (&, |, -)',
        syntax: 'set1 & set2',
        whyUsed: 'Concise readable syntax for intersection (`&`), union (`|`), and difference (`-`).',
        beginnerAnalogy: 'Finding the overlapping center lens of a Venn diagram.',
      },
    ],
    edgeCases: ['No common elements -> returns [].', 'Duplicate elements appear only once in output.'],
    relatedQuestions: [
      {
        question: 'What if you MUST keep duplicate frequency (Intersection II: [2, 2] & [2, 2, 2] -> [2, 2])?',
        difficulty: 'Easy',
        hint: 'Use `Counter` and decrement counts as you match!',
        answerOutline: 'Build `Counter(nums1)`; for each x in nums2, if count[x] > 0 append x and decrement `count[x] -= 1`.',
      },
    ],
    quickCheck: {
      prompt: 'What does `list({1, 2, 2, 3} & {2, 3, 4})` return?',
      options: ['[1, 2, 3, 4]', '[2, 2, 3]', '[2, 3]', '[1, 4]'],
      correctIndex: 2,
      explanation: 'Sets remove duplicates and `&` keeps only elements present in BOTH sets.',
    },
  },
  {
    id: 'set-matrix-zeros',
    sessionId: 13,
    domainId: 'hashmap-window',
    title: 'Set Matrix Zeroes',
    difficulty: 'Medium',
    pattern: 'In-Place Row/Column Marker Flags',
    visualizerKind: 'array',
    problemStatement:
      'Given an m × n matrix, if any element is 0, set its entire row and entire column to 0 in-place.',
    exampleInput: '[[1, 1, 1], [1, 0, 1], [1, 1, 1]]',
    exampleOutput: '[[1, 0, 1], [0, 0, 0], [1, 0, 1]]',
    intuition:
      'First record WHICH rows and columns contain a zero (using two sets OR—even better—the matrix’s own first row and first column as O(1) markers!). Only AFTER scanning everything do you wipe marked cells to zero.',
    bruteForce: { approach: 'Zero rows immediately while scanning (BUG: triggers chain reaction!) or copy entire matrix.', time: 'O(m * n)', space: 'O(m * n)' },
    optimal: {
      approach: 'Save first_row / first_col booleans, use row 0 and col 0 as marker arrays, zero inner cells, then borders.',
      time: 'O(m * n)',
      space: 'O(1)',
      steps: [
        'Check if row 0 or col 0 originally contain any 0.',
        'For every inner cell (r, c) == 0, set matrix[r][0] = 0 and matrix[0][c] = 0.',
        'Zero any inner cell whose row marker or col marker is 0.',
        'Finally zero row 0 / col 0 if their saved flags were True.',
      ],
    },
    pythonCode: `def set_zeroes(matrix):
    rows, cols = len(matrix), len(matrix[0])
    zero_rows, zero_cols = set(), set()

    for r in range(rows):
        for c in range(cols):
            if matrix[r][c] == 0:
                zero_rows.add(r)
                zero_cols.add(c)

    for r in range(rows):
        for c in range(cols):
            if r in zero_rows or c in zero_cols:
                matrix[r][c] = 0
    return matrix`,
    lineNotes: [
      { line: 2, explanation: 'Unpacks matrix dimensions cleanly: `rows` = height, `cols` = width.', pythonConcept: '2D list dims' },
      { line: 3, explanation: 'Two O(m+n) sets cleanly separate the "Mark" phase from the "Zero" phase so zeros never chain-react!', pythonConcept: 'Two-phase marking' },
      { line: 13, explanation: 'O(1) set checks decide whether cell `(r, c)` should become zero.', pythonConcept: 'set membership' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Two-Phase Mark & Mutate',
        syntax: 'zero_rows.add(r); zero_cols.add(c)',
        whyUsed: 'Recording all target coordinates first guarantees newly written zeros never falsely trigger more wipes.',
        beginnerAnalogy: 'Putting sticky notes on walls to repaint before opening the paint bucket.',
      },
    ],
    edgeCases: ['Matrix with multiple zeros.', 'Zero inside row 0 or col 0 (especially with the O(1) border-marker optimization).'],
    relatedQuestions: [
      {
        question: 'How do you shrink space from O(m + n) down to strictly O(1)?',
        difficulty: 'Medium',
        hint: 'Store row markers inside column 0 and column markers inside row 0!',
        answerOutline: 'First save `first_row_zero` and `first_col_zero` booleans, then reuse `matrix[r][0]` and `matrix[0][c]` instead of the two sets.',
      },
    ],
    quickCheck: {
      prompt: 'What happens if you overwrite rows and columns with 0 immediately while scanning?',
      options: [
        'Uses less space',
        'Newly written zeros trigger more zeros until the entire matrix becomes all zeros',
        'Only works for square matrices',
        'Nothing changes',
      ],
      correctIndex: 1,
      explanation: 'Later loop steps cannot distinguish original zeros from newly written zeros.',
    },
  },
  {
    id: 'valid-anagram',
    sessionId: 13,
    domainId: 'hashmap-window',
    title: 'Valid Anagram',
    difficulty: 'Easy',
    pattern: 'Balance Frequency Map',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given two strings s and t, return True if t is an anagram of s (same exact characters with same exact frequencies).',
    exampleInput: 's = "anagram", t = "nagaram"',
    exampleOutput: 'True',
    intuition:
      'Add +1 for every letter in `s` and subtract -1 for every letter in `t`. If both strings are anagrams, every single letter cancels cleanly back down to zero!',
    bruteForce: { approach: 'Compare `sorted(s) == sorted(t)`.', time: 'O(n log n)', space: 'O(n)' },
    optimal: {
      approach: 'Single balance dictionary using zip(s, t) and all().',
      time: 'O(n)',
      space: 'O(1) bounded alphabet / O(k)',
      steps: [
        'If len(s) != len(t), return False immediately.',
        'For c1, c2 in zip(s, t): increment count[c1] and decrement count[c2].',
        'Return True iff every count value equals 0.',
      ],
    },
    pythonCode: `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for c1, c2 in zip(s, t):
        count[c1] = count.get(c1, 0) + 1
        count[c2] = count.get(c2, 0) - 1
    return all(v == 0 for v in count.values())`,
    lineNotes: [
      { line: 2, explanation: 'Fast exit: strings of different lengths can never be anagrams.', pythonConcept: 'Guard clause' },
      { line: 5, explanation: '`zip(s, t)` walks both strings in lockstep, handing you one character from each string per iteration!', pythonConcept: 'zip()' },
      { line: 8, explanation: 'Checks that every single character frequency balanced back down to 0.', pythonConcept: 'all() + .values()' },
    ],
    pythonConceptsUsed: [
      {
        term: 'zip(s, t)',
        syntax: 'for c1, c2 in zip(s, t):',
        whyUsed: 'Cleanly loops over two sequences simultaneously without manual index `i` bookkeeping.',
        beginnerAnalogy: 'Zipping a jacket together—pairing tooth #1 with tooth #1, tooth #2 with tooth #2.',
      },
    ],
    edgeCases: ['Different lengths.', 'Unicode characters (dict works seamlessly, unlike fixed 26-array!).'],
    relatedQuestions: [
      {
        question: 'How would you solve Group Anagrams (grouping a list of words into anagram clusters)?',
        difficulty: 'Medium',
        hint: 'Use `tuple(count_26)` or `"".join(sorted(word))` as the HashMap key!',
        answerOutline: 'Group words in a `defaultdict(list)` keyed by character count tuple (O(n * k) without sorting!).',
      },
    ],
    quickCheck: {
      prompt: 'Why is a `dict` sometimes better than `[0] * 26` for Valid Anagram?',
      options: ['Dict uses less memory always', 'Dict handles Unicode, spaces, uppercase, and digits without crashing', 'Dict sorts automatically', 'Array cannot store negative numbers'],
      correctIndex: 1,
      explanation: 'A 26-slot array assumes strictly lowercase ASCII `a..z`, whereas a dict supports any hashable character.',
    },
  },

  // ================= SESSION 14: HashMap / Sliding Window-I =================
  {
    id: 'longest-consecutive-seq',
    sessionId: 14,
    domainId: 'hashmap-window',
    title: 'Longest Consecutive Sequence',
    difficulty: 'Medium',
    pattern: 'HashSet Sequence-Start Trick',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given an unsorted array of integers nums, find the length of the longest sequence of consecutive integers in O(n) time.',
    exampleInput: 'nums = [100, 4, 200, 1, 3, 2]',
    exampleOutput: '4 (sequence 1, 2, 3, 4)',
    intuition:
      'Drop all numbers into a HashSet. Only start counting a streak from `x` if **`x - 1` is NOT in the set**! That guarantees you never recount the middle of a streak—every element is visited at most twice total (O(n))!',
    bruteForce: { approach: 'Sort nums and count adjacent runs.', time: 'O(n log n)', space: 'O(1)' },
    optimal: {
      approach: 'Iterate unique numbers in num_set; expand upward only from true streak starters.',
      time: 'O(n)',
      space: 'O(n)',
      steps: [
        'Build num_set = set(nums).',
        'For x in num_set: skip if (x - 1) in num_set.',
        'Otherwise count length while (x + length) in num_set.',
        'Track maximum length.',
      ],
    },
    pythonCode: `def longest_consecutive(nums):
    num_set = set(nums)
    best = 0
    for x in num_set:
        if x - 1 not in num_set:
            length = 1
            while x + length in num_set:
                length += 1
            best = max(best, length)
    return best`,
    lineNotes: [
      { line: 4, explanation: 'Iterates `num_set` (NOT `nums`) so duplicate starter numbers don’t cause repeated O(n) scans!', pythonConcept: 'Iterate set' },
      { line: 5, explanation: 'THE genius line: guarantees we only begin counting at the absolute start of each sequence.', pythonConcept: 'Start-only guard' },
      { line: 7, explanation: 'Each number across the entire array is touched inside this while loop AT MOST once overall!', pythonConcept: 'Amortized O(n)' },
    ],
    pythonConceptsUsed: [
      {
        term: 'O(1) Set Membership',
        syntax: 'if x - 1 not in num_set:',
        whyUsed: 'Turns "is this the start of a consecutive run?" into an instant constant-time question.',
        beginnerAnalogy: 'Only joining the front of a train instead of counting cars from the middle.',
      },
    ],
    edgeCases: ['Empty array returns 0.', 'Lots of duplicates [1, 1, 1, 2, 3].', 'Negative consecutive numbers [-2, -1, 0, 1].'],
    relatedQuestions: [
      {
        question: 'Why is the time complexity O(n) despite having a while loop inside a for loop?',
        difficulty: 'Medium',
        hint: 'Ask how many times the inner while loop executes across ALL iterations combined.',
        answerOutline: 'Only true sequence starters enter the while loop, so every element in `num_set` is checked at most once inside the while -> O(n) total!',
      },
    ],
    quickCheck: {
      prompt: 'For num_set = {100, 4, 200, 1, 3, 2}, which numbers pass `x - 1 not in num_set`?',
      options: ['1, 2, 3, 4', '1, 100, 200', '4, 100, 200', 'All 6 numbers'],
      correctIndex: 1,
      explanation: '0, 99, and 199 are absent, so only 1, 100, and 200 are true streak starters!',
    },
  },
  {
    id: 'longest-substring-no-repeat',
    sessionId: 14,
    domainId: 'hashmap-window',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    pattern: 'Variable Sliding Window + Last-Seen Map',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given a string s, find the length of the longest contiguous substring containing NO repeating characters.',
    exampleInput: 's = "abcabcbb"',
    exampleOutput: '3 ("abc")',
    intuition:
      'Glide a window `[left, right]` across the string. Record the last index where every character appeared. When `right` hits a duplicate inside the active window (`last[ch] >= left`), teleport `left` directly to `last[ch] + 1`!',
    bruteForce: { approach: 'Check every substring s[i:j] for uniqueness.', time: 'O(n³)', space: 'O(k)' },
    optimal: {
      approach: 'Single-pass sliding window jumping `left` forward using a last_seen dict.',
      time: 'O(n)',
      space: 'O(k)',
      steps: [
        'Initialize left = 0, best = 0, last = {}.',
        'For right, ch in enumerate(s):',
        'If ch in last and last[ch] >= left: jump left = last[ch] + 1.',
        'Update last[ch] = right and best = max(best, right - left + 1).',
      ],
    },
    pythonCode: `def longest_unique_substring(s):
    last = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best`,
    lineNotes: [
      { line: 6, explanation: 'Checks `last[ch] >= left` so an OLD duplicate sitting strictly left of our current window NEVER pulls `left` backward!', pythonConcept: 'Window guard' },
      { line: 7, explanation: 'Teleports `left` cleanly past the previous duplicate in one step.', pythonConcept: 'O(1) jump' },
      { line: 9, explanation: 'Inclusive length of `[left..right]` is always `right - left + 1`!', pythonConcept: 'Window size math' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Inclusive Range Length',
        syntax: 'right - left + 1',
        whyUsed: 'From index 2 to index 4 are indices 2, 3, 4 — that is 3 items (`4 - 2 + 1 = 3`).',
        beginnerAnalogy: 'Pages 10 through 12 of a book contain 3 pages, not 2.',
      },
    ],
    edgeCases: ['"abba" catches the classic backward-jump bug (must return 2, NOT 3!).', 'Empty string returns 0.'],
    relatedQuestions: [
      {
        question: 'Trace s = "abba" — what bug happens if you forget `and last[ch] >= left`?',
        difficulty: 'Medium',
        hint: 'What happens at index 3 (the second "a") when `left` is already at index 2?',
        answerOutline: '`last["a"]` is 0, so without the guard `left` jumps backward from 2 to 1, wrongly counting `"bba"` as length 3!',
      },
    ],
    quickCheck: {
      prompt: 'When `left = 2` and `right = 5`, how many characters are inside the inclusive window `[left..right]`?',
      options: ['3', '4', '5', '2'],
      correctIndex: 1,
      explanation: 'Indices 2, 3, 4, 5 -> `5 - 2 + 1 = 4` characters.',
    },
  },
  {
    id: 'bulls-and-cows',
    sessionId: 14,
    domainId: 'hashmap-window',
    title: 'Bulls and Cows',
    difficulty: 'Medium',
    pattern: 'Frequency Match Subtraction',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Compare secret and guess digit strings: Bulls match in BOTH value and position. Cows match in value but sit in the WRONG position. Return `"xAyB"`.',
    exampleInput: 'secret = "1807", guess = "7810"',
    exampleOutput: '"1A3B" (8 is bull; 1, 0, 7 are cows)',
    intuition:
      'Count exact matches (bulls) directly where `s == g`. For every non-matching position, record remaining frequencies of secret digits and guess digits—for each digit, `min(s_count[d], g_count[d])` is the exact number of cows!',
    bruteForce: { approach: 'Double loop marking matched indices.', time: 'O(n²)', space: 'O(n)' },
    optimal: {
      approach: 'Single pass tallying bulls and unmatched digit counts.',
      time: 'O(n)',
      space: 'O(1) (at most 10 digits)',
      steps: [
        'Zip secret and guess.',
        'If s == g: increment bulls.',
        'Else increment s_rem[s] and g_rem[g].',
        'Sum min(s_rem[d], g_rem[d]) for digits present in both maps.',
      ],
    },
    pythonCode: `from collections import Counter

def get_hint(secret, guess):
    bulls = 0
    s_rem, g_rem = Counter(), Counter()
    for s, g in zip(secret, guess):
        if s == g:
            bulls += 1
        else:
            s_rem[s] += 1
            g_rem[g] += 1
    cows = sum(min(s_rem[d], g_rem[d]) for d in g_rem)
    return f"{bulls}A{cows}B"`,
    lineNotes: [
      { line: 5, explanation: '`Counter()` defaults missing keys to 0 automatically—no `.get()` needed!', pythonConcept: 'Counter()' },
      { line: 12, explanation: 'Wait until bulls are excluded, then overlap of leftover counts gives exact cows!', pythonConcept: 'min overlap sum' },
      { line: 13, explanation: 'f-string cleanly formats numbers right inside a string literal.', pythonConcept: 'f-string' },
    ],
    pythonConceptsUsed: [
      {
        term: 'f-strings',
        syntax: 'f"{bulls}A{cows}B"',
        whyUsed: 'Cleanest, fastest way to embed variables into output strings in Python 3.',
        beginnerAnalogy: 'Fill-in-the-blank templates written right inside quotes.',
      },
    ],
    edgeCases: ['Duplicate digits like secret="1123", guess="0111" -> "1A1B".'],
    relatedQuestions: [
      {
        question: 'Can you solve Bulls and Cows in one single loop with just one 10-element balance array?',
        difficulty: 'Medium',
        hint: 'Increment balance[s] and decrement balance[g]; notice whenever balance crosses zero!',
        answerOutline: 'If `bal[s] < 0` before incrementing, a previous guess was waiting -> `cows += 1`. Symmetric for `g`.',
      },
    ],
    quickCheck: {
      prompt: 'For secret = "1123" and guess = "0111", how many Bulls and Cows are there?',
      options: ['1A2B', '1A1B', '2A1B', '0A3B'],
      correctIndex: 1,
      explanation: 'Index 1 ("1") is a Bull. Remaining secret="123", remaining guess="011" -> only one "1" overlaps -> 1 Cow ("1A1B").',
    },
  },

  // ================= SESSION 15: HashMap / Sliding Window-II =================
  {
    id: 'largest-subarray-zero-sum',
    sessionId: 15,
    domainId: 'hashmap-window',
    title: 'Largest Subarray with 0 Sum',
    difficulty: 'Medium',
    pattern: 'Prefix Sum + First-Seen Map',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given an array containing positive, negative, and zero integers, find the length of the longest contiguous subarray summing to 0.',
    exampleInput: 'arr = [15, -2, 2, -8, 1, 7, 10, 23]',
    exampleOutput: '5 ([-2, 2, -8, 1, 7])',
    intuition:
      'Sliding window FAILS with negative numbers! Instead track running `prefix_sum`. If the exact same prefix sum repeats at index `j` after first appearing at index `i`, then `arr[i+1..j]` MUST sum to 0! Keep only the FIRST index for each sum to maximize length.',
    bruteForce: { approach: 'Try all subarrays (i, j) checking sum == 0.', time: 'O(n²)', space: 'O(1)' },
    optimal: {
      approach: 'Prefix sum dictionary seeded with `{0: -1}`.',
      time: 'O(n)',
      space: 'O(n)',
      steps: [
        'Seed first_seen = {0: -1} to catch zero-sum subarrays starting at index 0.',
        'Accumulate prefix += val.',
        'If prefix in first_seen: update best = max(best, i - first_seen[prefix]).',
        'Else store first_seen[prefix] = i (never overwrite!).',
      ],
    },
    pythonCode: `def max_len_zero_sum(arr):
    first_seen = {0: -1}
    prefix = 0
    best = 0
    for i, val in enumerate(arr):
        prefix += val
        if prefix in first_seen:
            best = max(best, i - first_seen[prefix])
        else:
            first_seen[prefix] = i
    return best`,
    lineNotes: [
      { line: 2, explanation: 'Seeds sum 0 at imaginary index -1 so a subarray from 0..i summing to 0 measures length `i - (-1) = i + 1`!', pythonConcept: 'Sentinel {0: -1}' },
      { line: 9, explanation: 'Only writes when absent! Overwriting with a later index would shrink the candidate subarray length.', pythonConcept: 'First-seen lock' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Prefix Sum + HashMap Sentinel',
        syntax: 'first_seen = {0: -1}',
        whyUsed: 'Eliminates an awkward special-case `if prefix == 0:` branch inside the loop.',
        beginnerAnalogy: 'Marking your starting milepost as Mile 0 before you take step 1.',
      },
    ],
    edgeCases: ['Subarray starts at index 0: [3, -3, 1] -> 2.', 'Single 0: [0] -> 1.', 'No zero-sum subarray -> 0.'],
    relatedQuestions: [
      {
        question: 'How does this generalize to Subarray Sum Equals K (any K, not just 0)?',
        difficulty: 'Medium',
        hint: 'Look up `prefix - k` instead of `prefix`!',
        answerOutline: 'Whenever `prefix - k` exists in the map, the subarray in between adds up to exactly `k`.',
      },
    ],
    quickCheck: {
      prompt: 'Why do we NOT update `first_seen[prefix] = i` when `prefix` is already in the map?',
      options: [
        'Dict keys cannot be overwritten in Python',
        'Keeping the earliest index maximizes subarray length `i - first_seen[prefix]`',
        'It causes KeyError',
        'Only positive sums are stored',
      ],
      correctIndex: 1,
      explanation: 'A smaller earlier index gives the largest possible distance `i - first_seen[prefix]`.',
    },
  },
  {
    id: 'count-zero-sum-subarrays',
    sessionId: 15,
    domainId: 'hashmap-window',
    title: 'Count of Zero Sum Subarrays',
    difficulty: 'Medium',
    pattern: 'Prefix Sum Frequency Count',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given an array of integers (positive, negative, zero), count the TOTAL number of contiguous subarrays whose sum equals 0.',
    exampleInput: 'arr = [0, 0, 5, 5, 0, 0]',
    exampleOutput: '6',
    intuition:
      'Unlike Max Length (which remembers the FIRST index), Count remembers HOW MANY times each prefix sum appeared! If prefix `P` has appeared `c` times before, then the current index forms `c` new zero-sum subarrays ending right here.',
    bruteForce: { approach: 'Check every pair (i, j).', time: 'O(n²)', space: 'O(1)' },
    optimal: {
      approach: 'Prefix sum frequency map seeded with `{0: 1}`.',
      time: 'O(n)',
      space: 'O(n)',
      steps: [
        'Seed freq = {0: 1}.',
        'For each val: prefix += val.',
        'Add freq.get(prefix, 0) to total count.',
        'Increment freq[prefix] = freq.get(prefix, 0) + 1.',
      ],
    },
    pythonCode: `def count_zero_sum_subarrays(arr):
    freq = {0: 1}
    prefix = 0
    total = 0
    for val in arr:
        prefix += val
        total += freq.get(prefix, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return total`,
    lineNotes: [
      { line: 2, explanation: 'An empty prefix before the array starts has sum 0 once—essential for catching subarrays starting at index 0!', pythonConcept: 'Seed {0: 1}' },
      { line: 7, explanation: 'Adds all earlier matching prefixes BEFORE incrementing the current prefix count.', pythonConcept: 'Count before insert' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Prefix Count Combination',
        syntax: 'total += freq.get(prefix, 0)',
        whyUsed: 'Every past occurrence of the same running sum pairs with the current index to form one valid zero-sum segment.',
        beginnerAnalogy: 'Each time you revisit the same altitude, you completed a flat loop from every previous visit there.',
      },
    ],
    edgeCases: ['All zeros [0, 0, 0] -> n*(n+1)//2 = 6 subarrays!'],
    relatedQuestions: [
      {
        question: 'Change ONE line to solve LeetCode 560: Subarray Sum Equals K!',
        difficulty: 'Medium',
        hint: 'Replace `prefix` inside `freq.get(...)`!',
        answerOutline: '`total += freq.get(prefix - k, 0)`. That single tweak solves one of the most famous interview questions ever.',
      },
    ],
    quickCheck: {
      prompt: 'For arr = [0, 0, 0], how many contiguous zero-sum subarrays exist?',
      options: ['3', '4', '6', '9'],
      correctIndex: 2,
      explanation: '3 + 2 + 1 = 6 subarrays: three of length 1, two of length 2, one of length 3.',
    },
  },
  {
    id: 'largest-contiguous-subarray',
    sessionId: 15,
    domainId: 'hashmap-window',
    title: 'Largest Subarray with Contiguous Elements',
    difficulty: 'Hard',
    pattern: 'Span Rule + Duplicate HashSet',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Find the length of the longest subarray whose elements can be rearranged into a sequence of consecutive integers (e.g. [1, 56, 58, 57, 90] has [56, 58, 57] -> length 3).',
    exampleInput: 'arr = [10, 12, 11, 9, 56, 58, 57]',
    exampleOutput: '4 ([10, 12, 11, 9])',
    intuition:
      'A subarray `arr[i..j]` holds contiguous distinct integers IF AND ONLY IF: (1) it contains NO duplicates (checked via a `set`), AND (2) `max_val - min_val == j - i`!',
    bruteForce: { approach: 'Copy and sort every subarray checking adjacent diff == 1.', time: 'O(n³ log n)', space: 'O(n)' },
    optimal: {
      approach: 'Fix start index i, expand j updating running min/max and a fresh seen set with early break on duplicate.',
      time: 'O(n²)',
      space: 'O(n)',
      steps: [
        'For each start index i, reset seen = set(), mn = mx = arr[i].',
        'Extend j from i to n - 1.',
        'If arr[j] in seen: break immediately (duplicates invalidate contiguous run!).',
        'Update mn, mx; if mx - mn == j - i, update best = max(best, j - i + 1).',
      ],
    },
    pythonCode: `def largest_contiguous_subarray(arr):
    n = len(arr)
    best = 0
    for i in range(n):
        seen = set()
        mn = mx = arr[i]
        for j in range(i, n):
            if arr[j] in seen:
                break
            seen.add(arr[j])
            mn = min(mn, arr[j])
            mx = max(mx, arr[j])
            if mx - mn == j - i:
                best = max(best, j - i + 1)
    return best`,
    lineNotes: [
      { line: 5, explanation: 'Resets the duplicate-guard set for each new subarray starting at i.', pythonConcept: 'Per-start set' },
      { line: 8, explanation: 'If any duplicate appears, NO longer subarray starting at i can ever be valid—break early!', pythonConcept: 'Early break' },
      { line: 13, explanation: 'Core math theorem: with distinct integers, span equals distance iff no gaps exist!', pythonConcept: 'Span invariant' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Chained Assignment',
        syntax: 'mn = mx = arr[i]',
        whyUsed: 'Initializes both running minimum and maximum cleanly to the single starting element.',
        beginnerAnalogy: 'When only one player has run a race, their score is both the lowest and highest so far.',
      },
    ],
    edgeCases: ['Subarray with duplicate values like [5, 6, 6, 7]—the `seen` set prevents falsely matching `7 - 5 == 2`!'],
    relatedQuestions: [
      {
        question: 'Why does `mx - mn == j - i` FAIL if you forget the `seen` duplicate check?',
        difficulty: 'Easy',
        hint: 'Test [1, 2, 2, 3].',
        answerOutline: 'In [1, 2, 2, 3], max=3, min=1, length=4 (span 3) or [1, 1, 2] where max-min=1 fails, or [2, 2, 4] where max-min=2 == j-i=2 even though 3 is missing!',
      },
    ],
    quickCheck: {
      prompt: 'For distinct subarray [2, 2, 4], what would `mx - mn == j - i` say without the duplicate set?',
      options: ['False', 'True (falsely!)', 'Raises error', 'Depends on sorting'],
      correctIndex: 1,
      explanation: '4 - 2 = 2 and j - i = 2 - 0 = 2, so the duplicate check is essential!',
    },
  },

  // ================= SESSION 20: Sum up HashMap / Sliding Window =================
  {
    id: 'find-all-anagrams',
    sessionId: 20,
    domainId: 'hashmap-window',
    title: 'Find All Anagrams in a String',
    difficulty: 'Medium',
    pattern: 'Fixed-Size Sliding Window + Frequency Array',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Given strings s and p, return all starting indices in s where an anagram of p begins.',
    exampleInput: 's = "cbaebabacd", p = "abc"',
    exampleOutput: '[0, 6] ("cba" and "bac")',
    intuition:
      'Keep a fixed window of size `len(p)` gliding right one letter at a time! Add the new incoming letter on the right, subtract the outgoing letter on the left, and compare the 26-letter frequency signature in O(26) = O(1) time!',
    bruteForce: { approach: 'Sort every substring of length len(p).', time: 'O(n * m log m)', space: 'O(m)' },
    optimal: {
      approach: 'Fixed-size 26-slot frequency sliding window.',
      time: 'O(n)',
      space: 'O(1) (fixed 26 slots)',
      steps: [
        'Build p_count and initial window w_count using ord(ch) - ord("a").',
        'If p_count == w_count, record index 0.',
        'Slide right from len(p) to len(s) - 1: add s[r], decrement s[r - len(p)], compare arrays.',
      ],
    },
    pythonCode: `def find_anagrams(s, p):
    if len(p) > len(s):
        return []
    k = len(p)
    p_cnt = [0] * 26
    w_cnt = [0] * 26
    for i in range(k):
        p_cnt[ord(p[i]) - ord("a")] += 1
        w_cnt[ord(s[i]) - ord("a")] += 1

    res = [0] if p_cnt == w_cnt else []
    for r in range(k, len(s)):
        w_cnt[ord(s[r]) - ord("a")] += 1
        w_cnt[ord(s[r - k]) - ord("a")] -= 1
        if w_cnt == p_cnt:
            res.append(r - k + 1)
    return res`,
    lineNotes: [
      { line: 5, explanation: 'Safe to multiply `[0] * 26` because integers are IMMUTABLE (unlike `[[]] * 26`!).', pythonConcept: 'Fixed array [0] * 26' },
      { line: 8, explanation: '`ord("a")` is 97, `ord("b")` is 98 -> maps lowercase letters neatly onto indices 0..25!', pythonConcept: 'ord() ASCII math' },
      { line: 11, explanation: 'Python compares two lists element-by-element directly with `==`!', pythonConcept: 'List equality ==' },
      { line: 16, explanation: 'Start index of window ending at `r` with length `k` is `r - k + 1`.', pythonConcept: 'Window start formula' },
    ],
    pythonConceptsUsed: [
      {
        term: 'ord(char) - ord("a")',
        syntax: 'w_cnt[ord(ch) - ord("a")] += 1',
        whyUsed: 'Maps `"a".."z"` directly to array indices `0..25` for ultra-fast frequency comparison.',
        beginnerAnalogy: 'Assigning locker #0 to "a", locker #1 to "b", ..., locker #25 to "z".',
      },
    ],
    edgeCases: ['len(p) > len(s) returns [].', 'Overlapping anagrams like s="abab", p="ab" -> [0, 1, 2].'],
    relatedQuestions: [
      {
        question: 'Notice the twin problem: Permutation in String (LeetCode 567)!',
        difficulty: 'Medium',
        hint: 'Return True immediately on the first match instead of collecting all indices.',
        answerOutline: 'Exact same fixed-size sliding window code!',
      },
    ],
    quickCheck: {
      prompt: 'When `len(p) = 3` and `r = 6`, what is the starting index `r - k + 1` of the current window?',
      options: ['3', '4', '5', '6'],
      correctIndex: 1,
      explanation: '6 - 3 + 1 = 4, covering indices [4, 5, 6].',
    },
  },
  {
    id: 'isomorphic-strings',
    sessionId: 20,
    domainId: 'hashmap-window',
    title: 'Isomorphic Strings',
    difficulty: 'Easy',
    pattern: 'Two-Way Bijection HashMap',
    visualizerKind: 'hashmap-window',
    problemStatement:
      'Two strings s and t are isomorphic if characters in s can be replaced one-to-one to get t (preserving order, and NO two different characters may map to the same character).',
    exampleInput: 's = "paper", t = "title"',
    exampleOutput: 'True (p→t, a→i, e→l, r→e)',
    intuition:
      'One dictionary alone misses collisions like `s = "ab"`, `t = "aa"`! You need a **two-way lock**: `s_to_t` ensures each source character maps consistently, AND `t_to_s` ensures no target character gets claimed twice.',
    bruteForce: { approach: 'Transform both strings to first-index pattern strings and compare.', time: 'O(n)', space: 'O(n)' },
    optimal: {
      approach: 'Simultaneous forward & reverse dicts in one zip() loop.',
      time: 'O(n)',
      space: 'O(k)',
      steps: [
        'If len(s) != len(t), return False.',
        'Create s_to_t = {} and t_to_s = {}.',
        'For c1, c2 in zip(s, t): verify neither direction conflicts with an existing lock.',
        'Save both locks `s_to_t[c1] = c2` and `t_to_s[c2] = c1`.',
      ],
    },
    pythonCode: `def is_isomorphic(s, t):
    if len(s) != len(t):
        return False
    s_to_t, t_to_s = {}, {}
    for c1, c2 in zip(s, t):
        if s_to_t.get(c1, c2) != c2 or t_to_s.get(c2, c1) != c1:
            return False
        s_to_t[c1] = c2
        t_to_s[c2] = c1
    return True`,
    lineNotes: [
      { line: 6, explanation: 'Clever Python trick: if c1 is brand-new, `.get(c1, c2)` returns c2 (no conflict!); if c1 already mapped elsewhere, it returns the old partner != c2 (conflict!).', pythonConcept: 'dict.get() conflict check' },
      { line: 9, explanation: 'Reverse lock catches many-to-one traps like `"ab"` -> `"aa"`.', pythonConcept: 'Bijection invariant' },
    ],
    pythonConceptsUsed: [
      {
        term: 'One-Line Conflict Check with .get()',
        syntax: 's_to_t.get(c1, c2) != c2',
        whyUsed: 'Handles both "not mapped yet" and "mapped to same partner" gracefully in one expression.',
        beginnerAnalogy: 'Checking whether a seat is empty OR already reserved under your exact name.',
      },
    ],
    edgeCases: ['"ab" vs "aa" -> False (many-to-one violation).', '"foo" vs "bar" -> False ("o" maps to both "a" and "r").', 'Character mapping to itself is allowed ("a" -> "a").'],
    relatedQuestions: [
      {
        question: 'Can you test isomorphism with a single Python expression using `zip` and `set`?',
        difficulty: 'Easy',
        hint: 'Compare lengths of `set(s)`, `set(t)`, and `set(zip(s, t))`!',
        answerOutline: '`len(set(s)) == len(set(t)) == len(set(zip(s, t)))`! Pure Python elegance—verify with a quick trace for interviews.',
      },
    ],
    quickCheck: {
      prompt: 'Why does checking ONLY `s_to_t` fail on s = "ab", t = "aa"?',
      options: [
        'Strings must have repeated letters',
        'Both "a" and "b" would validly map to "a", breaking the one-to-one requirement',
        's_to_t raises KeyError',
        'zip() skips duplicate letters',
      ],
      correctIndex: 1,
      explanation: 'A bijection requires unique reverse partners too—which `t_to_s` enforces immediately.',
    },
  },
];
