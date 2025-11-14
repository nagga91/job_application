import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const SignUp = () => {
  const [role,setRole]=useState('company')
  console.log(role)
  const [user,setUser]=useState({name:'',email:'',address:'',password:'',phone:''})
  const [confirmPassword,setConfirm]=useState('')
  const navigate= useNavigate()
  const createAccount=async(e)=>{
    e.preventDefault()
    try {
      let response
      if (role=='company' && confirmPassword == user.password) {
        response= await axios.post('http://localhost:5000/company/create',user)
      }
      else if(confirmPassword == user.password){
        response= await axios.post('http://localhost:5000/user/signup',user)
      }
      else{
        toast.error('check again your password and confirm password')
      }
      if(response.status==201){
        toast.success(response.data.msg)
        navigate('/signin')
      }
      
    } catch (error) {
      if(error){
        toast.error(error.response.data.msg)
      }
    }
  }
  return (
    <div style={{display:"flex",justifyContent:'center',marginTop:"2%",width:'100%'}}>
        <form className="form_signup" style={{width:"80%"}}>
  <p className="title">Sign Up </p>
  <div style={{display:"flex",gap:"5%",flexDirection:"column"}}>
                 <h3>Sign up as a company or job seeker</h3>
            <select name="" id="" onChange={(e)=>setRole(e.target.value)}>
                <option value="">select your role</option>
                <option value="company">Company</option>
                <option value="user">Job Seeker</option>
            </select>
            </div>
 
    <label>
      <input onChange={(e)=>setUser({...user,name:e.target.value})} required="" placeholder="" type="text" className="input" />
      <span>name</span>
    </label>

  <label>
    <input onChange={(e)=>setUser({...user,email:e.target.value})} required="" placeholder="" type="email" className="input" />
    <span>Email</span>
  </label>
   <label>
    <input onChange={(e)=>setUser({...user,address:e.target.value})} required="" placeholder="" type="text" className="input" />
    <span>Address</span>
  </label>
   <label>
    <input onChange={(e)=>setUser({...user,phone:e.target.value})} required="" placeholder="" type="tel" className="input" />
    <span>Phone Number</span>
  </label>
  <label>
    <input onChange={(e)=>setUser({...user,password:e.target.value})} required="" placeholder="" type="password" className="input" />
    <span>Password</span>
  </label>
  <label>
    <input onChange={(e)=>setConfirm(e.target.value)} required="" placeholder="" type="password" className="input" />
    <span>Confirm password</span>
  </label>
  <button onClick={createAccount} className="submit">Submit</button>
  <p className="signin">
    Already have an acount ? <a href="/signin">Signin</a>{" "}
  </p>
</form>

    </div>
  )
}

export default SignUp