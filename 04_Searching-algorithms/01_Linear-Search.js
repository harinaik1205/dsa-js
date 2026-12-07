function LinearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

console.log(LinearSearch([42, 65, 1, 2, 7, 67], 7));
