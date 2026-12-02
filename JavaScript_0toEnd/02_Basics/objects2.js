// const tinderUser = new Object()

const tinderUser = {}

tinderUser.id="123abc"
tinderUser.name="Amit"
tinderUser.isLoggedIn = false

//console.log(tinderUser)


const regularUser = {
  email: "xyz12@gmail.com",
  fullname: {
    userfullname: {
      firstname: "ajit",
      lastname:"kumar"
    }
  }
}
//console.log(regularUser.fullname.userfullname.firstname)


const obj1 = { 1: "a", 2: "b" }
const obj2 = { 3: "a", 4: "b" }
const obj4 = { 5: "a", 6: "b" }


//const obj3 = {obj1,obj2}
//const obj3 = Object.assign({},obj1,obj2,obj4)

//console.log(obj3)
//console.log(obj1)

const obj3 = { ...obj1, ...obj2, ...obj4 }
//console.log(obj3)



const user = [
  {
    id: 1,
    email: "abc@gmail.com"
  },
  {
    id: 2,
    email:"abc123@gmail.com"
  }
]

console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(Object.entries(tinderUser))

console.log(tinderUser.hasOwnProperty('isLoggedIn'))

