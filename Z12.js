function longest(arr, n) {
  const sorted = arr
  .map((str, i) => ({str, i}))
  .sort((a, b) => b.str.length - a.str.length || a.i - b.i);
  return sorted[n - 1].str;
  }