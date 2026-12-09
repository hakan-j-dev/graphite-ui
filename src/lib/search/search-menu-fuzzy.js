// Copyright IBM Corp. 2016, 2026. Apache-2.0.
// @ts-check
// 고정 Svelte 원본의 일치 점수와 강조 범위를 보존한다.

const QUALITY = {
  exact: 1,
  prefix: 0.9,
  wordBoundary: 0.7,
  midWord: 0.5,
  subsequenceBase: 0.2,
  subsequenceSpan: 0.2,
};

const SUBSTRING_BASE = 1000;
const PREFIX_BONUS = 1000;
const BOUNDARY_BONUS = 500;
const INITIAL_PREVIOUS_INDEX = -2;
const NOT_FOUND = -1;
const ADJACENT_BONUS = 5;
const SUBSEQUENCE_BOUNDARY_BONUS = 3;
const FIRST_INDEX = 0;
const SECOND_INDEX = 1;
const SEPARATORS = new Set([" ", "-", "_", "/", ".", ":", "@", "&"]);

/** @param {string} text @param {number} index */
function isWordBoundary(text, index) {
  return index === 0 || SEPARATORS.has(text[index - 1]);
}

/** @param {string} lowerText @param {string} lowerQuery */
function bestSubstringMatch(lowerText, lowerQuery) {
  let from = 0;
  /** @type {{index:number;score:number}|null} */
  let best = null;
  let index = lowerText.indexOf(lowerQuery, from);
  while (index !== NOT_FOUND) {
    let score = SUBSTRING_BASE - index;
    if (index === 0) score += PREFIX_BONUS;
    else if (isWordBoundary(lowerText, index)) score += BOUNDARY_BONUS;
    if (best === null || score > best.score) best = { index, score };
    from = index + 1;
    index = lowerText.indexOf(lowerQuery, from);
  }
  return best;
}

/** @param {string} lowerText @param {string} lowerQuery */
function subsequenceMatch(lowerText, lowerQuery) {
  const indices = [];
  let textIndex = 0;
  let score = 0;
  let prev = INITIAL_PREVIOUS_INDEX;
  for (const char of lowerQuery) {
    let found = NOT_FOUND;
    for (; textIndex < lowerText.length; textIndex++) {
      if (lowerText[textIndex] === char) {
        found = textIndex;
        textIndex++;
        break;
      }
    }
    if (found === NOT_FOUND) return null;
    if (found === prev + 1) score += ADJACENT_BONUS;
    if (isWordBoundary(lowerText, found)) score += SUBSEQUENCE_BOUNDARY_BONUS;
    indices.push(found);
    prev = found;
  }
  return { indices, score };
}

/** @param {string} haystack @param {string} pattern @param {number} index */
function substringQuality(haystack, pattern, index) {
  if (index === 0) {
    return pattern.length === haystack.length ? QUALITY.exact : QUALITY.prefix;
  }
  return isWordBoundary(haystack, index)
    ? QUALITY.wordBoundary
    : QUALITY.midWord;
}

/** @param {number[]} indices */
function subsequenceQuality(indices) {
  if (indices.length <= 1) return QUALITY.subsequenceBase;
  let adjacent = 0;
  for (let i = SECOND_INDEX; i < indices.length; i++) {
    if (indices[i] === indices[i - 1] + 1) adjacent++;
  }
  const ratio = adjacent / (indices.length - 1);
  return QUALITY.subsequenceBase + QUALITY.subsequenceSpan * ratio;
}

/** @param {string} text @param {string} query @param {{threshold?:number;caseSensitive?:boolean}} [options] */
export function fuzzyMatch(text, query, options = {}) {
  const { threshold = 0, caseSensitive = false } = options;
  const source = text ?? "";
  const needle = (query ?? "").trim();
  if (needle === "") return { matched: true, score: 0, indices: [] };

  const haystack = caseSensitive ? source : source.toLowerCase();
  const pattern = caseSensitive ? needle : needle.toLowerCase();

  let score;
  let indices = [];

  const substring = bestSubstringMatch(haystack, pattern);
  if (substring) {
    for (let i = substring.index; i < substring.index + pattern.length; i++) {
      indices.push(i);
    }
    score = substringQuality(haystack, pattern, substring.index);
  } else {
    const subsequence = subsequenceMatch(haystack, pattern);
    if (subsequence) {
      indices = subsequence.indices;
      score = subsequenceQuality(subsequence.indices);
    } else {
      return { matched: false, score: 0, indices: [] };
    }
  }

  return { matched: score >= threshold, score, indices };
}

/** @param {string} text @param {number[]} indices */
export function highlightSegments(text, indices) {
  const source = text ?? "";
  if (!indices || indices.length === 0) {
    return source ? [{ text: source, match: false }] : [];
  }
  const matched = new Set(indices);
  /** @type {{text:string;match:boolean}[]} */
  const segments = [];
  let current = "";
  let currentMatch = matched.has(FIRST_INDEX);
  for (let i = 0; i < source.length; i++) {
    const isMatch = matched.has(i);
    if (isMatch === currentMatch) {
      current += source[i];
    } else {
      if (current) segments.push({ text: current, match: currentMatch });
      current = source[i];
      currentMatch = isMatch;
    }
  }
  if (current) segments.push({ text: current, match: currentMatch });
  return segments;
}
