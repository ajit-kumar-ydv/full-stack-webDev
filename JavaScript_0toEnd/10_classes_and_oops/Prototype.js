let myName = "Ajit    "
let myStartup="CGR    "

//console.log(myName.trueLength);

let myHeros = ["thor", "spiderman"]

let heroPower = {
  thor: "hammer",
  spiderman: "sling",

  getSpiderPower: function () {
    console.log(`Spidy power is ${this.spiderman}`);
  }
}


Object.prototype.ajit = function () {
  console.log(`ajit is present in all objects`)
}
//heroPower.ajit()
//myHeros.ajit()
//myName.ajit()




Array.prototype.heyAjit = function () {
  console.log(`Hey ajit present`)
}


//myHeros.heyAjit() 

//heroPower.heyAjit() // not accessible to object


const User = {
  name: "CGR",
  email:"collegegroundreality@gmail.com"
}

const Teacher = {
  makeVideo: true
}

const TeachingSupport = {
  isAvailable:false
}

const TASupport = {
  makeAssignment: ' JS assignment',
  fullTime: true,
  __proto__:TeachingSupport // TASupport TeachingSupport ke saare property inherit kr sakta hai
}

Teacher.__proto__=User // Teacher user ke saare property inherit kr skta hai




// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)
// behind the scene same // TeachingSupport.__proto__=Teacher


let anotherUserName = "ajitwa      "

String.prototype.trueLength = function () {
  console.log(`${this}`)
  console.log(`Tre length is: ${this.trim().length}`)
}
anotherUserName.trueLength()

"ajit".trueLength()
"iceTea".trueLength()