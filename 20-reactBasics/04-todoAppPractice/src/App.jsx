import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  //useRed, react-hook-forms
  //state, variable
  const [todos, setTodos] = useState([{
    title: "Go to Gym",
    description: "hit the gym regularly",
    done: false,
  }]);

  function addTodo(){
    let newTodos = [];
    for(let i = 0; i < todos.length; i++){
      newTodos.push(todos[i]);
    }
    newTodos.push({
      title: document.getElementById("title").value,
      description: document.getElementById("description").value,
      done: false,
    })
    setTodos(newTodos)

  }


  return (
    <div>
      <input id='title' type="text" placeholder='Enter Todo Title'/>
      <input id='description' type="text" placeholder='Enter Todo Description'/>
      <br />
      <button onClick={addTodo}>Add Todo</button>
      {todos.map((todo)=>(
        <Todo
         title={todo.title}
         description = {todo.description}
         done = {todo.done} 
         />
      ))}
    </div>
  )
}

function Todo(props){
  return <div>
    <h1>{props.title}</h1>
    <p>{props.description}</p>
    <h3>{props.done ? "Task Done": "Task is not done"}</h3>
  </div>
}

export default App
