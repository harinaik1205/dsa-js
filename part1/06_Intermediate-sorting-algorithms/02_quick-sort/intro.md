Quick Sort:

1. Like Merge Sort, Quick Sort relies on the fact that arrays of 0 or 1 element are already sorted
2. It selects one element as a pivot, finds the exact index where that pivot belongs in the sorted array, and places elements smaller than the pivot to its left and larger elements to its right
3. Once the pivot is positioned, Quick Sort is recursively applied to the subarrays on either side of the pivot

Pseudocode:

1. Pivot Helper
   --> To implement Quick Sort, you first build a helper function responsible for partitioning elements around a chosen pivot
   --> Designate a pivot: Given an array, pick one element to act as the pivot
   --> Partition around the pivot: Move all values less than the pivot to its left, and all values greater than the pivot to its right
   --> Internal order doesn't matter: Elements on the left and right sides do not need to be sorted yet—they just need to be on the correct side of the pivot
   --> Mutate in place: Do not create a new array; rearrange the existing array directly
   --> Once partitioning finishes, return the final index where the pivot landed

2. Picking a pivot:
   --> The runtime of quick sort depends inpart on how one selects the pivot
   --> Ideally, the pivot should be choosen so that it's rougly the median value in the data set you're sorting
   --> For simplicity, we'll always choose the pivot to be the first element (There will be consequences of this)
