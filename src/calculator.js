/**
 * Anka Shastra — Core Numerology Calculator
 *
 * Sources:
 *   - Brihat Parashara Hora Shastra (BPHS): Navagraha planetary rulership,
 *     Naisargika Maitri (natural friendship/enmity matrix)
 *   - Katapayadi numeral system (Laghubhaskariyam, Sadratnamala):
 *     Sanskrit consonant → digit encoding
 *   - Chaldean system (adopted into Indian Anka Shastra tradition):
 *     English letter → digit encoding based on phonetic vibration
 *   - Surya Siddhanta: Samvatsara 60-year cycle
 *   - Anka Jyotisha: Personal year/month/day 9-year cycle
 */

// ─── Number Reduction ────────────────────────────────────────────────────────

/**
 * Reduce any positive integer to a single digit (1–9) by iterative digit sum.
 * Returns the single-digit root and the compound (last two-digit intermediate).
 */
export function reduceToSingle(n) {
  if (n < 0) throw new Error('Input must be non-negative');
  let compound = n;
  let current = n;
  while (current > 9) {
    compound = current;
    current = String(current)
      .split('')
      .reduce((sum, d) => sum + Number(d), 0);
  }
  return { root: current, compound: compound > 9 ? compound : null };
}

/**
 * Simple reduction — returns just the single digit.
 */
export function digitRoot(n) {
  return reduceToSingle(n).root;
}

// ─── Moolank (मूलांक) — Root / Psychic Number ───────────────────────────────

/**
 * Moolank is derived from the birth DAY only.
 * Born on 1–9 → that digit. Born on 10–31 → sum digits until single.
 *
 * @param {number} day - Day of birth (1–31)
 * @returns {{ root: number, compound: number|null }}
 */
export function getMoolank(day) {
  if (day < 1 || day > 31) throw new Error('Day must be 1–31');
  return reduceToSingle(day);
}

// ─── Bhagyank (भाग्यांक) — Destiny / Fate Number ────────────────────────────

/**
 * Bhagyank is the digit sum of the FULL date of birth (DD + MM + YYYY).
 * Each component is summed digit-by-digit, then the total is reduced.
 *
 * @param {number} day   - 1–31
 * @param {number} month - 1–12
 * @param {number} year  - e.g. 1990
 * @returns {{ root: number, compound: number|null }}
 */
export function getBhagyank(day, month, year) {
  if (day < 1 || day > 31) throw new Error('Day must be 1–31');
  if (month < 1 || month > 12) throw new Error('Month must be 1–12');
  if (year < 1) throw new Error('Year must be positive');

  const total = sumDigits(day) + sumDigits(month) + sumDigits(year);
  return reduceToSingle(total);
}

function sumDigits(n) {
  return String(n)
    .split('')
    .reduce((s, d) => s + Number(d), 0);
}

// ─── Naamank (नामांक) — Name Number ─────────────────────────────────────────

/**
 * Chaldean letter-to-number mapping.
 * Adopted into Indian Anka Shastra practice (Cheiro tradition).
 * Number 9 is sacred (Mangala/Mars) and NOT assigned to any letter.
 */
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

/**
 * Katapayadi numeral system — Sanskrit/Devanagari consonant mapping.
 * From Laghubhaskariyam. Maps consonant groups to digits 0–9.
 * Vowels (अ, आ, इ, ई, उ, ऊ, ऋ, ए, ऐ, ओ, औ) carry no value.
 * In conjuncts, only the last consonant counts.
 */
const KATAPAYADI_MAP = {
  // 1: ka-varga first, ṭa-varga first, pa-varga first, ya
  'क': 1, 'ट': 1, 'प': 1, 'य': 1,
  // 2: second of each varga, ra
  'ख': 2, 'ठ': 2, 'फ': 2, 'र': 2,
  // 3: third of each varga, la
  'ग': 3, 'ड': 3, 'ब': 3, 'ल': 3,
  // 4: fourth of each varga, va
  'घ': 4, 'ढ': 4, 'भ': 4, 'व': 4,
  // 5: fifth of each varga (nasals), ma, sha
  'ङ': 5, 'ण': 5, 'म': 5, 'श': 5,
  // 6: ca, ta, ṣa
  'च': 6, 'त': 6, 'ष': 6,
  // 7: cha, tha, sa
  'छ': 7, 'थ': 7, 'स': 7,
  // 8: ja, da, ha
  'ज': 8, 'द': 8, 'ह': 8,
  // 9: jha, dha
  'झ': 9, 'ध': 9,
  // 0: ña, na
  'ञ': 0, 'न': 0,
};

