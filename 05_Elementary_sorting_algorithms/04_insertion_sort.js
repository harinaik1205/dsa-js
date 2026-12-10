// Insertion Sort:

// --> Builds up the sort by gradually creating a larger left half which is always sorted.

//Pseudocode:

// 1. Start by picking the second element in the array.
// 2. Now compare the second element with the one before it and swap if necessary.
// 3. Continue to the next element and if it is in the incorrect order, iterate through the sorted portion(i.e., the left side) to place the element in the correct place.
// 4. Repeat until the array is sorted

function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const currentVal = arr[i];
    let j = i - 1;
    for (; j >= 0 && arr[j] > currentVal; j--) {
      arr[j + 1] = arr[j];
    }
    arr[j + 1] = currentVal;
  }
  return arr;
}

console.log(insertionSort([2, 1, 9, 76, 4]));

// Big O of Sorting Algorithms:

// Bubble Sort:
// Time Complexity:
// --> Best - O(n)
// --> Average - O(n^2)
// --> Worst - O(n^2)

// Space Complexity - O(1)

// Insertion Sort:
// Time Complexity:
// --> Best - O(n)
// --> Average - O(n^2)
// --> Worst - O(n^2)

// Space Complexity - O(1)

// Selection Sort:
// Time Complexity:
// --> Best - O(n^2)
// --> Average - O(n^2)
// --> Worst - O(n^2)

// Space Complexity - O(1)
