//Pivot Pseudocode:
// --> It will help to accept three arguments: an array, a start index, and an end index (these can default to 0 and the array length mins 1, respectively)

// --> Grab the pivot from the start of the array
// --> Store the current pivot index in a variable (this will keep track of where the pivot should end up)
// --> Loop through the array from the start until the end
// --> 1. If the pivot is greater than the current element, increment the pivot index varaible and then swap the current element with the element at the pivot index

// --> Swap the starting element(i.e. the pivot) with the pivot index

// --> Return the pivot index

function swap(arr, i, j) {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

export function pivot(arr, start = 0, end = arr.length - 1) {
  const pivot = arr[start];
  let swapIndex = start;
  for (let i = start + 1; i <= end; i++) {
    if (pivot > arr[i]) {
      swapIndex++;
      swap(arr, i, swapIndex);
    }
  }

  swap(arr, start, swapIndex);
  return swapIndex;
}

// const arr = [4, 8, 2, 1, 5, 7, 6, 3];
// pivot(arr);
// console.log(arr);
