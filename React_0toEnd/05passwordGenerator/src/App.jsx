import { useCallback, useEffect,useRef } from "react"
import { useState } from "react"


const App = () => {
  const [length, setLength] = useState(8)
  const [numberAllowed, setnumberAllowed] = useState(false)
  const [charAllowed, setcharAllowed] = useState(false)
  const [password, setpassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null)


  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++){
      let char = Math.floor(Math.random() * str.length + 1);

      pass += str.charAt(char)
    }

    setpassword(pass)
    
  }, [length, numberAllowed, charAllowed, setpassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,99)
    window.navigator.clipboard.writeText(password)
  },[password])
  
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, setpassword])

  return (
    <>
      <div className="w-full max-w-md mt-20 mx-auto shadow-md rounded-lg px-4 py-8 text-orange-500 bg-gray-800">
        <h1 className="text-center mb-3 font-serif text-2xl">Password Generator</h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white text-black"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button
            className="p-3 ml-1 bg-green-900 text-white outline-none hover:bg-green-400"
            onClick={copyPasswordToClipboard}
          >Copy</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e)=>{setLength(e.target.value)}}
            />
            <label>Length: {length}</label>

          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setnumberAllowed((prev)=>!prev)
              }}
            />
            <label htmlFor="numberInput">Numbers</label>

          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                setcharAllowed((prev)=>!prev)
              }}
            />
            <label htmlFor="characterInput">Characters</label>

          </div>

        </div>

      </div>

    </>
  )
}

export default App