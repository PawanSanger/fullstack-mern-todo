import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import "./style/App.css"
import NavBar from "./components/NavBar";
import { Routes,Route } from 'react-router-dom'
import Addtask from './components/AddBar'
import List from './components/List'
import UpdateTask from './components/UpdateTask'
function App() {
  return (
   <>
   <NavBar/>
   <Routes>
    <Route path="/" element={<List/>} />
    <Route path="/add" element={<Addtask/>} />
    <Route path="/update/:id" element={<UpdateTask/>} />
   </Routes>
   </>
  )
}

export default App
