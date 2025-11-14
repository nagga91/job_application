import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

const EditProfilCompany = ({company,getcurrent}) => {
    const [show,setShow]=useState(false)
    const [updatedCompany,setCompany]=useState({
        name:company?.name,
        email:company?.email,
        address:company?.address,
        Picture:company?.Picture,
        oldpassword:'',
        NewPassword:'',
        phone:company?.phone,
        bio:company?.bio,
        link_facebook:company?.link_facebook,
        link_linkedin:company?.link_linkedin
    })
    const handleShow=()=>setShow(true)
    const handleClose=()=>setShow(false)

    const handleEdit=async(e)=>{
        e.preventDefault()
        try {
            const response= await axios.put('http://localhost:5000/company/update/'+company._id,updatedCompany,{withCredentials:true})
            console.log(response)
            if(response.status==200){
                toast.success(response.data.msg)
               getcurrent()
               handleClose()
            }
        } catch (error) {
            if(error){
                toast.error(error.response.data.msg)
            }
        }
    }
  return (
    <div>
        <button onClick={handleShow} className="btn profile-edit-btn">Edit Profile</button>
        <div  style={{
          display: show ? "block" : "none",
          width: "50%",
          height: "600px",
          position: "fixed",
          top: "2%",
          left: "25%",
          background: "#FAEBD7",
          zIndex: "50",
          padding: "2%",
          scrollbarWidth:'10px',
          overflow:'auto'
        }}>
              <header style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>Update your profile</h3>
          <button onClick={handleClose}>X</button>
        </header>
         <section style={{overflow:'auto',scrollbarWidth:'5px'}}>
          <form action="" style={{display:'flex',justifyContent:"start",flexDirection:"column",width:'100%'}}>
            <label htmlFor="" className="labelEdit">
               <span>Name</span> 
                 <input defaultValue={company?.name} onChange={(e) => setCompany({ ...updatedCompany, name: e.target.value })} type="text" placeholder="change the name" />


            </label>
           

            <label className="labelEdit">
                 <span>Email</span>
              <input
              defaultValue={company?.email}
                onChange={(e) => setCompany({ ...updatedCompany, email: e.target.value })}
                required=""
                placeholder=""
                type="email"
                className="input"
              />
             
            </label>
            <label className="labelEdit">
                <span>Address</span>
              <input
              defaultValue={company?.address}
                onChange={(e) => setCompany({ ...updatedCompany, address: e.target.value })}
                required=""
                placeholder=""
                type="text"
                className="input"
              />
              
            </label>
            <label className="labelEdit">
                <span>Phone Number</span>
              <input
              defaultValue={company?.phone}
                onChange={(e) => setCompany({ ...updatedCompany, phone: e.target.value })}
                required=""
                placeholder=""
                type="tel"
                className="input"
              />
              
            </label>
            <label htmlFor="" className="labelEdit">
                <span>Picture</span>
                <input defaultValue={company?.Picture} onChange={(e) => setCompany({ ...updatedCompany, Picture: e.target.value })} type="text" placeholder="change the profile picture"/>
            </label>

             <label htmlFor="" className="labelEdit">
                <span>Link facebook</span>
                <input defaultValue={company?.link_facebook} onChange={(e) => setCompany({ ...updatedCompany, link_facebook: e.target.value })} type="text" placeholder="change the link facebook"/>
            </label>

             <label htmlFor="" className="labelEdit">
                <span>Link linkedin</span>
                <input defaultValue={company?.link_linkedin} onChange={(e) => setCompany({ ...updatedCompany, link_linkedin: e.target.value })} type="text" placeholder="change the link linkedin"/>
            </label>

              <label htmlFor="" className="labelEdit">
                <span>bio</span>
                <textarea defaultValue={company?.bio} onChange={(e) => setCompany({ ...updatedCompany, bio: e.target.value })} type="text" placeholder="change the bio"></textarea>
            </label>

             <label className="labelEdit">
                <span>Old Password</span>
              <input
                onChange={(e) => setCompany({ ...updatedCompany, oldpassword: e.target.value })}
                required=""
                placeholder="put the old password"
                type="text"
                className="input"
              />
              
            </label>
             <label className="labelEdit">
                <span>New Password</span>
              <input
                onChange={(e) => setCompany({ ...updatedCompany, NewPassword: e.target.value })}
                required=""
                placeholder="give me the new password"
                type="text"
                className="input"
              />
              
            </label>

            <button onClick={handleEdit}  style={{marginTop:'50px',marginBottom:'50px'}}>update</button>




          </form>
        </section>


        </div>
    </div>
  )
}

export default EditProfilCompany