import type { HashBucket, HashWindowTraceStep, ProblemPreset } from './traceTypes';

function hashStr(key: string, cap = 6): number {
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return sum % cap;
}

function traceHashMapImpl(): HashWindowTraceStep[] {
  const cap = 6;
  const buckets: HashBucket[] = Array.from({ length: cap }, (_, i) => ({ index: i, entries: [] }));
  const ops: [string, string][] = [
    ['gojo', '100'],
    ['yuji', '82'],
    ['yuta', '95'],
    ['geto', '88'],
    ['gojo', '999'],
  ];
  const steps: HashWindowTraceStep[] = [];

  for (const [k, v] of ops) {
    const idx = hashStr(k, cap);
    const existing = buckets[idx].entries.find((e) => e.key === k);
    if (existing) {
      existing.val = v;
      existing.active = true;
    } else {
      buckets.forEach((b) => b.entries.forEach((e) => (e.active = false)));
      buckets[idx].entries.push({ key: k, val: v, active: true });
    }
    const collided = buckets[idx].entries.length > 1;
    steps.push({
      kind: 'hashmap-window',
      buckets: buckets.map((b) => ({ index: b.index, entries: b.entries.map((e) => ({ ...e })) })),
      variables: [
        { name: 'operation', value: `put("${k}", ${v})` },
        { name: 'bucket idx', value: `hash("${k}") % ${cap} = ${idx}` },
        { name: 'collision?', value: collided ? 'Yes — chained!' : 'No' },
      ],
      activeLine: existing ? 14 : 16,
      message: existing
        ? `Key "${k}" already exists in bucket ${idx}. Update its value in place to ${v}!`
        : collided
        ? `Collision at bucket ${idx}! Append ("${k}", ${v}) cleanly to the chain.`
        : `Insert ("${k}", ${v}) directly into empty bucket ${idx} in O(1)!`,
    });
  }
  return steps;
}

function traceLongestUnique(s: string): HashWindowTraceStep[] {
  const chars = s.split('');
  const last = new Map<string, number>();
  let left = 0;
  let best = 0;
  const steps: HashWindowTraceStep[] = [];

  for (let right = 0; right < chars.length; right++) {
    const ch = chars[right];
    const dup = last.has(ch) && last.get(ch)! >= left;
    if (dup) {
      const prev = last.get(ch)!;
      steps.push({
        kind: 'hashmap-window',
        items: chars,
        windowRange: { left, right, valid: false },
        pointers: [
          { index: left, label: 'L', color: 'red' },
          { index: right, label: 'R', color: 'blue' },
        ],
        highlights: [
          { index: prev, tone: 'swap' },
          { index: right, tone: 'swap' },
        ],
        mapTitle: 'last_seen index',
        mapEntries: Array.from(last.entries()).map(([k, v]) => ({
          key: k,
          val: String(v),
          tone: k === ch ? 'red' : 'blue',
        })),
        variables: [
          { name: 'duplicate', value: `'${ch}' at ${prev}` },
          { name: 'jump L →', value: `${left} → ${prev + 1}` },
          { name: 'best', value: String(best) },
        ],
        activeLine: 7,
        message: `'${ch}' repeated inside window! Teleport left directly past previous index ${prev} → left = ${prev + 1}.`,
      });
      left = prev + 1;
    }
    last.set(ch, right);
    const len = right - left + 1;
    if (len > best) best = len;
    steps.push({
      kind: 'hashmap-window',
      items: chars,
      windowRange: { left, right, valid: true },
      pointers: [
        { index: left, label: 'L', color: 'blue' },
        { index: right, label: 'R', color: 'violet' },
      ],
      mapTitle: 'last_seen index',
      mapEntries: Array.from(last.entries()).map(([k, v]) => ({
        key: k,
        val: String(v),
        tone: k === ch ? 'violet' : 'blue',
      })),
      variables: [
        { name: 'window', value: `"${s.slice(left, right + 1)}" (len ${len})` },
        { name: 'best', value: String(best) },
      ],
      activeLine: 9,
      message: `Window "${s.slice(left, right + 1)}" has all unique characters! Best length so far = ${best}.`,
      result: right === chars.length - 1 ? `best = ${best}` : undefined,
    });
  }
  return steps;
}

