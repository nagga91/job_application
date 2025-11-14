import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import ShowJobs from './ShowJobs'
import CreateJob from './CreateJob'
import EditProfilCompany from './EditProfilCompany'
import EditJob from './EditJob'

const ProfileCompany = () => {
  const [company,setCompany]=useState(null)
  const [myjobs,setMyjobs]=useState([])
  const [error,setError]=useState(null)
  
  const getcurrent=async()=>{
    try {
      const response= await axios.get('http://localhost:5000/company/getcurrent',{withCredentials:true})
      console.log(response)
      if (response.status==200) {
        setCompany(response.data.company)
      }
    } catch (err) {
      if (err) {
        setError(err.response.data.msg)
      }
    }
  }

  const getmyjobs=async()=>{
    try {
      const response= await axios.get('http://localhost:5000/job/getmyjobs',{withCredentials:true})
      console.log('my jobs', response)
      if (response.status==200) {
        setMyjobs(response.data.jobs)
      }
    } catch (err) {
      if (err) {
        setError(err.response.data.msg)
        toast.error(error)
      }
    }
  }

  const handleRemove=async(id)=>{
    try {
      const response= await axios.delete('http://localhost:5000/job/delete/'+id,{withCredentials:true})
      console.log(response)
      if (response.status==200) {
        toast.success(response.data.msg)
        getmyjobs()
      }
    } catch (error) {
      if (error) {
        toast.error(error.response.data.msg)
      }
    }
  }

  useEffect(()=>{
    getcurrent()
    getmyjobs()
  },[])
  console.log("company",company)
  console.log('my jobs',myjobs)
  return (
    <div>
          <>
      <header>
    <div className="container">
      <div className="profile">
        <div className="profile-image">
          <img
            style={{width:"100%",height:"100%"}}
            src={company?.Picture}
            alt=""
          />
        </div>
        <div className="profile-user-settings">
          <h1 className="profile-user-name">{company?.name}</h1>
          <EditProfilCompany company={company} getcurrent={getcurrent}/>
          <button
            className="btn profile-settings-btn"
            aria-label="profile settings"
          >
            <i className="fas fa-cog" aria-hidden="true" />
          </button>
        </div>
        <div className="profile-stats">
          <ul>
            <li>
              <span className="profile-stat-count">{myjobs.length}</span> jobs
            </li>
           
          </ul>
        </div>
        <div className="profile-bio">
          <p>
            {company?.bio ? company.bio : 'No bio yet'}
          </p>
        </div>
         <div className="profile-bio">
          <p>
            email: {company?.email}
          </p>
        </div>
         <div className="profile-bio">
          <p>
            linkedin: <a href={company?.link_linkedin} target='_blank' >click to visit our linkedin</a> 
          </p>
           <p>
            facebook: <a href={company?.link_facebook} target='_blank' >click to visit our facebook</a> 
          </p>
        </div>
         <div className="profile-bio">
          <p>
            phone number: {company?.phone}
          </p>
        </div>
        <CreateJob/>
      </div>
      {/* End of profile section */}
    </div>
    {/* End of container */}
  </header>
 <main
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "60vh",
    backgroundColor: "#f9fafb",
    padding: "2rem",
  }}
>
  <table
    style={{
      borderCollapse: "collapse",
      width: "80%",
      maxWidth: "900px",
      backgroundColor: "white",
      borderRadius: "12px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      overflow: "hidden",
    }}
  >
    <thead style={{ backgroundColor: "#4f46e5", color: "white" }}>
      <tr>
        <th style={{ padding: "1rem", textAlign: "left" }}>Title</th>
        <th style={{ padding: "1rem", textAlign: "left" }}>Location</th>
        <th style={{ padding: "1rem", textAlign: "left" }}>Applicants</th>
        <th style={{ padding: "1rem", textAlign: "center" }}>Actions</th>
      </tr>
    </thead>
    <tbody>
      {myjobs?.map((job, i) => (
        <tr
          key={job._id}
          style={{
            borderBottom: "1px solid #e5e7eb",
            backgroundColor: i % 2 === 0 ? "#f9fafb" : "white",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#eef2ff")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor =
              i % 2 === 0 ? "#f9fafb" : "white")
          }
        >
          <td style={{ padding: "1rem" }}>{job.title}</td>
          <td style={{ padding: "1rem" }}>{job.location}</td>
          <td style={{ padding: "1rem" }}>
            <ShowJobs key={job._id} applicants={job.applicants} title={job.title}/>
          </td>
          <td style={{ padding: "1rem", textAlign: "center" }}>
            <EditJob 
              job={job}
              getmyjobs={getmyjobs}
            />
            
            <button
              style={{
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "6px",
                padding: "0.4rem 0.8rem",
                cursor: "pointer",
              }}
              onClick={()=>handleRemove(job._id)}
            >
              Remove
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</main>

  </>
    </div>
  )
}

export default ProfileCompany