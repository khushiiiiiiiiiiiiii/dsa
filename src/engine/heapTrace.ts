import type { HeapTraceStep, ProblemPreset } from './traceTypes';

function traceMinHeapPushPop(values: number[]): HeapTraceStep[] {
  const heap: number[] = [];
  const steps: HeapTraceStep[] = [];

  for (const val of values) {
    heap.push(val);
    let i = heap.length - 1;
    steps.push({
      kind: 'heap',
      heap: [...heap],
      activeIndices: [i],
      isMaxHeap: false,
      variables: [{ name: 'push', value: String(val) }, { name: 'idx', value: String(i) }],
      activeLine: 6,
      message: `Append ${val} to the end of the array (index ${i}). Now sift UP to restore Min-Heap property.`,
    });

    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (heap[i] < heap[p]) {
        steps.push({
          kind: 'heap',
          heap: [...heap],
          activeIndices: [i, p],
          swapIndices: [i, p],
          isMaxHeap: false,
          variables: [
            { name: 'child', value: `heap[${i}] = ${heap[i]}` },
            { name: 'parent', value: `heap[${p}] = ${heap[p]}` },
          ],
          activeLine: 21,
          message: `${heap[i]} < parent ${heap[p]} → SWAP index ${i} with parent index ${p}!`,
        });
        [heap[i], heap[p]] = [heap[p], heap[i]];
        i = p;
      } else {
        break;
      }
    }
  }

  // Now pop min once
  const minVal = heap[0];
  const last = heap.pop()!;
  if (heap.length > 0) {
    heap[0] = last;
    steps.push({
      kind: 'heap',
      heap: [...heap],
      activeIndices: [0],
      isMaxHeap: false,
      variables: [{ name: 'popped min', value: String(minVal) }, { name: 'moved to root', value: String(last) }],
      activeLine: 12,
      message: `Pop min ${minVal}! Move last element (${last}) to index 0 and sift DOWN.`,
    });

    let i = 0;
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let smallest = i;
      if (l < heap.length && heap[l] < heap[smallest]) smallest = l;
      if (r < heap.length && heap[r] < heap[smallest]) smallest = r;
      if (smallest === i) break;
      steps.push({
        kind: 'heap',
        heap: [...heap],
        activeIndices: [i, smallest],
        swapIndices: [i, smallest],
        isMaxHeap: false,
        variables: [{ name: 'swap', value: `${heap[i]} ↔ ${heap[smallest]}` }],
        activeLine: 36,
        message: `Sift down: swap ${heap[i]} with smaller child ${heap[smallest]}.`,
      });
      [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
      i = smallest;
    }
  }

  steps.push({
    kind: 'heap',
    heap: [...heap],
    activeIndices: [0],
    isMaxHeap: false,
    variables: [{ name: 'new min', value: String(heap[0]) }],
    activeLine: 15,
    message: `Heap invariant restored! New minimum sitting at index 0 is ${heap[0]}.`,
    result: `popped ${minVal}`,
  });
  return steps;
}

function traceHeapSort(input: number[]): HeapTraceStep[] {
  const arr = [...input];
  const n = arr.length;
  const steps: HeapTraceStep[] = [];

  const siftDown = (i: number, size: number, phase: string) => {
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let largest = i;
      if (l < size && arr[l] > arr[largest]) largest = l;
      if (r < size && arr[r] > arr[largest]) largest = r;
      if (largest === i) break;
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      steps.push({
        kind: 'heap',
        heap: [...arr],
        sortedTailStart: size < n ? size : undefined,
        activeIndices: [i, largest],
        swapIndices: [i, largest],
        isMaxHeap: true,
        variables: [{ name: 'phase', value: phase }, { name: 'heap size', value: String(size) }],
        activeLine: 13,
        message: `${phase}: sift down swapped index ${i} ↔ ${largest}.`,
      });
      i = largest;
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n, 'Build Max-Heap');
  }

  steps.push({
    kind: 'heap',
    heap: [...arr],
    activeIndices: [0],
    isMaxHeap: true,
    variables: [{ name: 'max root', value: String(arr[0]) }],
    activeLine: 17,
    message: `Max-Heap built in O(n)! Largest value ${arr[0]} is ready at index 0.`,
  });

  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    steps.push({
      kind: 'heap',
      heap: [...arr],
      sortedTailStart: end,
      activeIndices: [0, end],
      swapIndices: [0, end],
      isMaxHeap: true,
      variables: [{ name: 'locked', value: `arr[${end}] = ${arr[end]}` }],
      activeLine: 20,
      message: `Swap max root into sorted tail position ${end}. Shrink active heap to size ${end}.`,
    });
    siftDown(0, end, 'Extract Max');
  }

  steps.push({
    kind: 'heap',
    heap: [...arr],
    sortedTailStart: 0,
    activeIndices: [],
    isMaxHeap: true,
    variables: [{ name: 'sorted', value: `[${arr.join(', ')}]` }],
    activeLine: 22,
    message: `In-place Heap Sort complete in O(n log n) time and O(1) space!`,
    result: `[${arr.join(', ')}]`,
  });
  return steps;
}

