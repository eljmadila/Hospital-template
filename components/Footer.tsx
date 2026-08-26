import React from 'react'
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link"

function Footer() {
  return (
    <footer className='flex flex-col overflow-x-hidden'>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6 py-16 md:px-16 bg-neutral-900 w-full">
            <div className="flex flex-col gap-5 w-full">
                <h1 className='font-bold text-2xl text-white'>Hospital</h1>
                <p className="text-gray-400 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia impedit id deleniti similique possimus, amet est excepturi iste natus, rerum tempora facere aut nemo illo!
                </p>
                <div className='flex gap-4 text-white'>
                    <a href="#" className="hover:text-blue-600 transition-colors duration-300"><FaFacebookF /></a>
                    <a href="#" className="hover:text-blue-600 transition-colors duration-300"><FaXTwitter /></a>
                    <a href="#" className="hover:text-blue-600 transition-colors duration-300"><FaInstagram /></a>
                    <a href="#" className="hover:text-blue-600 transition-colors duration-300"><FaPinterest /></a>
                    <a href="#" className="hover:text-blue-600 transition-colors duration-300"><FaLinkedinIn /></a>
                </div>
            </div>

            <div className='flex flex-col gap-4'>
                <h1 className='font-bold text-lg text-white'>COMPANY</h1>
                <div className='flex flex-col gap-3 pl-4 border-l border-gray-700'>
                    <Link href={'/'} className='text-gray-400 text-sm hover:text-blue-600 transition-colors duration-300'>About Us</Link>
                    <Link href={'/'} className='text-gray-400 text-sm hover:text-blue-600 transition-colors duration-300'>Our Services</Link>
                    <Link href={'/'} className='text-gray-400 text-sm hover:text-blue-600 transition-colors duration-300'>Blog</Link>
                    <Link href={'/'} className='text-gray-400 text-sm hover:text-blue-600 transition-colors duration-300'>Contact</Link>
                </div>
            </div>

            <div className='flex flex-col gap-4'>
                <h1 className='font-bold text-lg text-white'>USEFUL LINKS</h1>
                <div className='flex flex-col gap-3 pl-4 border-l border-gray-700'>
                    <Link href={'/'} className='text-gray-400 text-sm hover:text-blue-600 transition-colors duration-300'>Help &amp; Support</Link>
                    <Link href={'/'} className='text-gray-400 text-sm hover:text-blue-600 transition-colors duration-300'>Inscriptions</Link>
                    <Link href={'/'} className='text-gray-400 text-sm hover:text-blue-600 transition-colors duration-300'>Online Store</Link>
                    <Link href={'/'} className='text-gray-400 text-sm hover:text-blue-600 transition-colors duration-300'>Terms &amp; Conditions</Link>
                </div>
            </div>

            <div className='flex flex-col gap-4 w-full'>
                <h1 className='font-bold text-lg text-white'>SUBSCRIBE TO NEWSLETTER</h1>
                <p className="text-gray-400 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis mollitia distinctio, quod quo repellendus hic.
                </p>
                <form className="flex">
                    <input
                        type="email"
                        placeholder='Email address...'
                        className='flex-1 w-[170px] px-3 py-2 text-sm text-white placeholder-gray-400 outline-none bg-neutral-800 rounded-l-md border border-gray-700'
                    />
                    <button className='bg-blue-700 hover:bg-blue-600 transition-colors duration-300 px-5 py-2 text-sm font-medium text-white rounded-r-md cursor-pointer'>
                        SUBSCRIBE
                    </button>
                </form>
            </div>
        </div>

        <div className='flex justify-center p-5 text-white text-sm bg-blue-900'>
            <p>© 2026 Hospital powered by Elyamine Madila</p>
        </div>
    </footer>
  )
}

export default Footer