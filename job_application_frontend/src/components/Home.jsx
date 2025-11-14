import React from "react";
import { useState } from "react";
import Card from "react-bootstrap/Card";
import axios from "axios";
import { useEffect } from "react";
import Accordion from "react-bootstrap/Accordion";
import Button from "react-bootstrap/esm/Button";
import { toast } from "react-toastify";

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [role,setRole]=useState(null)
  const getjobs = async () => {
    try {
      const response = await axios.get("http://localhost:5000/job/all");
      console.log(response);
      if (response.status == 200) {
        setJobs(response.data.jobs);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const apply=async(id)=>{
    try {
      const response= await axios.put('http://localhost:5000/job/apply/'+id,{},{withCredentials:true})
      console.log(response)
      if (response.status==200) {
        toast.success(response.data.msg)
      }
    } catch (error) {
      console.log(error)
      if(error){
        toast.error(error.response.data.msg)
      }
    }
  }

  useEffect(() => {
    getjobs();
    setRole(localStorage.getItem('role'))
  }, []);
  // 
  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "3%" }}>
        <h1>You can Apply for a job from here</h1>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          alignItems: "center",
          gap:'20px'
        }}
      >
        {jobs.map((job) => (
          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title> {job.title} </Card.Title>
              <Card.Subtitle className="mb-2 text-muted">
                {job.CompanyID.name}-{job.location}
              </Card.Subtitle>
              <Card.Text>
                {job.typeJob} <br />
                salary propsed: {job.salary}
              </Card.Text>
            </Card.Body>
            <Card.Footer style={{textAlign:"center"}}>
              <Accordion>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Show Requirments</Accordion.Header>
                  <Accordion.Body>
                    {job.requirments.map((el) => (
                      <div>
                        <span>{el}</span>
                      </div>
                    ))}
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>

              {role=='user'?<Button onClick={()=>apply(job._id)} style={{marginTop:"1%"}}>Apply</Button>:null}
            </Card.Footer>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Home;
