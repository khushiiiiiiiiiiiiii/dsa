import type { ArrayTraceStep, BinarySearchTraceStep, ProblemPreset } from './traceTypes';

function traceTwoSum(nums: number[], target: number): ArrayTraceStep[] {
  const steps: ArrayTraceStep[] = [];
  const seen = new Map<number, number>();
  steps.push({
    kind: 'array',
    array: [...nums],
    highlights: [],
    pointers: [],
    variables: [
      { name: 'target', value: String(target) },
      { name: 'seen', value: '{}' },
    ],
    activeLine: 2,
    message: `Initialize empty dictionary seen = {}. Target sum is ${target}.`,
  });

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const need = target - num;
    const seenStr =
      '{' + Array.from(seen.entries()).map(([k, v]) => `${k}: ${v}`).join(', ') + '}';
    if (seen.has(need)) {
      const j = seen.get(need)!;
      steps.push({
        kind: 'array',
        array: [...nums],
        highlights: [
          { index: j, tone: 'found' },
          { index: i, tone: 'found' },
        ],
        pointers: [
          { index: j, label: 'seen', color: 'violet' },
          { index: i, label: 'i', color: 'blue' },
        ],
        variables: [
          { name: 'i', value: String(i) },
          { name: 'num', value: String(num) },
          { name: 'need', value: `${target} - ${num} = ${need}` },
          { name: 'seen', value: seenStr },
        ],
        activeLine: 6,
        message: `Match found! need = ${need} is already in seen at index ${j}. Return [${j}, ${i}].`,
        result: `[${j}, ${i}]`,
      });
      return steps;
    }
    steps.push({
      kind: 'array',
      array: [...nums],
      highlights: [{ index: i, tone: 'active' }],
      pointers: [{ index: i, label: 'i', color: 'blue' }],
      variables: [
        { name: 'i', value: String(i) },
        { name: 'num', value: String(num) },
        { name: 'need', value: String(need) },
        { name: 'seen', value: seenStr },
      ],
      activeLine: 5,
      message: `${need} is not in seen yet. Check before inserting so index ${i} cannot match itself.`,
    });
    seen.set(num, i);
    const updatedStr =
      '{' + Array.from(seen.entries()).map(([k, v]) => `${k}: ${v}`).join(', ') + '}';
    steps.push({
      kind: 'array',
      array: [...nums],
      highlights: [{ index: i, tone: 'pivot' }],
      pointers: [{ index: i, label: 'i', color: 'blue' }],
      variables: [
        { name: 'i', value: String(i) },
        { name: 'num', value: String(num) },
        { name: 'seen', value: updatedStr },
      ],
      activeLine: 7,
      message: `Store seen[${num}] = ${i} for future elements.`,
    });
  }
  return steps;
}

function traceStocks(prices: number[]): ArrayTraceStep[] {
  const steps: ArrayTraceStep[] = [];
  let minPrice = Infinity;
  let minIdx = -1;
  let best = 0;
  let bestPair: [number, number] | null = null;

  steps.push({
    kind: 'array',
    array: [...prices],
    barsMode: true,
    highlights: [],
    pointers: [],
    variables: [
      { name: 'min_price', value: 'inf' },
      { name: 'best', value: '0' },
    ],
    activeLine: 2,
    message: 'Start with min_price = inf so Day 0 automatically becomes our first buy candidate.',
  });

  for (let i = 0; i < prices.length; i++) {
    const p = prices[i];
    if (p < minPrice) {
      minPrice = p;
      minIdx = i;
      steps.push({
        kind: 'array',
        array: [...prices],
        barsMode: true,
        highlights: [{ index: i, tone: 'match' }],
        pointers: [{ index: i, label: 'buy', color: 'blue' }],
        variables: [
          { name: 'day', value: String(i) },
          { name: 'price', value: String(p) },
          { name: 'min_price', value: String(minPrice) },
          { name: 'best', value: String(best) },
        ],
        activeLine: 6,
        message: `Day ${i} price ${p} is a new minimum! Update min_price = ${p}.`,
      });
    } else {
      const profit = p - minPrice;
      const improved = profit > best;
      if (improved) {
        best = profit;
        bestPair = [minIdx, i];
      }
      steps.push({
        kind: 'array',
        array: [...prices],
        barsMode: true,
        highlights: [
          { index: minIdx, tone: 'match' },
          { index: i, tone: improved ? 'found' : 'active' },
        ],
        pointers: [
          { index: minIdx, label: 'min', color: 'blue' },
          { index: i, label: 'sell', color: improved ? 'violet' : 'red' },
        ],
        variables: [
          { name: 'price - min', value: `${p} - ${minPrice} = ${profit}` },
          { name: 'min_price', value: String(minPrice) },
          { name: 'best', value: String(best) },
        ],
        activeLine: 8,
        message: improved
          ? `Selling on Day ${i} (${p}) after buying at ${minPrice} yields new best profit ${best}!`
          : `Selling on Day ${i} yields ${profit}, which does not beat best (${best}).`,
        result: bestPair && i === prices.length - 1 ? `Max Profit = ${best}` : undefined,
      });
    }
  }
  return steps;
}

