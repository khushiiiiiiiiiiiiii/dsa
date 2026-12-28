import type { Problem } from '../types';

export const PROBLEMS_HEAPS: Problem[] = [
  // ================= SESSION 16: Priority Queue =================
  {
    id: 'pq-implementation',
    sessionId: 16,
    domainId: 'heaps',
    title: 'Priority Queue Implementation',
    difficulty: 'Medium',
    pattern: 'Binary Heap Backing Array',
    visualizerKind: 'heap',
    problemStatement:
      'Implement a Min Priority Queue supporting push(val), pop(), peek(), and size() in O(log n) push/pop and O(1) peek using a flat Python list.',
    exampleInput: 'push(10), push(4), push(15), push(2), pop()',
    exampleOutput: '2 (new min at root is 4)',
    intuition:
      'A complete binary tree has zero gaps between nodes, so you don’t need Node objects or pointers! Store nodes level-by-level in an array: parent = `(i - 1) // 2`, left = `2*i + 1`, right = `2*i + 2`.',
    bruteForce: {
      approach: 'Keep an unsorted list and scan linearly on every pop().',
      time: 'O(1) push, O(n) pop',
      space: 'O(n)',
    },
    optimal: {
      approach: 'Binary Min-Heap using sift_up on push and sift_down on pop.',
      time: 'O(log n) push/pop, O(1) peek',
      space: 'O(n)',
      steps: [
        'push(val): append val to the end of the array, then sift_up while smaller than parent.',
        'pop(): swap root (index 0) with last item, pop last item, then sift_down from index 0.',
        'peek(): return data[0] in O(1).',
      ],
    },
    pythonCode: `class MinPriorityQueue:
    def __init__(self):
        self.data = []

    def push(self, val):
        self.data.append(val)
        self._sift_up(len(self.data) - 1)

    def pop(self):
        if not self.data:
            return None
        self.data[0], self.data[-1] = self.data[-1], self.data[0]
        smallest = self.data.pop()
        self._sift_down(0)
        return smallest

    def _sift_up(self, i):
        while i > 0:
            parent = (i - 1) // 2
            if self.data[i] < self.data[parent]:
                self.data[i], self.data[parent] = self.data[parent], self.data[i]
                i = parent
            else:
                break

    def _sift_down(self, i):
        n = len(self.data)
        while True:
            left, right, best = 2 * i + 1, 2 * i + 2, i
            if left < n and self.data[left] < self.data[best]:
                best = left
            if right < n and self.data[right] < self.data[best]:
                best = right
            if best == i:
                break
            self.data[i], self.data[best] = self.data[best], self.data[i]
            i = best`,
    lineNotes: [
      { line: 3, explanation: 'A single Python list holds the entire binary tree with zero wasted pointer memory.', pythonConcept: 'self.data = []' },
      { line: 12, explanation: 'Swaps root with last item so removing the minimum takes O(1) via pop() instead of slow pop(0).', pythonConcept: 'Tuple swap + pop()' },
      { line: 19, explanation: 'Finds parent index instantly using integer floor division.', pythonConcept: 'Parent formula' },
      { line: 29, explanation: 'Finds left and right children directly with index math.', pythonConcept: 'Child formulas' },
      { line: 34, explanation: 'If parent is already <= both children, the heap invariant is restored—stop!', pythonConcept: 'Early break' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Leading Underscore (_sift_up)',
        syntax: 'def _sift_up(self, i):',
        whyUsed: 'Python convention marking internal helper methods that callers shouldn’t invoke directly.',
        beginnerAnalogy: 'A "Staff Only" door inside a restaurant kitchen.',
      },
      {
        term: 'list.pop() vs pop(0)',
        syntax: 'smallest = self.data.pop()',
        whyUsed: 'Popping from the END is O(1); popping from index 0 shifts every element and costs O(n).',
        beginnerAnalogy: 'Removing the top plate from a stack vs pulling the bottom plate out.',
      },
    ],
    edgeCases: [
      'Popping from an empty priority queue.',
      'Single element pushed and popped.',
      'Duplicate priority values.',
    ],
    relatedQuestions: [
      {
        question: 'What is the time complexity of building a heap from an array of n items?',
        difficulty: 'Medium',
        hint: 'Half of all nodes are leaves and do zero swaps!',
        answerOutline: 'O(n) using bottom-up sift_down starting from (n // 2) - 1 down to 0 (tighter than pushing n items one by one in O(n log n)).',
      },
    ],
    quickCheck: {
      prompt: 'In a 0-indexed binary heap array, what is the parent index of node at index 5?',
      options: ['1', '2', '3', '11'],
      correctIndex: 1,
      explanation: 'Parent = (5 - 1) // 2 = 4 // 2 = 2.',
    },
  },
  {
    id: 'min-max-heap',
    sessionId: 16,
    domainId: 'heaps',
    title: 'Min Heap & Max Heap (heapq)',
    difficulty: 'Easy',
    pattern: 'Standard Library Heap & Negation Trick',
    visualizerKind: 'heap',
    problemStatement:
      'Use Python’s built-in heapq module to maintain both a Min-Heap and a Max-Heap, supporting insert, peek, pop, and heapify.',
    exampleInput: 'values = [12, 3, 19, 7, 5]',
    exampleOutput: 'Min order: [3, 5, 7, 12, 19] | Max order: [19, 12, 7, 5, 3]',
    intuition:
      'Python’s `heapq` ONLY provides a Min-Heap. To turn it into a Max-Heap without writing custom classes, flip every number’s sign (`-x`) when pushing and flip it back (`-val`) when popping!',
    bruteForce: {
      approach: 'Re-sort the list after every insertion.',
      time: 'O(n log n) per insert',
      space: 'O(n)',
    },
    optimal: {
      approach: 'Use heapq directly for Min-Heap and negate numbers for Max-Heap.',
      time: 'O(n) heapify, O(log n) push/pop',
      space: 'O(n)',
      steps: [
        'Import heapq.',
        'For Min-Heap: call heapq.heapify(arr), heappush(h, x), heappop(h).',
        'For Max-Heap: push -x, peek -h[0], pop -heappop(h).',
      ],
    },
    pythonCode: `import heapq

def demo_min_max_heap(nums):
    min_heap = nums[:]
    heapq.heapify(min_heap)
    min_order = [heapq.heappop(min_heap) for _ in range(len(nums))]

    max_heap = [-x for x in nums]
    heapq.heapify(max_heap)
    max_order = [-heapq.heappop(max_heap) for _ in range(len(nums))]
    return min_order, max_order`,
    lineNotes: [
      { line: 1, explanation: 'Built-in Python library implementing binary min-heap on regular lists.', pythonConcept: 'import heapq' },
      { line: 4, explanation: 'Makes a shallow copy using slice `[:]` so we don’t accidentally destroy the caller’s nums list.', pythonConcept: 'List copy [:]' },
      { line: 5, explanation: 'Rearranges the list in-place into a valid min-heap in O(n) time!', pythonConcept: 'heapq.heapify()' },
      { line: 8, explanation: 'List comprehension negates every number so the biggest positive becomes the most negative (top of min-heap).', pythonConcept: 'List comprehension' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Sign Negation Trick',
        syntax: 'max_heap = [-x for x in nums]',
        whyUsed: 'Because Python’s `heapq` only pops the smallest value, negating makes 19 become -19 (smallest!).',
        beginnerAnalogy: 'Turning a podium upside down so the tallest winner touches the floor first.',
      },
    ],
    edgeCases: [
      'Negative numbers already in input work properly (`-(-5) = 5` is still accurately inverted).',
      'Empty list returns ([], []).',
    ],
    relatedQuestions: [
      {
        question: 'Can you use the negation trick on strings in a Max-Heap?',
        difficulty: 'Medium',
        hint: 'You cannot write `-"apple"` in Python!',
        answerOutline: 'No! Wrap strings in a tiny helper class implementing `__lt__(self, other): return self.val > other.val`.',
      },
    ],
    quickCheck: {
      prompt: 'After running `heapq.heapify([5, 1, 9, 2])`, what is guaranteed to be at index 0?',
      options: ['9', '5', '1', 'The list is completely sorted'],
      correctIndex: 2,
      explanation: 'heapify guarantees the minimum (1) is at index 0 and every parent <= children—it does NOT sort the whole array.',
    },
  },

  // ================= SESSION 17: Priority Queue-II =================
  {
    id: 'inplace-heap-sort',
    sessionId: 17,
    domainId: 'heaps',
    title: 'In-Place Heap Sort',
    difficulty: 'Medium',
    pattern: 'Max-Heap Extraction Sort',
    visualizerKind: 'heap',
    problemStatement:
      'Sort an array in ascending order in-place using O(n log n) guaranteed worst-case time and O(1) extra space.',
    exampleInput: 'arr = [4, 10, 3, 5, 1, 8]',
    exampleOutput: '[1, 3, 4, 5, 8, 10]',
    intuition:
      'Phase 1 builds a Max-Heap so the largest item rises to index 0. Phase 2 swaps index 0 with the end of the unsorted zone, shrinks the heap boundary by 1, and sifts the new root down. Repeating locks every largest number into place from back to front!',
    bruteForce: {
      approach: 'Selection sort repeatedly scanning unsorted region for max.',
      time: 'O(n²)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Build Max-Heap in O(n), then extract max n-1 times in O(n log n).',
      time: 'O(n log n)',
      space: 'O(1)',
      steps: [
        'Build Max-Heap by running sift_down from index n // 2 - 1 down to 0.',
        'For end from n - 1 down to 1: swap arr[0] and arr[end].',
        'Call sift_down(0, end) treating end as the new heap size so sorted tail stays untouched.',
      ],
    },
    pythonCode: `def heap_sort(arr):
    n = len(arr)

    def sift_down(i, size):
        while True:
            left, right, largest = 2 * i + 1, 2 * i + 2, i
            if left < size and arr[left] > arr[largest]:
                largest = left
            if right < size and arr[right] > arr[largest]:
                largest = right
            if largest == i:
                break
            arr[i], arr[largest] = arr[largest], arr[i]
            i = largest

    for i in range(n // 2 - 1, -1, -1):
        sift_down(i, n)

    for end in range(n - 1, 0, -1):
        arr[0], arr[end] = arr[end], arr[0]
        sift_down(0, end)
    return arr`,
    lineNotes: [
      { line: 4, explanation: 'Takes explicit `size` parameter so we ignore the already-sorted tail at the end of arr.', pythonConcept: 'Boundary parameter' },
      { line: 16, explanation: 'Loops backward from the last internal node down to 0 (stops BEFORE -1, so 0 IS included!).', pythonConcept: 'range(start, -1, -1)' },
      { line: 19, explanation: 'Locks the current maximum at `end`, shrinking the active heap region one step each pass.', pythonConcept: 'In-place partition' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Reverse range()',
        syntax: 'range(n // 2 - 1, -1, -1)',
        whyUsed: 'The stop value `-1` is exclusive, so the loop cleanly visits indices down to and including `0`.',
        beginnerAnalogy: 'Countdown timer ticking from 5 down to 0.',
      },
    ],
    edgeCases: [
      'Already sorted or reverse sorted input (still O(n log n) unlike naive QuickSort!).',
      'Contains duplicate values (note: Heap Sort is NOT stable).',
    ],
    relatedQuestions: [
      {
        question: 'Why do we use a MAX-Heap (not Min-Heap) to sort in ASCENDING order in-place?',
        difficulty: 'Easy',
        hint: 'Where does each extracted element get placed without overwriting the heap?',
        answerOutline: 'The back of the array! Putting the largest elements at the back leaves the array sorted ascending from left to right.',
      },
      {
        question: 'Is Heap Sort stable? How does it compare to Merge Sort and QuickSort?',
        difficulty: 'Medium',
        hint: 'Long-distance swaps between root and end reorder equal elements.',
        answerOutline: 'No, Heap Sort is unstable. It wins on guaranteed O(n log n) + O(1) space, while Merge Sort is stable (O(n) space) and QuickSort is faster in practice due to cache locality.',
      },
    ],
    quickCheck: {
      prompt: 'Why does the build-heap loop start at `n // 2 - 1` instead of `n - 1`?',
      options: [
        'Indices >= n // 2 are leaf nodes with no children to sift down',
        'Python forbids sifting odd indices',
        'To skip the largest element',
        'It makes the algorithm stable',
      ],
      correctIndex: 0,
      explanation: 'Every leaf node already satisfies the heap property trivially.',
    },
  },
  {
    id: 'kth-largest',
    sessionId: 17,
    domainId: 'heaps',
    title: 'Kth Largest Element in an Array',
    difficulty: 'Medium',
    pattern: 'Size-K Min-Heap',
    visualizerKind: 'heap',
    problemStatement:
      'Given an unsorted array nums and integer k, return the kth largest element in the array.',
    exampleInput: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
    exampleOutput: '5',
    intuition:
      'Counterintuitive golden rule: to find the Kth LARGEST, maintain a **MIN**-Heap of size k! It acts like a VIP club holding the top k biggest numbers—whenever a new challenger beats the smallest VIP (`heap[0]`), kick that smallest VIP out!',
    bruteForce: {
      approach: 'Sort nums descending and return nums[k - 1].',
      time: 'O(n log n)',
      space: 'O(1) or O(n)',
    },
    optimal: {
      approach: 'Keep a Min-Heap of at most k elements; at the end heap[0] is the kth largest!',
      time: 'O(n log k)',
      space: 'O(k)',
      steps: [
        'Create empty min-heap.',
        'For each num in nums: push if len(heap) < k; else if num > heap[0], heappushpop(heap, num).',
        'After scanning all numbers, return heap[0].',
      ],
    },
    pythonCode: `import heapq

def find_kth_largest(nums, k):
    heap = []
    for num in nums:
        if len(heap) < k:
            heapq.heappush(heap, num)
        elif num > heap[0]:
            heapq.heappushpop(heap, num)
    return heap[0]`,
    lineNotes: [
      { line: 6, explanation: 'Fills up the k VIP seats with the first k numbers.', pythonConcept: 'len(heap) < k' },
      { line: 8, explanation: 'Compares the newcomer against the weakest member inside our top-k club (`heap[0]`).', pythonConcept: 'Min-heap peek' },
      { line: 9, explanation: 'Pushes num AND pops the smallest in one single combined sift (faster than push then pop!).', pythonConcept: 'heappushpop()' },
      { line: 10, explanation: 'The smallest of the top k largest numbers IS the kth largest overall!', pythonConcept: 'Return root' },
    ],
    pythonConceptsUsed: [
      {
        term: 'heapq.heappushpop()',
        syntax: 'heapq.heappushpop(heap, num)',
        whyUsed: 'Combines insertion and eviction into one single O(log k) pass instead of two.',
        beginnerAnalogy: 'Walking through a revolving door: one person enters as one leaves.',
      },
    ],
    edgeCases: [
      'k = 1 -> simply tracks the maximum.',
      'k = len(nums) -> returns the overall minimum.',
      'Duplicates count separately: [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4 -> 4.',
    ],
    relatedQuestions: [
      {
        question: 'Can you solve Kth Largest in O(n) average time?',
        difficulty: 'Hard',
        hint: 'Borrow QuickSort’s partition step and recurse on only ONE side.',
        answerOutline: 'QuickSelect finds the kth largest in O(n) average time (O(n²) worst case unless randomized pivot is used).',
      },
    ],
    quickCheck: {
      prompt: 'For nums = [3, 2, 1, 5, 6, 4] and k = 2, what sits inside the Min-Heap at the end?',
      options: ['[1, 2]', '[5, 6]', '[4, 5]', '[6, 5]'],
      correctIndex: 1,
      explanation: 'The Min-Heap holds the 2 largest values [5, 6], with 5 at root heap[0].',
    },
  },
  {
    id: 'kth-smallest',
    sessionId: 17,
    domainId: 'heaps',
    title: 'Kth Smallest Element in an Array',
    difficulty: 'Medium',
    pattern: 'Size-K Max-Heap (via Negation)',
    visualizerKind: 'heap',
    problemStatement:
      'Given an unsorted array nums and integer k, return the kth smallest element in the array.',
    exampleInput: 'nums = [7, 10, 4, 3, 20, 15], k = 3',
    exampleOutput: '7',
    intuition:
      'Exact mirror of Kth Largest: keep a **MAX**-Heap of size k holding the k smallest numbers seen so far. If a new number is smaller than the biggest item in our club (`-heap[0]`), evict that biggest item!',
    bruteForce: {
      approach: 'Sort ascending and return nums[k - 1].',
      time: 'O(n log n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Maintain a negated Max-Heap of size k in O(n log k) time.',
      time: 'O(n log k)',
      space: 'O(k)',
      steps: [
        'Push -num for first k elements.',
        'For each remaining num, if num < -heap[0], call heappushpop(heap, -num).',
        'Return -heap[0].',
      ],
    },
    pythonCode: `import heapq

def find_kth_smallest(nums, k):
    max_heap = []
    for num in nums:
        if len(max_heap) < k:
            heapq.heappush(max_heap, -num)
        elif num < -max_heap[0]:
            heapq.heappushpop(max_heap, -num)
    return -max_heap[0]`,
    lineNotes: [
      { line: 7, explanation: 'Stores negated values so Python’s min-heap acts like a max-heap.', pythonConcept: 'Negation trick' },
      { line: 8, explanation: 'Checks if num beats (is smaller than) the current largest element in our k-smallest set.', pythonConcept: 'Sign flip peek' },
      { line: 10, explanation: 'Negates once more on return to recover the real positive/original integer.', pythonConcept: 'Return -max_heap[0]' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Double Negation',
        syntax: 'return -max_heap[0]',
        whyUsed: 'Restores the true original value stored inside a negated heapq Max-Heap.',
        beginnerAnalogy: 'Translating a coded label back to its real name before reading it aloud.',
      },
    ],
    edgeCases: [
      'Negative input numbers like [-10, -2, -5], k = 2 -> -5.',
      'All identical numbers.',
    ],
    relatedQuestions: [
      {
        question: 'When is a size-k heap better than sorting the whole array?',
        difficulty: 'Easy',
        hint: 'Compare O(n log k) vs O(n log n) when k is tiny.',
        answerOutline: 'When k << n (for example finding top 10 from 10 million streaming items!), you never even need to store all 10 million items in memory.',
      },
    ],
    quickCheck: {
      prompt: 'Which heap type keeps memory at O(k) for finding Kth Smallest?',
      options: ['Min-Heap of size n', 'Max-Heap of size k', 'Min-Heap of size k', 'Two stacks'],
      correctIndex: 1,
      explanation: 'A size-k Max-Heap keeps the k smallest numbers with the largest of them on top ready to be evicted.',
    },
  },

  // ================= SESSION 18: Priority Queue-III =================
  {
    id: 'check-max-heap',
    sessionId: 18,
    domainId: 'heaps',
    title: 'Check if Array is a Max Heap',
    difficulty: 'Easy',
    pattern: 'Internal-Node Invariant Verification',
    visualizerKind: 'heap',
    problemStatement:
      'Given an array of integers representing a complete binary tree in level order, return True if it satisfies the Max-Heap property (every parent >= both children).',
    exampleInput: 'arr = [90, 15, 10, 7, 12, 2]',
    exampleOutput: 'True',
    intuition:
      'You only need to check internal nodes `0` through `(n - 2) // 2` because leaf nodes have zero children to violate! For each internal node `i`, verify `arr[i] >= arr[2*i + 1]` and (if it exists) `arr[i] >= arr[2*i + 2]`.',
    bruteForce: {
      approach: 'Check every node i from 0 to n - 1 including leaves.',
      time: 'O(n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Verify only internal nodes up to (n - 2) // 2 with early exit on first violation.',
      time: 'O(n)',
      space: 'O(1)',
      steps: [
        'For each i in range(n // 2):',
        'Check left = 2 * i + 1; if left < n and arr[i] < arr[left], return False.',
        'Check right = 2 * i + 2; if right < n and arr[i] < arr[right], return False.',
        'Return True if no violations occurred.',
      ],
    },
    pythonCode: `def is_max_heap(arr):
    n = len(arr)
    for i in range(n // 2):
        left = 2 * i + 1
        right = 2 * i + 2
        if left < n and arr[i] < arr[left]:
            return False
        if right < n and arr[i] < arr[right]:
            return False
    return True`,
    lineNotes: [
      { line: 3, explanation: 'Visits exactly the internal nodes (nodes with at least one child).', pythonConcept: 'range(n // 2)' },
      { line: 6, explanation: 'Short-circuit `and` guarantees arr[left] is never accessed out of bounds.', pythonConcept: 'Bounds guard' },
      { line: 8, explanation: 'Important for even-length arrays where the last internal node has a left child only!', pythonConcept: 'Right child guard' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Short-Circuit `and` Guard',
        syntax: 'if right < n and arr[i] < arr[right]:',
        whyUsed: 'Python stops immediately when `right < n` is False, preventing `IndexError`.',
        beginnerAnalogy: 'Checking whether a doorway exists before stepping through it.',
      },
    ],
    edgeCases: [
      'Empty list [] or single element [42] -> True.',
      'Even-length array where last parent has NO right child.',
      'Duplicate equal parent/child [10, 10, 10] -> True (heap allows >=).',
    ],
    relatedQuestions: [
      {
        question: 'How would you check if a *linked* Binary Tree (with left/right pointers) is a Max-Heap?',
        difficulty: 'Hard',
        hint: 'Check TWO properties: Complete Binary Tree AND parent >= children.',
        answerOutline: 'First verify completeness via BFS (no non-null node after seeing a null) OR check assigned index < total_nodes, AND verify every node.val >= children.',
      },
    ],
    quickCheck: {
      prompt: 'For arr = [90, 15, 10, 7, 12, 20], why is it NOT a Max-Heap?',
      options: [
        'arr[0] < arr[1]',
        'arr[2] (10) < arr[5] (20)',
        'arr[1] (15) < arr[3] (7)',
        'Even length arrays cannot be heaps',
      ],
      correctIndex: 1,
      explanation: 'Node at index 2 (value 10) has left child at 2*2+1 = 5 (value 20), violating 10 >= 20.',
    },
  },
  {
    id: 'top-k-frequent',
    sessionId: 18,
    domainId: 'heaps',
    title: 'Top K Frequent Elements',
    difficulty: 'Medium',
    pattern: 'Frequency Counter + Size-K Min-Heap',
    visualizerKind: 'heap',
    problemStatement:
      'Given an integer array nums and integer k, return the k most frequent elements in any order.',
    exampleInput: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
    exampleOutput: '[1, 2]',
    intuition:
      'First count how often each number appears using `Counter(nums)`. Then run the exact same size-k Min-Heap trick from Kth Largest—except each heap entry is the tuple `(count, num)` so Python compares frequencies first!',
    bruteForce: {
      approach: 'Count frequencies, sort all unique items by count descending, slice [:k].',
      time: 'O(n log n)',
      space: 'O(n)',
    },
    optimal: {
      approach: 'Count in O(n), then maintain a size-k Min-Heap of (freq, num) tuples in O(u log k).',
      time: 'O(n log k)',
      space: 'O(n)',
      steps: [
        'Count frequency of every unique number using Counter(nums).',
        'Iterate over (num, freq) items and keep a size-k Min-Heap of (freq, num).',
        'Extract just the num from each tuple inside the heap.',
      ],
    },
    pythonCode: `from collections import Counter
import heapq

def top_k_frequent(nums, k):
    freq = Counter(nums)
    heap = []
    for num, count in freq.items():
        if len(heap) < k:
            heapq.heappush(heap, (count, num))
        elif count > heap[0][0]:
            heapq.heappushpop(heap, (count, num))
    return [num for _, num in heap]`,
    lineNotes: [
      { line: 5, explanation: 'Counts every element in one fast O(n) pass into a dictionary-like object.', pythonConcept: 'Counter' },
      { line: 7, explanation: 'Unpacks each key-value pair from the frequency table.', pythonConcept: '.items()' },
      { line: 9, explanation: 'Puts `count` FIRST in the tuple because Python compares tuples left-to-right!', pythonConcept: 'Tuple ordering' },
      { line: 12, explanation: 'Uses `_` as a throwaway variable for count and collects only the numbers.', pythonConcept: 'List comprehension' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Tuple Comparison',
        syntax: '(count, num)',
        whyUsed: 'Python sorts/compares tuples by element 0 first, breaking ties with element 1—zero custom comparator needed.',
        beginnerAnalogy: 'Sorting books by rating first, and alphabetically only if ratings tie.',
      },
      {
        term: 'Throwaway Variable (_)',
        syntax: '[num for _, num in heap]',
        whyUsed: 'Signals cleanly to human readers that we intentionally ignore the count component.',
        beginnerAnalogy: 'Opening a gift box and setting the wrapping paper aside.',
      },
    ],
    edgeCases: [
      'All elements unique with k = len(nums).',
      'Negative numbers like [-1, -1, 2].',
    ],
    relatedQuestions: [
      {
        question: 'Can you solve Top K Frequent Elements in strictly O(n) time without a heap?',
        difficulty: 'Medium',
        hint: 'Maximum possible frequency is len(nums)! Use buckets indexed by frequency.',
        answerOutline: 'Create buckets `buckets = [[] for _ in range(len(nums) + 1)]`, drop each num into `buckets[count]`, and collect backward from index n down to 1 until k items are gathered!',
      },
    ],
    quickCheck: {
      prompt: 'In `heapq.heappush(heap, (count, num))`, why MUST `count` come before `num`?',
      options: [
        'Python requires the smaller number first',
        'heapq compares tuples from index 0 first, so count determines heap priority',
        'num is unhashable otherwise',
        'Counter returns (count, num) tuples',
      ],
      correctIndex: 1,
      explanation: 'Putting `num` first would rank elements by their numeric value instead of their frequency.',
    },
  },
  {
    id: 'sliding-window-max',
    sessionId: 18,
    domainId: 'heaps',
    title: 'Sliding Window Maximum',
    difficulty: 'Hard',
    pattern: 'Monotonic Decreasing Deque',
    visualizerKind: 'heap',
    problemStatement:
      'Given an array nums and window size k, return the maximum value inside every contiguous sliding window of length k as it moves left to right.',
    exampleInput: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3',
    exampleOutput: '[3, 3, 5, 5, 6, 7]',
    intuition:
      'A lazy-deletion Max-Heap gives O(n log n), while a **monotonic decreasing deque** achieves optimal O(n)! Whenever a bigger new number arrives, any smaller number already sitting behind it in the window can NEVER win again—pop it out immediately!',
    bruteForce: {
      approach: 'Call max(nums[i:i+k]) for every window position.',
      time: 'O(n * k)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Store candidate indices in a decreasing deque: front holds current window max, pop expired indices from front and smaller values from back.',
      time: 'O(n)',
      space: 'O(k)',
      steps: [
        'Initialize empty deque dq storing indices (NOT values!).',
        'Step 1 (Expire): if dq[0] <= i - k, popleft() because it slid outside the window.',
        'Step 2 (Dominate): while nums[dq[-1]] <= nums[i], pop() weaker older candidates.',
        'Append current index i; once i >= k - 1, record nums[dq[0]].',
      ],
    },
    pythonCode: `from collections import deque

def max_sliding_window(nums, k):
    dq = deque()  # stores indices in decreasing value order
    result = []
    for i, val in enumerate(nums):
        while dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result`,
    lineNotes: [
      { line: 4, explanation: 'Stores INDICES so we can both look up values (`nums[idx]`) and know when an item falls out of window range!', pythonConcept: 'collections.deque' },
      { line: 7, explanation: 'Drops any front index that is now strictly left of the current window [i-k+1..i].', pythonConcept: 'popleft() O(1)' },
      { line: 9, explanation: 'Any smaller/equal element behind val will expire sooner AND is smaller—it is permanently useless.', pythonConcept: 'Monotonic invariant' },
      { line: 12, explanation: 'Waits until the very first full window of length k has formed.', pythonConcept: 'i >= k - 1' },
    ],
    pythonConceptsUsed: [
      {
        term: 'collections.deque',
        syntax: 'dq.popleft(); dq.pop(); dq.append(i)',
        whyUsed: 'Supports O(1) push and pop at BOTH ends—a normal Python list takes O(n) for `pop(0)`.',
        beginnerAnalogy: 'A hallway with instant doors at both the entrance and exit.',
      },
    ],
    edgeCases: [
      'k = 1 -> returns copy of nums.',
      'k == len(nums) -> returns [max(nums)].',
      'Strictly decreasing array -> deque stays full size k; strictly increasing -> deque size stays 1!',
    ],
    relatedQuestions: [
      {
        question: 'How would you solve Sliding Window Maximum using a Priority Queue (Heap) instead?',
        difficulty: 'Medium',
        hint: 'Push (-val, index) and lazily pop expired tops.',
        answerOutline: 'Push (-nums[i], i) into a min-heap. While heap[0][1] <= i - k, pop expired stale roots! Takes O(n log n) time.',
      },
      {
        question: 'Why is the Monotonic Deque still O(n) even though there is a while loop inside a for loop?',
        difficulty: 'Easy',
        hint: 'Count how many times each index can be pushed and popped.',
        answerOutline: 'Every index is appended EXACTLY once and popped AT MOST once across the entire run -> 2n operations total = O(n) amortized!',
      },
    ],
    quickCheck: {
      prompt: 'Why must the deque store array INDICES instead of raw VALUES?',
      options: [
        'Indices use less memory than numbers',
        'We need the index to check when the front element leaves the k-sized window',
        'Python deque only accepts integers',
        'To avoid duplicate values crashing pop()',
      ],
      correctIndex: 1,
      explanation: 'Without the index, you cannot tell whether `dq[0]` is still inside `[i - k + 1, i]` or already expired.',
    },
  },
];