function traceFreqChar(s: string): HashWindowTraceStep[] {
  const chars = s.split('');
  const freq = new Map<string, number>();
  const steps: HashWindowTraceStep[] = [];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    freq.set(ch, (freq.get(ch) ?? 0) + 1);
    const bestEntry = Array.from(freq.entries()).reduce((a, b) => (b[1] > a[1] ? b : a));
    steps.push({
      kind: 'hashmap-window',
      items: chars,
      highlights: [{ index: i, tone: 'active' }],
      pointers: [{ index: i, label: 'i', color: 'blue' }],
      mapTitle: 'freq dict',
      mapEntries: Array.from(freq.entries()).map(([k, v]) => ({
        key: k,
        val: String(v),
        tone: k === bestEntry[0] ? 'violet' : 'blue',
      })),
      variables: [
        { name: 'char', value: `'${ch}'` },
        { name: 'leader', value: `'${bestEntry[0]}' (${bestEntry[1]}×)` },
      ],
      activeLine: 6,
      message: `freq['${ch}'] = ${freq.get(ch)}. Current highest frequency character is '${bestEntry[0]}' (${bestEntry[1]}).`,
      result: i === chars.length - 1 ? `'${bestEntry[0]}' (${bestEntry[1]})` : undefined,
    });
  }
  return steps;
}

function traceZeroSum(arr: number[], mode: 'max-len' | 'count'): HashWindowTraceStep[] {
  const steps: HashWindowTraceStep[] = [];
  const map = new Map<number, number>([[0, mode === 'max-len' ? -1 : 1]]);
  let prefix = 0;
  let best = 0;
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    prefix += arr[i];
    const hit = map.has(prefix);
    let hlStart = -1;
    if (hit) {
      if (mode === 'max-len') {
        hlStart = map.get(prefix)! + 1;
        const len = i - map.get(prefix)!;
        if (len > best) best = len;
      } else {
        total += map.get(prefix)!;
      }
    }
    steps.push({
      kind: 'hashmap-window',
      items: arr,
      windowRange: hit && mode === 'max-len' ? { left: hlStart, right: i, valid: true } : undefined,
      highlights: [{ index: i, tone: hit ? 'found' : 'active' }],
      pointers: [{ index: i, label: 'i', color: hit ? 'violet' : 'blue' }],
      mapTitle: mode === 'max-len' ? 'first_seen prefix → idx' : 'prefix → count',
      mapEntries: Array.from(map.entries()).map(([k, v]) => ({
        key: String(k),
        val: String(v),
        tone: k === prefix ? 'violet' : 'blue',
      })),
      variables: [
        { name: 'prefix sum', value: String(prefix) },
        mode === 'max-len' ? { name: 'best len', value: String(best) } : { name: 'total count', value: String(total) },
      ],
      activeLine: hit ? (mode === 'max-len' ? 8 : 7) : mode === 'max-len' ? 10 : 8,
      message: hit
        ? mode === 'max-len'
          ? `Prefix sum ${prefix} appeared earlier at idx ${map.get(prefix)}! Segment [${hlStart}..${i}] sums to 0 (len ${i - map.get(prefix)!}).`
          : `Prefix sum ${prefix} seen ${map.get(prefix)}× before → +${map.get(prefix)} new zero-sum subarrays! Total = ${total}.`
        : `New prefix sum ${prefix}. Record inside map.`,
      result: i === arr.length - 1 ? (mode === 'max-len' ? `max len = ${best}` : `total = ${total}`) : undefined,
    });
    if (mode === 'max-len') {
      if (!map.has(prefix)) map.set(prefix, i);
    } else {
      map.set(prefix, (map.get(prefix) ?? 0) + 1);
    }
  }
  return steps;
}

