import type { ProblemPreset, TreeNodeData, TreeTraceStep } from './traceTypes';

function buildStandardTree(): TreeNodeData[] {
  //        1
  //      /   \
  //     2     3
  //    / \   / \
  //   4   5 6   7
  return [
    { id: '1', val: 1, left: '2', right: '3', x: 50, y: 15, hd: 0 },
    { id: '2', val: 2, left: '4', right: '5', x: 26, y: 48, hd: -1 },
    { id: '3', val: 3, left: '6', right: '7', x: 74, y: 48, hd: 1 },
    { id: '4', val: 4, left: null, right: null, x: 14, y: 82, hd: -2 },
    { id: '5', val: 5, left: null, right: null, x: 38, y: 82, hd: 0 },
    { id: '6', val: 6, left: null, right: null, x: 62, y: 82, hd: 0 },
    { id: '7', val: 7, left: null, right: null, x: 86, y: 82, hd: 2 },
  ];
}

function buildSampleBST(): TreeNodeData[] {
  //        6
  //      /   \
  //     2     8
  //    / \   / \
  //   0   4 7   9
  return [
    { id: '6', val: 6, left: '2', right: '8', x: 50, y: 15, hd: 0 },
    { id: '2', val: 2, left: '0', right: '4', x: 26, y: 48, hd: -1 },
    { id: '8', val: 8, left: '7', right: '9', x: 74, y: 48, hd: 1 },
    { id: '0', val: 0, left: null, right: null, x: 14, y: 82, hd: -2 },
    { id: '4', val: 4, left: null, right: null, x: 38, y: 82, hd: 0 },
    { id: '7', val: 7, left: null, right: null, x: 62, y: 82, hd: 0 },
    { id: '9', val: 9, left: null, right: null, x: 86, y: 82, hd: 2 },
  ];
}

function buildInvalidBST(): TreeNodeData[] {
  //      5
  //     / \
  //    1   7
  //       / \
  //      4   8   <-- 4 violates root bound (5, +inf)!
  return [
    { id: '5', val: 5, left: '1', right: '7', x: 50, y: 16, badge: '(-∞, ∞)' },
    { id: '1', val: 1, left: null, right: null, x: 26, y: 49, badge: '(-∞, 5)' },
    { id: '7', val: 7, left: '4', right: '8', x: 74, y: 49, badge: '(5, ∞)' },
    { id: '4', val: 4, left: null, right: null, x: 60, y: 82, badge: '(5, 7)!' },
    { id: '8', val: 8, left: null, right: null, x: 88, y: 82, badge: '(7, ∞)' },
  ];
}

function buildSymmetricTree(): TreeNodeData[] {
  return [
    { id: '1', val: 1, left: '2L', right: '2R', x: 50, y: 15 },
    { id: '2L', val: 2, left: '3L', right: '4L', x: 26, y: 48 },
    { id: '2R', val: 2, left: '4R', right: '3R', x: 74, y: 48 },
    { id: '3L', val: 3, left: null, right: null, x: 14, y: 82 },
    { id: '4L', val: 4, left: null, right: null, x: 38, y: 82 },
    { id: '4R', val: 4, left: null, right: null, x: 62, y: 82 },
    { id: '3R', val: 3, left: null, right: null, x: 86, y: 82 },
  ];
}

function buildSideViewTree(): TreeNodeData[] {
  //       1
  //      / \
  //     2   3
  //      \   \
  //       5   4
  //      /
  //     8
  return [
    { id: '1', val: 1, left: '2', right: '3', x: 50, y: 13 },
    { id: '2', val: 2, left: null, right: '5', x: 28, y: 39 },
    { id: '3', val: 3, left: null, right: '4', x: 72, y: 39 },
    { id: '5', val: 5, left: '8', right: null, x: 40, y: 65 },
    { id: '4', val: 4, left: null, right: null, x: 84, y: 65 },
    { id: '8', val: 8, left: null, right: null, x: 28, y: 90 },
  ];
}

function nodeMapOf(nodes: TreeNodeData[]) {
  return new Map(nodes.map((n) => [n.id, n]));
}

