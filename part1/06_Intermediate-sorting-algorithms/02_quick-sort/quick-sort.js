import { pivot } from "./pivot.js";

function quickSort(arr, left = 0, right = arr.length - 1) {
  if (left < right) {
    const pivotIndex = pivot(arr, left, right);
    //left
    quickSort(arr, left, pivotIndex - 1);
    //right
    quickSort(arr, pivotIndex + 1, right);
  }

  return arr;
}
const arr = [4, 8, 1, 5, 7, 6, 3];

quickSort(arr);
console.log(arr);

// Big O of Quicksort:
// Time Complexity:
// O(nlogn) - Best, Average
// O(n^2) - Worst

// Space Complexity:
// O(logn)