// Devanagari vowels — carry no numeric value
const DEVANAGARI_VOWELS = new Set([
  'अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ॠ', 'ऌ', 'ॡ',
  'ए', 'ऐ', 'ओ', 'औ', 'अं', 'अः',
]);

// Devanagari vowel signs (matras) — also no numeric value
const DEVANAGARI_MATRAS = new Set([
  'ा', 'ि', 'ी', 'ु', 'ू', 'ृ', 'ॄ', 'ॢ', 'ॣ',
  'े', 'ै', 'ो', 'ौ', 'ं', 'ः', '्', 'ँ',
]);

/**
 * Detect if a string contains Devanagari characters.
 */
function isDevanagari(str) {
  return /[\u0900-\u097F]/.test(str);
}

/**
 * Calculate Naamank using the appropriate system.
 * - English names → Chaldean mapping
 * - Devanagari names → Katapayadi mapping
 *
 * @param {string} name - Full name
 * @returns {{ root: number, compound: number|null, system: string }}
 */
export function getNaamank(name) {
  if (!name || !name.trim()) return { root: 0, compound: null, system: 'none' };

  const cleaned = name.trim();
  if (isDevanagari(cleaned)) {
    return { ...computeKatapayadi(cleaned), system: 'katapayadi' };
  }
  return { ...computeChaldean(cleaned), system: 'chaldean' };
}

function computeChaldean(name) {
  let total = 0;
  for (const ch of name.toUpperCase()) {
    if (CHALDEAN_MAP[ch] !== undefined) {
      total += CHALDEAN_MAP[ch];
    }
    // spaces, punctuation, digits are ignored
  }
  return reduceToSingle(total);
}

function computeKatapayadi(name) {
  let total = 0;
  for (const ch of name) {
    if (KATAPAYADI_MAP[ch] !== undefined) {
      total += KATAPAYADI_MAP[ch];
    }
    // vowels, matras, and non-consonant chars are ignored
  }
  if (total === 0) return { root: 0, compound: null };
  return reduceToSingle(total);
}

// ─── Ruling Planet (Navagraha) ──────────────────────────────────────────────

/**
 * Navagraha planetary rulership from BPHS.
 * Each number 1–9 is governed by a specific Graha.
 */
