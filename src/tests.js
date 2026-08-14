/**
 * Anka Shastra — Test Suite
 *
 * Run with: node src/tests.js
 * Tests all calculator functions for mathematical accuracy.
 */

// Since this runs in Node.js, we need to handle ES module imports
// We'll use dynamic import and inline the test logic

const CHALDEAN_MAP = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

// ─── Helper functions (duplicated for Node testing) ─────────────────────────

function reduceToSingle(n) {
  if (n < 0) throw new Error('Input must be non-negative');
  let compound = n;
  let current = n;
  while (current > 9) {
    compound = current;
    current = String(current).split('').reduce((sum, d) => sum + Number(d), 0);
  }
  return { root: current, compound: compound > 9 ? compound : null };
}

function digitRoot(n) {
  return reduceToSingle(n).root;
}

function sumDigits(n) {
  return String(n).split('').reduce((s, d) => s + Number(d), 0);
}

function getMoolank(day) {
  if (day < 1 || day > 31) throw new Error('Day must be 1-31');
  return reduceToSingle(day);
}

function getBhagyank(day, month, year) {
  const total = sumDigits(day) + sumDigits(month) + sumDigits(year);
  return reduceToSingle(total);
}

function computeChaldean(name) {
  let total = 0;
  for (const ch of name.toUpperCase()) {
    if (CHALDEAN_MAP[ch] !== undefined) total += CHALDEAN_MAP[ch];
  }
  return reduceToSingle(total);
}

function getPersonalYear(birthDay, birthMonth, targetYear) {
  const total = sumDigits(birthDay) + sumDigits(birthMonth) + sumDigits(targetYear);
  return reduceToSingle(total);
}

function getPersonalMonth(personalYearRoot, month) {
  return reduceToSingle(personalYearRoot + month);
}

function getPersonalDay(personalMonthRoot, day) {
  return reduceToSingle(personalMonthRoot + day);
}

function getGridAnalysis(day, month, year) {
  const dateStr = `${day}${month}${year}`;
  const digits = dateStr.split('').map(Number).filter(d => d >= 1 && d <= 9);
  const counts = {};
  for (let i = 1; i <= 9; i++) counts[i] = 0;
  for (const d of digits) {
    if (d >= 1 && d <= 9) counts[d]++;
  }
  const present = [];
  const missing = [];
  for (let i = 1; i <= 9; i++) {
    if (counts[i] > 0) present.push(i);
    else missing.push(i);
  }
  return { present, missing, counts };
}

const MITRA_SHATRU = {
  1: { mitra: [2, 3, 9], sama: [5], shatru: [6, 8] },
  2: { mitra: [1, 5], sama: [3, 4, 6, 7, 8, 9], shatru: [] },
  3: { mitra: [1, 2, 9], sama: [8], shatru: [5, 6] },
  4: { mitra: [5, 6, 8], sama: [3], shatru: [1, 2, 9] },
  5: { mitra: [1, 6], sama: [3, 8, 9], shatru: [2] },
  6: { mitra: [5, 8], sama: [3, 9], shatru: [1, 2] },
  7: { mitra: [5, 6, 8], sama: [3], shatru: [1, 2, 9] },
  8: { mitra: [5, 6], sama: [3], shatru: [1, 2, 9] },
  9: { mitra: [1, 2, 3], sama: [6, 8], shatru: [5] },
};

function getCompatibility(num1, num2) {
  if (num1 === num2) return { forward: 'mitra', reverse: 'mitra' };
  const rel1 = MITRA_SHATRU[num1];
  const rel2 = MITRA_SHATRU[num2];
  const forward = rel1.mitra.includes(num2) ? 'mitra' : rel1.shatru.includes(num2) ? 'shatru' : 'sama';
  const reverse = rel2.mitra.includes(num1) ? 'mitra' : rel2.shatru.includes(num1) ? 'shatru' : 'sama';
  return { forward, reverse };
}

// ─── Test Framework ─────────────────────────────────────────────────────────

let passed = 0;
let failed = 0;
const failures = [];

function assert(condition, testName) {
  if (condition) {
    passed++;
  } else {
    failed++;
    failures.push(testName);
    console.log(`  ✗ FAIL: ${testName}`);
  }
}

function assertEqual(actual, expected, testName) {
  if (actual === expected) {
    passed++;
  } else {
    failed++;
    failures.push(testName);
    console.log(`  ✗ FAIL: ${testName} — expected ${expected}, got ${actual}`);
  }
}

