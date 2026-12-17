// Selection Sort:
// --> Simillar to bubble sort, but instead of first placing large values into sorted position, it places small values into sorted position

// Pseudocode:
// 1. Store the first element as the smallest value you've seen so far.
// 2. Comapre this item to the next item in the arrays until you find a smaller number
// 3. If a smaller number is found, designate that smaller number to be the new "minimum" and continue until the end of the array.
// 4. If the "minimum" is not the values(index) you initially began with, swap the two values
// 5. Repeat this with the next element until the array is sorted.

const swap = (arr, idx1, idx2) =>
  ([arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]]);

function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let lowest = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[lowest]) lowest = j;
    }
    if (i !== lowest) swap(arr, i, lowest);
  }

  return arr;
}

console.log(selectionSort([0, 2, 34, 22, 10, 19, 17]));