function traceKth(nums: number[], k: number, largest: boolean): HeapTraceStep[] {
  const heap: number[] = [];
  const steps: HeapTraceStep[] = [];

  const pushSift = (val: number) => {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      const swap = largest ? heap[i] < heap[p] : heap[i] > heap[p];
      if (!swap) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };

  const replaceRoot = (val: number) => {
    heap[0] = val;
    let i = 0;
    while (true) {
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      let best = i;
      if (l < heap.length && (largest ? heap[l] < heap[best] : heap[l] > heap[best])) best = l;
      if (r < heap.length && (largest ? heap[r] < heap[best] : heap[r] > heap[best])) best = r;
      if (best === i) break;
      [heap[i], heap[best]] = [heap[best], heap[i]];
      i = best;
    }
  };

  for (const num of nums) {
    if (heap.length < k) {
      pushSift(num);
      steps.push({
        kind: 'heap',
        heap: [...heap],
        activeIndices: [0],
        isMaxHeap: !largest,
        variables: [
          { name: 'incoming', value: String(num) },
          { name: 'club size', value: `${heap.length}/${k}` },
        ],
        activeLine: 7,
        message: `Club not full yet — push ${num} into our size-${k} ${largest ? 'MIN' : 'MAX'}-Heap.`,
      });
    } else if (largest ? num > heap[0] : num < heap[0]) {
      const evicted = heap[0];
      replaceRoot(num);
      steps.push({
        kind: 'heap',
        heap: [...heap],
        activeIndices: [0],
        isMaxHeap: !largest,
        variables: [
          { name: 'evicted', value: String(evicted) },
          { name: 'inserted', value: String(num) },
        ],
        activeLine: 9,
        message: `${num} beats root ${evicted}! Evict ${evicted} and keep ${num} inside the top-${k} heap.`,
      });
    } else {
      steps.push({
        kind: 'heap',
        heap: [...heap],
        activeIndices: [0],
        isMaxHeap: !largest,
        variables: [{ name: 'skipped', value: String(num) }, { name: 'root', value: String(heap[0]) }],
        activeLine: 8,
        message: `${num} does not beat root ${heap[0]} — ignore it in O(1)!`,
      });
    }
  }

  steps.push({
    kind: 'heap',
    heap: [...heap],
    activeIndices: [0],
    isMaxHeap: !largest,
    variables: [{ name: 'answer', value: String(heap[0]) }],
    activeLine: 10,
    message: `Done! The root heap[0] = ${heap[0]} is the ${k}${k === 1 ? 'st' : k === 2 ? 'nd' : k === 3 ? 'rd' : 'th'} ${largest ? 'largest' : 'smallest'} element!`,
    result: String(heap[0]),
  });
  return steps;
}

function traceSlidingWindowMax(nums: number[], k: number): HeapTraceStep[] {
  const dq: number[] = [];
  const out: number[] = [];
  const steps: HeapTraceStep[] = [];

  for (let i = 0; i < nums.length; i++) {
    while (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) out.push(nums[dq[0]]);

    steps.push({
      kind: 'heap',
      heap: dq.map((idx) => nums[idx]),
      isMaxHeap: true,
      activeIndices: [0],
      windowItems: [...nums],
      windowRange: { left: Math.max(0, i - k + 1), right: i },
      dequeIndices: [...dq],
      variables: [
        { name: 'deque indices', value: `[${dq.join(', ')}]` },
        { name: 'window max', value: i >= k - 1 ? String(nums[dq[0]]) : 'warming up' },
        { name: 'output', value: `[${out.join(', ')}]` },
      ],
      activeLine: i >= k - 1 ? 13 : 11,
      message:
        i >= k - 1
          ? `Window [${i - k + 1}..${i}]: front of decreasing deque is nums[${dq[0]}] = ${nums[dq[0]]}!`
          : `Building first window [${0}..${i}]. Pop smaller elements behind ${nums[i]}.`,
      result: i === nums.length - 1 ? `[${out.join(', ')}]` : undefined,
    });
  }
  return steps;
}

