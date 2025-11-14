import React, { useState } from 'react'
import axios from 'axios'
import {toast} from 'react-toastify'

const CreateJob = () => {
    const [show,SetShow]=useState(false)
    const [skills,setSkills]=useState([""])
    const [title,setTitle]=useState('')
    const [location,setLocation]=useState('')
    const [salary,setSalary]=useState('')
    const [type,setType]=useState('')

    const increment=(e)=>{
        e.preventDefault()
        setSkills([...skills,""])
    }
    const handlechange=(e,i)=>{
        let values=[...skills]
        values[i]=e.target.value
        setSkills(values)
    }
    console.log(skills)
    const addjob=async(e)=>{
        e.preventDefault()
        try {
            const response= await axios.post('http://localhost:5000/job/create',{
                title,location,salary,typeJob:type,requirments:skills
            },
        {withCredentials:true})
        if (response.status==201) {
            toast.success(response.data.msg)
            SetShow(false)
        }
        } catch (error) {
            if (error) {
                toast.error(error.response.data.msg)
            }
        }
    }

  return (
    <div>
        <button onClick={()=>SetShow(true)}>Create Job</button>
        <div style={{display:show ? 'block':"none",padding:"2%",overflowY:"auto", position:'fixed',top:'10%',left:'15%',width:'70%',height:'auto',background:"#FAEBD7"}}>
            <header style={{display:'flex',justifyContent:'space-between'}}>
                <h3>Add new job</h3>
                <button onClick={()=>SetShow(false)}>X</button>
            </header>
            <hr />
            <form action="" style={{display:'flex',flexDirection:"column",gap:'10px'}}>
                <label htmlFor="">Title</label>
                <input onChange={(e)=>setTitle(e.target.value)} type="text" placeholder='title of the job' />
                <label htmlFor="">Location</label>
                <input onChange={(e)=>setLocation(e.target.value)} type="text"  placeholder='location' />
                <label htmlFor="">Salary proposed</label>
                <input onChange={(e)=>setSalary(e.target.value)} type="text" placeholder='2000--3000' />
                <label htmlFor="">Type</label>
                <select name="" id="" onChange={(e)=>setType(e.target.value)}>
                    <option value="Remote">Remote</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                </select>
                <div style={{display:'flex',justifyContent:'space-between'}}>
                    <label htmlFor="">Requirements</label>
                    <button onClick={increment}>+</button>
                </div>
                <div>
                    {skills.map((skill,index)=>
                        <input type="text" placeholder='skill...'  key={index}
                       onChange={(e)=>handlechange(e,index)}
                       />
                    )}
                </div>
                <button onClick={addjob}>Submit</button>
                
            </form>
        </div>

    </div>
  )
}

export default CreateJob