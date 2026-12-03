const myNums = [1, 2, 3]

// const myTotal = myNums.reduce((acc, currVal) => {
//   return acc+currVal
// }, 0)

const myTotal = myNums.reduce((acc, curr) => acc + curr, 0)
//console.log(myTotal)

const shoppingCart = [
  {
    item: " Shirt",
    price: 4999
  }, {
    item: " Jeans",
    price: 9999
  }, {
    item: "Cap",
    price: 1999
  }
]

const totalPayment = shoppingCart.reduce((acc, item) => acc + item.price, 0);
console.log(totalPayment)