const NAVAGRAHA = {
  1: {
    sanskrit: 'सूर्य', english: 'Sun', transliteration: 'Sūrya',
    rootMeaning: 'The Impeller — that which sets all into motion',
    day: 'Ravivāra (Sunday)',
    element: 'Agni (Fire)',
    color: 'White / Gold',
    gemstone: 'Māṇikya (Ruby)',
    mantra: 'ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः',
    direction: 'East',
  },
  2: {
    sanskrit: 'चन्द्र', english: 'Moon', transliteration: 'Chandra',
    rootMeaning: 'The Shining One — that which reflects and illuminates the mind',
    day: 'Somavāra (Monday)',
    element: 'Jala (Water)',
    color: 'White / Silver',
    gemstone: 'Muktā (Pearl)',
    mantra: 'ॐ श्रां श्रीं श्रौं सः चन्द्राय नमः',
    direction: 'Northwest',
  },
  3: {
    sanskrit: 'गुरु', english: 'Jupiter', transliteration: 'Guru',
    rootMeaning: 'The Heavy One / The Remover of Darkness — the weighty teacher',
    day: 'Guruvāra (Thursday)',
    element: 'Ākāśa (Ether)',
    color: 'White / Yellow',
    gemstone: 'Puṣyarāga (Yellow Sapphire)',
    mantra: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    direction: 'Northeast',
  },
  4: {
    sanskrit: 'राहु', english: 'North Lunar Node', transliteration: 'Rāhu',
    rootMeaning: 'The Seizer — that which grasps and eclipses',
    day: 'Śanivāra (Saturday, shared)',
    element: 'Vāyu (Air)',
    color: 'Black / Smoke',
    gemstone: 'Gomedha (Hessonite)',
    mantra: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः',
    direction: 'Southwest',
  },
  5: {
    sanskrit: 'बुध', english: 'Mercury', transliteration: 'Budha',
    rootMeaning: 'The Awakened One — that which perceives and discriminates',
    day: 'Budhavāra (Wednesday)',
    element: 'Pṛthvī (Earth)',
    color: 'White / Green',
    gemstone: 'Marakata (Emerald)',
    mantra: 'ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः',
    direction: 'North',
  },
  6: {
    sanskrit: 'शुक्र', english: 'Venus', transliteration: 'Śukra',
    rootMeaning: 'The Bright / The Purified — radiance through refinement',
    day: 'Śukravāra (Friday)',
    element: 'Jala (Water)',
    color: 'White',
    gemstone: 'Vajra (Diamond)',
    mantra: 'ॐ द्रां द्रीं द्रौं सः शुक्राय नमः',
    direction: 'Southeast',
  },
  7: {
    sanskrit: 'केतु', english: 'South Lunar Node', transliteration: 'Ketu',
    rootMeaning: 'The Banner / The Sign — that which signals and marks',
    day: 'Maṅgalavāra (Tuesday, shared)',
    element: 'Agni (Fire, subtle)',
    color: 'Grey / Smoke',
    gemstone: 'Vaiḍūrya (Cat\'s Eye)',
    mantra: 'ॐ स्रां स्रीं स्रौं सः केतवे नमः',
    direction: 'South (descending)',
  },
  8: {
    sanskrit: 'शनि', english: 'Saturn', transliteration: 'Śani',
    rootMeaning: 'The Slow-Moving One — that which patiently endures and disciplines',
    day: 'Śanivāra (Saturday)',
    element: 'Vāyu (Air)',
    color: 'Black',
    gemstone: 'Nīlama (Blue Sapphire)',
    mantra: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः',
    direction: 'West',
  },
  9: {
    sanskrit: 'मंगल', english: 'Mars', transliteration: 'Maṅgala',
    rootMeaning: 'The Auspicious One — that which brings forth action and courage',
    day: 'Maṅgalavāra (Tuesday)',
    element: 'Agni (Fire)',
    color: 'White / Red',
    gemstone: 'Pravāla (Red Coral)',
    mantra: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः',
    direction: 'South',
  },
};

export function getRulingPlanet(n) {
  const num = typeof n === 'object' ? n.root : n;
  return NAVAGRAHA[num] || null;
}

// ─── Mitra-Shatru Matrix (Planetary Friendship) ─────────────────────────────

/**
 * Natural planetary friendship/enmity matrix from BPHS.
 * Naisargika Maitri Chakra.
 *
 * For each planet, lists which planets are Mitra (friend),
 * Sama (neutral), or Shatru (enemy).
 *
 * Keyed by number (1–9). Values are sets of numbers.
 */
const MITRA_SHATRU = {
  // Sun (1): friends with Moon(2), Mars(9), Jupiter(3)
  1: {
    mitra: [2, 3, 9],
    sama: [5],
    shatru: [6, 8],
  },
  // Moon (2): friends with Sun(1), Mercury(5)
  2: {
    mitra: [1, 5],
    sama: [3, 4, 6, 7, 8, 9],
    shatru: [],
  },
  // Jupiter (3): friends with Sun(1), Moon(2), Mars(9)
  3: {
    mitra: [1, 2, 9],
    sama: [8],
    shatru: [5, 6],
  },
  // Rahu (4): friends with Mercury(5), Venus(6), Saturn(8)
  4: {
    mitra: [5, 6, 8],
    sama: [3],
    shatru: [1, 2, 9],
  },
  // Mercury (5): friends with Sun(1), Venus(6)
  5: {
    mitra: [1, 6],
    sama: [3, 8, 9],
    shatru: [2],
  },
  // Venus (6): friends with Mercury(5), Saturn(8)
  6: {
    mitra: [5, 8],
    sama: [3, 9],
    shatru: [1, 2],
  },
  // Ketu (7): friends with Mercury(5), Venus(6), Saturn(8)
  7: {
    mitra: [5, 6, 8],
    sama: [3],
    shatru: [1, 2, 9],
  },
  // Saturn (8): friends with Mercury(5), Venus(6)
  8: {
    mitra: [5, 6],
    sama: [3],
    shatru: [1, 2, 9],
  },
  // Mars (9): friends with Sun(1), Moon(2), Jupiter(3)
  9: {
    mitra: [1, 2, 3],
    sama: [6, 8],
    shatru: [5],
  },
};

