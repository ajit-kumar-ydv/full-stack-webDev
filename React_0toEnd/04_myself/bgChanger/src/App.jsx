import React, { useCallback, useEffect } from 'react'
import { useState,useRef } from 'react'
function App() {
  const [length, setLength] = useState(8)
  const [number,setNumber] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState('')
  
  const generatePassword = useCallback(() => {
    let pass = '';
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (number) {
        str +="0123456789"
    }
    if (char) {
      str+= "!@#$%^&*-_+=[]{}~`"
    }

    for (let i = 0; i < length; i++){
      const randomIdx = Math.floor(Math.random()*str.length );
      pass += str[randomIdx];
    }
    setPassword(pass)

  }, [length, number, char,setPassword])
  
  useEffect(() => {
    generatePassword();
    
  }, [length, number, char,setPassword])

  const passInputRef = useRef(null)
  
  const copyPassword = () => {
    passInputRef.current?.select()
    passInputRef.current?.setSelectionRange(50)
    window.navigator.clipboard.writeText(password)
  }

  return (
    <div className='bg-black flex justify-center  font-medium  w-screen h-screen flex-col'>
      <div className='bg-gray-500 p-10 m-10 text-center '>
          <h1 className='text-2xl text-orange-400'>Password Generator</h1>
        <div className='bg-gray-300  flex flex-row gap-5 my-5'>
          <input
            value={password}
            type="text" className=" outline-1  flex-1"
            readOnly
            ref={passInputRef}
          />
          <button
            onClick={copyPassword}
          >Copy</button><br />
        </div>
        <div className='flex gap-10 m-4 '>
          <div>
            <input
              id='range'
              min={8}
              max={50}
              type="range"
              value={length}
              onChange={(e)=>{setLength(e.target.value)}}
            />
            <label htmlFor="range" className='text-white ml-2'>{length }</label>
          </div>
          <div>
            <input
              id='num'
              onChange={()=>setNumber((prev)=>(!prev))}
              type="checkbox" />
            <label htmlFor="num">Numbers</label>
          </div>
          <div>
            <input
              id='char'
              onChange={()=>setChar((prev)=>(!prev))}
              type="checkbox" />
            <label htmlFor="char">Chararacters</label>
            </div>
        </div>
      </div>

    </div>
  )
}

export default App