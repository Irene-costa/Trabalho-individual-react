import { useState } from 'react'
import './App.css'
import Home from './pages/Home/Home'
import Favoritos from './pages/Favoritos/Favoritos'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <nav style={{backgroundColor:'black',width:'100%', display:'flex', gap:'6px', padding:'1rem'}}>
          <a style={{color:'white'}} href='/'>Home</a>
           <a style={{color:'white'}} href='/favoritos'>Favoritos</a>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favoritos" element={<Favoritos />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