/**
 * Get the compatibility relationship between two numbers.
 * Returns 'mitra' (friendly), 'sama' (neutral), or 'shatru' (hostile).
 * Also returns the reverse relationship (how num2 sees num1).
 *
 * @param {number} num1 - First number (1–9)
 * @param {number} num2 - Second number (1–9)
 * @returns {{ forward: string, reverse: string, label: string }}
 */
export function getCompatibility(num1, num2) {
  if (num1 === num2) return { forward: 'mitra', reverse: 'mitra', label: 'Harmonious (same energy)' };

  const rel1 = MITRA_SHATRU[num1];
  const rel2 = MITRA_SHATRU[num2];

  const forward = rel1.mitra.includes(num2) ? 'mitra'
    : rel1.shatru.includes(num2) ? 'shatru' : 'sama';
  const reverse = rel2.mitra.includes(num1) ? 'mitra'
    : rel2.shatru.includes(num1) ? 'shatru' : 'sama';

  const labels = {
    'mitra-mitra': 'Deeply Harmonious — mutual support and ease',
    'mitra-sama': 'Favorable — one supports, the other is receptive',
    'mitra-shatru': 'Complex — one reaches out, the other resists',
    'sama-mitra': 'Favorable — receptive energy meets support',
    'sama-sama': 'Neutral — requires conscious effort to connect',
    'sama-shatru': 'Challenging — indifference meets resistance',
    'shatru-mitra': 'Complex — resistance meets offered support',
    'shatru-sama': 'Challenging — friction meets indifference',
    'shatru-shatru': 'Difficult — mutual friction, patience required',
  };

  const key = `${forward}-${reverse}`;
  return { forward, reverse, label: labels[key] || 'Neutral' };
}

// ─── Karmic Debt Numbers ────────────────────────────────────────────────────

/**
 * Karmic debt numbers in Anka Shastra: 13, 14, 16, 19.
 * These are detected when the compound (pre-reduction) number matches.
 */
const KARMIC_DEBT = {
  13: {
    reducesTo: 4,
    meaning: 'Past avoidance of sustained effort. The path demands discipline and completion of what was left unfinished. Work must be done without shortcuts.',
  },
  14: {
    reducesTo: 5,
    meaning: 'Past misuse of freedom or senses. The path demands temperance and constructive use of the body and its appetites. Moderation is the lesson.',
  },
  16: {
    reducesTo: 7,
    meaning: 'Past inflation of the self at the cost of others. The path demands the dismantling of false identity. Ego must be surrendered for true perception.',
  },
  19: {
    reducesTo: 1,
    meaning: 'Past abuse of power or authority over others. The path demands learning to stand alone without dominating. Independence must be earned through integrity.',
  },
};

/**
 * Check if a compound number carries karmic debt.
 * @param {number|null} compound - The compound number before final reduction
 * @returns {{ hasDebt: boolean, number: number|null, meaning: string|null }}
 */
export function getKarmicDebt(compound) {
  if (compound === null || compound === undefined) {
    return { hasDebt: false, number: null, meaning: null };
  }
  const debt = KARMIC_DEBT[compound];
  if (debt) {
    return { hasDebt: true, number: compound, meaning: debt.meaning };
  }
  return { hasDebt: false, number: null, meaning: null };
}

// ─── Personal Cycles ────────────────────────────────────────────────────────

/**
 * Personal Year Number.
 * Sum of birth day + birth month + current/target year, reduced to single digit.
 *
 * @param {number} birthDay
 * @param {number} birthMonth
 * @param {number} targetYear
 * @returns {{ root: number, compound: number|null }}
 */