function traceDFSOrder(order: 'pre' | 'in' | 'post'): TreeTraceStep[] {
  const nodes = buildStandardTree();
  const map = nodeMapOf(nodes);
  const steps: TreeTraceStep[] = [];
  const visited: (string | number)[] = [];
  const visitedIds: string[] = [];

  const visit = (id: string | null | undefined) => {
    if (!id) return;
    const node = map.get(id)!;
    if (order === 'pre') {
      visited.push(node.val);
      visitedIds.push(id);
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '1',
        activeId: id,
        visitedIds: [...visitedIds],
        highlightedIds: [],
        output: [...visited],
        outputLabel: 'Preorder Output',
        variables: [{ name: 'current', value: String(node.val) }],
        activeLine: 8,
        message: `Preorder visits ROOT ${node.val} immediately before descending into children.`,
      });
    } else {
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '1',
        activeId: id,
        visitedIds: [...visitedIds],
        highlightedIds: [],
        output: [...visited],
        outputLabel: order === 'in' ? 'Inorder Output' : 'Postorder Output',
        variables: [{ name: 'diving at', value: String(node.val) }],
        activeLine: order === 'in' ? 6 : 8,
        message: `Dive into subtree of ${node.val} — waiting for left branch first.`,
      });
    }

    visit(node.left);

    if (order === 'in') {
      visited.push(node.val);
      visitedIds.push(id);
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '1',
        activeId: id,
        visitedIds: [...visitedIds],
        highlightedIds: [],
        output: [...visited],
        outputLabel: 'Inorder Output',
        variables: [{ name: 'record', value: String(node.val) }],
        activeLine: 9,
        message: `Left subtree finished! Record ${node.val} now, then explore right subtree.`,
      });
    }

    visit(node.right);

    if (order === 'post') {
      visited.push(node.val);
      visitedIds.push(id);
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '1',
        activeId: id,
        visitedIds: [...visitedIds],
        highlightedIds: [],
        output: [...visited],
        outputLabel: 'Postorder Output',
        variables: [{ name: 'record', value: String(node.val) }],
        activeLine: 12,
        message: `Both children complete! Now visit parent ${node.val} last.`,
      });
    }
  };

  visit('1');
  steps.push({
    kind: 'tree',
    nodes,
    rootId: '1',
    visitedIds: [...visitedIds],
    highlightedIds: [...visitedIds],
    output: [...visited],
    outputLabel: 'Final Traversal',
    variables: [{ name: 'result', value: `[${visited.join(', ')}]` }],
    activeLine: order === 'pre' ? 13 : order === 'in' ? 11 : 12,
    message: `Complete! Final traversal order: [${visited.join(', ')}].`,
  });
  return steps;
}

function traceLevelOrder(): TreeTraceStep[] {
  const nodes = buildStandardTree();
  const map = nodeMapOf(nodes);
  const steps: TreeTraceStep[] = [];
  const q = ['1'];
  const visitedIds: string[] = [];
  const levels: string[] = [];

  while (q.length) {
    const size = q.length;
    const levelVals: (string | number)[] = [];
    for (let i = 0; i < size; i++) {
      const id = q.shift()!;
      const node = map.get(id)!;
      levelVals.push(node.val);
      visitedIds.push(id);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '1',
        activeId: id,
        visitedIds: [...visitedIds],
        highlightedIds: [],
        output: [...levels, `[${levelVals.join(',')}]`],
        outputLabel: 'Levels',
        aux: [...q],
        auxLabel: 'Queue (deque)',
        variables: [
          { name: 'floor size', value: String(size) },
          { name: 'popped', value: String(node.val) },
        ],
        activeLine: 11,
        message: `Pop ${node.val} from front of deque; enqueue its children at back.`,
      });
    }
    levels.push(`[${levelVals.join(',')}]`);
  }
  return steps;
}

