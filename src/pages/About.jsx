import React from 'react'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
// import { assets } from './assets/assets'

function About() {
  const navigate = useNavigate();
  return (
    <div className=' p-20 flex flex-col items-center justify-center containe mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden'id='About'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2'>About <span className='underline underline-offset-4 decoration-1 under font-light'>Our Brand</span></h1>
      <p className='text-gray-500 max-w-80 text-center mb-8'>Passionate About Properties, Dedicated To Your Vision</p>
      <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
<img src={assets.brand_img} className='w-full sm:w-1/2 max-w-lg' alt="" />
<div className='flex flex-col items-center md:items-start mt-10 text-gray-600 '>
<div className='grid grid-cols-2 gap-6 md:gap w-full 2xl:pr-28'>
  <div>
    <p className='text-4xl font-medium text-gray-800'>10+</p>
    <p>Years of Excellence</p>
  </div>
  <div>
    <p className='text-4xl font-medium text-gray-800'>12+</p>
    <p>Project Completed</p>
  </div><div>
    <p className='text-4xl font-medium text-gray-800'>20+</p>
    <p>Mn. Sq. Ft. Delivered</p>
  </div><div>
    <p className='text-4xl font-medium text-gray-800'>25+</p>
    <p>Ongoing Projects</p>
  </div>
</div>
{/* paragraph */}
<p className='my-10 max-w-lg'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vero blanditiis ad officiis ipsa enim, voluptates possimus reiciendis esse pariatur odio fugit maxime officia a nostrum? Molestiae culpa minima omnis non quas odit id voluptates eos ?</p>
           {/* ✅ Buttons Container with Proper Spacing */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
{/* button for learn more */}
            <button className='bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-2 rounded'>
              Learn More
            </button>

          </div>

</div>
      </div>
    </div>
  )
}

export default About