// array

const myArr = [0, 1, 2, 3, 4, 5, 6]
const myArray = ["Ajit", 23, 89, true]
//console.log(myArray[0])



// Array methods

myArray.push(1)
myArray.push(2)
//console.log(myArray)

myArray.pop()
//console.log(myArray)

myArray.unshift('first')
//console.log(myArray)

myArray.shift()
//console.log(myArray)

//console.log(myArray.includes(1)) // true
//console.log(myArray.indexOf(1))


// slice, splice

let orgArr = [0, 1, 2, 3, 4, 5, 6]

const changedArr1 = orgArr.slice(1, 4)
console.log(changedArr1) // [1,2,3]
console.log(orgArr)// [0,1,2,3,4,5,6]


const changedArr2 = orgArr.slice(1)
console.log(changedArr2)// [1,2,3,4,5,6]


// splice

const changedArr3 = orgArr.splice(1,4)
console.log(changedArr3)
console.log(orgArr) // [0,5,6]


/* splice affects the original array */