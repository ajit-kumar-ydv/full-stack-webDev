// IIFE ---> Immediately Invoked Funtion Expressions (IIFE)

(function chai() {
  console.log("DB CONNECTED...")
})();

(() => {
  console.log("DB CONNECTED....")
})();

((name) => {
  console.log(`I am ${name}`)
})('Ajit');



