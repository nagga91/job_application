import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/esm/Button';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {Link, useNavigate} from 'react-router-dom'
import { toast } from 'react-toastify';

const Header = () => {
  const navigate= useNavigate()
  const[role,setRole]=useState(null)
  const logout=async()=>{
    try {
      const response= await axios.get('http://localhost:5000/logout',{withCredentials:true})
      console.log(response)
      if (response.status==200) {
        localStorage.removeItem('role')
        toast.success(response.data.msg)
        navigate('/signin')
        window.location.reload()
      }
    } catch (error) {
      console.log(error)
      if (error) {
        toast.error(error.response.data.msg)
      }
    }
  }
  useEffect(()=>{
    setRole(localStorage.getItem('role'))
  },[])
  console.log("role",role)
  return (
    <div>
        <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">Job Platform</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto" style={{display:"flex",gap:"20px"}}>
            <Link to="/">Home</Link>
            {role?<Link to="/profile">Profil</Link>:null}
           {!role ?
           <>
           <Link to="/signup">Sign Up</Link>
            <Link to="/signin">Sign In</Link>
           </>:
           null
           }
           
           
          </Nav>
        </Navbar.Collapse>
        {role?<Button onClick={logout}>Logout</Button>:null}
      </Container>
    </Navbar>
    </div>
  )
}

export default Header