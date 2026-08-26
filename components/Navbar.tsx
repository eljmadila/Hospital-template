'use client'

import { useState } from "react"
import Link from "next/link"
import { HiMenu, HiX } from "react-icons/hi"
import { FaSearch } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Inscription", href: "/form" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <div className="relative z-50 flex justify-between items-center px-6 md:px-12 py-5 shadow-sm bg-white">
        <h1 className="font-bold text-2xl">Hospital</h1>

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
            <Link href={'/form'}>
                <button className="bg-blue-600 hover:bg-blue-800 transition-colors duration-300 text-white p-3 text-sm font-medium rounded-full cursor-pointer">
                    <FaSearch />
                </button>
            </Link>
        </nav>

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
                <Link href={'/form'}>
                    <button className="bg-blue-600 hover:bg-blue-800 transition-colors duration-300 text-white p-2 text-sm font-medium rounded-full cursor-pointer">
                        <FaSearch />
                    </button>
                </Link>
            </div>
        )}
    </div>
  )
}

export default Navbar