function traceSortColors(input: number[]): ArrayTraceStep[] {
  const nums = [...input];
  const steps: ArrayTraceStep[] = [];
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;

  steps.push({
    kind: 'array',
    array: [...nums],
    highlights: [],
    pointers: [
      { index: low, label: 'L/M', color: 'blue' },
      { index: high, label: 'H', color: 'red' },
    ],
    variables: [
      { name: 'low', value: '0' },
      { name: 'mid', value: '0' },
      { name: 'high', value: String(high) },
    ],
    activeLine: 2,
    message: 'Four zones ready: 0s left of low, 1s between low..mid-1, unknown in mid..high, 2s right of high.',
  });

  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      steps.push({
        kind: 'array',
        array: [...nums],
        highlights: [
          { index: low, tone: 'match' },
          { index: mid, tone: 'swap' },
        ],
        pointers: [
          { index: low, label: 'L', color: 'blue' },
          { index: mid, label: 'M', color: 'violet' },
          { index: high, label: 'H', color: 'red' },
        ],
        variables: [
          { name: 'nums[mid]', value: '0' },
          { name: 'low →', value: `${low} → ${low + 1}` },
          { name: 'mid →', value: `${mid} → ${mid + 1}` },
          { name: 'high', value: String(high) },
        ],
        activeLine: 5,
        message: `Found 0 at mid=${mid}! Swap with low=${low}, then advance BOTH low and mid.`,
      });
      low++;
      mid++;
    } else if (nums[mid] === 1) {
      steps.push({
        kind: 'array',
        array: [...nums],
        highlights: [{ index: mid, tone: 'active' }],
        pointers: [
          { index: low, label: 'L', color: 'blue' },
          { index: mid, label: 'M', color: 'violet' },
          { index: high, label: 'H', color: 'red' },
        ],
        variables: [
          { name: 'nums[mid]', value: '1' },
          { name: 'low', value: String(low) },
          { name: 'mid →', value: `${mid} → ${mid + 1}` },
          { name: 'high', value: String(high) },
        ],
        activeLine: 9,
        message: `1 belongs in the middle region. Leave it in place and move mid forward.`,
      });
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      steps.push({
        kind: 'array',
        array: [...nums],
        highlights: [
          { index: mid, tone: 'swap' },
          { index: high, tone: 'discard' },
        ],
        pointers: [
          { index: low, label: 'L', color: 'blue' },
          { index: mid, label: 'M', color: 'violet' },
          { index: high, label: 'H', color: 'red' },
        ],
        variables: [
          { name: 'nums[mid]', value: '2 (swapped)' },
          { name: 'low', value: String(low) },
          { name: 'mid', value: `${mid} (stay!)` },
          { name: 'high →', value: `${high} → ${high - 1}` },
        ],
        activeLine: 11,
        message: `Found 2! Swap with high=${high}, decrement ONLY high. Do NOT advance mid until we inspect ${nums[mid]}.`,
      });
      high--;
    }
  }

  steps.push({
    kind: 'array',
    array: [...nums],
    highlights: nums.map((_, i) => ({ index: i, tone: 'found' as const })),
    pointers: [],
    variables: [
      { name: 'low', value: String(low) },
      { name: 'mid', value: String(mid) },
      { name: 'high', value: String(high) },
    ],
    activeLine: 13,
    message: 'mid > high — unknown zone is empty! Array is completely sorted in one pass.',
    result: `[${nums.join(', ')}]`,
  });
  return steps;
}

