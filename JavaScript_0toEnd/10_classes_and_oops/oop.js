const user = {
  username: "Ajit",
  logincount: 8,
  signedIn: true,

  getUserDetails: function () {
    //console.log("Got user detail from DB")
    //console.log(`Username : ${this.username}`)
    console.log(this)
  }
}

//console.log(user.getUserDetails())
//console.log(this) // {}





function User(username, loginCount, isLoggedIn) {
  this.username = username;
  this.loginCount = loginCount;
  this.isLoggedIn = isLoggedIn

  this.greeting = function () {
    console.log(`Welcome ${this.username}`);
  }
  
  return this;
}

const userOne =new User("Ajit",12,true)
const userTwo =new User("Ravi",11,false)
console.log(userOne.constructor)
console.log(userTwo)

// new keyword
//sabse phle empty object create hota hai, jisse instance bola jata hai
//constructor fun call hota aur ye saare arguments etc dedeta hai
//





