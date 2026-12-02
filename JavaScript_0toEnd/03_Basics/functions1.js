// function

function sayMyName() {
  console.log('A')
  console.log('j')
  console.log('i')
  console.log('t')
}

//sayMyName()


function addTwoNumbers(num1, num2){ //parameters
  return num1 + num2;
}

console.log(addTwoNumbers(6,8)) // arguments
// console.log(addTwoNumbers("5",8))
// console.log(addTwoNumbers(9,"0"))



function userLoggedInMessage(user="guest") {
  return `Welcome, ${user}.`
}

console.log(userLoggedInMessage('Ajit'));
console.log(userLoggedInMessage());






