'use client'

import Link from "next/link"
import { CiMail } from "react-icons/ci";
import { IoIosPhonePortrait } from "react-icons/io";

function top() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start text-white bg-blue-900 px-5 py-2 text-xs sm:text-sm">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-5 items-center">
            <a href="mailto:madilaelyamine@gmail.com" className="flex items-center gap-2 hover:text-teal-400 transition-colors">
                <CiMail className="text-teal-500" size={16}/> madilaelyamine@gmail.com
            </a>
            <a href="tel:+254759816437" className="flex items-center gap-2 hover:text-teal-400 transition-colors">
                <IoIosPhonePortrait className="text-teal-500" size={16}/> +254 759 816 437
            </a>
        </div>
    </div>
  )
}

export default top