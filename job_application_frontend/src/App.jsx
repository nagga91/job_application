import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import SignUp from './components/SignUp'
import SignIn from './components/SignIn'
import ProfileCompany from './components/ProfileCompany'
import 'bootstrap/dist/css/bootstrap.min.css';
import ProfileUser from './components/ProfileUser'
import { ToastContainer } from 'react-toastify';
import ShowProfil from './components/ShowProfil'

function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/signin' element={<SignIn/>}/>
        <Route path='/profile' element={ 
          localStorage.getItem('role') =='company'?
          <ProfileCompany/> :
          <ProfileUser/>
          }/>
          <Route path='/showprofil/:id' element={<ShowProfil/>}/>
      </Routes>
      <ToastContainer position='top-right'/>
    </>
  )
}

export default App
