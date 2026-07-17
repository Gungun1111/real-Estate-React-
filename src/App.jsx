import React from 'react'
import Header from './components/Header';
import About from './pages/About';
import { Route, Routes } from 'react-router-dom';
import Projects from './pages/Projects';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import Signup from './pages/Signup';
 import { ToastContainer } from 'react-toastify';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
// import 'react-toastify/ReactToastify.css'

function App() {
  return (
    <div className='w-full overflow-hidden'>
      <Navbar/>
      <ToastContainer/>
      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="/home" element={<Header />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects/>} />
        <Route path="/testimonials" element={<Testimonials/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;