function traceContainerWater(height: number[]): ArrayTraceStep[] {
  const steps: ArrayTraceStep[] = [];
  let l = 0;
  let r = height.length - 1;
  let best = 0;
  let bestPair: [number, number] = [0, r];

  while (l < r) {
    const w = r - l;
    const h = Math.min(height[l], height[r]);
    const area = w * h;
    const improved = area > best;
    if (improved) {
      best = area;
      bestPair = [l, r];
    }
    const moveLeft = height[l] < height[r];
    steps.push({
      kind: 'array',
      array: [...height],
      barsMode: true,
      highlights: [
        { index: l, tone: improved ? 'found' : 'active' },
        { index: r, tone: improved ? 'found' : 'active' },
      ],
      pointers: [
        { index: l, label: 'L', color: 'blue' },
        { index: r, label: 'R', color: 'red' },
      ],
      regionShade: { from: l, to: r, label: `area = ${w} × ${h} = ${area}`, tone: improved ? 'violet' : 'blue' },
      variables: [
        { name: 'width', value: String(w) },
        { name: 'min height', value: String(h) },
        { name: 'area', value: String(area) },
        { name: 'best', value: String(best) },
      ],
      activeLine: moveLeft ? 9 : 11,
      message: `${improved ? 'New best area! ' : ''}Walls [${l}] (${height[l]}) & [${r}] (${height[r]}) hold ${area}. Move the shorter wall (${moveLeft ? 'left →' : '← right'}).`,
    });
    if (moveLeft) l++;
    else r--;
  }
  steps.push({
    kind: 'array',
    array: [...height],
    barsMode: true,
    highlights: [
      { index: bestPair[0], tone: 'found' },
      { index: bestPair[1], tone: 'found' },
    ],
    pointers: [
      { index: bestPair[0], label: 'L*', color: 'violet' },
      { index: bestPair[1], label: 'R*', color: 'violet' },
    ],
    regionShade: { from: bestPair[0], to: bestPair[1], label: `MAX = ${best}`, tone: 'violet' },
    variables: [{ name: 'best', value: String(best) }],
    activeLine: 12,
    message: `Complete! Maximum container area is ${best} between indices ${bestPair[0]} and ${bestPair[1]}.`,
    result: String(best),
  });
  return steps;
}

function traceMergeSorted(nums1Init: number[], m: number, nums2: number[]): ArrayTraceStep[] {
  const nums1 = [...nums1Init];
  const n = nums2.length;
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;
  const steps: ArrayTraceStep[] = [];

  steps.push({
    kind: 'array',
    array: [...nums1],
    secondaryArray: [...nums2],
    secondaryLabel: 'nums2',
    highlights: [],
    pointers: [
      { index: i, label: 'i', color: 'blue' },
      { index: k, label: 'k', color: 'violet' },
    ],
    variables: [
      { name: 'i (nums1)', value: String(i) },
      { name: 'j (nums2)', value: String(j) },
      { name: 'k (write)', value: String(k) },
    ],
    activeLine: 2,
    message: 'Start all three pointers at the back so the trailing 0 slots absorb the largest elements safely.',
  });

  while (i >= 0 && j >= 0) {
    if (nums1[i] > nums2[j]) {
      const val = nums1[i];
      nums1[k] = val;
      steps.push({
        kind: 'array',
        array: [...nums1],
        secondaryArray: [...nums2],
        secondaryLabel: `nums2 (j=${j})`,
        highlights: [
          { index: i, tone: 'active' },
          { index: k, tone: 'match' },
        ],
        pointers: [
          { index: i, label: 'i', color: 'blue' },
          { index: k, label: 'k', color: 'violet' },
        ],
        variables: [
          { name: 'nums1[i] vs nums2[j]', value: `${val} > ${nums2[j]}` },
          { name: 'write', value: `nums1[${k}] = ${val}` },
        ],
        activeLine: 5,
        message: `nums1[${i}] (${val}) is larger than nums2[${j}] (${nums2[j]}). Place ${val} at index ${k}.`,
      });
      i--;
    } else {
      const val = nums2[j];
      nums1[k] = val;
      steps.push({
        kind: 'array',
        array: [...nums1],
        secondaryArray: [...nums2],
        secondaryLabel: `nums2 (j=${j})`,
        highlights: [{ index: k, tone: 'swap' }],
        pointers: [{ index: k, label: 'k', color: 'violet' }],
        variables: [
          { name: 'nums1[i] vs nums2[j]', value: `${nums1[i]} <= ${val}` },
          { name: 'write', value: `nums1[${k}] = ${val}` },
        ],
        activeLine: 8,
        message: `nums2[${j}] (${val}) >= nums1[${i}] (${nums1[i]}). Place ${val} at index ${k}.`,
      });
      j--;
    }
    k--;
  }

  while (j >= 0) {
    nums1[k] = nums2[j];
    steps.push({
      kind: 'array',
      array: [...nums1],
      secondaryArray: [...nums2],
      secondaryLabel: `nums2 (j=${j})`,
      highlights: [{ index: k, tone: 'swap' }],
      pointers: [{ index: k, label: 'k', color: 'violet' }],
      variables: [
        { name: 'remaining j', value: String(j) },
        { name: 'copy', value: `nums1[${k}] = ${nums2[j]}` },
      ],
      activeLine: 12,
      message: `nums1 finished; copy remaining nums2[${j}] (${nums2[j]}) into nums1[${k}].`,
    });
    j--;
    k--;
  }

  steps.push({
    kind: 'array',
    array: [...nums1],
    highlights: nums1.map((_, idx) => ({ index: idx, tone: 'found' as const })),
    pointers: [],
    variables: [{ name: 'result', value: `[${nums1.join(', ')}]` }],
    activeLine: 15,
    message: 'In-place merge finished in O(m + n) time with O(1) extra space!',
    result: `[${nums1.join(', ')}]`,
  });
  return steps;
}

