import React, { useEffect, useState } from 'react'

const Form = () => {
    const [formdata,setFormdata]=useState({
        email:"",
        password:""
    })
    function handleChange(e){
        setFormdata({...formdata,[e.target.name]:e.target.value})
    }
    function handleSubmit(e){
        console.log(formdata);
    }

  return (
    <div>
        <form>
        <label>Email:</label>
        <input type="text" name="email"value={formdata.email} onChange={handleChange}/>
        <label>password:</label>
        <input type="password" name="password"value={formdata.password} onChange={handleChange}/>
        </form>
        <button onClick={handleSubmit}>Submit</button>
    
    </div>
  )
}

export default Form
