const name = "ajit"
const repoCount = 15

//console.log(name+repoCount+ " Value")

//console.log(`Hello my name is ${name} and my repo count is ${repoCount}.`)

const userName = new String('mariyum')

// console.log(userName)
// console.log(name)

// console.log(userName[0]) // m
// console.log(userName[1]) // a
// console.log(userName[2]) // r
// console.log(userName[3]) // i
// console.log(userName.__proto__)  // {}

// console.log(userName.toUpperCase()); // MARIYUM
// console.log(userName) //mariyum

// console.log(userName.charAt(2)) // r
// console.log(userName.indexOf('a')) // 1


const newString = userName.substring(0, 4) // 0 1 2 3

//console.log(newString) // mari

const anotherString = userName.slice(-7, 5);
//console.log(anotherString)


const newStringOne = "       ajit     "
// console.log(newStringOne)
// console.log(newStringOne.trim())


const url = "https://collegegroundreality.com"

console.log(url.replace('ground', 'ajit'))

console.log(url.includes('college'))


const myName = "Ajit-kr-ydv"

console.log(myName.split('-'))

console.log(myName.small())
console.log(myName.bold())