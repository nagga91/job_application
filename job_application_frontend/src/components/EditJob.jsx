import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

const EditJob = ({job,getmyjobs}) => {
  const [show, SetShow] = useState(false);
  const [skills, setSkills] = useState(job.requirments || [""]);
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [type, setType] = useState("");

  const increment = (e) => {
    e.preventDefault();
    setSkills([...skills, ""]);
  };
  const handlechange = (e, i) => {
    let values = [...skills];
    values[i] = e.target.value;
    setSkills(values);
  };
  const handleEdit=async(e)=>{
    e.preventDefault()
    try {
        const response= await axios.put('http://localhost:5000/job/update/'+job._id,
            {title,location,salary,typeJob:type,requirments:skills},{withCredentials:true})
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
  return (
    <div>
      <button
        style={{
          marginRight: "0.5rem",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "0.4rem 0.8rem",
          cursor: "pointer",
        }}
        onClick={() => SetShow(true)}
      >
        Edit
      </button>
      <div
        style={{
          display: show ? "block" : "none",
          padding: "2%",
          overflowY: "auto",
          position: "fixed",
          top: "10%",
          left: "15%",
          width: "70%",
          height: "auto",
          background: "#FAEBD7",
        }}
      >
        <header style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>Edit job</h3>
          <button onClick={() => SetShow(false)}>X</button>
        </header>
        <hr />
        <form
          action=""
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <label htmlFor="">Title</label>
          <input
          defaultValue={job.title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="title of the job"
          />
          <label htmlFor="">Location</label>
          <input
          defaultValue={job.location}
            onChange={(e) => setLocation(e.target.value)}
            type="text"
            placeholder="location"
          />
          <label htmlFor="">Salary proposed</label>
          <input
          defaultValue={job.salary}
            onChange={(e) => setSalary(e.target.value)}
            type="text"
            placeholder="2000--3000"
          />
          <label htmlFor="">Type</label>
          <select defaultValue={job.typeJob} name="" id="" onChange={(e) => setType(e.target.value)}>
            <option value="Remote">Remote</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
          </select>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <label htmlFor="">Requirements</label>
            <button onClick={increment}>+</button>
          </div>
          <div>
            {skills.map((skill, index) => (
              <input
              defaultValue={skill}
                type="text"
                placeholder="skill..."
                key={index}
                onChange={(e) => handlechange(e, index)}
              />
            ))}
          </div>
          <button onClick={handleEdit}>Submit</button>
        </form>
      </div>
    </div>
  );
};

export default EditJob;
