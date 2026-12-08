// arr.sort(comparator function);

//comparator/callback function:
// --> You can use this comaprator function to tell javadcript how you want it to sort
// --> The comparator looks at pairs of elements (a and b)
//  --> if it returns a -ve number, a should come before b
//  --> if it returns a +ve number, a should come after b
//  --> if it returns 0, a and b are the same as far as the sort is concerned

function numberCompare(num1, num2) {
  return num1 - num2;
}

console.log([6, 4, 15, 10].sort(numberCompare));

function compareByLen(str1, str2) {
  return str1.length - str2.length;
}
const arr = ["Stelle", "Colt", "Data Structures", "Algorithums"];
arr.sort(compareByLen);
console.log(arr);
