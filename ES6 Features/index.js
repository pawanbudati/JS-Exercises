let obj = {
  key:"Val1",
  key2:"Val2",
  key3:"Val3",
  checkIfEven: (a) => a%2 == 0,
  innerObj: {
    innerKey:"InnerVal1",
    innerKey2: "Innter Val2"
  }
}

// let checkIfEven = obj.checkIfEven;
// let key = obj.key;

// console.log(checkIfEven(21))
// console.log(key)

// Destructure properties

// let {key:myKey, key2:mySecondKey, checkIfEven, innerObj} = obj;

// console.log(innerObj, obj.innerObj)
// innerObj.innerKey2 = "New Inner Val2"
// console.log(innerObj, obj.innerObj)
// console.log("________________________________________________")
// console.log(innerObj, obj.innerObj)
// innerObj = {newKey:"New Inner Val2"}
// console.log(innerObj, obj.innerObj)


// checkIfEven = (k) => k+2;


// console.log(checkIfEven(21))
// console.log(obj.checkIfEven(21))

let arr = [
  "One",
  "Two",
  {
    key1:"Key1",
    key2:"Key2"
  }  
]


// const   [firstVar, secondVar, object]  = arr;
// console.log(firstVar, secondVar, object)

// object.key1 = "New Key1"

// console.log(object, arr[2])

///////////////// Spread
// let newObj = {...obj}

// newObj.innerObj.innerKey = "new Inner Key"
// newObj.key = "23232"

// console.log(newObj, obj)




/////////////////// Rest

const log = (a, b, ...c) => {
  console.log(a, b)
  console.log(c)
}

const add = (...nums) => {
  return nums.reduce((pV, cV)=>pV+cV)
}

console.log(add("a", "b", "c", "d", "e", "f"))

