'use client'

import { FaMoon , FaSun } from "react-icons/fa";
import { useState } from "react"

function ToggleBtn() {
    const [isLight , setIsLight] = useState(true)

    const toggleBtn = () => {
        setIsLight((prev) => !prev)
        document.documentElement.classList.toggle('dark')
    }
  return (
    <div className="fixed bottom-10 left-10">
        <button 
            onClick={toggleBtn}
            className="cursor-pointer border p-2 rounded-full"
        >
            {isLight ? <FaMoon size={17}/> : <FaSun size={17}/>}
        </button>
    </div>
  )
}

export default ToggleBtn