function traceMorris(): TreeTraceStep[] {
  const nodes = buildStandardTree();
  const rightLinks = new Map<string, string | null>();
  const leftLinks = new Map<string, string | null>();
  const map = nodeMapOf(nodes);
  nodes.forEach((n) => {
    rightLinks.set(n.id, n.right ?? null);
    leftLinks.set(n.id, n.left ?? null);
  });
  const activeThreads = new Map<string, string>();
  const out: (string | number)[] = [];
  const visitedIds: string[] = [];
  const steps: TreeTraceStep[] = [];

  let curr: string | null = '1';
  while (curr) {
    const currNode = map.get(curr)!;
    const leftId = leftLinks.get(curr);
    if (!leftId) {
      out.push(currNode.val);
      visitedIds.push(curr);
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '1',
        activeId: curr,
        visitedIds: [...visitedIds],
        highlightedIds: [],
        threads: Array.from(activeThreads.entries()).map(([from, to]) => ({ from, to, label: 'thread' })),
        output: [...out],
        outputLabel: 'Morris Inorder',
        variables: [{ name: 'curr', value: String(currNode.val) }],
        activeLine: 6,
        message: `Node ${currNode.val} has no left child. Record ${currNode.val} and follow right link/thread!`,
      });
      curr = rightLinks.get(curr) ?? null;
    } else {
      let pred: string = leftId;
      while (rightLinks.get(pred) && rightLinks.get(pred) !== curr) {
        pred = rightLinks.get(pred)!;
      }
      if (!rightLinks.get(pred)) {
        rightLinks.set(pred, curr);
        activeThreads.set(pred, curr);
        steps.push({
          kind: 'tree',
          nodes,
          rootId: '1',
          activeId: curr,
          compareId: pred,
          visitedIds: [...visitedIds],
          highlightedIds: [],
          threads: Array.from(activeThreads.entries()).map(([from, to]) => ({ from, to, label: 'thread' })),
          output: [...out],
          outputLabel: 'Morris Inorder',
          variables: [
            { name: 'curr', value: String(currNode.val) },
            { name: 'pred', value: String(map.get(pred)!.val) },
          ],
          activeLine: 13,
          message: `Create temporary thread: ${map.get(pred)!.val}.right → ${currNode.val}. Now step left (zero stack!).`,
        });
        curr = leftId;
      } else {
        rightLinks.set(pred, null);
        activeThreads.delete(pred);
        out.push(currNode.val);
        visitedIds.push(curr);
        steps.push({
          kind: 'tree',
          nodes,
          rootId: '1',
          activeId: curr,
          compareId: pred,
          visitedIds: [...visitedIds],
          highlightedIds: [],
          threads: Array.from(activeThreads.entries()).map(([from, to]) => ({ from, to, label: 'thread' })),
          output: [...out],
          outputLabel: 'Morris Inorder',
          variables: [
            { name: 'restore', value: `${map.get(pred)!.val}.right = None` },
            { name: 'record', value: String(currNode.val) },
          ],
          activeLine: 16,
          message: `Returned via thread! Erase ${map.get(pred)!.val}.right = None, record ${currNode.val}, and move right.`,
        });
        curr = rightLinks.get(curr) ?? null;
      }
    }
  }
  return steps;
}

function traceTopBottomView(isTop: boolean): TreeTraceStep[] {
  const nodes = buildStandardTree();
  const map = nodeMapOf(nodes);
  const q: { id: string; hd: number }[] = [{ id: '1', hd: 0 }];
  const hdMap = new Map<number, number | string>();
  const visitedIds: string[] = [];
  const steps: TreeTraceStep[] = [];

  while (q.length) {
    const { id, hd } = q.shift()!;
    const node = map.get(id)!;
    visitedIds.push(id);
    const updated = isTop ? !hdMap.has(hd) : true;
    if (updated) hdMap.set(hd, node.val);
    const sorted = Array.from(hdMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([, v]) => v);
    steps.push({
      kind: 'tree',
      nodes,
      rootId: '1',
      activeId: id,
      visitedIds: [...visitedIds],
      highlightedIds: updated ? [id] : [],
      showHd: true,
      output: sorted,
      outputLabel: isTop ? 'Top View (left→right)' : 'Bottom View (left→right)',
      aux: Array.from(hdMap.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([k, v]) => `hd${k}:${v}`),
      auxLabel: 'hd_map',
      variables: [
        { name: 'node', value: String(node.val) },
        { name: 'hd', value: String(hd) },
        { name: 'action', value: updated ? 'saved!' : 'skipped (blocked)' },
      ],
      activeLine: 10,
      message: isTop
        ? updated
          ? `hd = ${hd} not seen yet → lock ${node.val} into Top View!`
          : `hd = ${hd} already occupied above by ${hdMap.get(hd)} → skip ${node.val}.`
        : `Overwrite hd_map[${hd}] = ${node.val} (deeper node wins Bottom View!).`,
    });
    if (node.left) q.push({ id: node.left, hd: hd - 1 });
    if (node.right) q.push({ id: node.right, hd: hd + 1 });
  }
  return steps;
}

