function SetUsername(username) {
  // complex DB calls
  this.username = username
  console.log("called")
}

function createUser(username, email, password) {
  //SetUsername(username)
  //call ho rha hai lekin execute ho ke execution context gayab ho ja rha hai,,,,, hme iska reference hold krna hoga
  
  SetUsername.call(this,username)

  this.email = email
  this.password=password
}

const chai = new createUser("chai","chai@fb.com","123")
console.log(chai)









