'use client'

import React from 'react'
import CardService from './CardService'
import services from "@/lib/service"

function Services() {
  return (
    <div className='w-full mx-auto flex flex-col gap-10 md:gap-15 p-8 md:p-16 lg:p-24 justify-center items-center'>
        <div className='w-full max-w-3xl px-4 flex flex-col gap-3 justify-center items-center text-center'>
            <h1 className='font-bold text-2xl'>HOSPITAL <span className='text-blue-600'>SERVICES</span></h1>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. It has survived not only five centuries.</p>
        </div>
        <div className='mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-15 w-full max-w-6xl px-4'>
            {services.map((service) => (
                <CardService key={service.id} id={service.id} title={service.title} description={service.description} icon={service.icon}/>
            ))}
        </div>
    </div>
  )
}

export default Services