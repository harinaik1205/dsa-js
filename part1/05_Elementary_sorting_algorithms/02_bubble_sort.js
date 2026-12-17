//BubbleSort:
// --> A sorting algorithm where the largest values bubble up to the top!

//BubbleSort Pseudocode:

// --> Start looping from with a varaible called i the end of the array towards the begining
// --> Start an inner loop with a varaible called j from the beginning until i - 1;
// --> If arr[i] is greater than arr[j+1], swap those two values
// Return the sorted array

function bubbleSort(arr) {
  for (let i = arr.length; i > 0; i--) {
    for (let j = 0; j < i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }

  return arr;
}

//Optimized with noSwaps
function bubbleSort(arr) {
  let noSwaps;
  for (let i = arr.length; i > 0; i--) {
    noSwaps = true;
    for (let j = 0; j < i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        noSwaps = false;
      }
    }
    if (noSwaps) break;
  }

  return arr;
}

console.log(bubbleSort([6, 4, 15, 10]));