function traceValidateBST(valid: boolean): TreeTraceStep[] {
  const nodes = valid ? buildSampleBST() : buildInvalidBST();
  const rootId = valid ? '6' : '5';
  const map = nodeMapOf(nodes);
  const steps: TreeTraceStep[] = [];
  const visitedIds: string[] = [];

  const check = (id: string | null | undefined, low: number, high: number): boolean => {
    if (!id) return true;
    const node = map.get(id)!;
    const val = Number(node.val);
    const ok = val > low && val < high;
    const rangeStr = `(${low === -Infinity ? '-∞' : low}, ${high === Infinity ? '∞' : high})`;
    visitedIds.push(id);
    steps.push({
      kind: 'tree',
      nodes,
      rootId,
      activeId: id,
      visitedIds: ok ? [...visitedIds] : visitedIds.slice(0, -1),
      highlightedIds: ok ? [id] : [],
      discardedIds: ok ? [] : [id],
      variables: [
        { name: 'node.val', value: String(val) },
        { name: 'allowed', value: rangeStr },
        { name: 'valid?', value: ok ? 'True' : 'FALSE!' },
      ],
      activeLine: ok ? 7 : 6,
      message: ok
        ? `${val} lies strictly inside ${rangeStr}. Pass tightened bounds to children!`
        : `VIOLATION! ${val} is NOT strictly inside ${rangeStr} → return False!`,
    });
    if (!ok) return false;
    return check(node.left, low, val) && check(node.right, val, high);
  };

  check(rootId, -Infinity, Infinity);
  return steps;
}

function traceLCABST(p: number, q: number): TreeTraceStep[] {
  const nodes = buildSampleBST();
  const map = nodeMapOf(nodes);
  const steps: TreeTraceStep[] = [];
  const visitedIds: string[] = [];
  let curr: string | null | undefined = '6';

  while (curr) {
    const node: TreeNodeData = map.get(curr)!;
    const v = Number(node.val);
    visitedIds.push(curr);
    if (p < v && q < v) {
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '6',
        activeId: curr,
        visitedIds: [...visitedIds],
        highlightedIds: [],
        variables: [
          { name: 'curr', value: String(v) },
          { name: 'p, q', value: `${p}, ${q}` },
        ],
        activeLine: 5,
        message: `Both ${p} and ${q} are < ${v}. Walk LEFT.`,
      });
      curr = node.left;
    } else if (p > v && q > v) {
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '6',
        activeId: curr,
        visitedIds: [...visitedIds],
        highlightedIds: [],
        variables: [
          { name: 'curr', value: String(v) },
          { name: 'p, q', value: `${p}, ${q}` },
        ],
        activeLine: 7,
        message: `Both ${p} and ${q} are > ${v}. Walk RIGHT.`,
      });
      curr = node.right;
    } else {
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '6',
        activeId: curr,
        visitedIds: [...visitedIds],
        highlightedIds: [curr],
        output: [v],
        outputLabel: 'LCA Found',
        variables: [
          { name: 'split node', value: String(v) },
          { name: 'p, q', value: `${p}, ${q}` },
        ],
        activeLine: 9,
        message: `Split point reached at node ${v}! Lowest Common Ancestor of ${p} and ${q} is ${v}.`,
      });
      break;
    }
  }
  return steps;
}

