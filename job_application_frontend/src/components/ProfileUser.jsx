import axios from 'axios'
import React, { useEffect, useState } from 'react'
import EditProfilUser from './EditProfilUser'

const ProfileUser = () => {
  const[user,setUser]=useState(null)
  const [error,setError]=useState(null)
  const getcurrent=async()=>{
    try {
      const response= await axios.get('http://localhost:5000/user/getcurrent',{withCredentials:true})
      console.log(response)
      if (response.status==200) {
        setUser(response.data.user)
      }
    } catch (err) {
      console.log(err)
      // if (err) {
      //   setError(err.response.data.msg)
      // }
    }
  }
  useEffect(()=>{
    getcurrent()
  },[])
  console.log(user)

  return (
    <div>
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
          {user && <EditProfilUser user={user}/>}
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
              <span className="profile-stat-count">{user?.phone}</span>
            </li>
            <li style={{fontSize:'1.2rem'}}>
              <span className="profile-stat-count">{user?.email}</span>
            </li>
            <li style={{fontSize:'1.2rem'}}>
              <span className="profile-stat-count">{user?.address}</span> 
            </li>
            <li style={{fontSize:'1.2rem'}}>
              <a className="profile-stat-count" href={user?.link_linkedin}>my linkedin</a> 
            </li>
             <li style={{fontSize:'1.2rem'}}>
              <a className="profile-stat-count" href={user?.link_github}>my github</a> 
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

    </div>
  )
}

export default ProfileUser