//Naive String Search:

function search(longStr, shortStr) {
  // delcare a count varaible, and return it;
  let count = 0;
  //iterate over the longStr
  for (let i = 0; i <= longStr.length - shortStr.length; i++) {
    // will take substr from long with length of shortStr
    const subStr = longStr.slice(i, i + shortStr.length);
    //check if substr === shortStr, then increment count
    if (subStr === shortStr) count++;
  }

  //return count
  return count;
}

// other way
function search(long, short) {
  let count = 0;
  console.log("cold steel approach");
  for (let i = 0; i < long.length; i++) {
    for (let j = 0; j < short.length; j++) {
      if (long[i + j] !== short[j]) break;
      if (j === short.length - 1) count++;
    }
  }

  return count;
}

console.log(search("wowomgzomg", "omg"));
console.log(search("lorie loled", "lol"));
