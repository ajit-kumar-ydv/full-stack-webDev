// Primitive

// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.9

const isLoggedIn = true

const outsideTemp = null
let userName;

const id = Symbol('123')
const anotherId = Symbol('123')

//console.log(id === anotherId) // false

const bigNumber = 34567367893678858009n
//console.log(typeof bigNumber)

// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["ajit", "ravi", "neha"];
let obj = {
  name: "AJIT KUMAR",
  age: 19,
  wealthStatus:"Billionaire"
}


const myFunction = function () {
  console.log("Hello")
}


//*************************************************/


// Stack (Primitive), Heap(Non-Primitive)

let myYoutube = "ajit.perspective"
let anothername = myYoutube // copy

anothername="collegegroundreality"

//console.log(anothername) //collegegroundreality
//console.log(myYoutube)  // ajit.perspective


let userOne = {
  email: "user@gmail.com",
  upi: "user@ybl"
}

let userTwo = userOne // reference

userTwo.upi = "ajit@ybl"

console.log(userOne.upi) //ajit@ybl
console.log(userTwo.upi) //ajit@ybl