export function getPersonalYear(birthDay, birthMonth, targetYear) {
  const total = sumDigits(birthDay) + sumDigits(birthMonth) + sumDigits(targetYear);
  return reduceToSingle(total);
}

/**
 * Personal Month Number.
 * Sum of Personal Year root + calendar month number, reduced.
 */
export function getPersonalMonth(personalYearRoot, month) {
  return reduceToSingle(personalYearRoot + month);
}

/**
 * Personal Day Number.
 * Sum of Personal Month root + calendar day, reduced.
 */
export function getPersonalDay(personalMonthRoot, day) {
  return reduceToSingle(personalMonthRoot + day);
}

// ─── Grid Analysis ──────────────────────────────────────────────────────────

/**
 * Extract all individual digits from a full date of birth.
 * Used for grid/missing number analysis.
 *
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @returns {number[]} Array of digits (including duplicates)
 */
export function getGridNumbers(day, month, year) {
  const dateStr = `${day}${month}${year}`;
  return dateStr.split('').map(Number).filter(d => d >= 1 && d <= 9);
}

/**
 * Find which numbers 1–9 are present and which are missing from the DOB.
 *
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @returns {{ present: number[], missing: number[], counts: Object }}
 */
export function getGridAnalysis(day, month, year) {
  const digits = getGridNumbers(day, month, year);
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

// ─── Harmony Analysis ───────────────────────────────────────────────────────

/**
 * Analyze internal harmony between Moolank, Bhagyank, and Naamank.
 */
export function getHarmonyAnalysis(moolankRoot, bhagyankRoot, naamankRoot) {
  const results = {};

  if (moolankRoot && bhagyankRoot) {
    results.moolankBhagyank = getCompatibility(moolankRoot, bhagyankRoot);
  }
  if (moolankRoot && naamankRoot && naamankRoot !== 0) {
    results.moolankNaamank = getCompatibility(moolankRoot, naamankRoot);
  }
  if (bhagyankRoot && naamankRoot && naamankRoot !== 0) {
    results.bhagyankNaamank = getCompatibility(bhagyankRoot, naamankRoot);
  }

  return results;
}

// ─── Full Profile Computation ───────────────────────────────────────────────

/**
 * Compute the complete numerology profile from name + DOB.
 *
 * @param {string} name
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @param {number} [forecastYear] - Optional target year for predictions (defaults to current year)
 * @returns {Object} Full profile
 */
export function computeFullProfile(name, day, month, year, forecastYear) {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  const targetYear = forecastYear || currentYear;

  const moolank = getMoolank(day);
  const bhagyank = getBhagyank(day, month, year);
  const naamank = getNaamank(name);

  const moolankPlanet = getRulingPlanet(moolank.root);
  const bhagyankPlanet = getRulingPlanet(bhagyank.root);
  const naamankPlanet = naamank.root !== 0 ? getRulingPlanet(naamank.root) : null;

  const moolankKarmic = getKarmicDebt(moolank.compound);
  const bhagyankKarmic = getKarmicDebt(bhagyank.compound);

  // Current cycles (always based on actual current date)
  const personalYear = getPersonalYear(day, month, currentYear);
  const personalMonth = getPersonalMonth(personalYear.root, currentMonth);
  const personalDay = getPersonalDay(personalMonth.root, currentDay);

  // Forecast year cycle (based on target year)
  const forecastPersonalYear = getPersonalYear(day, month, targetYear);

  const grid = getGridAnalysis(day, month, year);

  const harmony = getHarmonyAnalysis(moolank.root, bhagyank.root, naamank.root);

  return {
    moolank,
    bhagyank,
    naamank,
    moolankPlanet,
    bhagyankPlanet,
    naamankPlanet,
    moolankKarmic,
    bhagyankKarmic,
    personalYear,
    personalMonth,
    personalDay,
    forecastPersonalYear,
    forecastYear: targetYear,
    grid,
    harmony,
    meta: {
      currentYear,
      currentMonth,
      currentDay,
    },
  };
}

// ─── Exports for Testing ────────────────────────────────────────────────────
export { CHALDEAN_MAP, KATAPAYADI_MAP, NAVAGRAHA, MITRA_SHATRU, KARMIC_DEBT };
