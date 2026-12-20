export function countIterative(titles, brand) {
  let count = 0;

  for (let i = 0; i < titles.length; i++) {
    if (naiveStringMatch(titles[i], brand)) {
      count++;
    }
  }

  return count;
}

export function countRecursive(titles, brand, start = 0, end = titles.length) {
  if (start >= end) return 0;

  if (end - start === 1) {
    return naiveStringMatch(titles[start], brand) ? 1 : 0;
  }

  const mid = start + Math.floor((end - start) / 2);

  return (
    countRecursive(titles, brand, start, mid) +
    countRecursive(titles, brand, mid, end)
  );
}

export function naiveStringMatch(text, pattern) {
  const n = text.length;
  const m = pattern.length;

  if (m === 0) return true;
  if (m > n) return false;

  for (let i = 0; i <= n - m; i++) {
    let matched = true;
    let j = 0;

    while (j < m && matched) {
      matched = text[i + j] !== pattern[j];
      j++;
    }

    if (matched) {
      return true;
    }
  }

  return false;
}
