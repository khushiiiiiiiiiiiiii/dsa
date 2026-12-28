import type { Problem } from '../types';

export const PROBLEMS_ARRAYS_SEARCH: Problem[] = [
  // ================= SESSION 1: Advance Array-I =================
  {
    id: 'two-sum',
    sessionId: 1,
    domainId: 'arrays',
    title: 'Two Sum',
    difficulty: 'Easy',
    pattern: 'HashMap Complement Lookup',
    visualizerKind: 'array',
    problemStatement:
      'Given an array of integers nums and an integer target, return the indices of the two distinct numbers such that they add up to target.',
    exampleInput: 'nums = [2, 7, 11, 15], target = 9',
    exampleOutput: '[0, 1]',
    intuition:
      'Instead of asking "which pair adds up to target?", stand at each number x and ask "have I already seen (target - x)?". Checking past numbers inside a Python dict turns a slow pair search into a single fast scan.',
    bruteForce: {
      approach: 'Try every pair (i, j) with two nested loops and check if nums[i] + nums[j] == target.',
      time: 'O(n²)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Walk once through nums storing each value and its index in a dict called seen. Before inserting the current value, check whether need = target - num already exists in seen.',
      time: 'O(n)',
      space: 'O(n)',
      steps: [
        'Create an empty dictionary seen = {} mapping number -> index.',
        'Loop with enumerate(nums) so you get both index i and value num.',
        'Compute complement need = target - num.',
        'If need is already inside seen, return [seen[need], i].',
        'Otherwise remember seen[num] = i for future elements.',
      ],
    },
    pythonCode: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []`,
    lineNotes: [
      { line: 1, explanation: 'Defines a reusable function accepting a list nums and an integer target.', pythonConcept: 'def function' },
      { line: 2, explanation: 'Creates an empty hash map (dictionary) to remember values we already walked past.', pythonConcept: 'dict {}' },
      { line: 3, explanation: 'Gives both the index i (0, 1, 2...) and the element num at the same time—cleaner than range(len(nums)).', pythonConcept: 'enumerate()' },
      { line: 4, explanation: 'Calculates the exact partner number needed so partner + num == target.', pythonConcept: 'Arithmetic' },
      { line: 5, explanation: 'Checks if that key exists in seen in O(1) average time! (Checking inside a list would take O(n).)', pythonConcept: 'in on dict' },
      { line: 6, explanation: 'Returns a 2-item list holding the earlier index and the current index.', pythonConcept: 'dict lookup & list' },
      { line: 7, explanation: 'Stores AFTER checking so a number can never pair with itself (e.g. 4 + 4 = 8 when only one 4 exists).', pythonConcept: 'dict assignment' },
      { line: 8, explanation: 'Safe fallback returning an empty list if no valid pair exists.', pythonConcept: 'return []' },
    ],
    pythonConceptsUsed: [
      {
        term: 'dict ({})',
        syntax: 'seen = {}; seen[num] = i',
        whyUsed: 'Dictionaries give instant O(1) key lookups so we avoid scanning previous elements in a second loop.',
        beginnerAnalogy: 'Like a phone contact list where typing a name jumps straight to the number instead of reading every page.',
      },
      {
        term: 'enumerate()',
        syntax: 'for i, num in enumerate(nums):',
        whyUsed: 'We need BOTH the value (to compute target - num) and the index (to return in the answer).',
        beginnerAnalogy: 'Hands you both the seat number and the person sitting in it on every loop step.',
      },
      {
        term: 'in operator on dict',
        syntax: 'if need in seen:',
        whyUsed: 'Searches dictionary keys using hashing in O(1) instead of checking every element one by one.',
        beginnerAnalogy: 'Like checking a labeled coat hook instead of digging through the whole pile.',
      },
    ],
    edgeCases: [
      'Negative numbers like [-3, 4, 3, 90], target = 0.',
      'Duplicate values like [3, 3], target = 6 (works because we check before inserting!).',
      'Same value doubled: [3, 2, 4], target = 6 must return [1, 2], NOT [0, 0].',
    ],
    relatedQuestions: [
      {
        question: 'What if the input array is already sorted? Can you solve it in O(1) extra space?',
        difficulty: 'Medium',
        hint: 'Place one pointer at the start and one at the end.',
        answerOutline: 'Yes! Two Pointers: if nums[l] + nums[r] > target decrement r, if smaller increment l. Runs in O(n) time and O(1) space (Two Sum II).',
      },
      {
        question: 'How would you extend this to find all unique triplets that sum to zero (3Sum)?',
        difficulty: 'Medium',
        hint: 'Sort the array, fix one element i, then run Two Pointers on i+1..n-1.',
        answerOutline: 'Sort first, skip duplicate values of i, l, and r to avoid duplicate triplets. Runs in O(n²) time.',
      },
      {
        question: 'What if there are multiple valid pairs and you must return the pair with the smallest second index?',
        difficulty: 'Easy',
        hint: 'Think about the order in which our single loop discovers pairs.',
        answerOutline: 'Our existing left-to-right loop already hits the smallest second index i first!',
      },
    ],
    quickCheck: {
      prompt: 'Why must we check `if need in seen:` BEFORE running `seen[num] = i`?',
      options: [
        'To avoid KeyError in Python',
        'So an element cannot match with itself when 2 * num == target',
        'Because Python dicts cannot be modified inside a loop otherwise',
        'To make the code run in O(1) space',
      ],
      correctIndex: 1,
      explanation: 'If target is 6 and num is 3, inserting 3 first would immediately find 3 inside seen and wrongly return [0, 0].',
    },
  },
  {
    id: 'best-time-stocks',
    sessionId: 1,
    domainId: 'arrays',
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    pattern: 'Running Minimum / Greedy Pass',
    visualizerKind: 'array',
    problemStatement:
      'Given an array prices where prices[i] is the stock price on day i, choose a single day to buy and a later day to sell to maximize profit. Return 0 if no profit is possible.',
    exampleInput: 'prices = [7, 1, 5, 3, 6, 4]',
    exampleOutput: '5 (buy at 1, sell at 6)',
    intuition:
      'If you decide to sell today, your best possible profit uses the cheapest price seen strictly before today. Track that cheapest price as you walk left to right.',
    bruteForce: {
      approach: 'Try every buy day i and every later sell day j > i, keeping the maximum prices[j] - prices[i].',
      time: 'O(n²)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Maintain min_price seen so far and max_profit achievable so far in a single pass.',
      time: 'O(n)',
      space: 'O(1)',
      steps: [
        'Initialize min_price = float("inf") and max_profit = 0.',
        'For each price in prices:',
        'Update min_price if today’s price is cheaper.',
        'Else compute today’s profit = price - min_price and update max_profit.',
      ],
    },
    pythonCode: `def max_profit(prices):
    min_price = float("inf")
    best = 0
    for price in prices:
        if price < min_price:
            min_price = price
        else:
            best = max(best, price - min_price)
    return best`,
    lineNotes: [
      { line: 1, explanation: 'Takes the list of daily stock prices.', pythonConcept: 'def function' },
      { line: 2, explanation: 'Sets min_price to positive infinity so the very first real price is guaranteed to be smaller.', pythonConcept: 'float("inf")' },
      { line: 3, explanation: 'Sets best profit to 0 because you can choose not to trade if prices only drop.', pythonConcept: 'Variable init' },
      { line: 4, explanation: 'Loops directly over each price value since we don’t need the day index.', pythonConcept: 'for-in loop' },
      { line: 5, explanation: 'Checks if today is a new lowest buying opportunity.', pythonConcept: 'if branch' },
      { line: 6, explanation: 'Updates our remembered cheapest buy price.', pythonConcept: 'Assignment' },
      { line: 7, explanation: 'Only calculates profit when today is NOT lower than min_price (profit >= 0).', pythonConcept: 'else branch' },
      { line: 8, explanation: 'Compares previous best profit with selling today and keeps whichever is larger.', pythonConcept: 'max()' },
      { line: 9, explanation: 'Returns the highest achievable profit across all days.', pythonConcept: 'return' },
    ],
    pythonConceptsUsed: [
      {
        term: 'float("inf")',
        syntax: 'min_price = float("inf")',
        whyUsed: 'Guarantees any real number in the array will be smaller without guessing a magic constant like 999999.',
        beginnerAnalogy: 'Starting your personal-best race timer at "infinite seconds" so your first real run always sets the record.',
      },
      {
        term: 'max(a, b)',
        syntax: 'best = max(best, price - min_price)',
        whyUsed: 'Built-in Python helper that cleanly replaces a 2-line if statement.',
        beginnerAnalogy: 'A trophy shelf that keeps whichever score is higher.',
      },
    ],
    edgeCases: [
      'Strictly decreasing prices [7, 6, 4, 3, 1] should return 0.',
      'Single-day array [5] returns 0 (cannot sell on a later day).',
      'Empty list [] returns 0 safely.',
    ],
    relatedQuestions: [
      {
        question: 'What if you are allowed to buy and sell as many times as you want (Stock II)?',
        difficulty: 'Medium',
        hint: 'Add up every positive upward jump between consecutive days.',
        answerOutline: 'Sum max(0, prices[i] - prices[i-1]) for every i from 1 to n-1. Capturing every rising slope equals optimal multi-transaction profit in O(n).',
      },
      {
        question: 'What if you can make at most 2 transactions (Stock III)?',
        difficulty: 'Hard',
        hint: 'Track 4 states: first buy, first sell, second buy, second sell.',
        answerOutline: 'Maintain dynamic states buy1, sell1, buy2, sell2 updated in one O(n) pass with O(1) space.',
      },
    ],
    quickCheck: {
      prompt: 'For prices = [7, 6, 4, 3, 1], what does `max_profit` return?',
      options: ['-1', '0', '1', 'None'],
      correctIndex: 1,
      explanation: 'Every price becomes the new min_price, so best stays initialized at 0.',
    },
  },
  {
    id: 'sort-colors',
    sessionId: 1,
    domainId: 'arrays',
    title: 'Sort 0, 1 and 2 (Dutch National Flag)',
    difficulty: 'Medium',
    pattern: 'Three-Way Partitioning',
    visualizerKind: 'array',
    problemStatement:
      'Sort an array containing only 0s, 1s, and 2s in-place in a single pass with O(1) extra space.',
    exampleInput: 'nums = [2, 0, 2, 1, 1, 0]',
    exampleOutput: '[0, 0, 1, 1, 2, 2]',
    intuition:
      'Divide the array into four zones using three pointers: 0s live before `low`, 1s live between `low` and `mid`, unknown items live between `mid` and `high`, and 2s live after `high`. Each step shrinks the unknown zone by 1.',
    bruteForce: {
      approach: 'Use built-in sorting or count 0s, 1s, and 2s in pass 1 and rewrite in pass 2.',
      time: 'O(n log n) or 2-pass O(n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Dutch National Flag algorithm with pointers low, mid, high in a single pass.',
      time: 'O(n)',
      space: 'O(1)',
      steps: [
        'Start low = 0, mid = 0, high = len(nums) - 1.',
        'While mid <= high:',
        'If nums[mid] == 0: swap with low, advance BOTH low and mid.',
        'If nums[mid] == 1: already in middle zone, advance mid.',
        'If nums[mid] == 2: swap with high, decrement ONLY high (re-check swapped value!).',
      ],
    },
    pythonCode: `def sort_colors(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
    return nums`,
    lineNotes: [
      { line: 2, explanation: 'Unpacks three variables in one clean line; high points to the last valid index.', pythonConcept: 'Multiple assignment' },
      { line: 3, explanation: 'Keeps running until the unknown region [mid..high] becomes completely empty.', pythonConcept: 'while loop' },
      { line: 5, explanation: 'Swaps elements directly without needing a temporary variable temp!', pythonConcept: 'Tuple unpacking swap' },
      { line: 6, explanation: 'Expands the confirmed 0s region on the left.', pythonConcept: 'Augmented assign +=' },
      { line: 7, explanation: 'Safe to advance mid because anything at low was already scanned (a 0 or 1).', pythonConcept: 'Invariant' },
      { line: 8, explanation: '1 already belongs in the middle region, so leave it and keep walking.', pythonConcept: 'elif branch' },
      { line: 11, explanation: 'Sends the 2 straight to the tail region.', pythonConcept: 'Tuple swap' },
      { line: 12, explanation: 'Shrinks high ONLY—do NOT increment mid because the new value swapped from high has not been inspected yet!', pythonConcept: 'Critical invariant' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Tuple Unpacking Swap',
        syntax: 'nums[a], nums[b] = nums[b], nums[a]',
        whyUsed: 'Swaps two values cleanly in one atomic Python statement without declaring a `temp` variable.',
        beginnerAnalogy: 'Two hands swapping cups simultaneously instead of setting one down on the table.',
      },
      {
        term: 'while mid <= high',
        syntax: 'while mid <= high:',
        whyUsed: 'Because we shrink `high` conditionally and advance `mid` conditionally, a `for` loop cannot control pointer movement.',
        beginnerAnalogy: 'A custom conveyor belt where you decide when to step forward vs inspect again.',
      },
    ],
    edgeCases: [
      'All elements identical: [2, 2, 2] or [0, 0, 0].',
      'Already sorted [0, 1, 2] or reverse sorted [2, 1, 0].',
      'Single element [1] or empty list [].',
    ],
    relatedQuestions: [
      {
        question: 'Why do we NOT increment `mid` after swapping `nums[mid]` with `nums[high]`?',
        difficulty: 'Easy',
        hint: 'What do you know about the value that came from index `high`?',
        answerOutline: 'The element from index `high` was in the unexamined zone—it could be 0, 1, or another 2. Skipping it would leave a 0 or 2 stranded in the middle!',
      },
      {
        question: 'How does Dutch National Flag improve QuickSort?',
        difficulty: 'Medium',
        hint: 'Think about arrays full of duplicate pivot values.',
        answerOutline: '3-way partitioning groups all equal pivots together so recursion skips them, preventing QuickSort from degrading to O(n²) on duplicate-heavy inputs.',
      },
    ],
    quickCheck: {
      prompt: 'Which invariant is ALWAYS true before every iteration of `while mid <= high`?',
      options: [
        'Indices 0..mid-1 contain only 0s',
        'Indices high+1..n-1 contain only 2s',
        'Indices 0..low-1 contain only 1s',
        'Indices low..high are sorted',
      ],
      correctIndex: 1,
      explanation: 'Every time we see a 2 we swap it into `high` and decrement `high`, so everything strictly to the right of `high` is guaranteed to be 2.',
    },
  },

  // ================= SESSION 2: Advance Array-II =================
  {
    id: 'container-water',
    sessionId: 2,
    domainId: 'arrays',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    pattern: 'Opposite-End Two Pointers',
    visualizerKind: 'array',
    problemStatement:
      'Given n vertical line heights, pick two lines that together with the x-axis hold the most water. Return the maximum area.',
    exampleInput: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
    exampleOutput: '49 (between heights 8 and 7, width 7)',
    intuition:
      'Start as wide as possible (`left = 0`, `right = n - 1`). Area = `min(height[left], height[right]) * (right - left)`. Since shrinking width hurts area, the only chance to beat the current best is to replace the shorter bottleneck wall with a taller one.',
    bruteForce: {
      approach: 'Check all pairs (i, j) and compute min(height[i], height[j]) * (j - i).',
      time: 'O(n²)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Move the pointer pointing to the shorter wall inward on every step.',
      time: 'O(n)',
      space: 'O(1)',
      steps: [
        'Initialize left = 0, right = len(height) - 1, best = 0.',
        'While left < right, compute current area limited by the shorter wall.',
        'Update best = max(best, area).',
        'If height[left] < height[right], move left += 1; otherwise move right -= 1.',
      ],
    },
    pythonCode: `def max_area(height):
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        width = right - left
        h = min(height[left], height[right])
        best = max(best, width * h)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best`,
    lineNotes: [
      { line: 2, explanation: 'Places pointers at the far left and far right walls for maximum initial width.', pythonConcept: 'Multiple assignment' },
      { line: 4, explanation: 'Stops when pointers meet—two identical lines have 0 width.', pythonConcept: 'while loop' },
      { line: 5, explanation: 'Distance between the two walls.', pythonConcept: 'Subtraction' },
      { line: 6, explanation: 'Water spills over the shorter wall, so area is capped by min().', pythonConcept: 'min()' },
      { line: 7, explanation: 'Updates global maximum area found so far.', pythonConcept: 'max()' },
      { line: 8, explanation: 'Moves whichever side is limiting the height right now.', pythonConcept: 'Greedy choice' },
    ],
    pythonConceptsUsed: [
      {
        term: 'min() and max()',
        syntax: 'h = min(height[left], height[right])',
        whyUsed: 'Expresses the exact physical rule (shorter wall caps height, best keeps largest area) clearly.',
        beginnerAnalogy: 'A bucket holds water only up to its lowest crack.',
      },
    ],
    edgeCases: [
      'Only 2 lines: [1, 1] -> area 1.',
      'Contains zero-height bars: [0, 2, 0] -> area 0.',
      'Equal tall heights in the middle vs shorter wide ends.',
    ],
    relatedQuestions: [
      {
        question: 'If height[left] == height[right], does it matter which pointer we move?',
        difficulty: 'Medium',
        hint: 'Can either equal wall form a bigger container with anything strictly inside?',
        answerOutline: 'No! Any inner line paired with either equal wall has smaller width and at most the same height, so you can even move both pointers at once.',
      },
      {
        question: 'How is this different from Trapping Rain Water?',
        difficulty: 'Easy',
        hint: 'One picks two walls ignoring bars between; the other fills every column between bars.',
        answerOutline: 'Container With Most Water maximizes a single rectangle between 2 chosen lines; Trapping Rain Water sums water above every index blocked by bars inside.',
      },
    ],
    quickCheck: {
      prompt: 'When height[left] < height[right], why is moving `right -= 1` never better than moving `left += 1`?',
      options: [
        'Moving right increases width',
        'Every pair keeping the shorter left wall has smaller width and height still capped by height[left]',
        'Python runs faster when incrementing left',
        'Right wall must always be the maximum of the array',
      ],
      correctIndex: 1,
      explanation: 'Keeping the shorter wall while reducing width can strictly only produce a smaller area.',
    },
  },
  {
    id: 'merge-sorted-array',
    sessionId: 2,
    domainId: 'arrays',
    title: 'Merge Sorted Array',
    difficulty: 'Easy',
    pattern: 'Backward Three-Pointer Merge',
    visualizerKind: 'array',
    problemStatement:
      'Merge two sorted arrays nums1 (length m + n, last n slots are 0 placeholders) and nums2 (length n) into nums1 in sorted order in-place.',
    exampleInput: 'nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3',
    exampleOutput: '[1, 2, 2, 3, 5, 6]',
    intuition:
      'If you merge from the front, you overwrite unread elements of nums1! The empty buffer slots sit at the BACK—so place the largest elements at the back working right-to-left.',
    bruteForce: {
      approach: 'Copy nums2 into the tail of nums1 and sort nums1.',
      time: 'O((m + n) log(m + n))',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Three pointers starting from the back: i = m - 1, j = n - 1, k = m + n - 1.',
      time: 'O(m + n)',
      space: 'O(1)',
      steps: [
        'Set i = m - 1 (last real item in nums1), j = n - 1 (last in nums2), k = m + n - 1 (write slot).',
        'While both i >= 0 and j >= 0, write the larger value at nums1[k] and step backward.',
        'If nums2 still has leftover elements (j >= 0), copy them into nums1[0..j].',
      ],
    },
    pythonCode: `def merge(nums1, m, nums2, n):
    i, j, k = m - 1, n - 1, m + n - 1
    while i >= 0 and j >= 0:
        if nums1[i] > nums2[j]:
            nums1[k] = nums1[i]
            i -= 1
        else:
            nums1[k] = nums2[j]
            j -= 1
        k -= 1
    while j >= 0:
        nums1[k] = nums2[j]
        j -= 1
        k -= 1
    return nums1`,
    lineNotes: [
      { line: 2, explanation: 'Sets all three pointers at the right end of their respective regions.', pythonConcept: 'Multiple assignment' },
      { line: 3, explanation: 'Compares tail values while both arrays still have elements left.', pythonConcept: 'while + and' },
      { line: 5, explanation: 'Writes the larger element directly into the empty tail space—zero overwrites!', pythonConcept: 'In-place mutation' },
      { line: 10, explanation: 'Always moves the write cursor one step left after placing a number.', pythonConcept: 'Decrement' },
      { line: 11, explanation: 'Leftover elements from nums1 are already in their exact final positions; only nums2 needs copying!', pythonConcept: 'Cleanup loop' },
    ],
    pythonConceptsUsed: [
      {
        term: 'In-place list mutation',
        syntax: 'nums1[k] = nums2[j]',
        whyUsed: 'Updates the caller’s list directly using O(1) extra memory instead of creating a brand-new list.',
        beginnerAnalogy: 'Rearranging books directly on the shelf instead of buying a second shelf.',
      },
    ],
    edgeCases: [
      'm = 0 (nums1 only has zeros): the second while loop copies all of nums2.',
      'n = 0 (nums2 is empty): nothing changes.',
      'All elements of nums2 are smaller than nums1.',
    ],
    relatedQuestions: [
      {
        question: 'Why don’t we need a third loop `while i >= 0:` to copy remaining nums1 elements?',
        difficulty: 'Easy',
        hint: 'Where are those remaining elements sitting right now?',
        answerOutline: 'They are already sitting in sorted order at the front of nums1 where they belong!',
      },
      {
        question: 'How would you merge K sorted arrays or linked lists?',
        difficulty: 'Hard',
        hint: 'Use a Min-Heap of size K holding the front element of each list.',
        answerOutline: 'Push the first element of each of the K lists into a Min-Heap (Session 16–17). Pop the smallest and push the next element from that same list. Time: O(N log K).',
      },
    ],
    quickCheck: {
      prompt: 'What happens if you start merging forward from index 0 without extra space?',
      options: [
        'It runs twice as fast',
        'Elements from nums2 overwrite unread elements of nums1',
        'Python throws an IndexError immediately',
        'It uses O(log n) space',
      ],
      correctIndex: 1,
      explanation: 'Writing smaller nums2 values to the front destroys nums1 values you have not compared yet.',
    },
  },
  {
    id: 'trapping-rain-water',
    sessionId: 2,
    domainId: 'arrays',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    pattern: 'Two Pointers with Running Max Walls',
    visualizerKind: 'array',
    problemStatement:
      'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
    exampleInput: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]',
    exampleOutput: '6',
    intuition:
      'Water standing above bar `i` equals `min(tallest wall to its left, tallest wall to its right) - height[i]`. With two pointers, whichever side currently has the smaller max wall is already the guaranteed bottleneck—no matter how tall the middle is!',
    bruteForce: {
      approach: 'For each index i, scan left to find left_max and scan right to find right_max.',
      time: 'O(n²)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Move the pointer with the smaller current height (or max wall), updating left_max / right_max and accumulating trapped water in O(1) space.',
      time: 'O(n)',
      space: 'O(1)',
      steps: [
        'Start left = 0, right = n - 1, left_max = 0, right_max = 0, water = 0.',
        'While left < right:',
        'If height[left] < height[right]: update left_max or add left_max - height[left], then left += 1.',
        'Else: update right_max or add right_max - height[right], then right -= 1.',
      ],
    },
    pythonCode: `def trap(height):
    left, right = 0, len(height) - 1
    left_max, right_max = 0, 0
    water = 0
    while left < right:
        if height[left] < height[right]:
            if height[left] >= left_max:
                left_max = height[left]
            else:
                water += left_max - height[left]
            left += 1
        else:
            if height[right] >= right_max:
                right_max = height[right]
            else:
                water += right_max - height[right]
            right -= 1
    return water`,
    lineNotes: [
      { line: 2, explanation: 'Two boundary pointers starting at both outer walls.', pythonConcept: 'Tuple assignment' },
      { line: 3, explanation: 'Tracks the tallest wall seen from the left edge and right edge so far.', pythonConcept: 'Running max' },
      { line: 6, explanation: 'Because height[left] < height[right], the right side is tall enough to hold water up to left_max!', pythonConcept: 'Bottleneck proof' },
      { line: 8, explanation: 'A new tallest left wall cannot trap water on top of itself.', pythonConcept: 'Boundary update' },
      { line: 10, explanation: 'Adds trapped water directly above column left.', pythonConcept: 'Accumulator +=' },
      { line: 12, explanation: 'Exact mirror logic when the right wall is the lower bottleneck.', pythonConcept: 'Symmetry' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Accumulator Pattern (+=)',
        syntax: 'water += left_max - height[left]',
        whyUsed: 'Safely adds each column’s trapped depth into one running total without allocating a prefix array.',
        beginnerAnalogy: 'Pouring each cup of rainwater into one measuring jug.',
      },
    ],
    edgeCases: [
      'Fewer than 3 bars: cannot trap any water -> 0.',
      'Monotonic staircase [1, 2, 3, 4] or [4, 3, 2, 1] -> 0.',
      'Flat terrain [3, 3, 3] -> 0.',
    ],
    relatedQuestions: [
      {
        question: 'Can you also solve this using prefix and suffix max arrays?',
        difficulty: 'Medium',
        hint: 'Precompute left_max[i] and right_max[i] in two passes.',
        answerOutline: 'Yes! Easier to visualize first: water[i] = min(left_max[i], right_max[i]) - height[i]. Takes O(n) time and O(n) space, which our two-pointer version optimizes to O(1) space.',
      },
      {
        question: 'What about the 2D version (Trapping Rain Water II)?',
        difficulty: 'Hard',
        hint: 'Push all outer border cells into a Min-Heap and flood inward!',
        answerOutline: 'Uses a Min-Heap (Priority Queue) starting from the lowest boundary cell and expanding via BFS—connects Session 2 with Session 16!',
      },
    ],
    quickCheck: {
      prompt: 'When height[left] = 1, left_max = 3, and height[right] = 4, how much water is trapped at index left?',
      options: ['0', '1', '2', '3'],
      correctIndex: 2,
      explanation: 'Since right is taller (4 > 1), the water level at left is capped by left_max = 3, trapping 3 - 1 = 2 units.',
    },
  },

  // ================= SESSION 3: Binary Search-I =================
  {
    id: 'lower-bound',
    sessionId: 3,
    domainId: 'binary-search',
    title: 'Lower Bound',
    difficulty: 'Easy',
    pattern: 'Boundary Binary Search',
    visualizerKind: 'binary-search',
    problemStatement:
      'Given a sorted array arr and target, return the smallest index i such that arr[i] >= target. If all elements are smaller than target, return len(arr).',
    exampleInput: 'arr = [1, 2, 4, 4, 4, 7, 9], target = 4',
    exampleOutput: '2 (first index with value >= 4)',
    intuition:
      'Imagine coloring every element False if `< target` and True if `>= target`. You want the FIRST True! Whenever `arr[mid] >= target`, `mid` might be the answer, so keep it by setting `high = mid`.',
    bruteForce: {
      approach: 'Linear scan from index 0 returning the first i with arr[i] >= target.',
      time: 'O(n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Half-open binary search over [0, len(arr)] shrinking toward the first True position.',
      time: 'O(log n)',
      space: 'O(1)',
      steps: [
        'Set low = 0, high = len(arr) (note: NOT len(arr) - 1 so "not found" returns len(arr)).',
        'While low < high, compute mid = low + (high - low) // 2.',
        'If arr[mid] >= target, move high = mid (keep mid as candidate).',
        'Else move low = mid + 1 (discard mid and everything left of it).',
        'Return low when low == high.',
      ],
    },
    pythonCode: `def lower_bound(arr, target):
    low, high = 0, len(arr)
    while low < high:
        mid = low + (high - low) // 2
        if arr[mid] >= target:
            high = mid
        else:
            low = mid + 1
    return low`,
    lineNotes: [
      { line: 2, explanation: 'Sets high = len(arr) so if target is larger than everything, we cleanly return len(arr).', pythonConcept: 'len() & range' },
      { line: 3, explanation: 'Stops exactly when low and high converge onto one single boundary index.', pythonConcept: 'while low < high' },
      { line: 4, explanation: 'Uses // for integer division! Single / in Python creates a float like 2.0 which crashes list indexing.', pythonConcept: 'Floor division //' },
      { line: 5, explanation: 'Condition is True—first index >= target is at mid or to its left.', pythonConcept: '>= comparison' },
      { line: 6, explanation: 'Keeps mid inside the candidate range because mid could be the first occurrence.', pythonConcept: 'Candidate preservation' },
      { line: 8, explanation: 'mid is strictly < target, so it cannot be the answer—jump past it.', pythonConcept: 'Discard half' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Floor Division (//)',
        syntax: 'mid = (low + high) // 2',
        whyUsed: 'Python list indices MUST be integers (`int`), never floats (`float`).',
        beginnerAnalogy: 'Cutting a sandwich into whole slices instead of 2.5 slices.',
      },
      {
        term: 'bisect_left (stdlib)',
        syntax: 'from bisect import bisect_left',
        whyUsed: 'Python’s standard library already includes lower_bound as `bisect_left(arr, target)`!',
        beginnerAnalogy: 'Know how to build the engine by hand first, then enjoy the shortcut in contests.',
      },
    ],
    edgeCases: [
      'Target smaller than arr[0] -> returns 0.',
      'Target larger than arr[-1] -> returns len(arr).',
      'Duplicate targets -> returns the FIRST index, not just any match.',
    ],
    relatedQuestions: [
      {
        question: 'How do you find the first and last position of a target in a sorted array?',
        difficulty: 'Medium',
        hint: 'Combine Lower Bound and Upper Bound.',
        answerOutline: 'First = lower_bound(arr, target). Last = upper_bound(arr, target) - 1. If first == len(arr) or arr[first] != target, return [-1, -1].',
      },
      {
        question: 'How many times does target appear in a sorted array?',
        difficulty: 'Easy',
        hint: 'Subtract the two bounds.',
        answerOutline: 'upper_bound(arr, target) - lower_bound(arr, target) gives the exact count in O(log n)!',
      },
    ],
    quickCheck: {
      prompt: 'For arr = [2, 4, 4, 4, 8] and target = 5, what does lower_bound return?',
      options: ['1', '3', '4', '5'],
      correctIndex: 2,
      explanation: 'Index 4 holds value 8, which is the first element >= 5.',
    },
  },
  {
    id: 'upper-bound',
    sessionId: 3,
    domainId: 'binary-search',
    title: 'Upper Bound',
    difficulty: 'Easy',
    pattern: 'Boundary Binary Search',
    visualizerKind: 'binary-search',
    problemStatement:
      'Given a sorted array arr and target, return the smallest index i such that arr[i] > target (strictly greater). Return len(arr) if none exists.',
    exampleInput: 'arr = [1, 2, 4, 4, 4, 7, 9], target = 4',
    exampleOutput: '5 (index of 7, first element strictly > 4)',
    intuition:
      'Identical to Lower Bound—change just ONE character from `>=` to `>`. Now every equal value stays on the False side, pushing the boundary right past the entire block of duplicates!',
    bruteForce: {
      approach: 'Linear scan checking arr[i] > target.',
      time: 'O(n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Binary search for the first element strictly greater than target.',
      time: 'O(log n)',
      space: 'O(1)',
      steps: [
        'Initialize low = 0, high = len(arr).',
        'While low < high, compute mid = low + (high - low) // 2.',
        'If arr[mid] > target, set high = mid.',
        'Else (arr[mid] <= target), set low = mid + 1.',
        'Return low.',
      ],
    },
    pythonCode: `def upper_bound(arr, target):
    low, high = 0, len(arr)
    while low < high:
        mid = low + (high - low) // 2
        if arr[mid] > target:
            high = mid
        else:
            low = mid + 1
    return low`,
    lineNotes: [
      { line: 5, explanation: 'The ONLY difference from Lower Bound: strict > pushes past all duplicates equal to target.', pythonConcept: 'Strict >' },
      { line: 6, explanation: 'mid is strictly greater, so it stays in the search space as a candidate.', pythonConcept: 'Upper shrink' },
      { line: 8, explanation: 'arr[mid] <= target means mid cannot be strictly greater—discard left side.', pythonConcept: 'Lower shrink' },
    ],
    pythonConceptsUsed: [
      {
        term: 'bisect_right (stdlib)',
        syntax: 'from bisect import bisect_right',
        whyUsed: 'Python’s built-in equivalent of Upper Bound for fast competitive coding.',
        beginnerAnalogy: 'Finds the exact slot where inserting a new duplicate keeps everything stable at the right edge.',
      },
    ],
    edgeCases: [
      'All elements equal to target -> returns len(arr).',
      'Target absent -> returns the exact same index as lower_bound!',
    ],
    relatedQuestions: [
      {
        question: 'When are lower_bound(arr, x) and upper_bound(arr, x) equal?',
        difficulty: 'Easy',
        hint: 'When are there zero elements equal to x?',
        answerOutline: 'Whenever x is NOT present in the array—there is no block of duplicates to jump past.',
      },
    ],
    quickCheck: {
      prompt: 'Which expression gives the total count of value `x` in a sorted array `arr`?',
      options: [
        'lower_bound(arr, x) - upper_bound(arr, x)',
        'upper_bound(arr, x) - lower_bound(arr, x)',
        'upper_bound(arr, x) + lower_bound(arr, x)',
        'upper_bound(arr, x) - 1',
      ],
      correctIndex: 1,
      explanation: 'lower_bound marks the start of the `x` block and upper_bound marks the index right after it, so their difference is the exact count.',
    },
  },
  {
    id: 'koko-bananas',
    sessionId: 3,
    domainId: 'binary-search',
    title: 'Koko Eating Bananas',
    difficulty: 'Medium',
    pattern: 'Binary Search on Answer',
    visualizerKind: 'binary-search',
    problemStatement:
      'Koko has n piles of bananas and h hours. Choose the minimum integer eating speed k (bananas/hour) so she finishes all piles within h hours (each pile takes ceil(pile / k) hours).',
    exampleInput: 'piles = [3, 6, 7, 11], h = 8',
    exampleOutput: '4',
    intuition:
      'If speed k = 4 finishes in time, then speed 5, 6, 7... will ALSO finish in time! That monotonicity (`False, False, True, True`) lets us binary search over the speed range `[1, max(piles)]` instead of trying every speed one by one.',
    bruteForce: {
      approach: 'Try k = 1, 2, 3... until total hours <= h.',
      time: 'O(n * max(piles))',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Binary search speed k in [1, max(piles)] using a helper that computes hours needed at speed mid.',
      time: 'O(n log max(piles))',
      space: 'O(1)',
      steps: [
        'Search range: low = 1 (minimum possible speed), high = max(piles) (finishes every pile in 1 hour).',
        'For candidate speed mid, compute hours = sum((p + mid - 1) // mid for p in piles).',
        'If hours <= h, mid works! Try slower speed: high = mid.',
        'Else mid is too slow: low = mid + 1.',
      ],
    },
    pythonCode: `def min_eating_speed(piles, h):
    low, high = 1, max(piles)
    while low < high:
        mid = (low + high) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h:
            high = mid
        else:
            low = mid + 1
    return low`,
    lineNotes: [
      { line: 2, explanation: 'Speed must be at least 1, and never needs to exceed the largest pile.', pythonConcept: 'max(iterable)' },
      { line: 5, explanation: 'Exact integer ceiling formula `(p + mid - 1) // mid` avoids float rounding errors—summed with a memory-free generator expression.', pythonConcept: 'Generator + ceil trick' },
      { line: 6, explanation: 'Koko finished in time! Keep mid and check if an even slower speed works.', pythonConcept: 'Feasibility check' },
      { line: 9, explanation: 'Took too long—speed must be strictly faster than mid.', pythonConcept: 'Raise lower bound' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Generator Expression inside sum()',
        syntax: 'sum((p + mid - 1) // mid for p in piles)',
        whyUsed: 'Computes total hours cleanly on the fly without creating an extra temporary list.',
        beginnerAnalogy: 'Adding numbers directly on a calculator instead of writing them on scrap paper first.',
      },
      {
        term: 'Integer Ceiling Division',
        syntax: '(p + k - 1) // k',
        whyUsed: 'Gives the same result as `math.ceil(p / k)` with zero floating-point inaccuracy on huge integers.',
        beginnerAnalogy: 'If 7 bananas fit 4 per box, `(7 + 3) // 4 = 2` full boxes needed.',
      },
    ],
    edgeCases: [
      'h == len(piles): Koko must eat each pile in 1 hour -> answer is max(piles).',
      'Single huge pile [100] with h = 10 -> 10.',
    ],
    relatedQuestions: [
      {
        question: 'Recognize the same pattern: Capacity to Ship Packages Within D Days!',
        difficulty: 'Medium',
        hint: 'What are `low` and `high` for ship capacity?',
        answerOutline: 'low = max(weights), high = sum(weights). Binary search capacity and simulate greedy day packing inside the check.',
      },
      {
        question: 'Why does low start at 1 instead of 0?',
        difficulty: 'Easy',
        hint: 'What happens inside `p // mid` if mid is 0?',
        answerOutline: 'Zero division error! Plus eating 0 bananas per hour can never finish any pile.',
      },
    ],
    quickCheck: {
      prompt: 'For piles = [3, 6, 7, 11], how many hours does speed k = 4 take?',
      options: ['7', '8', '9', '10'],
      correctIndex: 1,
      explanation: 'ceil(3/4)=1, ceil(6/4)=2, ceil(7/4)=2, ceil(11/4)=3 -> 1 + 2 + 2 + 3 = 8 hours.',
    },
  },
  {
    id: 'first-bad-version',
    sessionId: 3,
    domainId: 'binary-search',
    title: 'First Bad Version',
    difficulty: 'Easy',
    pattern: 'Monotonic Predicate Search',
    visualizerKind: 'binary-search',
    problemStatement:
      'You have versions [1..n]. Once a version turns bad, every later version is also bad. Find the very first bad version using the fewest API calls to isBadVersion(v).',
    exampleInput: 'n = 10, firstBad = 7',
    exampleOutput: '7',
    intuition:
      'This is literally Lower Bound on version numbers `[1..n]` where the condition is `isBadVersion(v) == True`. Halving every step cuts 1 billion versions down to ~30 API calls!',
    bruteForce: {
      approach: 'Call isBadVersion(1), isBadVersion(2), ... until True.',
      time: 'O(n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Binary search between 1 and n keeping the leftmost bad version.',
      time: 'O(log n)',
      space: 'O(1)',
      steps: [
        'Set low = 1, high = n.',
        'While low < high, pick mid = low + (high - low) // 2.',
        'If isBadVersion(mid) is True, set high = mid.',
        'Else set low = mid + 1.',
        'Return low.',
      ],
    },
    pythonCode: `def first_bad_version(n, is_bad):
    low, high = 1, n
    while low < high:
        mid = low + (high - low) // 2
        if is_bad(mid):
            high = mid
        else:
            low = mid + 1
    return low`,
    lineNotes: [
      { line: 1, explanation: 'In Python functions can be passed as arguments just like numbers—here is_bad is a predicate function.', pythonConcept: 'First-class functions' },
      { line: 2, explanation: 'Versions are 1-indexed from 1 through n inclusive.', pythonConcept: '1-based range' },
      { line: 4, explanation: 'Classic overflow-safe midpoint formula (good habit for C++/Java interviews too).', pythonConcept: 'Midpoint math' },
      { line: 5, explanation: 'Mid is bad, so the FIRST bad version is mid or earlier.', pythonConcept: 'Predicate check' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Passing Functions as Arguments',
        syntax: 'def first_bad_version(n, is_bad):',
        whyUsed: 'Decouples the binary search logic from whatever API check determines "bad".',
        beginnerAnalogy: 'Passing a referee rulebook into a tournament bracket.',
      },
    ],
    edgeCases: [
      'n = 1 and version 1 is bad -> returns 1 immediately (0 loop iterations).',
      'First bad version is n (last version).',
    ],
    relatedQuestions: [
      {
        question: 'Why do interviewers write `low + (high - low) // 2` even though Python ints do not overflow?',
        difficulty: 'Easy',
        hint: 'Think about fixed-width 32-bit integers in C++ / Java.',
        answerOutline: 'In languages with 32-bit ints, `low + high` can exceed 2^31 - 1 and overflow negative. Writing `low + (high - low) // 2` proves awareness of that classic bug.',
      },
    ],
    quickCheck: {
      prompt: 'Roughly how many API calls does Binary Search need when n = 1,000,000?',
      options: ['20', '1,000', '100,000', '500,000'],
      correctIndex: 0,
      explanation: '2^20 is 1,048,576, so halving takes at most 20 calls!',
    },
  },

  // ================= SESSION 4: Binary Search-II =================
  {
    id: 'search-rotated-1',
    sessionId: 4,
    domainId: 'binary-search',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    pattern: 'Sorted-Half Binary Search',
    visualizerKind: 'binary-search',
    problemStatement:
      'Given a sorted array with distinct elements rotated at some unknown pivot (e.g. [4,5,6,7,0,1,2]), find the index of target in O(log n) time or return -1.',
    exampleInput: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0',
    exampleOutput: '4',
    intuition:
      'Whenever you slice a rotated sorted array in half at `mid`, AT LEAST ONE half is completely sorted. Figure out which half is sorted, check if target falls inside its range, and throw away the other half!',
    bruteForce: {
      approach: 'Linear scan over nums.',
      time: 'O(n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Compare nums[low] <= nums[mid] to identify the sorted half at every binary search step.',
      time: 'O(log n)',
      space: 'O(1)',
      steps: [
        'If nums[mid] == target, return mid.',
        'If nums[low] <= nums[mid], left half [low..mid] is sorted: check if nums[low] <= target < nums[mid].',
        'Otherwise right half [mid..high] is sorted: check if nums[mid] < target <= nums[high].',
        'Narrow low or high accordingly.',
      ],
    },
    pythonCode: `def search_rotated(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
    return -1`,
    lineNotes: [
      { line: 3, explanation: 'Uses <= because we return -1 if target is missing and want to inspect the final 1-element case.', pythonConcept: 'Inclusive search' },
      { line: 7, explanation: 'Must be <= (not <) so a 2-element subarray like [3, 1] where low == mid treats the left half as sorted.', pythonConcept: 'Edge condition <=' },
      { line: 8, explanation: 'Python lets you chain comparisons naturally—reads just like math!', pythonConcept: 'Chained comparison' },
      { line: 17, explanation: 'Target was never found anywhere in nums.', pythonConcept: 'Sentinel -1' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Chained Comparisons',
        syntax: 'nums[low] <= target < nums[mid]',
        whyUsed: 'Equivalent to `nums[low] <= target and target < nums[mid]`, shorter and easier to read without bugs.',
        beginnerAnalogy: 'Just like writing 1 ≤ x < 5 in math class.',
      },
    ],
    edgeCases: [
      'Unrotated array [1, 2, 3, 4].',
      '2-element rotated array [3, 1], searching for 1.',
      'Target not present -> returns -1.',
    ],
    relatedQuestions: [
      {
        question: 'How do you find the MINIMUM element in a rotated sorted array?',
        difficulty: 'Medium',
        hint: 'Compare nums[mid] against nums[high].',
        answerOutline: 'If nums[mid] > nums[high], the drop (minimum) must be in the right half (low = mid + 1); otherwise keep mid (high = mid).',
      },
    ],
    quickCheck: {
      prompt: 'In [6, 7, 1, 2, 3, 4, 5], low=0 (6), mid=3 (2), high=6 (5). Which half is sorted?',
      options: ['Left half [6..2]', 'Right half [2..5]', 'Both halves', 'Neither half'],
      correctIndex: 1,
      explanation: 'nums[low] (6) > nums[mid] (2), so the rotation drop occurred on the left, meaning the right half [2,3,4,5] is cleanly sorted.',
    },
  },
  {
    id: 'search-rotated-2',
    sessionId: 4,
    domainId: 'binary-search',
    title: 'Search in Rotated Sorted Array II',
    difficulty: 'Medium',
    pattern: 'Binary Search with Duplicate Tie-Breaker',
    visualizerKind: 'binary-search',
    problemStatement:
      'Same as Rotated Sorted Array, EXCEPT nums may contain duplicates. Return True if target exists, False otherwise.',
    exampleInput: 'nums = [2, 5, 6, 0, 0, 1, 2], target = 0',
    exampleOutput: 'True',
    intuition:
      'Duplicates introduce one sneaky trap: when `nums[low] == nums[mid] == nums[high]`, like `[3, 1, 3, 3, 3]`, you cannot tell which side is sorted! Since `nums[mid] != target`, safely peel off both duplicate endpoints (`low += 1; high -= 1`).',
    bruteForce: {
      approach: 'Check `target in nums`.',
      time: 'O(n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Add one 3-line duplicate guard before the standard rotated-array check.',
      time: 'O(log n) avg, O(n) worst',
      space: 'O(1)',
      steps: [
        'If nums[mid] == target, return True.',
        'If nums[low] == nums[mid] == nums[high], shrink low += 1 and high -= 1 and continue.',
        'Otherwise reuse exact same sorted-half logic from Rotated Array I.',
      ],
    },
    pythonCode: `def search_rotated_dups(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return True
        if nums[low] == nums[mid] == nums[high]:
            low += 1
            high -= 1
            continue
        if nums[low] <= nums[mid]:
            if nums[low] <= target < nums[mid]:
                high = mid - 1
            else:
                low = mid + 1
        else:
            if nums[mid] < target <= nums[high]:
                low = mid + 1
            else:
                high = mid - 1
    return False`,
    lineNotes: [
      { line: 7, explanation: 'Python allows triple equality chaining `a == b == c` to catch the ambiguous duplicate case.', pythonConcept: 'Triple equality' },
      { line: 8, explanation: 'Since nums[mid] != target, neither nums[low] nor nums[high] equals target—safe to discard both!', pythonConcept: 'Safe shrink' },
      { line: 10, explanation: 'Skips straight to the next while iteration to recompute mid.', pythonConcept: 'continue' },
    ],
    pythonConceptsUsed: [
      {
        term: 'continue statement',
        syntax: 'if ...: low += 1; high -= 1; continue',
        whyUsed: 'Restarts the loop immediately so we re-evaluate `mid` after peeling off ambiguous duplicates.',
        beginnerAnalogy: 'Pressing "re-deal" before making a decision.',
      },
    ],
    edgeCases: [
      'All elements equal [1, 1, 1, 1, 1], target = 2 -> degrades cleanly to O(n) and returns False.',
      '[1, 0, 1, 1, 1], target = 0 -> shrinks ends until left/right halves become distinguishable.',
    ],
    relatedQuestions: [
      {
        question: 'Why does the worst-case time complexity degrade from O(log n) to O(n)?',
        difficulty: 'Easy',
        hint: 'Consider an array full of 1s with one hidden 2.',
        answerOutline: 'On `[1, 1, ..., 2, ..., 1]`, every step sees `nums[low] == nums[mid] == nums[high]` and only shrinks by 2 indices instead of halving the array.',
      },
    ],
    quickCheck: {
      prompt: 'When nums[low] == nums[mid] == nums[high] and nums[mid] != target, why is it safe to discard both ends?',
      options: [
        'Both ends are guaranteed to be strictly less than target',
        'Both ends have the same value as nums[mid], which we already proved is NOT target',
        'Sorted arrays cannot have target at endpoints',
        'Duplicates always occur at the pivot only',
      ],
      correctIndex: 1,
      explanation: 'Since nums[low] and nums[high] equal nums[mid], and nums[mid] != target, neither endpoint can be the answer.',
    },
  },
  {
    id: 'aggressive-cows',
    sessionId: 4,
    domainId: 'binary-search',
    title: 'Aggressive Cows',
    difficulty: 'Hard',
    pattern: 'Binary Search on Answer + Greedy Check',
    visualizerKind: 'binary-search',
    problemStatement:
      'Given stall positions on a number line and k cows, place all k cows in stalls so the MINIMUM distance between any two cows is as LARGE as possible.',
    exampleInput: 'stalls = [1, 2, 4, 8, 9], k = 3',
    exampleOutput: '3 (cows at stalls 1, 4, 8)',
    intuition:
      'Ask a simpler yes/no question: "Can we place k cows at least `d` units apart?" Place the first cow at stall 0 greedily, then place each next cow at the first stall >= last_pos + d. Because larger distances are strictly harder, binary search `d` to find the LARGEST `True`!',
    bruteForce: {
      approach: 'Test every distance d = 1, 2, ... up to stalls[-1] - stalls[0] until placement fails.',
      time: 'O(n * range)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Sort stalls, then binary search the maximum feasible distance using a greedy placement helper.',
      time: 'O(n log n + n log(max_dist))',
      space: 'O(1)',
      steps: [
        'Sort stall positions ascending.',
        'Search distance between low = 1 and high = stalls[-1] - stalls[0].',
        'Use greedy check can_place(dist) starting at stalls[0].',
        'If True, record ans = mid and try BIGGER distance (low = mid + 1).',
        'If False, try smaller distance (high = mid - 1).',
      ],
    },
    pythonCode: `def aggressive_cows(stalls, k):
    stalls.sort()
    def can_place(min_dist):
        placed, last = 1, stalls[0]
        for pos in stalls[1:]:
            if pos - last >= min_dist:
                placed += 1
                last = pos
                if placed == k:
                    return True
        return False

    low, high = 1, stalls[-1] - stalls[0]
    ans = 0
    while low <= high:
        mid = (low + high) // 2
        if can_place(mid):
            ans = mid
            low = mid + 1
        else:
            high = mid - 1
    return ans`,
    lineNotes: [
      { line: 2, explanation: 'Sorting is mandatory so greedy left-to-right placement works!', pythonConcept: 'list.sort()' },
      { line: 3, explanation: 'Nested helper function keeps the feasibility check clean and readable.', pythonConcept: 'Nested def' },
      { line: 5, explanation: 'Slices stalls[1:] to skip stall 0 where the first cow already sits.', pythonConcept: 'List slicing' },
      { line: 13, explanation: 'Negative index stalls[-1] grabs the largest (last) stall directly!', pythonConcept: 'Negative indexing' },
      { line: 18, explanation: 'Saves mid because we want the LARGEST valid distance, then searches right.', pythonConcept: 'Maximize True' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Negative Indexing',
        syntax: 'stalls[-1]',
        whyUsed: 'Cleanly accesses the last element of a sorted list without writing `stalls[len(stalls) - 1]`.',
        beginnerAnalogy: 'Counting backward from the finish line.',
      },
      {
        term: 'list.sort() vs sorted()',
        syntax: 'stalls.sort()',
        whyUsed: 'Sorts in-place using O(1) extra reference space; use `sorted(stalls)` if you must not mutate the input.',
        beginnerAnalogy: 'Sorting the cards in your hand vs copying them onto a new table first.',
      },
    ],
    edgeCases: [
      'Unsorted input stalls like [9, 1, 4, 8, 2].',
      'k = 2 -> always equals stalls[-1] - stalls[0].',
      'k == len(stalls) -> answer is the smallest gap between adjacent sorted stalls.',
    ],
    relatedQuestions: [
      {
        question: 'Compare Aggressive Cows with Koko Eating Bananas—what flips in the binary search?',
        difficulty: 'Medium',
        hint: 'One finds the FIRST True; the other finds the LAST True.',
        answerOutline: 'Koko minimizes a feasible value (T -> move left). Aggressive Cows maximizes a feasible value (T -> save answer and move right).',
      },
      {
        question: 'What is the twin classic problem of Aggressive Cows?',
        difficulty: 'Hard',
        hint: 'Split books among students minimizing the maximum pages read.',
        answerOutline: 'Book Allocation / Split Array Largest Sum—exact same Binary Search on Answer + greedy check!',
      },
    ],
    quickCheck: {
      prompt: 'For sorted stalls [1, 2, 4, 8, 9] and k = 3, is min_dist = 4 feasible?',
      options: ['Yes (1, 5, 9)', 'Yes (1, 4, 8)', 'No — only 2 cows fit', 'Yes (2, 6, 9)'],
      correctIndex: 2,
      explanation: 'Cow 1 at stall 1 -> next stall at distance >= 4 is stall 8 (gap 7) -> no stall left >= 12. Only 2 cows fit!',
    },
  },
];
