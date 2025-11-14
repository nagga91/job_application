import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

const ShowProfil = () => {
    const [user,setUser]=useState(null)
    const {id}=useParams()
    console.log(id)
    const getuser=async()=>{
        try {
            const response= await axios.get('http://localhost:5000/user/getuser/'+id,{withCredentials:true})
            console.log(response)
            if (response.status==200) {
              setUser(response.data.user)  
            }
        } catch (error) {
            if (error) {
                toast.error(error.response.data.msg)
            }
        }
    }
useEffect(()=>{
    getuser()
},[])

  return (
        <>
  <header>
    <div className="container">
      <div className="profile">
        <div className="profile-image">
          <img
          style={{width:"100px",height:"100px",borderRadius:"50%"}}
            src={user?.picture}
            alt=""
          />
        </div>
        <div className="profile-user-settings">
          <h1 className="profile-user-name">{user?.name}</h1>
         
          <button
            className="btn profile-settings-btn"
            aria-label="profile settings"
          >
            <i className="fas fa-cog" aria-hidden="true" />
          </button>
        </div>
        <div className="profile-stats">
          <ul style={{display:'flex'}}>
            <li style={{fontSize:'1.2rem'}}>
              <span className="profile-stat-count">phone: {user?.phone}</span>
            </li>
            <li style={{fontSize:'1.2rem'}}>
              <span className="profile-stat-count">{user?.email}</span>
            </li>
            <li style={{fontSize:'1.2rem'}}>
              <span className="profile-stat-count">{user?.address}</span> 
            </li>
            <li style={{fontSize:'1.2rem'}}>
              <a className="profile-stat-count" href={user?.link_linkedin}>linkedin</a> 
            </li>
             <li style={{fontSize:'1.2rem'}}>
              <a className="profile-stat-count" href={user?.link_github}>github</a> 
            </li>
          </ul>
        </div>
        <div className="profile-bio">
          <p>
            <span className="profile-real-name">About me:</span> {user?.summary}
          </p>
        </div>
      </div>
      {/* End of profile section */}
    </div>
    {/* End of container */}
  </header>
  <main style={{padding:"4%"}}>
    <section>
    <h1>Experience:</h1>
    <p>{user?.experience}</p>

    </section>
    <section>
      <h1>Education:</h1>
      <p>{user?.education}</p>
    </section>
    <section>
      <h1>Skills</h1>
      <ul>
        {user?.technical_Skills.map(skill=>
          <li>{skill}</li>
        )}
      </ul>
    </section>
  </main>
</>
  )
}

export default ShowProfil