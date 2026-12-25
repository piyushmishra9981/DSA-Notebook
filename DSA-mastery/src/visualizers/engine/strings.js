import { makeStep } from './stepHelper.js'

/* 43. Valid Anagram */
export function traceValidAnagram() {
  const s = 'anagram'
  const t = 'nagaram'
  const freq = {}
  const steps = []

  for (let i = 0; i < s.length; i += 1) {
    freq[s[i]] = (freq[s[i]] || 0) + 1
    freq[t[i]] = (freq[t[i]] || 0) - 1
    steps.push(
      makeStep({
        title: `i=${i}: +'${s[i]}', -'${t[i]}'`,
        what: `Increment bucket for '${s[i]}' and decrement bucket for '${t[i]}'.`,
        why: 'If all buckets return to 0, both strings share exact identical characters!',
        changed: `freq['${s[i]}']=${freq[s[i]]}, freq['${t[i]}']=${freq[t[i]]}`,
        observe: 'Non-zero buckets balance back to 0 by the end.',
        next: i < s.length - 1 ? 'Check next character pair.' : 'All 0s → Valid Anagram!',
        vars: { i, 's[i]': s[i], 't[i]': t[i] },
        state: {
          renderer: 'array',
          items: s.split(''),
          pointers: { i },
          active: [i],
          auxTitle: 'Balance Buckets (0 = matched)',
          auxEntries: Object.entries(freq).map(([k, v]) => ({ key: k, value: String(v), active: v === 0 })),
        },
      })
    )
  }

  return { inputLabel: 's = "anagram", t = "nagaram"', steps }
}

/* 44. Reverse Words in a String */
export function traceReverseWords() {
  const words = ['the', 'sky', 'is', 'blue']
  const out = []
  const steps = []
  for (let i = words.length - 1; i >= 0; i -= 1) {
    out.push(words[i])
    steps.push(
      makeStep({
        title: `Append word "${words[i]}" from end`,
        what: `Scanning backward cleanly extracts word tokens ignoring duplicate spaces.`,
        why: 'Keeps letters inside each word intact while reversing word order.',
        changed: `output = "${out.join(' ')}"`,
        observe: 'Words build left→right from the tail.',
        next: i > 0 ? 'Grab previous word.' : `Done! "${out.join(' ')}".`,
        vars: { i, word: words[i], result: `"${out.join(' ')}"` },
        state: { renderer: 'array', items: words, pointers: { i }, found: Array.from({ length: words.length - i }, (_, k) => i + k) },
      })
    )
  }
  return { inputLabel: 's = "  the  sky  is  blue "', steps }
}

/* 45. Longest Common Prefix */
export function traceLongestCommonPrefix() {
  const strs = ['flower', 'flow', 'flight']
  const steps = []
  for (let c = 0; c < strs[0].length; c += 1) {
    const ch = strs[0][c]
    const allMatch = strs.every((w) => c < w.length && w[c] === ch)
    steps.push(
      makeStep({
        title: allMatch ? `Column ${c}: '${ch}' matches ALL ✓` : `Column ${c}: Mismatch! Stop`,
        what: allMatch ? `Every word has '${ch}' at index ${c}.` : `Mismatch on column ${c} — slice prefix "${strs[0].slice(0, c)}".`,
        why: 'Vertical scan exits immediately on first differing column.',
        changed: allMatch ? `prefix = "${strs[0].slice(0, c + 1)}"` : `return "${strs[0].slice(0, c)}"`,
        observe: `Matched prefix so far: "${strs[0].slice(0, allMatch ? c + 1 : c)}".`,
        next: allMatch ? 'Check next column.' : 'Done!',
        vars: { col: c, ch, match: String(allMatch) },
        state: {
          renderer: 'array',
          items: strs[0].split(''),
          pointers: { c },
          found: Array.from({ length: allMatch ? c + 1 : c }, (_, k) => k),
          active: allMatch ? [] : [c],
          auxTitle: 'Compare Strings',
          auxEntries: strs.map((w) => ({ key: w, value: w[c] || 'END', active: w[c] === ch })),
        },
      })
    )
    if (!allMatch) break
  }
  return { inputLabel: 'strs = ["flower", "flow", "flight"]', steps }
}

