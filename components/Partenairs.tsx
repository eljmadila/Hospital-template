import React from 'react'

import partenairs from "@/lib/partenairs"

function Partenairs() {
  return (
    <div 
      className="overflow-hidden w-full py-10 bg-white"
    >
      <div className='flex gap-20 animate-marquee w-max'>
        {[...partenairs, ...partenairs].map((partenair, index) => (
          <img key={`${partenair.id}-${index}`} src={partenair.image} alt="img" />
        ))}
      </div>
    </div>
  )
}

export default Partenairs