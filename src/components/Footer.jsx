import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='px-4 md:px-20 p-5 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footer'>
      {/* first div */}
        <div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
        {/* logo */}
        <div className='w-full md:w-1/3 mb-8 md:mb-0'>
          <img src={assets.logo_dark} alt="" />
          <p className='text-gray-400 mt-4'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorem vitae sint consequuntur, animi minus corrupti quis! Delectus voluptatum quidem molestias?</p>
        </div>
        {/* menu items */}
        <div className='w-full md:w-1/5 mb-8 md:mb-0'>
          <h3 className='text-white text-lg font-semiboldbold mb-4'>Company</h3>
          <ul className='flex flex-col gap-2 text-gray-400'>
            <Link to={'Home'} className='hover:text-white'>Home</Link>
            <Link to={'About'} className='hover:text-white'>About </Link>
            <Link to={'Contact'} className='hover:text-white'>Contact</Link>
            <Link to={'#'} className='hover:text-white'>Privacy policy</Link>
          </ul>
        </div>
        <div className='w-full md:w-1/3'>
           <h3 className='text-white text-lg font-semiboldbold mb-4'>Subscribe to our newsletter</h3>
           <p className='text-gray-400 mb-4 max-w-80'>The latest news, articles, and resources, sent to your inbox weekly.</p>
           {/* for input */}
           <div className='flex gap-2'>
            <input type="email" placeholder='Enter your email' className='p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outLine-none w-full md:w-auto ' />
            {/* subscribe button */}
            <button className='py-2 px-4 rounded bg-blue-500 text-white'>Subscribe</button>
           </div>
        </div>
        </div>
{/* next div(2nd part of footer) */}
      <div className='border-t border-gray-700 py-4 mt-10 text-center text-gray-500'>Copyright 2026 © GreatLearning. All Right Reserved.</div>
    </div>
  )
}

export default Footer