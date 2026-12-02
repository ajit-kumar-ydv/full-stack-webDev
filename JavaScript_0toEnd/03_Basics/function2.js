
function calculateCartPrice(num1) {
  return num1
}

console.log(calculateCartPrice(12)) // 12
console.log(calculateCartPrice(12,90,99)) // 12

// Rest operator
function prices(...price) {
  return price
}
//console.log(prices(100,600,400,200))





const user = {
  username: "Ajit",
  price: 257
}

function handleObject(anyObject) {
  console.log(`username is ${anyObject.username} and price is ${anyObject.price}`)
}

handleObject(user)


const myArray=[400,9900,99,678,357]


function return2ndValue(getArr) {
  return getArr[1];
}

console.log(return2ndValue(myArray))




