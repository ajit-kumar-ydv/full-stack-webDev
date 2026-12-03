// for of

// ["","",""]
// [{},{},{}]

// const arr = [1, 2, 3, 4, 5]

// for (const num of arr) {
//   console.log(num)
// }


// const greeting = "GoodMorning, Parul"
// for (const char of greeting) {
//   console.log(char)
// }

// Maps

const map = new Map()
map.set('IN', "India")
map.set('USA',"United State of America")
map.set('Fr',"France")
map.set('IN',"India") // nhi jayega kyuki,, map me unique entries hoti hai

//console.log(map)

// for (const [key,value] of map) {
//   console.log(key,':-',value)
// }


const myObj = {
  'Game1': "Cricket",
  'Game2': "Hockey"
}


// for (const [key,val] of myObj) {
//   console.log(key,'-',val)
// }

// error:-- myObj is not itterable