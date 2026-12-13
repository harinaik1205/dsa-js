# Radix Sort:

- Radix sort is a special sorting algorithm that works on list of numbers
- It never makes comparisons between elements!
- It exploits that fact that information about the size of a number is encoded in the no of digits
- More digits means a bigger number!

# How does it work:

# Radix sort helpers:

- In order to implement radix sort, it's helpful to build a few helper functions first:

- getDigit(num place) - returns the digit in num at the given place value

- `getDigit(12345, 0)` // `5`
- `getDigit(12345, 1)` // `4`
- `getDigit(12345, 2)` // `3`
- `getDigit(12345, 3)` // `2`
- `getDigit(12345, 4)` // `1`
- `getDigit(12345, 5)` // `0`

# Radix Sort Pseudocode:

- Define a function that accepts list of numbers
- Figure out how many digits the largest number has
- Loop from k = 0 upto this largest number of digits
- For each iteration of the loop:
  - Create buckets for each digit (0 to 9)
  - Place each number in the corresponding bucket base on its kth digit

- Replace our existing arrays with values in our buckets, starting with 0 and going up to 9
- return list at the end

# Big O:

- **Time Complexity**: O(nk) -> all cases
- **Space Complexity**: O(n)
  --> n - length of array
  --> k - number of digits(average)
