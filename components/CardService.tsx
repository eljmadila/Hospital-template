import React from 'react'
import { IconType } from "react-icons"

interface Serviceprops {
    id: string
    title: string
    description: string
    icon: IconType
}

function CardService({ title, description, icon: Icon }: Serviceprops) {
  return (
    <div className='flex flex-col justify-center items-center gap-4 text-center'>
        <div className='flex flex-col justify-center items-center gap-3'>
            <div className='flex items-center justify-center border border-dashed border-blue-600 text-blue-600 rounded-full p-6'>
                <Icon size={32} />
            </div>
            <h3 className='text-xl font-bold'>{title}</h3>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
        <button className='text-sm font-bold text-blue-600 hover:underline transition-all duration-300 cursor-pointer'>
            READ MORE
        </button>
    </div>
  )
}

export default CardService