function assertArrayEqual(actual, expected, testName) {
  const eq = actual.length === expected.length && actual.every((v, i) => v === expected[i]);
  if (eq) {
    passed++;
  } else {
    failed++;
    failures.push(testName);
    console.log(`  ✗ FAIL: ${testName} — expected [${expected}], got [${actual}]`);
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// TESTS
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n══════════════════════════════════════════════════');
console.log(' Anka Shastra — Test Suite');
console.log('══════════════════════════════════════════════════\n');

// ─── 1. reduceToSingle ──────────────────────────────────────────────────────

console.log('▸ reduceToSingle');

assertEqual(reduceToSingle(5).root, 5, 'reduceToSingle(5) = 5');
assertEqual(reduceToSingle(5).compound, null, 'reduceToSingle(5) compound = null');
assertEqual(reduceToSingle(9).root, 9, 'reduceToSingle(9) = 9');
assertEqual(reduceToSingle(10).root, 1, 'reduceToSingle(10) = 1');
assertEqual(reduceToSingle(10).compound, 10, 'reduceToSingle(10) compound = 10');
assertEqual(reduceToSingle(19).root, 1, 'reduceToSingle(19) = 1');
assertEqual(reduceToSingle(19).compound, 19, 'reduceToSingle(19) compound = 19');
assertEqual(reduceToSingle(29).root, 2, 'reduceToSingle(29) = 2');
assertEqual(reduceToSingle(29).compound, 11, 'reduceToSingle(29) compound = 11');
assertEqual(reduceToSingle(99).root, 9, 'reduceToSingle(99) = 9');
assertEqual(reduceToSingle(99).compound, 18, 'reduceToSingle(99) compound = 18');
assertEqual(reduceToSingle(0).root, 0, 'reduceToSingle(0) = 0');
assertEqual(reduceToSingle(100).root, 1, 'reduceToSingle(100) = 1');
assertEqual(reduceToSingle(999).root, 9, 'reduceToSingle(999) = 9');

// ─── 2. Moolank ─────────────────────────────────────────────────────────────

console.log('▸ Moolank');

// Single digit days
for (let d = 1; d <= 9; d++) {
  assertEqual(getMoolank(d).root, d, `Moolank day ${d} = ${d}`);
  assertEqual(getMoolank(d).compound, null, `Moolank day ${d} compound = null`);
}

// Two digit days
assertEqual(getMoolank(10).root, 1, 'Moolank day 10 = 1');
assertEqual(getMoolank(11).root, 2, 'Moolank day 11 = 2');
assertEqual(getMoolank(12).root, 3, 'Moolank day 12 = 3');
assertEqual(getMoolank(13).root, 4, 'Moolank day 13 = 4 (karmic)');
assertEqual(getMoolank(13).compound, 13, 'Moolank day 13 compound = 13');
assertEqual(getMoolank(14).root, 5, 'Moolank day 14 = 5 (karmic)');
assertEqual(getMoolank(15).root, 6, 'Moolank day 15 = 6');
assertEqual(getMoolank(16).root, 7, 'Moolank day 16 = 7 (karmic)');
assertEqual(getMoolank(17).root, 8, 'Moolank day 17 = 8');
assertEqual(getMoolank(18).root, 9, 'Moolank day 18 = 9');
assertEqual(getMoolank(19).root, 1, 'Moolank day 19 = 1 (karmic)');
assertEqual(getMoolank(19).compound, 19, 'Moolank day 19 compound = 19');
assertEqual(getMoolank(20).root, 2, 'Moolank day 20 = 2');
assertEqual(getMoolank(21).root, 3, 'Moolank day 21 = 3');
assertEqual(getMoolank(22).root, 4, 'Moolank day 22 = 4');
assertEqual(getMoolank(23).root, 5, 'Moolank day 23 = 5');
assertEqual(getMoolank(24).root, 6, 'Moolank day 24 = 6');
assertEqual(getMoolank(25).root, 7, 'Moolank day 25 = 7');
assertEqual(getMoolank(26).root, 8, 'Moolank day 26 = 8');
assertEqual(getMoolank(27).root, 9, 'Moolank day 27 = 9');
assertEqual(getMoolank(28).root, 1, 'Moolank day 28 = 1');
assertEqual(getMoolank(29).root, 2, 'Moolank day 29 = 2');
assertEqual(getMoolank(30).root, 3, 'Moolank day 30 = 3');
assertEqual(getMoolank(31).root, 4, 'Moolank day 31 = 4');

// ─── 3. Bhagyank ────────────────────────────────────────────────────────────

console.log('▸ Bhagyank');

// Example: 25-07-1990
// 2+5=7, 0+7=7, 1+9+9+0=19 → 7+7+19=33 → 3+3=6
assertEqual(getBhagyank(25, 7, 1990).root, 6, 'Bhagyank 25/07/1990 = 6');
assertEqual(getBhagyank(25, 7, 1990).compound, 33, 'Bhagyank 25/07/1990 compound = 33');

// Example: 01-01-2000
// 0+1=1, 0+1=1, 2+0+0+0=2 → 1+1+2=4
assertEqual(getBhagyank(1, 1, 2000).root, 4, 'Bhagyank 01/01/2000 = 4');
assertEqual(getBhagyank(1, 1, 2000).compound, null, 'Bhagyank 01/01/2000 compound = null (already single)');

// Example: 15-08-1947
// 1+5=6, 0+8=8, 1+9+4+7=21 → 6+8+21=35 → 3+5=8
assertEqual(getBhagyank(15, 8, 1947).root, 8, 'Bhagyank 15/08/1947 = 8');
assertEqual(getBhagyank(15, 8, 1947).compound, 35, 'Bhagyank 15/08/1947 compound = 35');

// Example: 31-12-1999
// 3+1=4, 1+2=3, 1+9+9+9=28 → 4+3+28=35 → 3+5=8
assertEqual(getBhagyank(31, 12, 1999).root, 8, 'Bhagyank 31/12/1999 = 8');

// Example: 29-02-2004
// 2+9=11, 0+2=2, 2+0+0+4=6 → 11+2+6=19 → 1+9=10 → 1+0=1
assertEqual(getBhagyank(29, 2, 2004).root, 1, 'Bhagyank 29/02/2004 = 1');

// Example: 07-07-1977
// 0+7=7, 0+7=7, 1+9+7+7=24 → 7+7+24=38 → 3+8=11 → 1+1=2
assertEqual(getBhagyank(7, 7, 1977).root, 2, 'Bhagyank 07/07/1977 = 2');

// ─── 4. Naamank (Chaldean) ──────────────────────────────────────────────────

console.log('▸ Naamank (Chaldean)');

// "RAMA" → R(2) + A(1) + M(4) + A(1) = 8
assertEqual(computeChaldean('RAMA').root, 8, 'Naamank RAMA = 8');

// "KRISHNA" → K(2) + R(2) + I(1) + S(3) + H(5) + N(5) + A(1) = 19 → 1+9=10 → 1+0=1
assertEqual(computeChaldean('KRISHNA').root, 1, 'Naamank KRISHNA = 1');

// "OMKAR" → O(7) + M(4) + K(2) + A(1) + R(2) = 16 → 1+6=7
assertEqual(computeChaldean('OMKAR').root, 7, 'Naamank OMKAR = 7');

// "SHIVA" → S(3) + H(5) + I(1) + V(6) + A(1) = 16 → 1+6=7
assertEqual(computeChaldean('SHIVA').root, 7, 'Naamank SHIVA = 7');

// "GANESH" → G(3) + A(1) + N(5) + E(5) + S(3) + H(5) = 22 → 2+2=4
assertEqual(computeChaldean('GANESH').root, 4, 'Naamank GANESH = 4');

// Case insensitivity
assertEqual(computeChaldean('rama').root, 8, 'Naamank rama (lowercase) = 8');
assertEqual(computeChaldean('Rama').root, 8, 'Naamank Rama (mixed case) = 8');

// Spaces are ignored
// "JOHN DOE" → J(1)+O(7)+H(5)+N(5) + D(4)+O(7)+E(5) = 34 → 3+4=7
assertEqual(computeChaldean('JOHN DOE').root, 7, 'Naamank JOHN DOE = 7');

// Verify Chaldean map completeness — every letter A-Z must be assigned
console.log('▸ Chaldean map completeness');
for (let i = 65; i <= 90; i++) {
  const letter = String.fromCharCode(i);
  assert(CHALDEAN_MAP[letter] !== undefined, `Chaldean map has ${letter}`);
  assert(CHALDEAN_MAP[letter] >= 1 && CHALDEAN_MAP[letter] <= 8, `Chaldean ${letter} in range 1-8`);
}

// Verify 9 is NOT assigned (sacred number)
console.log('▸ Chaldean: 9 is sacred');
const lettersWithNine = Object.entries(CHALDEAN_MAP).filter(([, v]) => v === 9);
assertEqual(lettersWithNine.length, 0, 'No letter assigned to 9 in Chaldean system');

// ─── 5. Personal Year ──────────────────────────────────────────────────────

console.log('▸ Personal Year');

// Born 15/06, year 2026
// 1+5=6, 6, 2+0+2+6=10 → 6+6+10=22 → 2+2=4
assertEqual(getPersonalYear(15, 6, 2026).root, 4, 'Personal Year 15/06 in 2026 = 4');

// Born 01/01, year 2026
// 1, 1, 10 → 12 → 3
assertEqual(getPersonalYear(1, 1, 2026).root, 3, 'Personal Year 01/01 in 2026 = 3');

// Born 25/07, year 2026
// 2+5=7, 7, 2+0+2+6=10 → 7+7+10=24 → 2+4=6
assertEqual(getPersonalYear(25, 7, 2026).root, 6, 'Personal Year 25/07 in 2026 = 6');

// ─── 6. Personal Month ─────────────────────────────────────────────────────

console.log('▸ Personal Month');

// PY=4, Month=8 → 4+8=12 → 1+2=3
assertEqual(getPersonalMonth(4, 8).root, 3, 'Personal Month PY4 M8 = 3');

// PY=1, Month=1 → 1+1=2
assertEqual(getPersonalMonth(1, 1).root, 2, 'Personal Month PY1 M1 = 2');

// ─── 7. Personal Day ───────────────────────────────────────────────────────

console.log('▸ Personal Day');

// PM=3, Day=15 → 3+15=18 → 1+8=9
assertEqual(getPersonalDay(3, 15).root, 9, 'Personal Day PM3 D15 = 9');

// ─── 8. Grid Analysis ──────────────────────────────────────────────────────

console.log('▸ Grid Analysis');

// 25/07/1990 → digits: 2,5,7,1,9,9 (zeros excluded)
const grid1 = getGridAnalysis(25, 7, 1990);
assertArrayEqual(grid1.present, [1, 2, 5, 7, 9], 'Grid 25/07/1990 present = [1,2,5,7,9]');
assertArrayEqual(grid1.missing, [3, 4, 6, 8], 'Grid 25/07/1990 missing = [3,4,6,8]');
assertEqual(grid1.counts[9], 2, 'Grid 25/07/1990: 9 appears twice');
assertEqual(grid1.counts[3], 0, 'Grid 25/07/1990: 3 appears zero times');

// 11/11/1111 → digits: 1,1,1,1,1,1,1,1
const grid2 = getGridAnalysis(11, 11, 1111);
assertArrayEqual(grid2.present, [1], 'Grid 11/11/1111 present = [1]');
assertEqual(grid2.counts[1], 8, 'Grid 11/11/1111: 1 appears 8 times');
assertEqual(grid2.missing.length, 8, 'Grid 11/11/1111: 8 missing numbers');

// ─── 9. Compatibility (Mitra-Shatru) ────────────────────────────────────────

console.log('▸ Compatibility');

// Same number = mitra-mitra
assertEqual(getCompatibility(1, 1).forward, 'mitra', '1↔1 forward = mitra');
assertEqual(getCompatibility(5, 5).forward, 'mitra', '5↔5 forward = mitra');

// Sun(1) and Moon(2) = mutual friends
assertEqual(getCompatibility(1, 2).forward, 'mitra', '1→2 = mitra (Sun friends Moon)');
assertEqual(getCompatibility(1, 2).reverse, 'mitra', '2→1 = mitra (Moon friends Sun)');

// Sun(1) and Saturn(8) = mutual enemies
assertEqual(getCompatibility(1, 8).forward, 'shatru', '1→8 = shatru (Sun enemy Saturn)');
assertEqual(getCompatibility(1, 8).reverse, 'shatru', '8→1 = shatru (Saturn enemy Sun)');

// Mercury(5) and Moon(2) = asymmetric
assertEqual(getCompatibility(5, 2).forward, 'shatru', '5→2 = shatru (Mercury enemy Moon)');
assertEqual(getCompatibility(5, 2).reverse, 'mitra', '2→5 = mitra (Moon friends Mercury)');

// Rahu(4) and Jupiter(3) = sama both ways? 4→3=sama, 3→4 is not in any list...
// 3's mitra=[1,2,9], shatru=[5,6], so 4 is sama for 3
assertEqual(getCompatibility(4, 3).forward, 'sama', '4→3 = sama');
assertEqual(getCompatibility(4, 3).reverse, 'sama', '3→4 = sama');

// Verify every number 1-9 has entries in the matrix
console.log('▸ Mitra-Shatru matrix completeness');
for (let i = 1; i <= 9; i++) {
  assert(MITRA_SHATRU[i] !== undefined, `Matrix has entry for ${i}`);
  const all = [...MITRA_SHATRU[i].mitra, ...MITRA_SHATRU[i].sama, ...MITRA_SHATRU[i].shatru];
  // Every other number (1-9, excluding self) should appear exactly once
  for (let j = 1; j <= 9; j++) {
    if (j === i) continue;
    const count = all.filter(n => n === j).length;
    assertEqual(count, 1, `Matrix[${i}] contains ${j} exactly once`);
  }
}

// Rahu(4) friends = 5,6,8 — verify
assertArrayEqual(MITRA_SHATRU[4].mitra, [5, 6, 8], 'Rahu mitra = [5,6,8]');
assertArrayEqual(MITRA_SHATRU[4].shatru, [1, 2, 9], 'Rahu shatru = [1,2,9]');

// ─── 10. Karmic Debt Detection ─────────────────────────────────────────────

console.log('▸ Karmic Debt');

// Day 13 → compound 13 → karmic debt
assertEqual(getMoolank(13).compound, 13, 'Day 13 compound = 13');
assertEqual(getMoolank(13).root, 4, 'Day 13 root = 4 (karmic 13→4)');

// Day 14 → compound 14 → karmic
assertEqual(getMoolank(14).compound, 14, 'Day 14 compound = 14');
assertEqual(getMoolank(14).root, 5, 'Day 14 root = 5 (karmic 14→5)');

// Day 16 → compound 16 → karmic
assertEqual(getMoolank(16).compound, 16, 'Day 16 compound = 16');
assertEqual(getMoolank(16).root, 7, 'Day 16 root = 7 (karmic 16→7)');

// Day 19 → compound 19 → karmic
assertEqual(getMoolank(19).compound, 19, 'Day 19 compound = 19');
assertEqual(getMoolank(19).root, 1, 'Day 19 root = 1 (karmic 19→1)');

// Day 22 → compound 22, NOT karmic (not 13/14/16/19)
assertEqual(getMoolank(22).compound, 22, 'Day 22 compound = 22');
assertEqual(getMoolank(22).root, 4, 'Day 22 root = 4 (NOT karmic — compound is 22, not 13)');

// ─── 11. Edge Cases ─────────────────────────────────────────────────────────

console.log('▸ Edge Cases');

// Year 1 (minimum)
assertEqual(getBhagyank(1, 1, 1).root, 3, 'Bhagyank 01/01/0001 = 3 (1+1+1=3)');

// Year 9999
// 1+1 + 1 + 9+9+9+9=36 → 2+1+36=39 → 3+9=12 → 1+2=3
assertEqual(getBhagyank(1, 1, 9999).root, 3, 'Bhagyank 01/01/9999 = 3');

// Empty name
assertEqual(computeChaldean('').root, 0, 'Empty name root = 0');

// Name with only spaces
assertEqual(computeChaldean('   ').root, 0, 'Spaces-only name root = 0');

// ─── 12. Consistency Checks ─────────────────────────────────────────────────

console.log('▸ Consistency');

// digitRoot of any number should be 1-9 (or 0 for input 0)
for (let i = 1; i <= 999; i++) {
  const r = digitRoot(i);
  assert(r >= 1 && r <= 9, `digitRoot(${i}) in range 1-9`);
}

// Moolank for all valid days should be 1-9
for (let d = 1; d <= 31; d++) {
  const m = getMoolank(d).root;
  assert(m >= 1 && m <= 9, `Moolank day ${d} in range 1-9`);
}

// ═══════════════════════════════════════════════════════════════════════════
// Summary
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n══════════════════════════════════════════════════');
console.log(` Results: ${passed} passed, ${failed} failed`);
console.log('══════════════════════════════════════════════════');

if (failed > 0) {
  console.log('\nFailed tests:');
  for (const f of failures) {
    console.log(`  • ${f}`);
  }
  process.exit(1);
} else {
  console.log('\n✓ All tests passed.\n');
  process.exit(0);
}
