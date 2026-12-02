// this

const user = {
  username: "ajit",
  price: 89,
  welcomeMessage: function () {
    console.log(`${this.username} , welcome to website`)
    console.log(this)
  }

}

// user.welcomeMessage()
// user.username = "biru"
//user.welcomeMessage()

//console.log(this) // {}

/**********  array function */

// function chai() {
//   //console.log(this)
//   let username = "ajit"
//   console.log(this.username)
// }
// chai()

//  const chaip = function () {
//    let user = "ajit"
//    console.log(this)
//  }

//  chaip()


const chai = () => {
  let user = "ajit"
  //console.log(this.user)
  console.log(this)
}
//chai()


// const addTwo = (num1, num2) => {
//   return num1+num2
// }

//const addTwo = (num1, num2) => num1+num2

const addTwo = (num1,num2) => ({username: "Ajit kumar"})



console.log(addTwo(3,7))