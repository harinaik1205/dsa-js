Merge Sort:
--> It's a combination of two things - merging and sorting
--> Exploit the fact that arrays of 0 or 1 element are always sorted;
--> Works by decompising an array into smaller arrays of 0 or 1 elements, then building up a newly sorted array

1. Merging Arrays:

Merging Arrays Pesudocode (merge funtion -> merge.js):

1. Create an empty array, take a look at the smallest values in each input array
2. While there are still values we haven't looked at...
   --> 2.1. If the value in the first array is smaller than the value in the second array, push the value in the first array into our results and move on to the next value in the first array
   --> 2.2 If the value in the first array is larger than the value in the second array, push the value in the second array into our results and move on to the next value in the second array
   --> 2.3 Once we exhaust one array, push in all remaining values from the other array

Merge Sort Pesudocode:

1. Break up the array into halves until you have arrays that are empty or have one element
2. Once you have smaller sorted arrays, merge those arrays with other sorted arrays until you are back at the full length of the array
3. Once the array has been merged back together, return the merged (and sorted!) array
