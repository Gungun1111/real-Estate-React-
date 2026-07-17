import React, { useState } from 'react'
import Navbar from './Navbar'
import Headerimg from '../assets/header_img.png'
import { Link } from 'react-router-dom'
import Contact from '../pages/Contact'
import { useNavigate } from 'react-router-dom'


function Header() {
    const navigate = useNavigate();
  
  return (
    <div className='min-h-screen bg-cover bg-center flex items-center w-full overflow-hidden'style={{backgroundImage:`url(${Headerimg})`}}id='Header'>
        <Navbar/>
        <div className='container text-center mx-auto py-4 px-6 md:px-20 lg:px-32 text-white'>
          <h2 className='text-5x1 sm:text-6xl md:text-[82px] inline-block'>Explore homes that fit your dreams</h2>
          {/* project and contactus */}
          <div className='space-x-6 mt-16'>
            
          <Link to={'#Projects'} className='border border-white px-8 py-3 rounded'>Projects</Link>
           <button onClick={() => navigate("/contact")} className='cursor-pointer border border-blue-600 bg-blue-400 text-white hover:bg-blue-600 active:bg-blue-800 hover:text-white transition px-8 py-2 rounded'>Contact Us</button>
          </div>
        </div>
    </div>
  )
}

export default Header