

if (true) {
  let a = 10 // block scope
  const b = 20 // block scope
  var c = 30
  //console.log(a)
}

//console.log(a)
//console.log(b)
//console.log(c) //----------global scope -- not prefer to use


///*************************************************** */

function one() {
  const username = "Ajit"
  
  function two() {
    const website = "youtube"
    console.log(username)
  }
  //console.log(website)
  
  two()
}

one()

if (true) {
  const username = "ajit"
  if (username === 'ajit') {
    const website = "youtube"
    console.log(username + website)
  }

}

//console.log(username)





//++++++++++++++++ interesting ++++++++++++++++++++++++++
console.log(addone(6))
function addone(num) {
  return num + 1;
}
console.log(addone(6))


//console.log(addTwo(6))
const addTwo = function (num) {
  return num+2
}

console.log(addTwo(6))




