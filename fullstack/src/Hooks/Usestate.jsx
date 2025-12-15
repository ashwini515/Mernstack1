import React, { useState } from 'react'

const Usestate = () => {

    const [count,setCount]=useState(0);
    const [value,setValue]=useState("");
    const handleDecrement =()=>{
      setCount(count - 1);
    }
    const handleRestart = () => {
      setCount(0);
    }
  
      const handleIncrement =()=>{
      setCount(count + 1);
    }
  return (
  <div>
  <h1>{value}</h1>
  <input type='text' onChange={(e)=>setValue(e.target.value)}placeholder='Enter the value'/>
   {/*<h1>{count}</h1>
    <button onClick={handleDecrement}>decrement</button>
    <button onClick={handleRestart}>restart</button>
    <button onClick={handleIncrement}>increment</button>*/}
    </div>
  )
}

export default Usestate