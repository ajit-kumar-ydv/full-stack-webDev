import React from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlice'

function AddTodo() {
  const [input, setInput] = React.useState('')
  const dispatch = useDispatch()

  const addTodoHandler = (e) => {
    e.preventDefault()
      dispatch(addTodo(input))
        setInput('')  
  }

  return (
    <form onSubmit={addTodoHandler}>
      <input
        type="text"
        className="bg-gray-800 rounded border border-y-gray-700"
        value={input}
        placeholder="Add a todo"
        onChange={(e) => setInput(e.target.value)}
      />
    </form>
  )
}

export default AddTodo