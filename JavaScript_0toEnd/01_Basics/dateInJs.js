// Date --- object

let myDate = new Date()
// console.log(myDate)

// console.log(myDate.toString())
// console.log(myDate.toDateString())
// console.log(myDate.toLocaleString())

// console.log(typeof myDate)


//let myCreatedDate = new Date(2026, 11, 1)
//let myCreatedDate = new Date(2026, 11, 1,16,22)
//console.log(myCreatedDate)
//console.log(myCreatedDate.toLocaleString())


let myCreatedDate = new Date("01-14-2027")
//console.log(myCreatedDate.toString())


let myTimeStamp = Date.now()

// console.log(myTimeStamp); // in milli seconds
// console.log(myCreatedDate.getTime())


let newDate = new Date()
console.log(newDate.getDate())
console.log(newDate.getDay())
console.log(newDate.getMonth())
console.log(newDate.getFullYear())

newDate.toLocaleString('default', {
  weekday: "long"
})

