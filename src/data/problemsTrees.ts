import type { Problem } from '../types';

export const PROBLEMS_TREES: Problem[] = [
  // ================= SESSION 5: Binary Tree Introduction =================
  {
    id: 'tree-intro-types',
    sessionId: 5,
    domainId: 'trees',
    title: 'Introduction & Types of Binary Trees',
    difficulty: 'Easy',
    pattern: 'Structural Taxonomy & Properties',
    visualizerKind: 'tree',
    problemStatement:
      'Understand tree terminology (root, edge, leaf, height, depth, degree) and distinguish all 6 core binary tree types: Full, Complete, Perfect, Balanced, Skewed/Degenerate, and Binary Search Tree.',
    exampleInput: 'Sample 7-node Perfect Binary Tree (levels 0, 1, 2)',
    exampleOutput: 'height = 2 (edges), nodes = 2^(h+1) - 1 = 7',
    intuition:
      'Every tree problem becomes dramatically easier when you recognize its shape: a Complete tree has no gaps (ideal for array-backed Heaps), a Balanced tree guarantees O(log n) height, and a Skewed tree behaves like a slow linked list of height O(n).',
    bruteForce: {
      approach: 'Traverse every node inspecting child counts and depths separately.',
      time: 'O(n²)',
      space: 'O(n)',
    },
    optimal: {
      approach: 'Classify tree properties cleanly in a single BFS/DFS pass using node index and child counts.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'Full: every node has strictly 0 or 2 children (never 1).',
        'Complete: all levels filled except possibly last, which fills strictly left-to-right.',
        'Perfect: every internal node has 2 children AND all leaves sit at the exact same depth.',
        'Balanced: for every node, |height(left) - height(right)| <= 1.',
        'Skewed/Degenerate: every parent has at most 1 child (acts like a Linked List).',
      ],
    },
    pythonCode: `from collections import deque

def classify_tree(root):
    if not root:
        return {"full": True, "complete": True}
    is_full = True
    is_complete = True
    seen_null = False
    q = deque([root])
    while q:
        node = q.popleft()
        if not node:
            seen_null = True
            continue
        if seen_null:
            is_complete = False
        if bool(node.left) != bool(node.right):
            is_full = False
        q.append(node.left)
        q.append(node.right)
    return {"full": is_full, "complete": is_complete}`,
    lineNotes: [
      { line: 5, explanation: 'Returns a Python dictionary mapping property names to True/False results.', pythonConcept: 'dict return' },
      { line: 12, explanation: 'In a Complete tree, once we see ANY empty (None) slot in BFS order, no real node may appear after it.', pythonConcept: 'seen_null flag' },
      { line: 17, explanation: 'Converts child pointers to booleans: True != False means the node has exactly 1 child (NOT full!).', pythonConcept: 'bool() XOR trick' },
    ],
    pythonConceptsUsed: [
      {
        term: 'bool(a) != bool(b)',
        syntax: 'if bool(node.left) != bool(node.right):',
        whyUsed: 'Cleanly checks "exactly one child exists" (logical XOR) in Python.',
        beginnerAnalogy: 'Checking whether a doorway has only one door installed instead of zero or two.',
      },
    ],
    edgeCases: [
      'Empty tree (root = None).',
      'Single root node is simultaneously Full, Complete, Perfect, and Balanced!',
      'A tree can be Full without being Complete, or Complete without being Full.',
    ],
    relatedQuestions: [
      {
        question: 'Can a Complete Binary Tree with n nodes have height O(n)?',
        difficulty: 'Easy',
        hint: 'Every level except the last is completely packed.',
        answerOutline: 'No! Its height is strictly floor(log2(n)), which is why Heaps guarantee O(log n) push/pop.',
      },
      {
        question: 'In a Full Binary Tree with L leaves, how many internal nodes does it have?',
        difficulty: 'Medium',
        hint: 'Try small examples: 1 leaf -> 0 internal, 2 leaves -> 1, 3 leaves -> 2.',
        answerOutline: 'Always L - 1 internal nodes! Total nodes = 2L - 1.',
      },
    ],
    quickCheck: {
      prompt: 'Which tree type guarantees every node has either 0 or 2 children?',
      options: ['Complete Binary Tree', 'Skewed Tree', 'Full Binary Tree', 'Heap'],
      correctIndex: 2,
      explanation: 'A Full (Strict/Proper) Binary Tree forbids nodes with a single child.',
    },
  },
  {
    id: 'tree-implementation',
    sessionId: 5,
    domainId: 'trees',
    title: 'Implementation of Binary Tree',
    difficulty: 'Easy',
    pattern: 'Node Blueprint & Level-Order Build',
    visualizerKind: 'tree',
    problemStatement:
      'Design a Binary Tree node class and build a tree cleanly from a level-order list (using None for missing children).',
    exampleInput: 'level_order = [1, 2, 3, 4, 5, None, 7]',
    exampleOutput: 'Tree with root 1, left 2 (children 4, 5), right 3 (right child 7)',
    intuition:
      'Use a queue to hand out children level by level: pop the front parent, attach the next value as its left child (if not None) and push it, then attach the following value as its right child and push it.',
    bruteForce: {
      approach: 'Manually wire root.left.right = TreeNode(...) line by line.',
      time: 'O(n)',
      space: 'O(1)',
    },
    optimal: {
      approach: 'Queue-driven level-order builder from an array.',
      time: 'O(n)',
      space: 'O(n)',
      steps: [
        'Create root from values[0] and place it inside deque.',
        'Keep index i = 1.',
        'While queue is non-empty and i < len(values): attach left child if not None, then right child if not None.',
      ],
    },
    pythonCode: `from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(values):
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    q = deque([root])
    i = 1
    while q and i < len(values):
        parent = q.popleft()
        if values[i] is not None:
            parent.left = TreeNode(values[i])
            q.append(parent.left)
        i += 1
        if i < len(values) and values[i] is not None:
            parent.right = TreeNode(values[i])
            q.append(parent.right)
        i += 1
    return root`,
    lineNotes: [
      { line: 3, explanation: 'Defines the blueprint for every node inside a binary tree.', pythonConcept: 'class & OOP' },
      { line: 4, explanation: 'Constructor runs automatically when you call TreeNode(5). Default args let left/right start empty.', pythonConcept: '__init__ defaults' },
      { line: 10, explanation: 'Uses `is None` (NOT `if not values[0]:`) so a valid node value of `0` is never mistaken for empty!', pythonConcept: 'is None vs falsy' },
      { line: 16, explanation: 'Removes the earliest parent waiting for children in O(1).', pythonConcept: 'deque.popleft()' },
    ],
    pythonConceptsUsed: [
      {
        term: 'is None vs if not x',
        syntax: 'if values[i] is not None:',
        whyUsed: 'Because `0` is falsy in Python! Writing `if values[i]:` would silently skip a node whose value is 0.',
        beginnerAnalogy: 'Checking whether a box is actually empty instead of treating a "$0" price tag as "missing".',
      },
      {
        term: 'self parameter',
        syntax: 'self.val = val',
        whyUsed: 'Refers to the specific TreeNode object being created so each node stores its own independent val/left/right.',
        beginnerAnalogy: 'A sticky note reading "MY value" inside each individual box.',
      },
    ],
    edgeCases: [
      'Node value equal to 0.',
      'Empty input list [].',
      'Trailing None entries at the bottom level.',
    ],
    relatedQuestions: [
      {
        question: 'How would you serialize a Binary Tree back into a list or string?',
        difficulty: 'Hard',
        hint: 'Reverse the process using BFS or Preorder with `#` markers for None.',
        answerOutline: 'Run BFS recording `node.val` or `"null"` for empty children so the exact tree structure is preserved losslessly.',
      },
    ],
    quickCheck: {
      prompt: 'Why should we write `if values[i] is not None:` instead of `if values[i]:`?',
      options: [
        'It executes faster in Python 3',
        'A node holding value 0 is falsy and would be skipped by `if values[i]:`',
        'None cannot be compared with booleans',
        'deque rejects falsy objects',
      ],
      correctIndex: 1,
      explanation: '0 evaluates to False in boolean context, so `is not None` prevents accidentally dropping zero-valued nodes.',
    },
  },

  // ================= SESSION 6: Binary Tree Traversal =================
  {
    id: 'preorder-traversal',
    sessionId: 6,
    domainId: 'trees',
    title: 'Preorder Traversal (Root → Left → Right)',
    difficulty: 'Easy',
    pattern: 'DFS Preorder (Recursive & Stack)',
    visualizerKind: 'tree',
    problemStatement:
      'Return the preorder traversal of a binary tree’s node values: visit Root first, then Left subtree, then Right subtree.',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[1, 2, 4, 5, 3, 6, 7]',
    intuition:
      'Pre = Root comes FIRST. Great for cloning/serializing trees because you create each parent before attaching its children.',
    bruteForce: { approach: 'Recursive DFS using call stack.', time: 'O(n)', space: 'O(h)' },
    optimal: {
      approach: 'Iterative stack pushes RIGHT child before LEFT child so LEFT is popped first (LIFO).',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'Push root onto stack.',
        'Pop node and append node.val to output.',
        'If node.right exists, push node.right.',
        'If node.left exists, push node.left (so it gets popped next!).',
      ],
    },
    pythonCode: `def preorder(root):
    if not root:
        return []
    stack = [root]
    out = []
    while stack:
        node = stack.pop()
        out.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return out`,
    lineNotes: [
      { line: 4, explanation: 'Regular Python list acts as a fast O(1) LIFO stack using append() and pop().', pythonConcept: 'List as Stack' },
      { line: 7, explanation: 'Removes and returns the LAST item pushed (top of stack).', pythonConcept: 'stack.pop()' },
      { line: 9, explanation: 'Pushes RIGHT first specifically so LEFT lands on top and executes first next step!', pythonConcept: 'LIFO order' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Using list as a Stack',
        syntax: 'stack.append(x); stack.pop()',
        whyUsed: 'Both operations at the END of a Python list run in O(1) amortized time.',
        beginnerAnalogy: 'A stack of cafeteria trays: last tray placed on top is the first tray grabbed.',
      },
    ],
    edgeCases: ['Empty tree returns [].', 'Skewed left-only tree hits worst-case O(n) stack height.'],
    relatedQuestions: [
      {
        question: 'Can you uniquely reconstruct a Binary Tree from Preorder and Inorder traversals?',
        difficulty: 'Medium',
        hint: 'Preorder gives the root; Inorder splits left and right subtrees!',
        answerOutline: 'Yes (assuming unique values)! Use a HashMap for O(1) inorder index lookup so reconstruction runs in O(n).',
      },
    ],
    quickCheck: {
      prompt: 'In iterative Preorder using a stack, which child do we push FIRST?',
      options: ['Left child', 'Right child', 'Whichever is smaller', 'Both simultaneously'],
      correctIndex: 1,
      explanation: 'Stacks are Last-In, First-Out—pushing Right first ensures Left sits on top and is visited before Right.',
    },
  },
  {
    id: 'inorder-traversal',
    sessionId: 6,
    domainId: 'trees',
    title: 'Inorder Traversal (Left → Root → Right)',
    difficulty: 'Easy',
    pattern: 'DFS Inorder (Recursive & Stack)',
    visualizerKind: 'tree',
    problemStatement:
      'Return the inorder traversal of a binary tree’s values: Left subtree, then Root, then Right subtree.',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[4, 2, 5, 1, 6, 3, 7]',
    intuition:
      'In = Root sits IN the middle. On any Binary Search Tree, inorder traversal reads every value out in perfectly sorted ascending order!',
    bruteForce: { approach: 'Recursive DFS visiting left, recording val, visiting right.', time: 'O(n)', space: 'O(h)' },
    optimal: {
      approach: 'Iterative stack: dive all the way left pushing ancestors, pop and record, then step right.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'While curr exists or stack is non-empty:',
        'Push curr and walk left (`curr = curr.left`) until None.',
        'Pop node, append node.val to out.',
        'Step into node.right.',
      ],
    },
    pythonCode: `def inorder(root):
    out, stack = [], []
    curr = root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        out.append(curr.val)
        curr = curr.right
    return out`,
    lineNotes: [
      { line: 4, explanation: 'Continues while either we are diving into a branch OR ancestors remain waiting on the stack.', pythonConcept: 'or condition' },
      { line: 5, explanation: 'Inner loop slides all the way to the leftmost untouched node.', pythonConcept: 'Nested while' },
      { line: 9, explanation: 'Visits the node ONLY after its entire left subtree has been finished.', pythonConcept: 'Inorder point' },
      { line: 10, explanation: 'Moves into the right subtree to repeat the exact same process.', pythonConcept: 'Right step' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Truthiness of Collections',
        syntax: 'while curr or stack:',
        whyUsed: 'An empty list `[]` evaluates to False and a non-empty list evaluates to True—idiomatic Python!',
        beginnerAnalogy: 'Checking "is there still work in my inbox?" instead of counting exact emails.',
      },
    ],
    edgeCases: ['Empty tree returns [].', 'BST produces strictly sorted ascending order.'],
    relatedQuestions: [
      {
        question: 'How do you find the Kth Smallest element inside a BST?',
        difficulty: 'Medium',
        hint: 'Stop your iterative inorder loop on the Kth pop!',
        answerOutline: 'Run iterative inorder traversal decrementing k on every pop; return `curr.val` the moment k == 0 in O(h + k) time.',
      },
    ],
    quickCheck: {
      prompt: 'Which traversal ALWAYS outputs a Binary Search Tree’s keys in sorted ascending order?',
      options: ['Preorder', 'Inorder', 'Postorder', 'Level Order'],
      correctIndex: 1,
      explanation: 'Inorder visits smaller left subtree, then node, then larger right subtree.',
    },
  },
  {
    id: 'postorder-traversal',
    sessionId: 6,
    domainId: 'trees',
    title: 'Postorder Traversal (Left → Right → Root)',
    difficulty: 'Easy',
    pattern: 'DFS Postorder (Children Before Parent)',
    visualizerKind: 'tree',
    problemStatement:
      'Return the postorder traversal of a binary tree: Left subtree, Right subtree, then Root last.',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[4, 5, 2, 6, 7, 3, 1]',
    intuition:
      'Post = Root comes LAST. Whenever a problem needs children’s answers BEFORE computing the parent’s answer (deleting a tree, computing Height, Diameter, or evaluating math expressions), you are secretly doing Postorder!',
    bruteForce: { approach: 'Recursive DFS.', time: 'O(n)', space: 'O(h)' },
    optimal: {
      approach: 'Iterative Modified Preorder (Root → Right → Left) reversed at the end via out[::-1].',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'Push root onto stack.',
        'Pop node, record node.val.',
        'Push LEFT first, then RIGHT (so Right pops before Left).',
        'Reverse the collected list using out[::-1] to get Left → Right → Root!',
      ],
    },
    pythonCode: `def postorder(root):
    if not root:
        return []
    stack, out = [root], []
    while stack:
        node = stack.pop()
        out.append(node.val)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)
    return out[::-1]`,
    lineNotes: [
      { line: 8, explanation: 'Pushes LEFT first so RIGHT pops first -> gives Root, Right, Left.', pythonConcept: 'Modified Preorder' },
      { line: 12, explanation: 'Python slice `[::-1]` reverses the list cleanly into Left, Right, Root!', pythonConcept: 'Slice reverse [::-1]' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Reverse Slicing ([::-1])',
        syntax: 'return out[::-1]',
        whyUsed: 'Step `-1` walks backward through the list, instantly flipping Root-Right-Left into Left-Right-Root.',
        beginnerAnalogy: 'Reading a playlist from the last song back to track 1.',
      },
    ],
    edgeCases: ['Empty tree returns [].', 'Root is always the VERY last element of output.'],
    relatedQuestions: [
      {
        question: 'Can you do iterative Postorder WITHOUT reversing at the end (streaming output)?',
        difficulty: 'Medium',
        hint: 'Track a `prev` pointer remembering the last visited node.',
        answerOutline: 'Yes—only visit a peeked stack top when it has no right child OR its right child equals `prev`.',
      },
    ],
    quickCheck: {
      prompt: 'Which traversal is naturally used to safely delete/free every node in a tree?',
      options: ['Preorder', 'Inorder', 'Postorder', 'Morris'],
      correctIndex: 2,
      explanation: 'Postorder frees both children first before deleting the parent holding their references.',
    },
  },
  {
    id: 'level-order-traversal',
    sessionId: 6,
    domainId: 'trees',
    title: 'Level Order Traversal (BFS)',
    difficulty: 'Medium',
    pattern: 'Queue-Driven Breadth-First Search',
    visualizerKind: 'tree',
    problemStatement:
      'Return the level-by-level traversal of a binary tree’s values from top to bottom, left to right.',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[[1], [2, 3], [4, 5, 6, 7]]',
    intuition:
      'Freeze the current queue length `level_size = len(q)` before iterating—that exact count guarantees you group all nodes belonging to one floor before moving down to the next floor.',
    bruteForce: { approach: 'Compute height and recursively collect nodes at each depth d.', time: 'O(n²)', space: 'O(h)' },
    optimal: {
      approach: 'BFS with collections.deque snapshotting len(q) per level.',
      time: 'O(n)',
      space: 'O(w) max tree width',
      steps: [
        'Initialize q = deque([root]).',
        'While q is non-empty, capture size = len(q) and create empty level list.',
        'Pop exactly `size` nodes, appending their values to level and pushing their non-null children.',
        'Append level list to levels.',
      ],
    },
    pythonCode: `from collections import deque

def level_order(root):
    if not root:
        return []
    q = deque([root])
    levels = []
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        levels.append(level)
    return levels`,
    lineNotes: [
      { line: 6, explanation: 'Always use deque (NOT a regular list) for BFS queues because popleft() is O(1)!', pythonConcept: 'collections.deque' },
      { line: 10, explanation: 'In Python, `len(q)` inside `range(len(q))` is evaluated ONCE at the start of the for loop—freezing the exact current floor!', pythonConcept: 'Loop snapshot' },
      { line: 11, explanation: 'Removes front node in O(1) time.', pythonConcept: 'popleft()' },
    ],
    pythonConceptsUsed: [
      {
        term: 'range(len(q)) Snapshot',
        syntax: 'for _ in range(len(q)):',
        whyUsed: 'Even though we push children into `q` inside the loop, `range()` locked the starting count so only this level runs!',
        beginnerAnalogy: 'Counting how many guests are already in line before serving them, even as new guests arrive at the back.',
      },
    ],
    edgeCases: ['Empty tree returns [].', 'Skewed tree creates n levels of size 1.'],
    relatedQuestions: [
      {
        question: 'How would you do Zigzag Level Order Traversal?',
        difficulty: 'Medium',
        hint: 'Reverse every odd-indexed level!',
        answerOutline: 'Keep a boolean `left_to_right` toggled every floor, appending `level[::-1]` on right-to-left floors.',
      },
    ],
    quickCheck: {
      prompt: 'Why should we use `deque.popleft()` instead of `list.pop(0)` in BFS?',
      options: [
        'list.pop(0) crashes on TreeNode objects',
        'deque.popleft() is O(1) while list.pop(0) shifts all remaining elements in O(n)',
        'deque sorts items automatically',
        'list.pop(0) deletes from the back',
      ],
      correctIndex: 1,
      explanation: 'Shifting elements left on every pop turns an O(n) BFS into O(n²).',
    },
  },
  {
    id: 'morris-traversal',
    sessionId: 6,
    domainId: 'trees',
    title: 'Morris Inorder Traversal',
    difficulty: 'Hard',
    pattern: 'O(1) Space Threaded Binary Tree',
    visualizerKind: 'tree',
    problemStatement:
      'Perform Inorder traversal in O(n) time and strictly O(1) EXTRA space—NO recursion stack and NO explicit stack!',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[4, 2, 5, 1, 6, 3, 7] with O(1) auxiliary space',
    intuition:
      'Normal DFS uses a stack purely so you remember how to climb back up to a parent. Morris notices that every node’s inorder predecessor (rightmost node of its left subtree) has a free empty `.right` pointer—temporarily thread it back to `curr`! Return along the thread later, erase it to keep the tree untouched, and move right.',
    bruteForce: { approach: 'Standard recursive/iterative inorder traversal.', time: 'O(n)', space: 'O(h)' },
    optimal: {
      approach: 'Create temporary predecessor threads and erase them on the second visit.',
      time: 'O(n) amortized',
      space: 'O(1)',
      steps: [
        'If curr.left is None: record curr.val and move curr = curr.right.',
        'Else find pred = rightmost node inside curr.left (stopping before pred.right == curr).',
        'If pred.right is None: create thread `pred.right = curr` and step curr = curr.left.',
        'Else (thread exists — second visit!): restore `pred.right = None`, record curr.val, and step curr = curr.right.',
      ],
    },
    pythonCode: `def morris_inorder(root):
    out = []
    curr = root
    while curr:
        if not curr.left:
            out.append(curr.val)
            curr = curr.right
        else:
            pred = curr.left
            while pred.right and pred.right is not curr:
                pred = pred.right
            if not pred.right:
                pred.right = curr
                curr = curr.left
            else:
                pred.right = None
                out.append(curr.val)
                curr = curr.right
    return out`,
    lineNotes: [
      { line: 5, explanation: 'No left subtree left to visit -> record value now and follow right link (or temporary thread!).', pythonConcept: 'Base case' },
      { line: 10, explanation: 'Uses `is not curr` to check object identity so we stop when hitting our own temporary thread.', pythonConcept: 'is not identity' },
      { line: 13, explanation: 'Creates the temporary bridge back up to `curr`.', pythonConcept: 'Thread link' },
      { line: 16, explanation: 'CRITICAL: Removes the temporary bridge so the original tree structure is completely restored!', pythonConcept: 'Restore tree' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Object Identity (is / is not)',
        syntax: 'while pred.right and pred.right is not curr:',
        whyUsed: 'Checks whether two variables point to the EXACT SAME node object in memory (not just equal values).',
        beginnerAnalogy: 'Checking whether two keys open the exact same house, not just houses with the same paint color.',
      },
    ],
    edgeCases: [
      'Duplicate node values (safe because we use `is not`, not `!=`).',
      'Tree must be identical after traversal finishes.',
    ],
    relatedQuestions: [
      {
        question: 'If there is a while loop locating `pred` inside the outer loop, why is Morris still O(n)?',
        difficulty: 'Hard',
        hint: 'Count how many times each edge in the tree can be walked.',
        answerOutline: 'Each tree edge is traversed at most 3 times across the entire run, so total work is strictly linear O(n).',
      },
    ],
    quickCheck: {
      prompt: 'What happens if you forget `pred.right = None` in Morris Traversal?',
      options: [
        'Slightly higher memory usage',
        'Leaves permanent cycles in the tree, causing infinite loops later',
        'Outputs preorder instead of inorder',
        'Nothing—Python garbage collector fixes it',
      ],
      correctIndex: 1,
      explanation: 'Leaving the thread intact mutates the tree into a cyclic graph!',
    },
  },

  // ================= SESSION 7: Binary Tree-III =================
  {
    id: 'height-of-tree',
    sessionId: 7,
    domainId: 'trees',
    title: 'Height (Maximum Depth) of Binary Tree',
    difficulty: 'Easy',
    pattern: 'Postorder Divide & Conquer',
    visualizerKind: 'tree',
    problemStatement:
      'Find the maximum depth (number of nodes along the longest path from root down to any leaf).',
    exampleInput: 'root = [3, 9, 20, None, None, 15, 7]',
    exampleOutput: '3 (path 3 → 20 → 15)',
    intuition:
      'Ask your left child its height, ask your right child its height. Your own height is simply `1 + max(left_height, right_height)`!',
    bruteForce: { approach: 'Track depth parameter along every root-to-leaf path.', time: 'O(n)', space: 'O(h)' },
    optimal: {
      approach: '3-line recursive postorder formula.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'Base case: empty node `None` has height 0.',
        'Recursively compute left = max_depth(root.left) and right = max_depth(root.right).',
        'Return 1 + max(left, right).',
      ],
    },
    pythonCode: `def max_depth(root):
    if not root:
        return 0
    left_h = max_depth(root.left)
    right_h = max_depth(root.right)
    return 1 + max(left_h, right_h)`,
    lineNotes: [
      { line: 2, explanation: 'Stopping rule for recursion—without this Python raises RecursionError.', pythonConcept: 'Base case' },
      { line: 4, explanation: 'Trusts recursion to return the exact height of the left subtree.', pythonConcept: 'Recursive leap' },
      { line: 6, explanation: 'Adds 1 for the current node on top of the taller subtree.', pythonConcept: 'max()' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Recursive Base Case',
        syntax: 'if not root: return 0',
        whyUsed: 'Every recursive function must shrink toward a base case that stops infinite self-calling.',
        beginnerAnalogy: 'The bottom floor that stops you from walking downstairs forever.',
      },
    ],
    edgeCases: ['Empty tree returns 0.', 'Single root returns 1 (node-based height).'],
    relatedQuestions: [
      {
        question: 'How would you check if a tree is Height-Balanced in O(n) time?',
        difficulty: 'Medium',
        hint: 'Return -1 early the moment any subtree becomes unbalanced!',
        answerOutline: 'Compute height recursively; if left == -1 or right == -1 or abs(left - right) > 1, propagate -1 up immediately.',
      },
    ],
    quickCheck: {
      prompt: 'For a single root node with no children, what does `max_depth(root)` return here?',
      options: ['0', '1', '2', 'None'],
      correctIndex: 1,
      explanation: '1 + max(0, 0) = 1 (counting nodes). For edge-based height, the base case returns -1.',
    },
  },
  {
    id: 'same-tree',
    sessionId: 7,
    domainId: 'trees',
    title: 'Same Tree',
    difficulty: 'Easy',
    pattern: 'Simultaneous Structural Recursion',
    visualizerKind: 'tree',
    problemStatement:
      'Given roots p and q of two binary trees, return True if they are structurally identical AND have identical node values everywhere.',
    exampleInput: 'p = [1, 2, 3], q = [1, 2, 3]',
    exampleOutput: 'True',
    intuition:
      'Walk both trees side-by-side simultaneously: both empty = match; only one empty or different values = mismatch; otherwise both left subtrees AND both right subtrees must match.',
    bruteForce: { approach: 'Serialize both trees (with nulls!) and compare strings.', time: 'O(n)', space: 'O(n)' },
    optimal: {
      approach: 'Direct lockstep recursion.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'If not p and not q: return True.',
        'If not p or not q or p.val != q.val: return False.',
        'Return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right).',
      ],
    },
    pythonCode: `def is_same_tree(p, q):
    if not p and not q:
        return True
    if not p or not q or p.val != q.val:
        return False
    return (is_same_tree(p.left, q.left) and
            is_same_tree(p.right, q.right))`,
    lineNotes: [
      { line: 2, explanation: 'Both reached empty space at the exact same position -> structural match!', pythonConcept: 'and base check' },
      { line: 4, explanation: 'Safe to access p.val and q.val at the end because short-circuit `or` exits first if either is None!', pythonConcept: 'Short-circuit or' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Short-Circuit Evaluation',
        syntax: 'if not p or not q or p.val != q.val:',
        whyUsed: 'If `p` is None, Python immediately returns False without evaluating `p.val` (avoiding AttributeError).',
        beginnerAnalogy: 'Checking if both people are present before comparing their heights.',
      },
    ],
    edgeCases: ['Both empty -> True.', 'Same values but skewed differently: [1, 2] vs [1, None, 2] -> False.'],
    relatedQuestions: [
      {
        question: 'How do you check if tree B is a Subtree of tree A?',
        difficulty: 'Easy',
        hint: 'Reuse `is_same_tree` at every node of A.',
        answerOutline: 'At each node of A, return `is_same_tree(a, b)` or recurse left/right.',
      },
    ],
    quickCheck: {
      prompt: 'Are two trees with identical Inorder traversals guaranteed to be the Same Tree?',
      options: ['Yes always', 'No — different shapes can share the same Inorder output', 'Only if values are positive', 'Yes if both are balanced'],
      correctIndex: 1,
      explanation: 'For example, [2, 1, None] and [1, None, 2] both have Inorder [1, 2] yet completely different shapes!',
    },
  },
  {
    id: 'symmetric-tree',
    sessionId: 7,
    domainId: 'trees',
    title: 'Symmetric Tree',
    difficulty: 'Easy',
    pattern: 'Mirror Recursion',
    visualizerKind: 'tree',
    problemStatement:
      'Given the root of a binary tree, check whether it is a mirror image of itself around its center.',
    exampleInput: 'root = [1, 2, 2, 3, 4, 4, 3]',
    exampleOutput: 'True',
    intuition:
      'Fold the tree right down the vertical center line! Outer pairs `(a.left, b.right)` must match, AND inner pairs `(a.right, b.left)` must match.',
    bruteForce: { approach: 'Check if every BFS level list equals its reverse.', time: 'O(n)', space: 'O(w)' },
    optimal: {
      approach: 'Compare left and right subtrees with flipped mirror children.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'Call is_mirror(root.left, root.right).',
        'Both None -> True; one None or unequal vals -> False.',
        'Recurse on (a.left, b.right) AND (a.right, b.left).',
      ],
    },
    pythonCode: `def is_symmetric(root):
    def is_mirror(a, b):
        if not a and not b:
            return True
        if not a or not b or a.val != b.val:
            return False
        return is_mirror(a.left, b.right) and is_mirror(a.right, b.left)

    return not root or is_mirror(root.left, root.right)`,
    lineNotes: [
      { line: 7, explanation: 'Crossed child pairing is the entire secret: outer matches outer, inner matches inner.', pythonConcept: 'Mirror pairing' },
      { line: 9, explanation: 'Empty root is trivially symmetric; otherwise compare its left and right halves.', pythonConcept: 'Short-circuit return' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Nested Helper Function',
        syntax: 'def is_mirror(a, b):',
        whyUsed: 'Original function only receives 1 argument (`root`), while mirror comparison needs 2 arguments (`a`, `b`).',
        beginnerAnalogy: 'A clean backstage assistant called by the main function.',
      },
    ],
    edgeCases: ['[1, 2, 2, None, 3, None, 3] looks similar but is NOT symmetric (returns False!).'],
    relatedQuestions: [
      {
        question: 'How would you Invert (Mirror) a Binary Tree in-place?',
        difficulty: 'Easy',
        hint: 'Swap left and right pointers at every node recursively.',
        answerOutline: '`root.left, root.right = invert(root.right), invert(root.left)`. Runs in O(n).',
      },
    ],
    quickCheck: {
      prompt: 'For is_mirror(a, b), which recursive calls verify symmetry?',
      options: [
        'is_mirror(a.left, b.left) and is_mirror(a.right, b.right)',
        'is_mirror(a.left, b.right) and is_mirror(a.right, b.left)',
        'is_mirror(a.left, a.right)',
        'is_mirror(b.left, b.right)',
      ],
      correctIndex: 1,
      explanation: 'A mirror flips left and right, so left of A must equal right of B and vice versa.',
    },
  },

  // ================= SESSION 8: Binary Tree-IV =================
  {
    id: 'diameter-of-tree',
    sessionId: 8,
    domainId: 'trees',
    title: 'Diameter of Binary Tree',
    difficulty: 'Easy',
    pattern: 'Height Recursion with Global Best',
    visualizerKind: 'tree',
    problemStatement:
      'Find the length (number of edges) of the longest path between ANY two nodes in the tree. This path may or may not pass through the root.',
    exampleInput: 'root = [1, 2, 3, 4, 5]',
    exampleOutput: '3 (path 4 → 2 → 1 → 3)',
    intuition:
      'Every curved path in a tree has one highest "peak" node where it bends from left subtree to right subtree. At peak node `u`, that path’s edge length is simply `height(u.left) + height(u.right)`!',
    bruteForce: { approach: 'At every node call height(left) + height(right) separately.', time: 'O(n²)', space: 'O(h)' },
    optimal: {
      approach: 'Update global best diameter INSIDE the single height recursion.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'Track best = 0 outside dfs.',
        'At each node, get left_h and right_h.',
        'Update best = max(best, left_h + right_h) using nonlocal best.',
        'Return 1 + max(left_h, right_h) to parent.',
      ],
    },
    pythonCode: `def diameter(root):
    best = 0
    def height(node):
        nonlocal best
        if not node:
            return 0
        lh = height(node.left)
        rh = height(node.right)
        best = max(best, lh + rh)
        return 1 + max(lh, rh)
    height(root)
    return best`,
    lineNotes: [
      { line: 4, explanation: 'Tells Python to modify the `best` variable in the outer function instead of creating a brand-new local one!', pythonConcept: 'nonlocal keyword' },
      { line: 9, explanation: 'Tests the longest path bending right through THIS node.', pythonConcept: 'Global update' },
      { line: 10, explanation: 'Returns only the single deeper arm upward because a path to the parent cannot split both ways.', pythonConcept: 'Return value' },
    ],
    pythonConceptsUsed: [
      {
        term: 'nonlocal keyword',
        syntax: 'nonlocal best',
        whyUsed: 'Without `nonlocal`, assigning `best = ...` inside a nested function raises `UnboundLocalError`!',
        beginnerAnalogy: 'Letting a helper update the scoreboard hanging outside its room instead of writing on a secret sticky note.',
      },
    ],
    edgeCases: ['Longest path lies entirely inside one subtree (never crosses root!).', 'Single node tree has diameter 0 (0 edges).'],
    relatedQuestions: [
      {
        question: 'How does Binary Tree Maximum Path Sum generalize Diameter?',
        difficulty: 'Hard',
        hint: 'Replace edge counts `1` with `node.val` and clamp negative branches to 0.',
        answerOutline: 'Same exact pattern! `lh = max(0, dfs(left))`, `best = max(best, node.val + lh + rh)`, return `node.val + max(lh, rh)`.',
      },
    ],
    quickCheck: {
      prompt: 'What happens in Python if you remove `nonlocal best` from `diameter()`?',
      options: [
        'It still works identically',
        'Raises UnboundLocalError because Python treats best as an unassigned local variable',
        'Returns 0 silently',
        'Runs twice as slow',
      ],
      correctIndex: 1,
      explanation: 'Any assignment inside a function scopes that name locally unless declared `nonlocal` or `global`.',
    },
  },
  {
    id: 'path-sum',
    sessionId: 8,
    domainId: 'trees',
    title: 'Path Sum (Root to Leaf)',
    difficulty: 'Easy',
    pattern: 'Top-Down Remaining Sum Check',
    visualizerKind: 'tree',
    problemStatement:
      'Return True if the tree has any root-to-leaf path whose node values add up to targetSum.',
    exampleInput: 'root = [5, 4, 8, 11, None, 13, 4, 7, 2], targetSum = 22',
    exampleOutput: 'True (5 → 4 → 11 → 2 = 22)',
    intuition:
      'Subtract each node’s value from `remaining` as you step downward. You only declare victory when you land on a TRUE leaf (no left AND no right child) AND `remaining == node.val`!',
    bruteForce: { approach: 'Collect all root-to-leaf path lists and sum each.', time: 'O(n²)', space: 'O(n²)' },
    optimal: {
      approach: 'Subtract target on the fly during DFS with strict leaf validation.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'If node is None: return False.',
        'If node is a leaf (`not node.left and not node.right`): return node.val == target.',
        'Recurse left or right with `target - node.val`.',
      ],
    },
    pythonCode: `def has_path_sum(root, target):
    if not root:
        return False
    if not root.left and not root.right:
        return root.val == target
    rem = target - root.val
    return (has_path_sum(root.left, rem) or
            has_path_sum(root.right, rem))`,
    lineNotes: [
      { line: 4, explanation: 'Checks true leaf condition—prevents accepting a partial path ending at a one-child node!', pythonConcept: 'Leaf guard' },
      { line: 6, explanation: 'Passes remaining needed sum down cleanly without mutating any shared variable.', pythonConcept: 'Immutable int' },
      { line: 7, explanation: 'Short-circuit `or` stops immediately as soon as the left branch finds a valid path.', pythonConcept: 'or short-circuit' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Leaf Check Idiom',
        syntax: 'if not node.left and not node.right:',
        whyUsed: 'Ensures we only test the path sum at true endpoint leaves.',
        beginnerAnalogy: 'Only reading the scoreboard once the runner actually crosses the finish tape.',
      },
    ],
    edgeCases: ['Empty tree with target = 0 must return False.', 'Root [1, 2] with target = 1 must return False (1 is NOT a leaf!).', 'Negative node values work seamlessly.'],
    relatedQuestions: [
      {
        question: 'How would you return ALL valid root-to-leaf paths (Path Sum II)?',
        difficulty: 'Medium',
        hint: 'Backtrack with a path list, copying `list(path)` when valid.',
        answerOutline: 'Append `node.val`, recurse, save `path[:]` at valid leaves, then `path.pop()` on exit so sibling branches stay clean.',
      },
    ],
    quickCheck: {
      prompt: 'For tree [1, 2] (1 has left child 2) and target = 1, why does `has_path_sum` return False?',
      options: ['Because 1 + 2 = 3', 'Because node 1 is not a leaf node', 'Because target cannot equal root.val', 'Because right child is missing'],
      correctIndex: 1,
      explanation: 'A root-to-leaf path must end at a node with zero children.',
    },
  },
  {
    id: 'left-right-view',
    sessionId: 8,
    domainId: 'trees',
    title: 'Left & Right View of Binary Tree',
    difficulty: 'Medium',
    pattern: 'BFS Level Boundary Capture',
    visualizerKind: 'tree',
    problemStatement:
      'Return the nodes visible when looking at the binary tree from its LEFT side (first node of every level) and from its RIGHT side (last node of every level).',
    exampleInput: 'root = [1, 2, 3, None, 5, None, 4]',
    exampleOutput: 'Left: [1, 2, 5] | Right: [1, 3, 4]',
    intuition:
      'Stand to the left of each horizontal floor: you only see index `0`. Stand to the right: you only see index `size - 1`. One single BFS captures BOTH views at once!',
    bruteForce: { approach: 'Store all level arrays and grab first/last of each.', time: 'O(n)', space: 'O(n)' },
    optimal: {
      approach: 'BFS recording i == 0 (left view) and i == size - 1 (right view).',
      time: 'O(n)',
      space: 'O(w)',
      steps: [
        'Run level-order BFS using deque.',
        'Capture size = len(q).',
        'For i in range(size): if i == 0 append to left_view; if i == size - 1 append to right_view.',
      ],
    },
    pythonCode: `from collections import deque

def side_views(root):
    if not root:
        return [], []
    left_view, right_view = [], []
    q = deque([root])
    while q:
        size = len(q)
        for i in range(size):
            node = q.popleft()
            if i == 0:
                left_view.append(node.val)
            if i == size - 1:
                right_view.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return left_view, right_view`,
    lineNotes: [
      { line: 10, explanation: 'Uses i to know whether the popped node sits at the leftmost or rightmost edge of its floor.', pythonConcept: 'enumerate / index' },
      { line: 12, explanation: 'Both `if` blocks are independent (NOT `elif`) so a 1-node level appears in BOTH left and right views!', pythonConcept: 'if vs elif' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Separate if vs elif',
        syntax: 'if i == 0: ... if i == size - 1: ...',
        whyUsed: 'On a level containing only 1 node (like root), i is BOTH 0 AND size - 1.',
        beginnerAnalogy: 'When one person stands in a hallway, you see that same person from both doorways.',
      },
    ],
    edgeCases: ['Deep left branch extending past right branch still shows up in the RIGHT view!'],
    relatedQuestions: [
      {
        question: 'Can you get Right View using DFS in O(h) space?',
        difficulty: 'Medium',
        hint: 'Visit RIGHT child before LEFT child and check `if depth == len(ans):`.',
        answerOutline: 'Yes! Preorder with right-first traversal ensures the very first node seen at each depth is the rightmost one.',
      },
    ],
    quickCheck: {
      prompt: 'Why must we use two separate `if` statements instead of `if ... elif` for i == 0 and i == size - 1?',
      options: [
        'Python forbids elif inside a for loop',
        'A level with only 1 node is visible from BOTH the left side and right side',
        'To make BFS run faster',
        'Left view never includes the root',
      ],
      correctIndex: 1,
      explanation: 'At the root level, size = 1, so i = 0 equals size - 1 = 0.',
    },
  },

  // ================= SESSION 9: Binary Search Tree =================
  {
    id: 'bst-implementation',
    sessionId: 9,
    domainId: 'trees',
    title: 'Implementation of BST (Insert & Search)',
    difficulty: 'Easy',
    pattern: 'BST Ordering Property',
    visualizerKind: 'tree',
    problemStatement:
      'Implement a Binary Search Tree supporting insert(val), search(val), and sorted inorder traversal.',
    exampleInput: 'insert [8, 3, 10, 1, 6, 14, 4, 7], search 6',
    exampleOutput: 'Found 6 in 3 comparisons | Inorder: [1, 3, 4, 6, 7, 8, 10, 14]',
    intuition:
      'Every comparison discards an entire half of the tree: smaller goes LEFT, larger goes RIGHT. That gives O(log n) lookup on balanced trees!',
    bruteForce: { approach: 'Search every node like an unordered Binary Tree.', time: 'O(n)', space: 'O(h)' },
    optimal: {
      approach: 'Directed descent comparing target against node.val at each step.',
      time: 'O(h) — O(log n) balanced, O(n) skewed',
      space: 'O(1) iterative / O(h) recursive',
      steps: [
        'Insert: if root is None return TreeNode(val); if val < root.val insert left; elif val > root.val insert right.',
        'Search: walk down curr while curr exists; go left if target < curr.val else right.',
      ],
    },
    pythonCode: `class BST:
    def __init__(self):
        self.root = None

    def insert(self, val):
        def _ins(node):
            if not node:
                return TreeNode(val)
            if val < node.val:
                node.left = _ins(node.left)
            elif val > node.val:
                node.right = _ins(node.right)
            return node
        self.root = _ins(self.root)

    def search(self, target):
        curr = self.root
        while curr:
            if target == curr.val:
                return True
            curr = curr.left if target < curr.val else curr.right
        return False`,
    lineNotes: [
      { line: 10, explanation: 'Re-assigns `node.left` so a newly created child actually attaches to its parent!', pythonConcept: 'Return-and-attach' },
      { line: 21, explanation: 'Python ternary expression chooses left or right in one crisp readable line.', pythonConcept: 'Conditional expression' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Inline Conditional (Ternary)',
        syntax: 'curr = curr.left if target < curr.val else curr.right',
        whyUsed: 'Compactly expresses a simple 2-branch assignment on a single line.',
        beginnerAnalogy: 'A fork in the road sign: "Smaller? Go Left. Otherwise Go Right."',
      },
    ],
    edgeCases: ['Inserting sorted values [1, 2, 3, 4, 5] creates a skewed tree of O(n) height!'],
    relatedQuestions: [
      {
        question: 'How do real databases prevent BSTs from skewing to O(n) height?',
        difficulty: 'Medium',
        hint: 'Think of self-balancing trees or B-Trees.',
        answerOutline: 'AVL Trees, Red-Black Trees (rotations keep height O(log n)), and B+ Trees for disk storage.',
      },
    ],
    quickCheck: {
      prompt: 'What is the worst-case time complexity of searching an unbalanced BST with n nodes?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correctIndex: 2,
      explanation: 'Inserting already-sorted data creates a straight chain of height n.',
    },
  },
  {
    id: 'validate-bst',
    sessionId: 9,
    domainId: 'trees',
    title: 'Validate Binary Search Tree',
    difficulty: 'Medium',
    pattern: 'Global Range Bound Propagation',
    visualizerKind: 'tree',
    problemStatement:
      'Given the root of a binary tree, determine if it is a valid BST (strictly left < node < right for ALL descendants).',
    exampleInput: 'root = [5, 1, 7, None, None, 4, 8]',
    exampleOutput: 'False (4 is in the RIGHT subtree of 5!)',
    intuition:
      'CLASSIC TRAP: checking only `node.left.val < node.val < node.right.val` misses deep violations like 4 sitting inside 5’s right subtree! Pass down strict inherited bounds `(low, high)` from every ancestor.',
    bruteForce: { approach: 'Check every node against all nodes in its left/right subtrees.', time: 'O(n²)', space: 'O(h)' },
    optimal: {
      approach: 'Propagate (low, high) interval limits down recursion in one O(n) pass.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'Root starts with (-inf, +inf).',
        'Every node must satisfy `low < node.val < high`.',
        'Left child inherits `(low, node.val)`; right child inherits `(node.val, high)`.',
      ],
    },
    pythonCode: `def is_valid_bst(root):
    def check(node, low, high):
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return (check(node.left, low, node.val) and
                check(node.right, node.val, high))
    return check(root, float("-inf"), float("inf"))`,
    lineNotes: [
      { line: 5, explanation: 'Strict `<` enforces no duplicates and verifies both ancestor bounds at once.', pythonConcept: 'Chained inequality' },
      { line: 7, explanation: 'Left child cannot exceed `node.val`, while keeping its ancestor `low` floor.', pythonConcept: 'Tighten upper bound' },
      { line: 9, explanation: 'Uses negative and positive infinity so any real node value fits at the root.', pythonConcept: 'float("-inf")' },
    ],
    pythonConceptsUsed: [
      {
        term: 'float("-inf") and float("inf")',
        syntax: 'check(root, float("-inf"), float("inf"))',
        whyUsed: 'Works cleanly even if the root holds huge values like `-10**18` or `10**18`.',
        beginnerAnalogy: 'Starting with no fence posts at all, then adding tighter fences at each branch.',
      },
    ],
    edgeCases: ['Deep grandchild violating root bound: [5, 1, 7, None, None, 4, 8] -> False.', 'Duplicate value [2, 2, 2] -> False under strict BST definition.'],
    relatedQuestions: [
      {
        question: 'Can you validate a BST using Inorder Traversal instead of bounds?',
        difficulty: 'Easy',
        hint: 'Check that every visited value is strictly greater than the previous visited value.',
        answerOutline: 'Yes! Keep `prev = float("-inf")` during inorder DFS/stack traversal and return False if `node.val <= prev`.',
      },
    ],
    quickCheck: {
      prompt: 'For root = [5, 1, 7, None, None, 4, 8], what allowed range (low, high) is passed into node 4?',
      options: ['(-inf, +inf)', '(-inf, 7)', '(5, 7)', '(4, 7)'],
      correctIndex: 2,
      explanation: 'Going right from 5 raises low to 5; going left from 7 lowers high to 7. Since 4 is NOT in (5, 7), it fails!',
    },
  },

  // ================= SESSION 10: Binary Search Tree-II =================
  {
    id: 'sorted-array-to-bst',
    sessionId: 10,
    domainId: 'trees',
    title: 'Convert Sorted Array to Height-Balanced BST',
    difficulty: 'Easy',
    pattern: 'Divide & Conquer Midpoint Root',
    visualizerKind: 'tree',
    problemStatement:
      'Given an ascending sorted integer array nums, convert it into a height-balanced Binary Search Tree.',
    exampleInput: 'nums = [-10, -3, 0, 5, 9]',
    exampleOutput: 'Root 0, left -10 (right -3), right 5 (right 9)',
    intuition:
      'Pick the exact MIDDLE element as the root! That splits the remaining numbers evenly between left and right subtrees, guaranteeing height balance O(log n) automatically.',
    bruteForce: { approach: 'Insert elements in order (gives skewed O(n) chain — WRONG!).', time: 'O(n²)', space: 'O(n)' },
    optimal: {
      approach: 'Recursive midpoint construction passing index bounds (l, r) without copying slices.',
      time: 'O(n)',
      space: 'O(log n)',
      steps: [
        'Base case: if l > r return None.',
        'Pick mid = (l + r) // 2 and create node = TreeNode(nums[mid]).',
        'Build node.left from (l, mid - 1) and node.right from (mid + 1, r).',
      ],
    },
    pythonCode: `def sorted_array_to_bst(nums):
    def build(l, r):
        if l > r:
            return None
        mid = (l + r) // 2
        node = TreeNode(nums[mid])
        node.left = build(l, mid - 1)
        node.right = build(mid + 1, r)
        return node
    return build(0, len(nums) - 1)`,
    lineNotes: [
      { line: 2, explanation: 'Passing index bounds `(l, r)` avoids O(n) list slicing copies on every recursive call!', pythonConcept: 'Index bounds vs slicing' },
      { line: 5, explanation: 'Exact middle splits array evenly so left and right heights never differ by more than 1.', pythonConcept: 'Floor division //' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Avoiding Slice Copies in Recursion',
        syntax: 'build(l, mid - 1)',
        whyUsed: 'In Python, `nums[:mid]` allocates and copies a brand-new list every call—passing indices keeps it O(n) total!',
        beginnerAnalogy: 'Bookmarking pages inside one book instead of photocopying half the book each time.',
      },
    ],
    edgeCases: ['Even-length array (two valid balanced trees exist depending on floor vs ceil mid).', 'Empty list returns None.'],
    relatedQuestions: [
      {
        question: 'How would you balance an already-existing skewed BST?',
        difficulty: 'Medium',
        hint: 'Inorder traversal -> Sorted Array to BST!',
        answerOutline: 'Dump nodes via Inorder into a sorted list, then run `sorted_array_to_bst` in O(n).',
      },
    ],
    quickCheck: {
      prompt: 'Why is passing `(l, r)` indices better than slicing `nums[:mid]` in Python recursion?',
      options: [
        'Slicing does not work with integers',
        'Passing indices avoids copying sublists and keeps time O(n) instead of O(n log n)',
        'Indices automatically sort the array',
        'Slicing reverses the array',
      ],
      correctIndex: 1,
      explanation: 'Each slice creates a new list copy, wasting both extra time and memory.',
    },
  },
  {
    id: 'delete-node-bst',
    sessionId: 10,
    domainId: 'trees',
    title: 'Delete Node in a BST',
    difficulty: 'Medium',
    pattern: 'BST Successor Replacement',
    visualizerKind: 'tree',
    problemStatement:
      'Delete the node with value key from a BST while keeping the BST ordering invariant intact, and return the updated root.',
    exampleInput: 'root = [5, 3, 6, 2, 4, None, 7], key = 3',
    exampleOutput: '[5, 4, 6, 2, None, None, 7]',
    intuition:
      'Once you find the target node, there are 3 simple cases: (1) Leaf -> return None. (2) One child -> promote that child. (3) Two children -> copy the value of the **inorder successor** (smallest node in the right subtree), then delete that duplicate successor from the right subtree!',
    bruteForce: { approach: 'Rebuild the entire BST skipping key.', time: 'O(n)', space: 'O(n)' },
    optimal: {
      approach: 'Recursive search + 3-case deletion using inorder successor.',
      time: 'O(h)',
      space: 'O(h)',
      steps: [
        'Search left if key < root.val, right if key > root.val.',
        'When found with 0 or 1 child, return the surviving child (or None).',
        'With 2 children: walk leftmost in root.right to find succ, set root.val = succ.val, then delete succ.val from root.right.',
      ],
    },
    pythonCode: `def delete_node(root, key):
    if not root:
        return None
    if key < root.val:
        root.left = delete_node(root.left, key)
    elif key > root.val:
        root.right = delete_node(root.right, key)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left
        succ = root.right
        while succ.left:
            succ = succ.left
        root.val = succ.val
        root.right = delete_node(root.right, succ.val)
    return root`,
    lineNotes: [
      { line: 9, explanation: 'Handles BOTH "no children" (returns None) and "only right child" cleanly in 2 lines!', pythonConcept: 'Unified case' },
      { line: 13, explanation: 'Smallest value strictly larger than root sits as far LEFT as possible in the right subtree.', pythonConcept: 'Inorder successor' },
      { line: 17, explanation: 'Deletes the now-duplicate successor node (guaranteed to have at most 1 child!).', pythonConcept: 'Clean recursion' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Returning Updated Subtree Root',
        syntax: 'root.left = delete_node(root.left, key)',
        whyUsed: 'Because deleting a child changes which node occupies that link, the parent must re-capture the returned pointer.',
        beginnerAnalogy: 'Replacing a link in a chain and snapping the neighbor’s hook onto the new ring.',
      },
    ],
    edgeCases: ['Deleting the root itself.', 'Key not found inside the BST (returns tree unchanged).'],
    relatedQuestions: [
      {
        question: 'Can you replace a 2-child node with the inorder PREDECESSOR instead?',
        difficulty: 'Easy',
        hint: 'Largest node in the LEFT subtree.',
        answerOutline: 'Yes! Rightmost node in `root.left` preserves the exact same BST invariant.',
      },
    ],
    quickCheck: {
      prompt: 'When deleting a BST node with 2 children, how many children can its inorder successor possibly have?',
      options: ['0 or 1 (never a left child)', 'Always 2', 'Exactly 1 left child', 'Always 0'],
      correctIndex: 0,
      explanation: 'Since the successor is the leftmost node of the right subtree, its left pointer is guaranteed to be None.',
    },
  },
  {
    id: 'lca-bst',
    sessionId: 10,
    domainId: 'trees',
    title: 'Lowest Common Ancestor of a BST',
    difficulty: 'Medium',
    pattern: 'Split-Point Descent',
    visualizerKind: 'tree',
    problemStatement:
      'Given a BST and two node values p and q, find the deepest node that has both p and q as descendants (a node can be a descendant of itself).',
    exampleInput: 'root = [6, 2, 8, 0, 4, 7, 9], p = 2, q = 8',
    exampleOutput: '6',
    intuition:
      'If BOTH p and q are smaller than `curr`, their split must be further left. If BOTH are larger, walk right. The very first node where they split onto opposite sides (or equal `curr`) IS the Lowest Common Ancestor!',
    bruteForce: { approach: 'Record root-to-p and root-to-q paths and find last common node.', time: 'O(h)', space: 'O(h)' },
    optimal: {
      approach: 'Iterative O(1)-space split-point walk.',
      time: 'O(h)',
      space: 'O(1)',
      steps: [
        'Start curr = root.',
        'If both p and q < curr.val: curr = curr.left.',
        'Else if both p and q > curr.val: curr = curr.right.',
        'Else return curr (split point found!).',
      ],
    },
    pythonCode: `def lca_bst(root, p, q):
    curr = root
    while curr:
        if p < curr.val and q < curr.val:
            curr = curr.left
        elif p > curr.val and q > curr.val:
            curr = curr.right
        else:
            return curr`,
    lineNotes: [
      { line: 4, explanation: 'Both targets strictly smaller -> LCA MUST live in left subtree.', pythonConcept: 'BST pruning' },
      { line: 6, explanation: 'Both targets strictly larger -> LCA MUST live in right subtree.', pythonConcept: 'BST pruning' },
      { line: 9, explanation: 'Either p and q split across curr OR one of them IS curr—answer found in O(1) space!', pythonConcept: 'Split point' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Iterative Pointer Walk',
        syntax: 'curr = curr.left',
        whyUsed: 'Eliminates recursion call-stack overhead, dropping space from O(h) to pure O(1).',
        beginnerAnalogy: 'Walking down a signpost path without leaving breadcrumbs because you never turn back.',
      },
    ],
    edgeCases: ['One node is an ancestor of the other (e.g. p = 2, q = 4 -> returns 2).'],
    relatedQuestions: [
      {
        question: 'How does LCA change for a REGULAR Binary Tree (NOT a BST)?',
        difficulty: 'Medium',
        hint: 'You cannot compare values—you must search both left and right subtrees.',
        answerOutline: 'Postorder DFS returning `root` if `left and right` are both non-null, otherwise whichever side is non-null. Time O(n).',
      },
    ],
    quickCheck: {
      prompt: 'What is the extra space complexity of iterative LCA in a BST?',
      options: ['O(n)', 'O(log n)', 'O(h)', 'O(1)'],
      correctIndex: 3,
      explanation: 'Only a single pointer `curr` walks downward with zero recursion or stack.',
    },
  },

  // ================= SESSION 19: Sum up Binary Tree & BST =================
  {
    id: 'sum-of-leaves',
    sessionId: 19,
    domainId: 'trees',
    title: 'Sum of Leaves (All & Left Leaves)',
    difficulty: 'Easy',
    pattern: 'DFS Leaf Detection',
    visualizerKind: 'tree',
    problemStatement:
      'Compute the sum of all leaf nodes in a binary tree (and understand the classic variation: sum of LEFT leaves only).',
    exampleInput: 'root = [3, 9, 20, None, None, 15, 7]',
    exampleOutput: 'All leaves: 31 (9 + 15 + 7) | Left leaves: 24 (9 + 15)',
    intuition:
      'To identify a leaf, check `not node.left and not node.right`. To identify a *LEFT* leaf, pass a boolean flag `is_left` down from the parent!',
    bruteForce: { approach: 'Traverse storing all leaves in a list and summing.', time: 'O(n)', space: 'O(n)' },
    optimal: {
      approach: 'Single DFS pass returning sums directly.',
      time: 'O(n)',
      space: 'O(h)',
      steps: [
        'Empty node returns 0.',
        'Leaf node returns node.val (only if is_left is True for the left-leaves variant).',
        'Internal node returns sum of left and right calls.',
      ],
    },
    pythonCode: `def sum_of_leaves(root, left_only=False):
    def dfs(node, is_left):
        if not node:
            return 0
        if not node.left and not node.right:
            return node.val if (not left_only or is_left) else 0
        return dfs(node.left, True) + dfs(node.right, False)
    return dfs(root, False)`,
    lineNotes: [
      { line: 1, explanation: 'Boolean default argument lets one clean function answer both All Leaves and Left Leaves!', pythonConcept: 'Default parameter' },
      { line: 6, explanation: 'Includes the leaf value if we want all leaves OR this specific leaf is a left child.', pythonConcept: 'Ternary + or' },
      { line: 8, explanation: 'Passes `is_left=False` for the root because a root node is NOT a left leaf!', pythonConcept: 'Root edge case' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Boolean Default Argument',
        syntax: 'def sum_of_leaves(root, left_only=False):',
        whyUsed: 'Makes the function flexible while keeping simple calls clean (`sum_of_leaves(root)`).',
        beginnerAnalogy: 'A switch with a sensible factory default.',
      },
    ],
    edgeCases: ['Single-node tree: All leaves = root.val; Left leaves = 0!'],
    relatedQuestions: [
      {
        question: 'How would you check if two binary trees have the same Leaf-Value Sequence?',
        difficulty: 'Easy',
        hint: 'Collect leaves left-to-right for both trees and compare.',
        answerOutline: 'DFS collecting leaves (or Python generators with `yield from`) and compare sequences.',
      },
    ],
    quickCheck: {
      prompt: 'For a single-node tree [10], what is the Sum of LEFT Leaves?',
      options: ['10', '0', 'None', '-1'],
      correctIndex: 1,
      explanation: 'A single root node has no parent, so it is NOT a left child of anything.',
    },
  },
  {
    id: 'top-view-tree',
    sessionId: 19,
    domainId: 'trees',
    title: 'Top View of Binary Tree',
    difficulty: 'Medium',
    pattern: 'BFS + Horizontal Distance (hd)',
    visualizerKind: 'tree',
    problemStatement:
      'Return the nodes visible when viewing the binary tree strictly from ABOVE, ordered from leftmost column to rightmost column.',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[4, 2, 1, 3, 7]',
    intuition:
      'Give the root column coordinate `hd = 0`. Left steps subtract 1 (`hd - 1`), right steps add 1 (`hd + 1`). Because BFS visits top floors before bottom floors, the FIRST node reaching each `hd` blocks every deeper node below it!',
    bruteForce: { approach: 'DFS storing (depth, val) per column and keeping minimum depth.', time: 'O(n log n)', space: 'O(n)' },
    optimal: {
      approach: 'BFS storing the FIRST node encountered at every horizontal distance `hd`.',
      time: 'O(n log w) or O(n) tracking min_hd..max_hd',
      space: 'O(n)',
      steps: [
        'Push (root, 0) into deque.',
        'When popping (node, hd), record `hd_map[hd] = node.val` ONLY if `hd not in hd_map`.',
        'Push left child at `hd - 1` and right child at `hd + 1`.',
        'Output `[hd_map[k] for k in sorted(hd_map)]`.',
      ],
    },
    pythonCode: `from collections import deque

def top_view(root):
    if not root:
        return []
    q = deque([(root, 0)])
    hd_map = {}
    while q:
        node, hd = q.popleft()
        if hd not in hd_map:
            hd_map[hd] = node.val
        if node.left:
            q.append((node.left, hd - 1))
        if node.right:
            q.append((node.right, hd + 1))
    return [hd_map[k] for k in sorted(hd_map)]`,
    lineNotes: [
      { line: 6, explanation: 'Stores `(node, column)` tuples right inside the BFS queue.', pythonConcept: 'Tuple inside deque' },
      { line: 10, explanation: 'Crucial `not in` check locks in the HIGHEST (shallowest) node for that column!', pythonConcept: 'First-seen lock' },
      { line: 16, explanation: 'Sorts column coordinates left-to-right (e.g. -2, -1, 0, 1, 2).', pythonConcept: 'sorted(dict)' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Tuple Unpacking from Queue',
        syntax: 'node, hd = q.popleft()',
        whyUsed: 'Bundles each node with its exact column coordinate cleanly without modifying TreeNode.',
        beginnerAnalogy: 'Pinning a column ticket onto each guest entering the queue.',
      },
    ],
    edgeCases: ['Deep zigzag branches curving back underneath the root column (BFS handles cleanly, naive DFS fails!).'],
    relatedQuestions: [
      {
        question: 'Why can simple DFS without depth tracking give the WRONG Top View?',
        difficulty: 'Medium',
        hint: 'Left recursion dives deep before visiting shallow right nodes.',
        answerOutline: 'A deep node in the left subtree that curves right to `hd = +1` gets visited before the actual shallow `root.right` at `hd = +1`!',
      },
    ],
    quickCheck: {
      prompt: 'If a node sits at hd = -1, what is the horizontal distance of its RIGHT child?',
      options: ['-2', '-1', '0', '1'],
      correctIndex: 2,
      explanation: 'Moving right always adds +1: -1 + 1 = 0.',
    },
  },
  {
    id: 'bottom-view-tree',
    sessionId: 19,
    domainId: 'trees',
    title: 'Bottom View of Binary Tree',
    difficulty: 'Medium',
    pattern: 'BFS + Horizontal Distance Overwrite',
    visualizerKind: 'tree',
    problemStatement:
      'Return the nodes visible when viewing the binary tree strictly from BELOW, ordered leftmost column to rightmost column.',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[4, 2, 6, 3, 7]',
    intuition:
      'Remove the single `if hd not in hd_map:` line from Top View! Now every deeper node in BFS order overwrites shallower nodes above it, leaving strictly the lowest node in every column.',
    bruteForce: { approach: 'DFS storing (depth, val) and keeping maximum depth.', time: 'O(n log n)', space: 'O(n)' },
    optimal: {
      approach: 'BFS overwriting `hd_map[hd] = node.val` unconditionally.',
      time: 'O(n log w)',
      space: 'O(n)',
      steps: [
        'Push (root, 0) into deque.',
        'Always overwrite `hd_map[hd] = node.val`.',
        'Return values ordered by sorted hd keys.',
      ],
    },
    pythonCode: `from collections import deque

def bottom_view(root):
    if not root:
        return []
    q = deque([(root, 0)])
    hd_map = {}
    while q:
        node, hd = q.popleft()
        hd_map[hd] = node.val
        if node.left:
            q.append((node.left, hd - 1))
        if node.right:
            q.append((node.right, hd + 1))
    return [hd_map[k] for k in sorted(hd_map)]`,
    lineNotes: [
      { line: 10, explanation: 'Unconditional overwrite ensures the deepest (and rightmost if tied!) node wins the column.', pythonConcept: 'dict overwrite' },
      { line: 15, explanation: 'Using sorted keys avoids arbitrary hash insertion order.', pythonConcept: 'List comprehension' },
    ],
    pythonConceptsUsed: [
      {
        term: 'Dictionary Overwrite Semantics',
        syntax: 'hd_map[hd] = node.val',
        whyUsed: 'Assigning an existing key replaces its old value in O(1), naturally keeping the deepest node.',
        beginnerAnalogy: 'Stacking coins in each column: looking from underneath (or overwriting top-down) leaves only the newest coin.',
      },
    ],
    edgeCases: ['Two nodes at the exact same depth and hd (e.g. root.left.right and root.right.left): BFS visits left first then right overwrites it.'],
    relatedQuestions: [
      {
        question: 'Can you optimize sorted(hd_map) away to achieve pure O(n) time?',
        difficulty: 'Easy',
        hint: 'Track `min_hd` and `max_hd` integers during BFS.',
        answerOutline: 'Yes! Loop `for hd in range(min_hd, max_hd + 1)` and look up `hd_map[hd]` in O(1) each—no sorting needed!',
      },
    ],
    quickCheck: {
      prompt: 'What single change converts Top View code into Bottom View code?',
      options: [
        'Use a stack instead of deque',
        'Remove `if hd not in hd_map:` so deeper nodes overwrite earlier ones',
        'Swap hd - 1 and hd + 1',
        'Reverse the returned list',
      ],
      correctIndex: 1,
      explanation: 'Top View locks the FIRST node per column; Bottom View keeps the LAST (deepest) node per column.',
    },
  },
];