/* 46. Group Anagrams */
export function traceGroupAnagrams() {
  const strs = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat']
  const groups = {}
  const steps = []
  for (let i = 0; i < strs.length; i += 1) {
    const w = strs[i]
    const key = w.split('').sort().join('')
    if (!groups[key]) groups[key] = []
    groups[key].push(w)
    steps.push(
      makeStep({
        title: `Key("${w}") = "${key}" → group`,
        what: `Sorted canonical signature "${key}" places "${w}" directly in its family bucket.`,
        why: 'All anagrams share the exact same canonical key!',
        changed: `groups["${key}"].push("${w}")`,
        observe: `Total distinct groups = ${Object.keys(groups).length}.`,
        next: i < strs.length - 1 ? 'Process next word.' : 'Done!',
        vars: { i, word: w, key, groups: Object.keys(groups).length },
        state: {
          renderer: 'array',
          items: strs,
          pointers: { i },
          active: [i],
          auxTitle: 'Anagram Buckets',
          auxEntries: Object.entries(groups).map(([k, list]) => ({ key: k, value: list.join(', '), active: k === key })),
        },
      })
    )
  }
  return { inputLabel: '["eat","tea","tan","ate","nat","bat"]', steps }
}

/* 47. Longest Palindromic Substring */
export function traceLongestPalindrome() {
  const s = 'babad'.split('')
  let bestStart = 0, bestLen = 1
  const steps = []

  const expand = (l, r, label) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      const len = r - l + 1
      if (len > bestLen) { bestLen = len; bestStart = l }
      steps.push(
        makeStep({
          title: `${label}: "${s.slice(l, r + 1).join('')}" (len ${len})`,
          what: `s[${l}] ('${s[l]}') == s[${r}] ('${s[r]}') → expand outward!`,
          why: 'Expanding from centers checks all palindromes in O(n²) with O(1) space.',
          changed: `best = "${s.slice(bestStart, bestStart + bestLen).join('')}"`,
          observe: 'Green marks longest palindrome discovered so far.',
          next: 'Try expanding one more char outward.',
          vars: { L: l, R: r, len, bestLen },
          state: {
            renderer: 'array',
            items: s,
            pointers: { L: l, R: r },
            selected: Array.from({ length: len }, (_, k) => l + k),
            found: Array.from({ length: bestLen }, (_, k) => bestStart + k),
          },
        })
      )
      l -= 1
      r += 1
    }
  }

  for (let i = 0; i < s.length; i += 1) {
    expand(i, i, `Odd Center ${i}`)
    expand(i, i + 1, `Even Center (${i},${i + 1})`)
  }
  return { inputLabel: 's = "babad"', steps }
}

