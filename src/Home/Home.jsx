import React from 'react'
import {useNavigate} from 'react-router-dom'
export default function Home() {
  let navigate = useNavigate()
  function handleClick(){
    navigate('/products')
  }
  return (
    <div style={{height:"600px",width:"100%",backgroundColor:"green"}}>
        <h1>this is home page</h1>
        <button onClick={handleClick}>products</button>
    </div>
  )
}
