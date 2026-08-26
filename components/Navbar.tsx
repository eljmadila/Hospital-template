'use client'

import { useState } from "react"
import Link from "next/link"
import { HiMenu, HiX } from "react-icons/hi"
import { FaSearch, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearch, setIsSearch] = useState(false)

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Consultation", href: "/form" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <div className="relative z-50 flex justify-between items-center px-6 md:px-12 py-5 shadow-sm bg-white">
        <h1 className="font-bold text-2xl dark:text-white">Hospital</h1>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex gap-6">
                {links.map((link) => (
                    <li
                        key={link.label}
                        className="font-semibold text-sm text-gray-800 hover:text-blue-600 transition-colors duration-300"
                    >
                        <Link href={link.href}>{link.label}</Link>
                    </li>
                ))}
            </ul>

            <button 
                onClick={() => setIsSearch((prev) => !prev)}
                className="bg-blue-600 hover:bg-blue-800 transition-colors duration-300 ease text-white p-3 text-sm font-medium rounded-full cursor-pointer">
                <FaSearch />
            </button>
        </nav>

        {/* Search dropdown — toujours monté, transition via classes conditionnelles */}
        <div
            className={`absolute w-full h-50 top-0 left-0 bg-white dark:bg-black shadow-md flex items-center justify-center transition-all duration-300 ease-in-out ${
                isSearch
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-4 pointer-events-none'
            }`}
        >
            <button
                onClick={() => setIsSearch((prev) => !prev)}
                className="absolute top-5 right-5 bg-blue-600 hover:bg-blue-800 transition-colors duration-300 text-white p-3 text-sm font-medium rounded-full cursor-pointer"
            >
                <FaTimes />
            </button>
            
            <form className="flex gap-1 border border-b-2 border-b-indigo-300 p-3">
                <input 
                    type="text"
                    placeholder="Search here..."
                    className="outline-none"
                />
                <button className="text-indigo-300 hover:text-indigo-500 transition-all duration-300 cursor-pointer">
                    SEARCH
                </button>
            </form>
        </div>

        {/* Mobile menu button */}
        <button
            className="lg:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
        >
            {isOpen ? <HiX /> : <HiMenu />}
        </button>

        {/* Mobile dropdown */}
        {isOpen && (
            <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center gap-4 py-6 lg:hidden z-50">
                {links.map((link) => (
                    <Link
                        key={link.label}
                        href={link.href}
                        className="font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-300"
                        onClick={() => setIsOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
                <div className="relative flex justify-center gap-2">
                    <input type="text" placeholder="Search here..." className="border rounded-lg text-[15px] p-1" />
                    <button className="absolute text-blue-500 p-2 right-0 text-sm font-medium rounded-full cursor-pointer">
                        <FaSearch size={15}/>
                    </button>
                </div>
            </div>
        )}
    </div>
  )
}

export default Navbar