function traceRainWater(height: number[]): ArrayTraceStep[] {
  const steps: ArrayTraceStep[] = [];
  const waterArr = Array(height.length).fill(0);
  let l = 0;
  let r = height.length - 1;
  let lMax = 0;
  let rMax = 0;
  let total = 0;

  while (l < r) {
    if (height[l] < height[r]) {
      if (height[l] >= lMax) {
        lMax = height[l];
        steps.push({
          kind: 'array',
          array: [...height],
          waterLevels: [...waterArr],
          barsMode: true,
          highlights: [{ index: l, tone: 'pivot' }],
          pointers: [
            { index: l, label: 'L', color: 'blue' },
            { index: r, label: 'R', color: 'red' },
          ],
          variables: [
            { name: 'left_max', value: String(lMax) },
            { name: 'right_max', value: String(rMax) },
            { name: 'water', value: String(total) },
          ],
          activeLine: 8,
          message: `New tallest left wall at index ${l} (height ${lMax}). Cannot trap water on top.`,
        });
      } else {
        const added = lMax - height[l];
        waterArr[l] = added;
        total += added;
        steps.push({
          kind: 'array',
          array: [...height],
          waterLevels: [...waterArr],
          barsMode: true,
          highlights: [{ index: l, tone: 'water' }],
          pointers: [
            { index: l, label: 'L', color: 'blue' },
            { index: r, label: 'R', color: 'red' },
          ],
          variables: [
            { name: 'added', value: `${lMax} - ${height[l]} = ${added}` },
            { name: 'left_max', value: String(lMax) },
            { name: 'water', value: String(total) },
          ],
          activeLine: 10,
          message: `Right wall (${height[r]}) is taller, so index ${l} traps ${added} unit(s) capped by left_max=${lMax}.`,
        });
      }
      l++;
    } else {
      if (height[r] >= rMax) {
        rMax = height[r];
        steps.push({
          kind: 'array',
          array: [...height],
          waterLevels: [...waterArr],
          barsMode: true,
          highlights: [{ index: r, tone: 'pivot' }],
          pointers: [
            { index: l, label: 'L', color: 'blue' },
            { index: r, label: 'R', color: 'red' },
          ],
          variables: [
            { name: 'left_max', value: String(lMax) },
            { name: 'right_max', value: String(rMax) },
            { name: 'water', value: String(total) },
          ],
          activeLine: 14,
          message: `New tallest right wall at index ${r} (height ${rMax}).`,
        });
      } else {
        const added = rMax - height[r];
        waterArr[r] = added;
        total += added;
        steps.push({
          kind: 'array',
          array: [...height],
          waterLevels: [...waterArr],
          barsMode: true,
          highlights: [{ index: r, tone: 'water' }],
          pointers: [
            { index: l, label: 'L', color: 'blue' },
            { index: r, label: 'R', color: 'red' },
          ],
          variables: [
            { name: 'added', value: `${rMax} - ${height[r]} = ${added}` },
            { name: 'right_max', value: String(rMax) },
            { name: 'water', value: String(total) },
          ],
          activeLine: 16,
          message: `Left wall (${height[l]}) is taller/equal, so index ${r} traps ${added} unit(s) capped by right_max=${rMax}.`,
        });
      }
      r--;
    }
  }
  steps.push({
    kind: 'array',
    array: [...height],
    waterLevels: [...waterArr],
    barsMode: true,
    highlights: waterArr.map((w, idx) => ({
      index: idx,
      tone: w > 0 ? ('water' as const) : ('found' as const),
    })),
    pointers: [],
    variables: [{ name: 'total water', value: String(total) }],
    activeLine: 18,
    message: `Done! Total trapped rainwater is ${total} units.`,
    result: `${total} units`,
  });
  return steps;
}

