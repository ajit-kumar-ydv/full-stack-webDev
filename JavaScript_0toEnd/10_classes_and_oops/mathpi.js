// Object.getOwnPropertyDescriptor(Math)

//console.log(Math.PI) // 3.141592653589793
//Math.PI = 5;
//console.log(Math.PI)// 3.141592653589793



const descripter=Object.getOwnPropertyDescriptor(Math,'PI')

//console.log(descripter)


const chai = {
  name: "Ginger-chai",
  price: 249,
  isAvailable: true,

  orderChai: function () {
    console.log("Chai nhi bni hai")
  }
}

console.log(Object.getOwnPropertyDescriptor(chai,'name'))

Object.defineProperty(chai, 'name', {
  //writable: false,
  enumerable: false
})

console.log(Object.getOwnPropertyDescriptor(chai,"name"))



for (let [key, value] of Object.entries(chai)) {
  if (typeof value !== 'function') {
    console.log(`${key} : ${value}`)
  }
  
}



