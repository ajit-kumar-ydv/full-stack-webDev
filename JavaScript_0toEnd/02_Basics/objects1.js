// singleton ---> Object.create

// object literals

const mySym=Symbol("outSym")

const jsUser = {
  name: "Ajit",
  "full Name":"Ajit Kumar",
  age: 19,
  [mySym]:"innerSym",
  location: 'Gaya',
  email: 'ajit@google.com',
  isLoggedIn: false,
  lastLoginDays: ['Monday', 'Saturday'],
  18:90
}
//console.log(jsUser.email)
//console.log(jsUser["email"])

//console.log(jsUser.full Name) // error
//console.log(jsUser["full Name"])
//console.log(jsUser[mySym])
//console.log(mySym)
//console.log(typeof jsUser[18])



jsUser.email = "ajit1234@amazon.com"
//console.log(jsUser["email"])

//Object.freeze(jsUser)
jsUser.age = 20
//console.log(jsUser["age"])
//console.log(jsUser)




jsUser.greeting = function() {
  console.log(`hello user,${this.name}`)
//  return 1
}


console.log(jsUser.greeting())
