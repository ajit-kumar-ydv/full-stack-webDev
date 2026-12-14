import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/config'
import { logout } from '../../store/authSlice'

const LogoutBtn = () => {
  const dispatch = useDispatch()

  const logoutHandler = () => {
    authService.logout().then(()=>{
      dispatch(logout())
    })
  }

  return (
    <button
      onClick={logoutHandler}
      className = 'inline-block px-6 py-2.5 bg-blue-600 text-white font-medium text-xs leading-tight uppercase rounded shadow-md hover:bg-blue-700 hover:shadow-lg focus:bg-blue-700 focus:shadow-lg focus:outline-none focus:ring-0 active:bg-blue-800 active:shadow-lg transition duration-150 ease-in-out'
    >Logout</button>
  )
}

export default LogoutBtn