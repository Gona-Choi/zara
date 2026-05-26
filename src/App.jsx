import { useEffect, useState } from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router";
import Login from './Page/Login';
import ProductAll from './Page/ProductAll';
import ProductDetail from './Page/ProductDetail';
import Navbar from './component/Navbar';
import PrivateRoute from './route/PrivateRoute';

function App() {
  
  const [authenticate,setAuthenticate] = useState(false)

  useEffect(()=>{
    console.log("a",authenticate)
  },[authenticate])
  return (
    <div>
      
      <Navbar authenticate={authenticate} setAuthenticate={setAuthenticate}/>
      
      
     <Routes>
        <Route path="/" element={<ProductAll />} />
        <Route path="/login" element={<Login setAuthenticate={setAuthenticate}/>} /> 
        <Route path="/product/:id" element={<PrivateRoute authenticate={authenticate}/>} /> 
      </Routes>
    </div>
  )
}

export default App
