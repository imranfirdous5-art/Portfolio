// import './App.css'

import { Route, Routes } from "react-router-dom"
import Home from "./Components/Home"
import About from "./Components/About"
import Nav from "./Components/Nav"
import Contact from "./Components/Contact"
import Projects from "./Components/Projects"
import Skills from "./Components/Skills"



function App() {
  

  return (
    <>

        <div className="bg-linear-to-r from-red-600  to-red-900 min-h-screen py-5">
          <Nav/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/About" element={<About/>}/>
            <Route path="/Skills" element={<Skills/>}/>
            <Route path="/Projects" element={<Projects/>}/>
            <Route path="/Contact" element={<Contact/>}/>
            
          </Routes>     
          {/* <About/>    */}
        </div>
      



    </>
  )
}

export default App
