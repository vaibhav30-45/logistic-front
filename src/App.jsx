import { useState } from 'react'
import './App.css'
import Navbar from './Navbar'
import Home from './Home'
import AboutCompany from './AboutCompany'
import Services from './Services'
import Fleet from './Fleet'
import Contact from './Contact'
import AuthForm from './AuthForm'
import Footer from './Footer'
import NotFound from './NotFound'
import { Route, Routes } from 'react-router-dom'
import BookTransport from './BookTransport'

function App() {

  return (
    <div className='main-containter'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about'element={<AboutCompany/>} />
        <Route path='/services' element={<Services/>} />
        <Route path='/fleet' element={<Fleet/>} />
       <Route path="/book-transport/:vehicleId" element={<BookTransport />} />


        <Route path='/contact' element={<Contact/>} />
        <Route path='/login' element={<AuthForm/>} />
        <Route path='*' element={<NotFound/>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
