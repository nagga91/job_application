import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

const EditProfilUser = ({user}) => {
  const [show, setShow] = useState(false);
  const [updatedUser,setUser]=useState({name:user?.name,
    email:user?.email,
    address:user?.address,
    oldpassword:'',
    NewPassword:'',
    phone:user?.phone,
    experience:user?.experience,
    education:user?.education,
    summary:user?.summary,
    picture:user?.picture,
    link_github:user?.link_github,
    link_linkedin:user?.link_linkedin})
    const [skills,setSkills]=useState(user.technical_Skills||[])
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);
//   console.log(show);
const addskill=(e)=>{
e.preventDefault()
    setSkills([...skills,''])
}
const removeskill=(e,index)=>{
    e.preventDefault()
    setSkills(skills.filter((skill,i)=> index != i ))
}
const handlechange=(e,index)=>{
    let values=[...skills]
    values[index]=e.target.value
    setSkills(values)
}
const handleEdit=async(e)=>{
    e.preventDefault()
    try {
        const response= await axios.put('http://localhost:5000/user/update/'+user._id,
            {...updatedUser,technical_Skills:skills},
        {withCredentials:true})
        console.log('edited',response)
        if (response.status==200) {
            toast.success(response.data.msg)
        }
    } catch (error) {
        console.log(error)
        if (error) {
            toast.error(error.response.data.msg)
        }
    }
}
console.log(updatedUser)
  return (
    <div>
      <button className="btn profile-edit-btn" onClick={handleShow}>
        Edit Profile
      </button>

      <div
        style={{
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
        }}
      >
        <header style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>Update your profile</h3>
          <button onClick={handleClose}>X</button>
        </header>
        <section style={{overflow:'auto',scrollbarWidth:'5px'}}>
          <form action="" style={{display:'flex',justifyContent:"start",flexDirection:"column",width:'100%'}}>
            <label htmlFor="" className="labelEdit">
               <span>Name</span> 
                 <input defaultValue={user?.name} onChange={(e) => setUser({ ...updatedUser, name: e.target.value })} type="text" placeholder="change the name" />


            </label>
           

            <label className="labelEdit">
                 <span>Email</span>
              <input
              defaultValue={user?.email}
                onChange={(e) => setUser({ ...updatedUser, email: e.target.value })}
                required=""
                placeholder=""
                type="email"
                className="input"
              />
             
            </label>
            <label className="labelEdit">
                <span>Address</span>
              <input
              defaultValue={user?.address}
                onChange={(e) => setUser({ ...updatedUser, address: e.target.value })}
                required=""
                placeholder=""
                type="text"
                className="input"
              />
              
            </label>
            <label className="labelEdit">
                <span>Phone Number</span>
              <input
              defaultValue={user?.phone}
                onChange={(e) => setUser({ ...updatedUser, phone: e.target.value })}
                required=""
                placeholder=""
                type="tel"
                className="input"
              />
              
            </label>
            <label htmlFor="" className="labelEdit">
                <span>Picture</span>
                <input defaultValue={user?.picture} onChange={(e) => setUser({ ...updatedUser, picture: e.target.value })} type="text" placeholder="change the profile picture"/>
            </label>
            <label htmlFor="" className="labelEdit">
                 <span>Experience</span>
                <textarea defaultValue={user?.experience} onChange={(e) => setUser({ ...updatedUser, experience: e.target.value })} name="" id="">

                </textarea>
               
            </label>
            <label htmlFor="" className="labelEdit">
                <span>Summary</span>
                <textarea defaultValue={user?.summary} onChange={(e) => setUser({ ...updatedUser, summary: e.target.value })} name="" id=""></textarea>
            </label>

            <label htmlFor="" className="labelEdit">
                <span>Education</span>
                <textarea defaultValue={user?.education} onChange={(e) => setUser({ ...updatedUser, education: e.target.value })} name="" id=""></textarea>
            </label>
            <label htmlFor="" className="labelEdit">
                <span>Technical skills <button onClick={addskill}>+</button> </span>
                {skills.map((skill,index)=>
                    <div key={index}>
                       
                        <input onChange={(e)=>handlechange(e,index)} type="text" defaultValue={skill} />
                        <button onClick={(e)=>removeskill(e,index)}>remove</button>
                    </div>
                )}
            </label>
             <label className="labelEdit">
                <span>Old Password</span>
              <input
                onChange={(e) => setUser({ ...updatedUser, oldpassword: e.target.value })}
                required=""
                placeholder="put the old password"
                type="text"
                className="input"
              />
              
            </label>
             <label className="labelEdit">
                <span>New Password</span>
              <input
                onChange={(e) => setUser({ ...updatedUser, NewPassword: e.target.value })}
                required=""
                placeholder="give me the new password"
                type="text"
                className="input"
              />
              
            </label>

            <button onClick={handleEdit} style={{marginTop:'50px',marginBottom:'50px'}}>update</button>




          </form>
        </section>
      </div>
    </div>
  );
};

export default EditProfilUser;