function traceSetMatrixZeros(init: number[][]): ArrayTraceStep[] {
  const mat = init.map((r) => [...r]);
  const rows = mat.length;
  const cols = mat[0].length;
  const zRows = new Set<number>();
  const zCols = new Set<number>();
  const steps: ArrayTraceStep[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (mat[r][c] === 0) {
        zRows.add(r);
        zCols.add(c);
        steps.push({
          kind: 'array',
          array: [],
          matrix: mat.map((row) => [...row]),
          matrixHighlights: [{ r, c, tone: 'zero' }],
          highlights: [],
          pointers: [],
          variables: [
            { name: 'found 0 at', value: `(${r}, ${c})` },
            { name: 'zero_rows', value: `{${Array.from(zRows).join(', ')}}` },
            { name: 'zero_cols', value: `{${Array.from(zCols).join(', ')}}` },
          ],
          activeLine: 8,
          message: `Phase 1 (Mark): Found 0 at (${r}, ${c}). Record row ${r} and column ${c} without mutating yet!`,
        });
      }
    }
  }

  const markedHighlights: { r: number; c: number; tone: 'zero' | 'mark' | 'scan' }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (zRows.has(r) || zCols.has(c)) {
        mat[r][c] = 0;
        markedHighlights.push({ r, c, tone: 'mark' });
      }
    }
  }
  steps.push({
    kind: 'array',
    array: [],
    matrix: mat.map((row) => [...row]),
    matrixHighlights: markedHighlights,
    highlights: [],
    pointers: [],
    variables: [
      { name: 'zero_rows', value: `{${Array.from(zRows).join(', ')}}` },
      { name: 'zero_cols', value: `{${Array.from(zCols).join(', ')}}` },
    ],
    activeLine: 14,
    message: 'Phase 2 (Zero): Wipe every cell belonging to a marked row or column cleanly in one sweep.',
    result: 'Matrix zeroed',
  });
  return steps;
}

// ---------- BINARY SEARCH TRACE GENERATORS ----------

function traceBound(arr: number[], target: number, strict: boolean): BinarySearchTraceStep[] {
  const steps: BinarySearchTraceStep[] = [];
  let low = 0;
  let high = arr.length;
  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    const pass = strict ? arr[mid] > target : arr[mid] >= target;
    steps.push({
      kind: 'binary-search',
      domain: arr,
      domainLabel: 'Sorted Array',
      low,
      mid,
      high: Math.min(high, arr.length - 1),
      targetLabel: `target = ${target}`,
      predicateText: `arr[${mid}] (${arr[mid]}) ${strict ? '>' : '>='} ${target}`,
      predicatePass: pass,
      eliminated: pass ? 'right' : 'left',
      variables: [
        { name: 'low', value: String(low) },
        { name: 'mid', value: String(mid) },
        { name: 'high', value: String(high) },
      ],
      activeLine: pass ? 6 : 8,
      message: pass
        ? `True! arr[${mid}] = ${arr[mid]} satisfies condition. Keep mid as candidate → high = ${mid}.`
        : `False! arr[${mid}] = ${arr[mid]} is too small. Discard left half → low = ${mid + 1}.`,
    });
    if (pass) high = mid;
    else low = mid + 1;
  }
  steps.push({
    kind: 'binary-search',
    domain: arr,
    domainLabel: 'Sorted Array',
    low,
    mid: Math.min(low, arr.length - 1),
    high: Math.min(high, arr.length - 1),
    targetLabel: `target = ${target}`,
    eliminated: 'none',
    foundIndex: low < arr.length ? low : undefined,
    answerValue: `index = ${low}`,
    variables: [{ name: 'return low', value: String(low) }],
    activeLine: 9,
    message: `Converged at index ${low}${low === arr.length ? ' (past end of array)' : ` (value ${arr[low]})`}.`,
  });
  return steps;
}

function traceKoko(piles: number[], h: number): BinarySearchTraceStep[] {
  const maxP = Math.max(...piles);
  const speeds = Array.from({ length: maxP }, (_, i) => i + 1);
  let low = 1;
  let high = maxP;
  const steps: BinarySearchTraceStep[] = [];

  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    const hours = piles.reduce((acc, p) => acc + Math.ceil(p / mid), 0);
    const ok = hours <= h;
    steps.push({
      kind: 'binary-search',
      domain: speeds,
      domainLabel: `Speed Answer Space (piles=[${piles.join(',')}], h=${h})`,
      low: low - 1,
      mid: mid - 1,
      high: high - 1,
      targetLabel: `limit h = ${h}`,
      predicateText: `speed ${mid} → ${hours} hrs ${ok ? '<=' : '>'} ${h}`,
      predicatePass: ok,
      eliminated: ok ? 'right' : 'left',
      variables: [
        { name: 'low speed', value: String(low) },
        { name: 'mid speed', value: String(mid) },
        { name: 'high speed', value: String(high) },
        { name: 'hours needed', value: String(hours) },
      ],
      activeLine: ok ? 7 : 9,
      message: ok
        ? `Speed ${mid} finishes in ${hours} hrs (within ${h}!). Try slower: high = ${mid}.`
        : `Speed ${mid} takes ${hours} hrs (> ${h}, too slow!). Speed up: low = ${mid + 1}.`,
    });
    if (ok) high = mid;
    else low = mid + 1;
  }

  steps.push({
    kind: 'binary-search',
    domain: speeds,
    domainLabel: 'Speed Answer Space',
    low: low - 1,
    mid: low - 1,
    high: low - 1,
    eliminated: 'none',
    foundIndex: low - 1,
    answerValue: `min speed k = ${low}`,
    variables: [{ name: 'answer k', value: String(low) }],
    activeLine: 10,
    message: `Minimum eating speed to finish all piles within ${h} hours is k = ${low}!`,
  });
  return steps;
}