function traceFindAnagrams(s: string, p: string): HashWindowTraceStep[] {
  const k = p.length;
  const chars = s.split('');
  const pMap = new Map<string, number>();
  for (const ch of p) pMap.set(ch, (pMap.get(ch) ?? 0) + 1);
  const wMap = new Map<string, number>();
  const matches: number[] = [];
  const steps: HashWindowTraceStep[] = [];

  const isEq = () => {
    for (const [key, val] of pMap.entries()) {
      if ((wMap.get(key) ?? 0) !== val) return false;
    }
    return true;
  };

  for (let r = 0; r < s.length; r++) {
    const ch = s[r];
    wMap.set(ch, (wMap.get(ch) ?? 0) + 1);
    if (r >= k) {
      const out = s[r - k];
      const next = (wMap.get(out) ?? 1) - 1;
      if (next === 0) wMap.delete(out);
      else wMap.set(out, next);
    }
    if (r >= k - 1) {
      const left = r - k + 1;
      const ok = isEq();
      if (ok) matches.push(left);
      steps.push({
        kind: 'hashmap-window',
        items: chars,
        windowRange: { left, right: r, valid: ok },
        pointers: [
          { index: left, label: 'L', color: ok ? 'violet' : 'blue' },
          { index: r, label: 'R', color: ok ? 'violet' : 'blue' },
        ],
        mapTitle: `window vs p="${p}"`,
        mapEntries: Array.from(wMap.entries()).map(([key, val]) => ({
          key,
          val: String(val),
          tone: ok ? 'violet' : 'blue',
        })),
        variables: [
          { name: 'window', value: `"${s.slice(left, r + 1)}"` },
          { name: 'anagram?', value: ok ? 'MATCH!' : 'No' },
          { name: 'found idx', value: `[${matches.join(', ')}]` },
        ],
        activeLine: ok ? 16 : 14,
        message: ok
          ? `Match! Window "${s.slice(left, r + 1)}" at index ${left} is an anagram of "${p}"!`
          : `Slide window to [${left}..${r}] ("${s.slice(left, r + 1)}") — counts differ from "${p}".`,
        result: r === s.length - 1 ? `[${matches.join(', ')}]` : undefined,
      });
    }
  }
  return steps;
}

function traceIsomorphic(s: string, t: string): HashWindowTraceStep[] {
  const s2t = new Map<string, string>();
  const t2s = new Map<string, string>();
  const steps: HashWindowTraceStep[] = [];
  for (let i = 0; i < s.length; i++) {
    const c1 = s[i];
    const c2 = t[i];
    const conflict = (s2t.has(c1) && s2t.get(c1) !== c2) || (t2s.has(c2) && t2s.get(c2) !== c1);
    steps.push({
      kind: 'hashmap-window',
      items: s.split(''),
      secondaryItems: t.split(''),
      secondaryLabel: 'target string t',
      highlights: [{ index: i, tone: conflict ? 'swap' : 'found' }],
      pointers: [{ index: i, label: 'i', color: conflict ? 'red' : 'blue' }],
      mapTitle: 's → t mapping locks',
      mapEntries: Array.from(s2t.entries()).map(([k, v]) => ({ key: k, val: `→ ${v}`, tone: 'blue' })),
      variables: [
        { name: 'pair', value: `'${c1}' ↔ '${c2}'` },
        { name: 'status', value: conflict ? 'CONFLICT!' : 'Locked' },
      ],
      activeLine: conflict ? 7 : 8,
      message: conflict
        ? `Collision detected! '${c1}' ↔ '${c2}' violates existing one-to-one mapping → return False.`
        : `Lock bijection '${c1}' ↔ '${c2}' cleanly in both s_to_t and t_to_s.`,
      result: conflict ? 'False' : i === s.length - 1 ? 'True' : undefined,
    });
    if (conflict) return steps;
    s2t.set(c1, c2);
    t2s.set(c2, c1);
  }
  return steps;
}

