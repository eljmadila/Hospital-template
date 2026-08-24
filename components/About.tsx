import React from 'react'

import { FaCheck } from "react-icons/fa";

function About() {
  return (
    <div className='flex flex-col justify-center items-center p-8 md:p-16 lg:p-24 gap-10 md:gap-15 border-b'>
        <div className='flex flex-col gap-5 justify-center items-center w-full max-w-2xl px-4'>
            <h1 className='flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center text-center sm:text-left'>
              <span className='bg-blue-600 text-white font-bold p-2 text-sm sm:text-base'>NUMBER ONE</span> 
              <span className='bg-teal-500 text-lg sm:text-2xl font-bold text-white px-2 py-2 sm:py-4'>HOSPITAL CARRYING AND SERVICES</span>
            </h1>
            <p className='text-lg text-center'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.
It has survived not only five centuries.</p>
        </div>

        <div className='mx-auto flex flex-col md:flex-row gap-10 px-4 w-full max-w-6xl'>
            <div className='w-full md:max-w-xl flex flex-col gap-5'>
                <h3 className='text-2xl font-bold'>What is Hospital ?</h3>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
                <div>
                    <button className='bg-teal-500 text-sm font-bold text-white px-2 py-4 rounded cursor-pointer hover:bg-blue-600 transition-colors duration-350'>
                        MORE ABOUT US
                    </button>
                </div>
            </div>

            <div className='flex flex-col gap-4'>
                <h3>WHY CHOOSE US</h3>
                <div className='flex flex-col gap-2'>
                    <p className='flex items-center gap-2'><FaCheck className='text-teal-500'/> We offer the most package of service in the industry.</p>
                    <p className='flex items-center gap-2'><FaCheck className='text-teal-500'/> High customer retention rate. Printing and type company.</p>
                    <p className='flex items-center gap-2'><FaCheck className='text-teal-500'/> Our service features are unmatched in the center.</p>
                    <p className='flex items-center gap-2'><FaCheck className='text-teal-500'/> Afordable pricing offers. Printing and typesetting house.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About