function traceFirstBad(n: number, badStart: number): BinarySearchTraceStep[] {
  const versions = Array.from({ length: n }, (_, i) => i + 1);
  let low = 1;
  let high = n;
  const steps: BinarySearchTraceStep[] = [];
  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    const bad = mid >= badStart;
    steps.push({
      kind: 'binary-search',
      domain: versions,
      domainLabel: `Versions 1..${n}`,
      low: low - 1,
      mid: mid - 1,
      high: high - 1,
      targetLabel: 'First True',
      predicateText: `is_bad(${mid}) → ${bad ? 'True' : 'False'}`,
      predicatePass: bad,
      eliminated: bad ? 'right' : 'left',
      variables: [
        { name: 'low', value: String(low) },
        { name: 'mid', value: String(mid) },
        { name: 'high', value: String(high) },
      ],
      activeLine: bad ? 6 : 8,
      message: bad
        ? `Version ${mid} is BAD. First bad version must be at ${mid} or earlier → high = ${mid}.`
        : `Version ${mid} is good. First bad version must be strictly after ${mid} → low = ${mid + 1}.`,
    });
    if (bad) high = mid;
    else low = mid + 1;
  }
  steps.push({
    kind: 'binary-search',
    domain: versions,
    domainLabel: `Versions 1..${n}`,
    low: low - 1,
    mid: low - 1,
    high: low - 1,
    eliminated: 'none',
    foundIndex: low - 1,
    answerValue: `First bad = ${low}`,
    variables: [{ name: 'answer', value: String(low) }],
    activeLine: 9,
    message: `Found the very first bad version: v${low}!`,
  });
  return steps;
}

function traceRotated(nums: number[], target: number, withDups: boolean): BinarySearchTraceStep[] {
  let low = 0;
  let high = nums.length - 1;
  const steps: BinarySearchTraceStep[] = [];

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) {
      steps.push({
        kind: 'binary-search',
        domain: nums,
        domainLabel: 'Rotated Sorted Array',
        low,
        mid,
        high,
        targetLabel: `target = ${target}`,
        predicateText: `nums[${mid}] == ${target} (Match!)`,
        predicatePass: true,
        eliminated: 'none',
        foundIndex: mid,
        answerValue: withDups ? 'True' : `index ${mid}`,
        variables: [
          { name: 'low', value: String(low) },
          { name: 'mid', value: String(mid) },
          { name: 'high', value: String(high) },
        ],
        activeLine: 6,
        message: `Found target ${target} at index ${mid}!`,
      });
      return steps;
    }

    if (withDups && nums[low] === nums[mid] && nums[mid] === nums[high]) {
      steps.push({
        kind: 'binary-search',
        domain: nums,
        domainLabel: 'Rotated Array (Duplicates)',
        low,
        mid,
        high,
        targetLabel: `target = ${target}`,
        predicateText: `${nums[low]} == ${nums[mid]} == ${nums[high]} (ambiguous)`,
        predicatePass: false,
        eliminated: 'none',
        variables: [
          { name: 'low →', value: `${low} → ${low + 1}` },
          { name: 'mid', value: String(mid) },
          { name: 'high →', value: `${high} → ${high - 1}` },
        ],
        activeLine: 8,
        message: `Ambiguous duplicate ends! Safely peel off both ends: low += 1, high -= 1.`,
      });
      low++;
      high--;
      continue;
    }

    const leftSorted = nums[low] <= nums[mid];
    if (leftSorted) {
      const goLeft = nums[low] <= target && target < nums[mid];
      steps.push({
        kind: 'binary-search',
        domain: nums,
        domainLabel: 'Rotated Sorted Array',
        low,
        mid,
        high,
        targetLabel: `target = ${target}`,
        predicateText: `Left half [${nums[low]}..${nums[mid]}] sorted`,
        predicatePass: goLeft,
        eliminated: goLeft ? 'right' : 'left',
        variables: [
          { name: 'low', value: String(low) },
          { name: 'mid', value: String(mid) },
          { name: 'high', value: String(high) },
        ],
        activeLine: goLeft ? (withDups ? 13 : 9) : (withDups ? 15 : 11),
        message: goLeft
          ? `Left half is sorted and contains ${target}. Discard right half → high = ${mid - 1}.`
          : `Left half is sorted, does NOT contain ${target}. Search right → low = ${mid + 1}.`,
      });
      if (goLeft) high = mid - 1;
      else low = mid + 1;
    } else {
      const goRight = nums[mid] < target && target <= nums[high];
      steps.push({
        kind: 'binary-search',
        domain: nums,
        domainLabel: 'Rotated Sorted Array',
        low,
        mid,
        high,
        targetLabel: `target = ${target}`,
        predicateText: `Right half [${nums[mid]}..${nums[high]}] sorted`,
        predicatePass: goRight,
        eliminated: goRight ? 'left' : 'right',
        variables: [
          { name: 'low', value: String(low) },
          { name: 'mid', value: String(mid) },
          { name: 'high', value: String(high) },
        ],
        activeLine: goRight ? (withDups ? 18 : 14) : (withDups ? 20 : 16),
        message: goRight
          ? `Right half is sorted and contains ${target}. Discard left half → low = ${mid + 1}.`
          : `Right half is sorted, does NOT contain ${target}. Search left → high = ${mid - 1}.`,
      });
      if (goRight) low = mid + 1;
      else high = mid - 1;
    }
  }

  steps.push({
    kind: 'binary-search',
    domain: nums,
    domainLabel: 'Rotated Sorted Array',
    low: Math.min(low, nums.length - 1),
    mid: Math.min(low, nums.length - 1),
    high: Math.max(high, 0),
    eliminated: 'none',
    answerValue: withDups ? 'False' : '-1',
    variables: [{ name: 'result', value: withDups ? 'False' : '-1' }],
    activeLine: withDups ? 21 : 17,
    message: `Target ${target} is not present anywhere in the array.`,
  });
  return steps;
}

