import { merge } from "./merge.js";

function mergeSort(arr) {
  if (arr.length === 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

console.log(mergeSort([10, 24, 76, 73, 72, 1, 9]));

//Big O of mergeSort:

// Time Complexity:
// --> O(n log n) - Best, Average and worst case

// Space Complexity:
// --> O(n)
