import { useState } from "react"
import "./App.css"

export default function App(){
  const [count, setCount] = useState(0);
  function onclickHandler(){
    setCount(count+1);
  }

  return <div>
    <Button onclickHandler ={onclickHandler}></Button>
  </div>

  function Button(props){
    return <button onClick={props.onclickHandler}> Counter {count}</button>
  }
}