export function getHeapPresets(problemId: string): ProblemPreset[] | null {
  switch (problemId) {
    case 'pq-implementation':
      return [{ label: 'Push [10,4,15,2] then Pop', summary: 'Min-Heap sift up/down', steps: traceMinHeapPushPop([10, 4, 15, 2]) }];
    case 'min-max-heap':
      return [
        { label: 'heapify [12, 3, 19, 7, 5]', summary: 'Min-Heap order', steps: traceMinHeapPushPop([12, 3, 19, 7, 5]) },
      ];
    case 'inplace-heap-sort':
      return [{ label: '[4, 10, 3, 5, 1, 8]', summary: 'O(n log n), O(1) space', steps: traceHeapSort([4, 10, 3, 5, 1, 8]) }];
    case 'kth-largest':
      return [{ label: '[3,2,1,5,6,4], k=2', summary: 'Size-2 Min-Heap → 5', steps: traceKth([3, 2, 1, 5, 6, 4], 2, true) }];
    case 'kth-smallest':
      return [{ label: '[7,10,4,3,20,15], k=3', summary: 'Size-3 Max-Heap → 7', steps: traceKth([7, 10, 4, 3, 20, 15], 3, false) }];
    case 'check-max-heap':
      return [
        {
          label: 'Valid [90,15,10,7,12,2]',
          summary: 'Returns True',
          steps: [
            {
              kind: 'heap',
              heap: [90, 15, 10, 7, 12, 2],
              activeIndices: [0, 1, 2],
              compareIndices: [0, 1],
              isMaxHeap: true,
              variables: [{ name: 'i = 0', value: '90 >= 15 & 90 >= 10' }],
              activeLine: 6,
              message: 'Check parent 90 against left child 15 and right child 10. Both OK!',
            },
            {
              kind: 'heap',
              heap: [90, 15, 10, 7, 12, 2],
              activeIndices: [1, 3, 4],
              compareIndices: [1, 4],
              isMaxHeap: true,
              variables: [{ name: 'i = 1', value: '15 >= 7 & 15 >= 12' }],
              activeLine: 6,
              message: 'Check parent 15 against children 7 and 12. Both OK!',
            },
            {
              kind: 'heap',
              heap: [90, 15, 10, 7, 12, 2],
              activeIndices: [2, 5],
              isMaxHeap: true,
              variables: [{ name: 'i = 2', value: '10 >= 2 (no right child)' }],
              activeLine: 10,
              message: 'All internal nodes pass! Array is a valid Max-Heap → True.',
              result: 'True',
            },
          ],
        },
        {
          label: 'Invalid [90,15,10,7,12,20]',
          summary: 'Catches 10 < 20!',
          steps: [
            {
              kind: 'heap',
              heap: [90, 15, 10, 7, 12, 20],
              activeIndices: [2, 5],
              swapIndices: [2, 5],
              isMaxHeap: true,
              variables: [{ name: 'violation', value: 'arr[2]=10 < arr[5]=20' }],
              activeLine: 7,
              message: 'Violation! Parent 10 at index 2 is smaller than left child 20 at index 5 → return False.',
              result: 'False',
            },
          ],
        },
      ];
    case 'top-k-frequent':
      return [
        {
          label: '[1,1,1,2,2,3], k=2',
          summary: 'Top 2 = [1, 2]',
          steps: [
            {
              kind: 'heap',
              heap: [3, 2],
              activeIndices: [0, 1],
              isMaxHeap: false,
              pairs: [
                { key: 'num 1', val: 3, active: true },
                { key: 'num 2', val: 2, active: true },
                { key: 'num 3', val: 1, active: false },
              ],
              variables: [{ name: 'heap tuples', value: '[(2, num 2), (3, num 1)]' }, { name: 'evicted', value: '(1, num 3)' }],
              activeLine: 12,
              message: 'Counter builds {1:3, 2:2, 3:1}. Size-2 Min-Heap keeps (2, num 2) and (3, num 1), returning [2, 1]!',
              result: '[1, 2]',
            },
          ],
        },
      ];
    case 'sliding-window-max':
      return [{ label: '[1,3,-1,-3,5,3,6,7], k=3', summary: 'Output [3,3,5,5,6,7]', steps: traceSlidingWindowMax([1, 3, -1, -3, 5, 3, 6, 7], 3) }];
    default:
      return null;
  }
}