function traceAggressiveCows(rawStalls: number[], k: number): BinarySearchTraceStep[] {
  const stalls = [...rawStalls].sort((a, b) => a - b);
  const maxDist = stalls[stalls.length - 1] - stalls[0];
  const dists = Array.from({ length: maxDist }, (_, i) => i + 1);
  let low = 1;
  let high = maxDist;
  let ans = 0;
  const steps: BinarySearchTraceStep[] = [];

  const canPlace = (d: number) => {
    const placed = [stalls[0]];
    for (let i = 1; i < stalls.length; i++) {
      if (stalls[i] - placed[placed.length - 1] >= d) {
        placed.push(stalls[i]);
        if (placed.length === k) return { ok: true, placed };
      }
    }
    return { ok: false, placed };
  };

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const check = canPlace(mid);
    if (check.ok) ans = mid;
    steps.push({
      kind: 'binary-search',
      domain: dists,
      domainLabel: `Min-Distance Space (stalls=[${stalls.join(',')}], k=${k})`,
      low: low - 1,
      mid: mid - 1,
      high: high - 1,
      targetLabel: 'Maximize d',
      predicateText: `d=${mid}: placed at [${check.placed.join(', ')}]`,
      predicatePass: check.ok,
      eliminated: check.ok ? 'left' : 'right',
      variables: [
        { name: 'mid dist', value: String(mid) },
        { name: 'cows placed', value: `${check.placed.length}/${k}` },
        { name: 'best ans', value: String(ans) },
      ],
      activeLine: check.ok ? 18 : 21,
      message: check.ok
        ? `Distance ${mid} works! Placed ${k} cows at [${check.placed.join(', ')}]. Try BIGGER distance → low = ${mid + 1}.`
        : `Distance ${mid} fails (only ${check.placed.length} cows fit). Shrink → high = ${mid - 1}.`,
    });
    if (check.ok) low = mid + 1;
    else high = mid - 1;
  }

  steps.push({
    kind: 'binary-search',
    domain: dists,
    domainLabel: 'Min-Distance Space',
    low: Math.max(ans - 1, 0),
    mid: Math.max(ans - 1, 0),
    high: Math.max(ans - 1, 0),
    eliminated: 'none',
    foundIndex: ans - 1,
    answerValue: `max min-dist = ${ans}`,
    variables: [{ name: 'answer', value: String(ans) }],
    activeLine: 22,
    message: `Optimal maximum minimum distance between ${k} cows is ${ans}!`,
  });
  return steps;
}

