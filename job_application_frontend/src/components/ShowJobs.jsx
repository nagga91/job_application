import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const ShowJobs = ({applicants,title}) => {
    const [show,setShow]=useState(false)
    const validate=async(email,name,title,accept)=>{
        try {
            const response= await axios.post('http://localhost:5000/company/validateApplication',
                {
                    email_applicant: email,
                    job_title: title,
                    name_applicant: name,
                    accept
                },
                {withCredentials:true}
            )
            console.log(response)
            if (response.status==200) {
                toast.success(response.data.msg)
            }
        } catch (error) {
            if (error) {
                toast.error(error.response.data.msg)
            }
        }
    }


  return (
    <div>
        <button onClick={()=>setShow(!show)}>View</button>
        <div style={{position:'fixed',left:'30%',top:'40%',width:"50%",height:"auto", zIndex:"50", color:"black",
        background:"#FAEBD7",
        padding:"3%",
        borderRadius:"10px",
             display:show ? 'block':'none'
             }}>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                    <h3>Applicants</h3>
                    <button onClick={()=>setShow(false)}>X</button>
                </div>
                <hr />
                <table  style={{
      borderCollapse: "collapse",
      width: "100%",
      maxWidth: "900px",
      backgroundColor: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      overflow: "hidden",
    }}>
                    <thead>
                        <tr>
                            <th>image</th>
                            <th>name</th>
                            <th>linkedin</th>
                            <th>github</th>
                            <th>visit Profil</th>
                            <th>Accept/Refuse</th>
                        </tr>
                    </thead>
                    <tbody>
                         {applicants.map(user=>
                <tr>
                    <td>
                        <img style={{width:"50px",height:"50px",borderRadius:'50%'}} src={user.picture} alt="" />
                    </td>
                   <td>{user.name}</td> 
                   <td>
                    <a href={user.link_linkedin} target='_blank'>linkedin</a>
                   </td>
                    <td>
                    <a href={user.link_github} target='_blank'>github</a>
                   </td>
                   <td>
                    <Link to={'/showprofil/'+user._id}> show </Link>
                   </td>
                   <td>
                    <button  
                    onClick={()=>validate(user.email,user.name,title,true)}
                    style={{
          marginRight: "0.5rem",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "0.4rem 0.8rem",
          cursor: "pointer",
        }}>
                        Accept
                    </button>

                    <button 
                     onClick={()=>validate(user.email,user.name,title,false)}
                    style={{
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "6px",
                padding: "0.4rem 0.8rem",
                cursor: "pointer",
              }}>
                Refuse
                </button>
                   </td>
                </tr>
            )}
                    </tbody>
                </table>
           
        </div>
    </div>
  )
}

export default ShowJobs