export function getHashWindowPresets(problemId: string): ProblemPreset[] | null {
  switch (problemId) {
    case 'hashmap-implementation':
      return [{ label: 'Insert & Collision Chain', summary: 'cap = 6 buckets', steps: traceHashMapImpl() }];
    case 'two-sum-hashmap':
      return [
        {
          label: '[3, 8, 12, 4, 15], target=16',
          summary: 'Returns [2, 3]',
          steps: [
            {
              kind: 'hashmap-window',
              items: [3, 8, 12, 4, 15],
              highlights: [{ index: 0, tone: 'active' }],
              pointers: [{ index: 0, label: 'i', color: 'blue' }],
              mapTitle: 'seen (val → idx)',
              mapEntries: [{ key: '3', val: '0', tone: 'blue' }],
              variables: [{ name: 'need', value: '16 - 3 = 13' }],
              activeLine: 7,
              message: '13 not in seen. Store seen[3] = 0.',
            },
            {
              kind: 'hashmap-window',
              items: [3, 8, 12, 4, 15],
              highlights: [{ index: 1, tone: 'active' }],
              pointers: [{ index: 1, label: 'i', color: 'blue' }],
              mapTitle: 'seen (val → idx)',
              mapEntries: [
                { key: '3', val: '0', tone: 'blue' },
                { key: '8', val: '1', tone: 'blue' },
              ],
              variables: [{ name: 'need', value: '16 - 8 = 8 (not yet)' }],
              activeLine: 7,
              message: 'Check BEFORE inserting so 8 cannot pair with itself! Store seen[8] = 1.',
            },
            {
              kind: 'hashmap-window',
              items: [3, 8, 12, 4, 15],
              highlights: [{ index: 2, tone: 'active' }],
              pointers: [{ index: 2, label: 'i', color: 'blue' }],
              mapTitle: 'seen (val → idx)',
              mapEntries: [
                { key: '3', val: '0', tone: 'blue' },
                { key: '8', val: '1', tone: 'blue' },
                { key: '12', val: '2', tone: 'blue' },
              ],
              variables: [{ name: 'need', value: '16 - 12 = 4' }],
              activeLine: 7,
              message: '4 not in seen. Store seen[12] = 2.',
            },
            {
              kind: 'hashmap-window',
              items: [3, 8, 12, 4, 15],
              highlights: [
                { index: 2, tone: 'found' },
                { index: 3, tone: 'found' },
              ],
              pointers: [
                { index: 2, label: 'seen', color: 'violet' },
                { index: 3, label: 'i', color: 'blue' },
              ],
              mapTitle: 'seen (val → idx)',
              mapEntries: [
                { key: '3', val: '0', tone: 'blue' },
                { key: '8', val: '1', tone: 'blue' },
                { key: '12', val: '2', tone: 'violet' },
              ],
              variables: [{ name: 'need', value: '16 - 4 = 12 (HIT!)' }],
              activeLine: 6,
              message: 'Complement 12 found at index 2! Return [2, 3].',
              result: '[2, 3]',
            },
          ],
        },
      ];
    case 'highest-freq-char':
      return [
        { label: '"abracadabra"', summary: 'a appears 5×', steps: traceFreqChar('abracadabra') },
        { label: '"limitless"', summary: 'l, i, s = 2×', steps: traceFreqChar('limitless') },
      ];
    case 'missing-number':
      return [
        {
          label: '[3, 0, 1] → missing 2',
          summary: 'expected 6 - sum 4 = 2',
          steps: [
            {
              kind: 'hashmap-window',
              items: [3, 0, 1],
              mapTitle: 'Gauss Check',
              mapEntries: [
                { key: 'n', val: '3', tone: 'blue' },
                { key: 'expected', val: '3×4//2 = 6', tone: 'blue' },
                { key: 'actual sum', val: '4', tone: 'red' },
                { key: 'missing', val: '6 - 4 = 2', tone: 'violet' },
              ],
              variables: [{ name: 'expected', value: '6' }, { name: 'sum(nums)', value: '4' }],
              activeLine: 4,
              message: 'Range 0..3 sums to 6. Array sums to 4. Missing number is 6 - 4 = 2!',
              result: '2',
            },
          ],
        },
      ];
    case 'intersection-arrays':
      return [
        {
          label: '[4,9,5] & [9,4,9,8,4]',
          summary: 'Common = [4, 9]',
          steps: [
            {
              kind: 'hashmap-window',
              items: [4, 9, 5],
              secondaryItems: [9, 4, 9, 8, 4],
              secondaryLabel: 'nums2',
              highlights: [
                { index: 0, tone: 'found' },
                { index: 1, tone: 'found' },
              ],
              mapTitle: 'set1 & set2',
              mapEntries: [
                { key: '4', val: 'in both', tone: 'violet' },
                { key: '9', val: 'in both', tone: 'violet' },
                { key: '5', val: 'only set1', tone: 'red' },
                { key: '8', val: 'only set2', tone: 'red' },
              ],
              variables: [{ name: 'result', value: '[4, 9]' }],
              activeLine: 4,
              message: 'HashSets deduplicate automatically; `&` keeps only shared values [4, 9].',
              result: '[4, 9]',
            },
          ],
        },
      ];
    case 'valid-anagram':
      return [
        {
          label: '"anagram" vs "nagaram"',
          summary: 'True — all counts 0',
          steps: [
            {
              kind: 'hashmap-window',
              items: 'anagram'.split(''),
              secondaryItems: 'nagaram'.split(''),
              secondaryLabel: 'string t',
              mapTitle: 'balance counts',
              mapEntries: [
                { key: 'a', val: '+3 -3 = 0', tone: 'violet' },
                { key: 'n', val: '+1 -1 = 0', tone: 'violet' },
                { key: 'g', val: '+1 -1 = 0', tone: 'violet' },
                { key: 'r', val: '+1 -1 = 0', tone: 'violet' },
                { key: 'm', val: '+1 -1 = 0', tone: 'violet' },
              ],
              variables: [{ name: 'all zero?', value: 'True' }],
              activeLine: 8,
              message: 'Every character in s (+1) cancels cleanly against t (-1) → all zeros → Valid Anagram!',
              result: 'True',
            },
          ],
        },
      ];
    case 'longest-consecutive-seq':
      return [
        {
          label: '[100, 4, 200, 1, 3, 2]',
          summary: 'Streak 1→2→3→4 (len 4)',
          steps: [
            {
              kind: 'hashmap-window',
              items: [100, 4, 200, 1, 3, 2],
              highlights: [{ index: 0, tone: 'active' }],
              mapTitle: 'Start check (x - 1 not in set)',
              mapEntries: [
                { key: '100', val: 'START (99 missing) → len 1', tone: 'blue' },
                { key: '200', val: 'START (199 missing) → len 1', tone: 'blue' },
              ],
              variables: [{ name: 'best', value: '1' }],
              activeLine: 5,
              message: 'Skip 2, 3, 4 because their predecessor exists in the set! Test only true streak starters.',
            },
            {
              kind: 'hashmap-window',
              items: [100, 4, 200, 1, 3, 2],
              highlights: [
                { index: 1, tone: 'found' },
                { index: 3, tone: 'found' },
                { index: 4, tone: 'found' },
                { index: 5, tone: 'found' },
              ],
              mapTitle: 'Streak Expansion',
              mapEntries: [
                { key: '1', val: 'START (0 missing!)', tone: 'violet' },
                { key: '1→2→3→4', val: 'len = 4', tone: 'violet' },
              ],
              variables: [{ name: 'best', value: '4' }],
              activeLine: 9,
              message: 'Starting from 1 expands through 2, 3, 4 in O(1) per lookup → longest streak = 4!',
              result: '4',
            },
          ],
        },
      ];
    case 'longest-substring-no-repeat':
      return [
        { label: '"abcabcbb"', summary: 'len 3 ("abc")', steps: traceLongestUnique('abcabcbb') },
        { label: '"abba" (classic trap!)', summary: 'guards backward jump', steps: traceLongestUnique('abba') },
      ];
    case 'bulls-and-cows':
      return [
        {
          label: '"1807" vs "7810"',
          summary: '1A3B',
          steps: [
            {
              kind: 'hashmap-window',
              items: ['1', '8', '0', '7'],
              secondaryItems: ['7', '8', '1', '0'],
              secondaryLabel: 'guess',
              highlights: [{ index: 1, tone: 'found' }],
              mapTitle: 'Unmatched overlap',
              mapEntries: [
                { key: '8 (idx 1)', val: 'BULL', tone: 'violet' },
                { key: '1', val: 'min(1,1) = cow', tone: 'blue' },
                { key: '0', val: 'min(1,1) = cow', tone: 'blue' },
                { key: '7', val: 'min(1,1) = cow', tone: 'blue' },
              ],
              variables: [{ name: 'bulls', value: '1' }, { name: 'cows', value: '3' }],
              activeLine: 13,
              message: 'Exact match at index 1 ("8") is 1 Bull. Leftover digits {1,0,7} all overlap → 3 Cows ("1A3B").',
              result: '1A3B',
            },
          ],
        },
      ];
    case 'largest-subarray-zero-sum':
      return [
        { label: '[15,-2,2,-8,1,7,10]', summary: 'max len = 5', steps: traceZeroSum([15, -2, 2, -8, 1, 7, 10], 'max-len') },
        { label: '[3,-3,1,2,-3]', summary: 'starts at index 0!', steps: traceZeroSum([3, -3, 1, 2, -3], 'max-len') },
      ];
    case 'count-zero-sum-subarrays':
      return [
        { label: '[0, 0, 5, 5, 0, 0]', summary: 'total = 6', steps: traceZeroSum([0, 0, 5, 5, 0, 0], 'count') },
        { label: '[1, -1, 2, -2]', summary: 'total = 3', steps: traceZeroSum([1, -1, 2, -2], 'count') },
      ];
    case 'largest-contiguous-subarray':
      return [
        {
          label: '[10, 12, 11, 9, 56, 58, 57]',
          summary: 'len 4 ([10,12,11,9])',
          steps: [
            {
              kind: 'hashmap-window',
              items: [10, 12, 11, 9, 56, 58, 57],
              windowRange: { left: 0, right: 3, valid: true },
              mapTitle: 'Span Check',
              mapEntries: [
                { key: 'subarray [0..3]', val: 'max-min = 12-9 = 3 == j-i', tone: 'violet' },
              ],
              variables: [{ name: 'duplicates?', value: 'None' }, { name: 'length', value: '4' }],
              activeLine: 14,
              message: '[10, 12, 11, 9] has no duplicates AND max-min (3) == j-i (3) → forms 9, 10, 11, 12 (len 4)!',
              result: '4',
            },
            {
              kind: 'hashmap-window',
              items: [10, 12, 11, 9, 56, 58, 57],
              windowRange: { left: 4, right: 6, valid: true },
              mapTitle: 'Span Check',
              mapEntries: [{ key: 'subarray [4..6]', val: 'max-min = 58-56 = 2 == j-i', tone: 'blue' }],
              variables: [{ name: 'duplicates?', value: 'None' }, { name: 'best', value: '4' }],
              activeLine: 14,
              message: '[56, 58, 57] is also valid (len 3), does not beat best = 4.',
              result: '4',
            },
          ],
        },
      ];
    case 'find-all-anagrams':
      return [
        { label: '"cbaebabacd", p="abc"', summary: 'starts at [0, 6]', steps: traceFindAnagrams('cbaebabacd', 'abc') },
        { label: '"abab", p="ab"', summary: 'overlapping [0, 1, 2]', steps: traceFindAnagrams('abab', 'ab') },
      ];
    case 'isomorphic-strings':
      return [
        { label: '"paper" & "title" → True', summary: 'valid bijection', steps: traceIsomorphic('paper', 'title') },
        { label: '"ab" & "aa" → False', summary: 'catches reverse collision!', steps: traceIsomorphic('ab', 'aa') },
      ];
    default:
      return null;
  }
}
