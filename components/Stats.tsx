'use client'

import stats from "@/lib/stats"

function Stats() {
  return (
    <div 
        style={{backgroundImage: `url('https://plus.unsplash.com/premium_photo-1764691282266-abc6602f9814?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`}}
        className='relative w-full py-20 md:py-32 bg-cover bg-center bg-no-repeat flex flex-col md:flex-row flex-wrap justify-center items-center gap-10 md:gap-20 my-10 md:my-20 px-6'
    >   
    <div className="absolute inset-0 bg-black/10"/>
        {stats.map(({ id, icon: Icon, num, title}) => (
            <div key={id} className="flex flex-col gap-4 justify-center items-center">
                <div>
                    <Icon size={60} className="bg-teal-500 rounded-full p-3"/>
                </div>
                <h2 className="text-teal-500 text-4xl font-bold">+{num}</h2>
                <h2 className="text-2xl">{title}</h2>
            </div>
        ))}
    </div>
  )
}

export default Stats