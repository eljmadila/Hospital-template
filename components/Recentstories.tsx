import React from 'react'

import CardImage from "@/components/CardStory"

function Recentstories() {
  return (
    <div className='w-full mx-auto flex flex-col gap-10 md:gap-15 p-8 md:p-16 lg:p-24 justify-center items-center'>
        <div className='w-full max-w-3xl px-4 flex flex-col gap-3 justify-center items-center text-center'>
            <h1 className='font-bold text-2xl'>RECENT <span className='text-blue-600'>STORIES</span></h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda voluptas magnam dolorum nulla doloremque, cum rerum ex quibusdam quas unde laudantium facilis asperiores architecto consectetur explicabo consequatur ipsam autem eos.</p>
        </div>
        <div className='w-full max-w-6xl px-4 flex flex-col lg:flex-row justify-center items-center gap-8 md:gap-5'>
          <CardImage title='Living Big in Tiny Houses' description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda voluptas magnam dolorum nulla doloremque, cum rerum ex quibusdam quas unde laudantium facilis asperiores architecto consectetur explicabo consequatur ipsam autem eos.'/>
          <CardImage title='Living Big in Tiny Houses' description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda voluptas magnam dolorum nulla doloremque, cum rerum ex quibusdam quas unde laudantium facilis asperiores architecto consectetur explicabo consequatur ipsam autem eos.'/>
          <CardImage title='Living Big in Tiny Houses' description='Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda voluptas magnam dolorum nulla doloremque, cum rerum ex quibusdam quas unde laudantium facilis asperiores architecto consectetur explicabo consequatur ipsam autem eos.'/>
        </div>
    </div>
  )
}

export default Recentstories