function traceLeftRightView(): TreeTraceStep[] {
  const nodes = buildSideViewTree();
  const map = nodeMapOf(nodes);
  const q = ['1'];
  const leftView: (string | number)[] = [];
  const rightView: (string | number)[] = [];
  const visitedIds: string[] = [];
  const steps: TreeTraceStep[] = [];

  while (q.length) {
    const size = q.length;
    for (let i = 0; i < size; i++) {
      const id = q.shift()!;
      const node = map.get(id)!;
      visitedIds.push(id);
      const isLeft = i === 0;
      const isRight = i === size - 1;
      if (isLeft) leftView.push(node.val);
      if (isRight) rightView.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
      steps.push({
        kind: 'tree',
        nodes,
        rootId: '1',
        activeId: id,
        visitedIds: [...visitedIds],
        highlightedIds: isLeft || isRight ? [id] : [],
        output: leftView,
        outputLabel: 'Left View',
        aux: rightView,
        auxLabel: 'Right View',
        variables: [
          { name: 'i / size', value: `${i} / ${size}` },
          { name: 'captured', value: [isLeft ? 'Left' : '', isRight ? 'Right' : ''].filter(Boolean).join(' & ') || 'hidden' },
        ],
        activeLine: isLeft ? 13 : 15,
        message: `Node ${node.val} at position ${i} of floor (size ${size}): ${isLeft && isRight ? 'visible from BOTH sides!' : isLeft ? 'added to Left View.' : isRight ? 'added to Right View.' : 'hidden inside level.'}`,
      });
    }
  }
  return steps;
}

