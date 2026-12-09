import React from 'react'
import UserContextProvider from './Context/UserContextProvider'
import Profile from './Components/Profile'
import Login from './Components/Login'

function App() {
  return (
    <UserContextProvider>
      <h1>React context-api</h1>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App