import { useContext } from 'react'
import UserContext from '../ContextApi/ContextApi'

export default function Footer() {
      let {name,stName} = useContext(UserContext) 
  return (
    <>
    <div style={{width:"100%",height:"100px",backgroundColor:"red"}}>Footer</div>
    </>
  )
}