export function getTreePresets(problemId: string): ProblemPreset[] | null {
  switch (problemId) {
    case 'tree-intro-types':
      return [
        {
          label: 'Perfect & Complete Tree',
          summary: '7 nodes, height 2',
          steps: [
            {
              kind: 'tree',
              nodes: buildStandardTree(),
              rootId: '1',
              activeId: '1',
              visitedIds: ['1', '2', '3', '4', '5', '6', '7'],
              highlightedIds: ['4', '5', '6', '7'],
              output: ['Full: True', 'Complete: True', 'Perfect: True', 'Balanced: True'],
              outputLabel: 'Properties',
              variables: [{ name: 'nodes', value: '7' }, { name: 'leaves', value: '4' }],
              activeLine: 21,
              message: 'Every internal node has 2 children AND every leaf sits at depth 2 — Full, Complete, Perfect, and Balanced!',
            },
          ],
        },
        {
          label: 'Unbalanced Example',
          summary: 'Left-heavy',
          steps: [
            {
              kind: 'tree',
              nodes: buildSideViewTree(),
              rootId: '1',
              activeId: '5',
              visitedIds: ['1', '2', '3', '5', '4', '8'],
              highlightedIds: ['8'],
              output: ['Full: False', 'Complete: False', 'Skewed: Partial'],
              outputLabel: 'Properties',
              variables: [{ name: 'single-child nodes', value: '2, 3, 5' }],
              activeLine: 18,
              message: 'Nodes 2, 3, and 5 have only 1 child each → neither Full nor Complete!',
            },
          ],
        },
      ];
    case 'tree-implementation':
      return [{ label: 'Level-Order Build', summary: '[1,2,3,4,5,6,7]', steps: traceLevelOrder() }];
    case 'preorder-traversal':
      return [{ label: '7-node Tree', summary: 'Root → Left → Right', steps: traceDFSOrder('pre') }];
    case 'inorder-traversal':
      return [{ label: '7-node Tree', summary: 'Left → Root → Right', steps: traceDFSOrder('in') }];
    case 'postorder-traversal':
      return [{ label: '7-node Tree', summary: 'Left → Right → Root', steps: traceDFSOrder('post') }];
    case 'level-order-traversal':
      return [{ label: 'BFS Levels', summary: 'Queue snapshot', steps: traceLevelOrder() }];
    case 'morris-traversal':
      return [{ label: 'Threaded O(1) Walk', summary: 'Creates & restores links', steps: traceMorris() }];
    case 'height-of-tree': {
      const nodes = buildStandardTree();
      return [
        {
          label: 'Trace max_depth',
          summary: 'height = 3 nodes',
          steps: [
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '4',
              visitedIds: ['4', '5', '6', '7'],
              highlightedIds: ['4', '5', '6', '7'],
              variables: [{ name: 'leaf height', value: '1' }],
              activeLine: 6,
              message: 'All leaf nodes (4, 5, 6, 7) return height 1 + max(0, 0) = 1.',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '2',
              visitedIds: ['4', '5', '6', '7', '2', '3'],
              highlightedIds: ['2', '3'],
              variables: [{ name: 'lh, rh', value: '1, 1 → height 2' }],
              activeLine: 6,
              message: 'Internal nodes 2 and 3 return 1 + max(1, 1) = 2.',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '1',
              visitedIds: ['1', '2', '3', '4', '5', '6', '7'],
              highlightedIds: ['1', '2', '4'],
              output: [3],
              outputLabel: 'Max Depth',
              variables: [{ name: 'root height', value: '3' }],
              activeLine: 6,
              message: 'Root 1 returns 1 + max(2, 2) = 3 nodes deep!',
            },
          ],
        },
      ];
    }
    case 'same-tree': {
      const nodes = buildStandardTree();
      return [
        {
          label: 'Lockstep Comparison',
          summary: 'Identical trees → True',
          steps: ['1', '2', '4', '5', '3', '6', '7'].map((id, idx) => ({
            kind: 'tree',
            nodes,
            rootId: '1',
            activeId: id,
            visitedIds: ['1', '2', '4', '5', '3', '6', '7'].slice(0, idx + 1),
            highlightedIds: [id],
            variables: [{ name: 'p.val == q.val', value: `${id} == ${id} (True)` }],
            activeLine: 6,
            message: `Both trees match at node ${id}. Continue comparing children in lockstep.`,
          })),
        },
      ];
    }
    case 'symmetric-tree': {
      const nodes = buildSymmetricTree();
      return [
        {
          label: 'Mirror Fold Check',
          summary: '[1,2,2,3,4,4,3] → True',
          steps: [
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '2L',
              compareId: '2R',
              visitedIds: ['1'],
              highlightedIds: ['2L', '2R'],
              variables: [{ name: 'pair', value: '(2L, 2R) = match' }],
              activeLine: 7,
              message: 'Compare left child (2) with right child (2). Match!',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '3L',
              compareId: '3R',
              visitedIds: ['1', '2L', '2R'],
              highlightedIds: ['3L', '3R'],
              variables: [{ name: 'outer pair', value: '(3, 3) = match' }],
              activeLine: 7,
              message: 'Compare OUTER pair: (2L.left=3, 2R.right=3). Match!',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '4L',
              compareId: '4R',
              visitedIds: ['1', '2L', '2R', '3L', '3R', '4L', '4R'],
              highlightedIds: ['4L', '4R'],
              output: ['True'],
              outputLabel: 'Symmetric?',
              variables: [{ name: 'inner pair', value: '(4, 4) = match' }],
              activeLine: 9,
              message: 'Compare INNER pair: (2L.right=4, 2R.left=4). Every mirror pair matches → True!',
            },
          ],
        },
      ];
    }
    case 'diameter-of-tree': {
      const nodes = buildStandardTree();
      return [
        {
          label: 'Single-Pass Diameter',
          summary: 'longest path = 4 edges',
          steps: [
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '2',
              visitedIds: ['4', '5', '2'],
              highlightedIds: ['4', '2', '5'],
              variables: [{ name: 'lh + rh at 2', value: '1 + 1 = 2' }, { name: 'best', value: '2' }],
              activeLine: 9,
              message: 'At node 2, left arm (1) + right arm (1) = 2 edges. Update best = 2.',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '3',
              visitedIds: ['4', '5', '2', '6', '7', '3'],
              highlightedIds: ['6', '3', '7'],
              variables: [{ name: 'lh + rh at 3', value: '1 + 1 = 2' }, { name: 'best', value: '2' }],
              activeLine: 9,
              message: 'At node 3, left arm (1) + right arm (1) = 2 edges. best remains 2.',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '1',
              visitedIds: ['1', '2', '3', '4', '5', '6', '7'],
              highlightedIds: ['4', '2', '1', '3', '7'],
              output: [4],
              outputLabel: 'Diameter (edges)',
              variables: [{ name: 'lh + rh at 1', value: '2 + 2 = 4' }, { name: 'best', value: '4' }],
              activeLine: 12,
              message: 'Root 1 bends left arm (2) + right arm (2) = 4 edges (4→2→1→3→7)!',
            },
          ],
        },
      ];
    }
    case 'path-sum': {
      const nodes = buildStandardTree();
      return [
        {
          label: 'target = 8 (1→2→5)',
          summary: 'Returns True',
          steps: [
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '1',
              visitedIds: ['1'],
              highlightedIds: ['1'],
              variables: [{ name: 'remaining', value: '8 - 1 = 7' }],
              activeLine: 6,
              message: 'Subtract root value 1 → need remaining sum 7 in left or right subtree.',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '2',
              visitedIds: ['1', '2'],
              highlightedIds: ['1', '2'],
              variables: [{ name: 'remaining', value: '7 - 2 = 5' }],
              activeLine: 6,
              message: 'Subtract node 2 → need remaining sum 5 at leaf.',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '4',
              visitedIds: ['1', '2', '4'],
              discardedIds: ['4'],
              highlightedIds: [],
              variables: [{ name: 'leaf 4 == 5?', value: 'False' }],
              activeLine: 5,
              message: 'Leaf 4 != remaining 5 → backtrack and check right sibling!',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              activeId: '5',
              visitedIds: ['1', '2', '5'],
              highlightedIds: ['1', '2', '5'],
              output: ['True'],
              outputLabel: 'Path Found',
              variables: [{ name: 'leaf 5 == 5?', value: 'True!' }],
              activeLine: 5,
              message: 'Leaf 5 equals remaining 5! Path 1 → 2 → 5 sums to 8.',
            },
          ],
        },
      ];
    }
    case 'left-right-view':
      return [{ label: 'Asymmetric Tree', summary: 'Shows deep left node 8!', steps: traceLeftRightView() }];
    case 'bst-implementation':
      return [{ label: 'Search 4 in BST', summary: '6 → 2 → 4 (3 steps)', steps: traceLCABST(4, 4) }];
    case 'validate-bst':
      return [
        { label: 'Invalid BST [5,1,7,_,4,8]', summary: 'Catches deep violation!', steps: traceValidateBST(false) },
        { label: 'Valid BST [6,2,8,0,4,7,9]', summary: 'All bounds pass', steps: traceValidateBST(true) },
      ];
    case 'sorted-array-to-bst': {
      const nodes = buildSampleBST();
      return [
        {
          label: '[0, 2, 4, 6, 7, 8, 9]',
          summary: 'Midpoint root 6',
          steps: [
            {
              kind: 'tree',
              nodes: [nodes[0]],
              rootId: '6',
              activeId: '6',
              visitedIds: ['6'],
              highlightedIds: ['6'],
              variables: [{ name: 'mid', value: 'idx 3 → val 6' }],
              activeLine: 6,
              message: 'Pick middle value 6 as root to split left [0,2,4] and right [7,8,9] evenly.',
            },
            {
              kind: 'tree',
              nodes: [nodes[0], nodes[1], nodes[2]],
              rootId: '6',
              activeId: '2',
              compareId: '8',
              visitedIds: ['6', '2', '8'],
              highlightedIds: ['2', '8'],
              variables: [{ name: 'left mid', value: '2' }, { name: 'right mid', value: '8' }],
              activeLine: 8,
              message: 'Recurse on halves: 2 becomes root of left subtree, 8 becomes root of right subtree.',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '6',
              visitedIds: nodes.map((n) => n.id),
              highlightedIds: nodes.map((n) => n.id),
              output: ['Height = 3 (balanced)'],
              outputLabel: 'Result',
              variables: [{ name: 'complexity', value: 'O(n) time, O(log n) stack' }],
              activeLine: 9,
              message: 'Complete height-balanced BST built directly from sorted array!',
            },
          ],
        },
      ];
    }
    case 'delete-node-bst': {
      const before = buildSampleBST();
      const after = before.filter((n) => n.id !== '2').map((n) => (n.id === '6' ? { ...n, left: '4' } : n.id === '4' ? { ...n, x: 26, y: 48, left: '0', right: null } : n));
      return [
        {
          label: 'Delete 2 (2 children)',
          summary: 'Promote successor 4',
          steps: [
            {
              kind: 'tree',
              nodes: before,
              rootId: '6',
              activeId: '2',
              visitedIds: ['6', '2'],
              discardedIds: ['2'],
              highlightedIds: [],
              variables: [{ name: 'key', value: '2' }, { name: 'case', value: '2 children' }],
              activeLine: 8,
              message: 'Locate node 2. It has two children (0 and 4) — find inorder successor!',
            },
            {
              kind: 'tree',
              nodes: before,
              rootId: '6',
              activeId: '4',
              compareId: '2',
              visitedIds: ['6', '2'],
              highlightedIds: ['4'],
              discardedIds: ['2'],
              variables: [{ name: 'successor', value: '4 (leftmost of right subtree)' }],
              activeLine: 15,
              message: 'Smallest node in 2’s right subtree is 4. Copy 4 up to replace 2!',
            },
            {
              kind: 'tree',
              nodes: after,
              rootId: '6',
              activeId: '4',
              visitedIds: after.map((n) => n.id),
              highlightedIds: ['4'],
              output: ['Inorder: [0, 4, 6, 7, 8, 9]'],
              outputLabel: 'BST Preserved',
              variables: [{ name: 'deleted', value: '2' }],
              activeLine: 18,
              message: 'Delete duplicate 4 from right subtree — BST invariant stays 100% sorted!',
            },
          ],
        },
      ];
    }
    case 'lca-bst':
      return [
        { label: 'p=0, q=4 → LCA 2', summary: 'Both go left from 6', steps: traceLCABST(0, 4) },
        { label: 'p=2, q=8 → LCA 6', summary: 'Split at root 6', steps: traceLCABST(2, 8) },
      ];
    case 'sum-of-leaves': {
      const nodes = buildStandardTree();
      return [
        {
          label: 'All Leaves = 22',
          summary: '4 + 5 + 6 + 7',
          steps: [
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              visitedIds: ['1', '2', '3'],
              highlightedIds: ['4', '5', '6', '7'],
              output: ['4 + 5 + 6 + 7 = 22'],
              outputLabel: 'All Leaves Sum',
              variables: [{ name: 'leaves', value: '4, 5, 6, 7' }],
              activeLine: 6,
              message: 'Nodes with `not left and not right` are leaves: 4 + 5 + 6 + 7 = 22.',
            },
            {
              kind: 'tree',
              nodes,
              rootId: '1',
              visitedIds: ['1', '2', '3'],
              highlightedIds: ['4', '6'],
              output: ['4 + 6 = 10'],
              outputLabel: 'Left Leaves Only',
              variables: [{ name: 'left_only', value: 'True' }],
              activeLine: 6,
              message: 'With left_only=True, only left-child leaves (4 and 6) count → sum = 10!',
            },
          ],
        },
      ];
    }
    case 'top-view-tree':
      return [{ label: 'Top View (hd BFS)', summary: '[4, 2, 1, 3, 7]', steps: traceTopBottomView(true) }];
    case 'bottom-view-tree':
      return [{ label: 'Bottom View (hd BFS)', summary: '[4, 2, 6, 3, 7]', steps: traceTopBottomView(false) }];
    default:
      return null;
  }
}
