// Default Export
// import checkIsEven from "./utils.js";

// console.log(checkIsEven(12))

// Named Exports

import checkIsEven, { isPrime as checkIfPrime } from "./utils.js";


console.log(checkIfPrime(254))
console.log(checkIsEven(254))