export function getArrayOrSearchPresets(problemId: string): ProblemPreset[] | null {
  switch (problemId) {
    case 'two-sum':
      return [
        { label: 'Classic [2,7,11,15]', summary: 'target = 9', steps: traceTwoSum([2, 7, 11, 15], 9) },
        { label: 'Duplicates [3,2,4,3]', summary: 'target = 6', steps: traceTwoSum([3, 2, 4, 3], 6) },
      ];
    case 'best-time-stocks':
      return [
        { label: 'Volatile week', summary: '[7,1,5,3,6,4]', steps: traceStocks([7, 1, 5, 3, 6, 4]) },
        { label: 'Falling market', summary: '[7,6,4,3,1]', steps: traceStocks([7, 6, 4, 3, 1]) },
      ];
    case 'sort-colors':
      return [
        { label: 'Mixed [2,0,2,1,1,0]', summary: '6 elements', steps: traceSortColors([2, 0, 2, 1, 1, 0]) },
        { label: 'Reverse [2,2,1,1,0,0]', summary: 'worst order', steps: traceSortColors([2, 2, 1, 1, 0, 0]) },
      ];
    case 'container-water':
      return [
        { label: 'Classic 9 walls', summary: '[1,8,6,2,5,4,8,3,7]', steps: traceContainerWater([1, 8, 6, 2, 5, 4, 8, 3, 7]) },
        { label: 'Twin peaks', summary: '[2,3,10,5,7,8,9]', steps: traceContainerWater([2, 3, 10, 5, 7, 8, 9]) },
      ];
    case 'merge-sorted-array':
      return [
        { label: '[1,2,3] + [2,5,6]', summary: 'm=3, n=3', steps: traceMergeSorted([1, 2, 3, 0, 0, 0], 3, [2, 5, 6]) },
        { label: '[4,5,6] + [1,2,3]', summary: 'all nums2 smaller', steps: traceMergeSorted([4, 5, 6, 0, 0, 0], 3, [1, 2, 3]) },
      ];
    case 'trapping-rain-water':
      return [
        { label: 'Classic basin', summary: 'traps 6 units', steps: traceRainWater([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]) },
        { label: 'Deep canyon', summary: 'traps 9 units', steps: traceRainWater([4, 2, 0, 3, 2, 5]) },
      ];
    case 'set-matrix-zeros':
      return [
        {
          label: '3×3 center zero',
          summary: '1 zero cell',
          steps: traceSetMatrixZeros([
            [1, 1, 1],
            [1, 0, 1],
            [1, 1, 1],
          ]),
        },
        {
          label: '3×4 two zeros',
          summary: 'corner + middle',
          steps: traceSetMatrixZeros([
            [0, 1, 2, 0],
            [3, 4, 5, 2],
            [1, 3, 1, 5],
          ]),
        },
      ];
    case 'lower-bound':
      return [
        { label: 'Duplicates target=4', summary: 'first idx >= 4', steps: traceBound([1, 2, 4, 4, 4, 7, 9], 4, false) },
        { label: 'Missing target=6', summary: 'returns insertion idx', steps: traceBound([1, 2, 4, 4, 4, 7, 9], 6, false) },
      ];
    case 'upper-bound':
      return [
        { label: 'Duplicates target=4', summary: 'first idx > 4', steps: traceBound([1, 2, 4, 4, 4, 7, 9], 4, true) },
        { label: 'Past end target=9', summary: 'returns len(arr)', steps: traceBound([1, 2, 4, 4, 4, 7, 9], 9, true) },
      ];
    case 'koko-bananas':
      return [
        { label: '[3,6,7,11], h=8', summary: 'answer k = 4', steps: traceKoko([3, 6, 7, 11], 8) },
        { label: '[5,8,6], h=6', summary: 'answer k = 4', steps: traceKoko([5, 8, 6], 6) },
      ];
    case 'first-bad-version':
      return [
        { label: 'n=10, bad from 7', summary: 'finds 7', steps: traceFirstBad(10, 7) },
        { label: 'n=12, bad from 3', summary: 'finds 3', steps: traceFirstBad(12, 3) },
      ];
    case 'search-rotated-1':
      return [
        { label: 'target=0 in rotated', summary: '[4,5,6,7,0,1,2]', steps: traceRotated([4, 5, 6, 7, 0, 1, 2], 0, false) },
        { label: 'target=3 (absent)', summary: 'returns -1', steps: traceRotated([4, 5, 6, 7, 0, 1, 2], 3, false) },
      ];
    case 'search-rotated-2':
      return [
        { label: 'Duplicates [2,5,6,0,0,1,2]', summary: 'target = 0', steps: traceRotated([2, 5, 6, 0, 0, 1, 2], 0, true) },
        { label: 'Ambiguous [1,0,1,1,1]', summary: 'target = 0', steps: traceRotated([1, 0, 1, 1, 1], 0, true) },
      ];
    case 'aggressive-cows':
      return [
        { label: '[1,2,4,8,9], k=3', summary: 'max dist = 3', steps: traceAggressiveCows([1, 2, 4, 8, 9], 3) },
        { label: '[1,2,5,7,11,14], k=3', summary: 'max dist = 6', steps: traceAggressiveCows([1, 2, 5, 7, 11, 14], 3) },
      ];
    default:
      return null;
  }
}
