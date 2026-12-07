import {useState} from 'react'

const App = () => {

  const [counter,setCounter]=useState(10)

  const addValue = () => {
    //console.log(counter);
    setCounter(prevCounter=>prevCounter+1)
    setCounter(prevCounter=>prevCounter+1)
    setCounter(prevCounter=>prevCounter+1)
    setCounter(prevCounter=>prevCounter+1)
    setCounter(prevCounter=>prevCounter+1)
  }
  const decreseCounter = () => {
    if (counter > 0) {
      setCounter(counter-1)
    }  
  }
  return (
    <>
      <h1>CGR and react</h1>
      <h2>Counter value: { counter}</h2>

      <button
        onClick={addValue}
      >Add value {counter }</button> <br />
      <button onClick={decreseCounter}>Descrease value { counter}</button>
    </>
  )
}

export default App