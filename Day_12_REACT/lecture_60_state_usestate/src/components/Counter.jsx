import { useState } from "react";


const Counter = () => {

  let [count, setCount] = useState(0);

  //let count = 0;
  function increment() {
    //setCount(count++);  
    setCount((prev) => prev + 1)
  }
  function decrement() {
    setCount(count--);
  }
  return (
    <div>
      <h1>Counter</h1>
      <button onClick={increment}>+</button>
      <p>{count}</p>
      <button onClick={decrement}>-</button>
    </div>
  )
}

export default Counter