/* 48. String to Integer (atoi) */
export function traceAtoi() {
  const chars = [' ', ' ', '-', '4', '2', 'x', '9']
  let sign = 1, res = 0
  const steps = []
  let i = 0
  while (chars[i] === ' ') {
    steps.push(makeStep({ title: `Skip leading space at ${i}`, what: 'State 1: skip whitespace.', why: 'Leading spaces never affect numeric value.', changed: `i=${i + 1}`, observe: 'Advance past spaces.', next: 'Check next char.', vars: { state: 'SPACE', i, sign, res }, state: { renderer: 'array', items: chars, pointers: { i }, active: [i] } }))
    i += 1
  }
  if (chars[i] === '-' || chars[i] === '+') {
    sign = chars[i] === '-' ? -1 : 1
    steps.push(makeStep({ title: `Read sign '${chars[i]}'`, what: `State 2: set sign = ${sign}.`, why: 'Optional sign applies once.', changed: `sign=${sign}`, observe: 'Now switch to digit parsing.', next: 'Parse digits.', vars: { state: 'SIGN', i, sign, res }, state: { renderer: 'array', items: chars, pointers: { i }, selected: [i] } }))
    i += 1
  }
  while (i < chars.length && /[0-9]/.test(chars[i])) {
    res = res * 10 + Number(chars[i])
    steps.push(makeStep({ title: `Parse digit '${chars[i]}' → ${sign * res}`, what: `res = res * 10 + ${chars[i]} (overflow checked first!).`, why: 'Accumulate integer left-to-right.', changed: `res=${res}`, observe: `Signed result so far: ${sign * res}.`, next: 'Check next char.', vars: { state: 'DIGIT', i, sign, res: sign * res }, state: { renderer: 'array', items: chars, pointers: { i }, found: [i] } }))
    i += 1
  }
  steps.push(makeStep({ title: `Stop at '${chars[i]}' → Return ${sign * res}`, what: 'Non-digit stops parsing immediately!', why: 'Trailing garbage is ignored per spec.', changed: `return ${sign * res}`, observe: 'Final parsed integer ready.', next: 'Done!', vars: { state: 'STOP', i, final: sign * res }, state: { renderer: 'array', items: chars, pointers: { i }, active: [i] } }))
  return { inputLabel: 's = "  -42x9"', steps }
}

/* 49. Roman to Integer */
export function traceRomanToInt() {
  const s = 'MCMXCIV'.split('')
  const val = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }
  let total = 0
  const steps = []

  for (let i = 0; i < s.length; i += 1) {
    const curr = val[s[i]]
    const nxt = i + 1 < s.length ? val[s[i + 1]] : 0
    const sub = curr < nxt
    total += sub ? -curr : curr
    steps.push(
      makeStep({
        title: sub ? `SUBTRACT ${curr} ('${s[i]}' < '${s[i + 1]}')` : `ADD ${curr} ('${s[i]}')`,
        what: sub ? `Smaller symbol before bigger → total -= ${curr} (${total}).` : `Normal order → total += ${curr} (${total}).`,
        why: 'One clean lookahead rule handles IV, IX, XL, XC, CD, CM automatically!',
        changed: `total = ${total}`,
        observe: `Running decimal value: ${total}.`,
        next: i < s.length - 1 ? 'Check next Roman symbol.' : `Done! Result = ${total}.`,
        vars: { i, sym: s[i], curr, next: nxt, total },
        state: { renderer: 'array', items: s, pointers: { i }, active: sub ? [i, i + 1] : [i], found: sub ? [] : [i] },
      })
    )
  }
  return { inputLabel: 's = "MCMXCIV" (1994)', steps }
}

/* 50. First Occurrence in String (strStr) */
export function traceStrStr() {
  const hay = 'hello'.split('')
  const needle = 'll'
  const steps = []
  for (let i = 0; i <= hay.length - needle.length; i += 1) {
    const slice = hay.slice(i, i + needle.length).join('')
    const hit = slice === needle
    steps.push(
      makeStep({
        title: hit ? `Match "${needle}" at index ${i}!` : `Check slice "${slice}" at i=${i}`,
        what: hit ? `haystack[${i}..${i + 1}] matches "${needle}".` : `"${slice}" != "${needle}". Shift start right.`,
        why: 'Only test start indices 0 .. (n - m).',
        changed: `i=${i}`,
        observe: hit ? 'Green marks exact first occurrence!' : 'Mismatch shifts needle right.',
        next: hit ? `Return ${i}.` : 'Slide start index forward.',
        vars: { i, slice, needle, match: String(hit) },
        state: { renderer: 'array', items: hay, pointers: { i }, selected: hit ? [] : [i, i + 1], found: hit ? [i, i + 1] : [] },
      })
    )
    if (hit) break
  }
  return { inputLabel: 'haystack = "hello", needle = "ll"', steps }
}
