'use client'

import { useState , useEffect } from "react"
import { FaArrowUp } from "react-icons/fa";

function Backtotop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
        if (window.scrollY > 350) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
        };

        window.addEventListener("scroll", toggleVisibility);

        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const backTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }

  return (
    <div className="fixed bottom-10 right-10">
        {isVisible && 
            <button 
                onClick={backTop}
                className="border bg-teal-600 hover:bg-teal-500 transition-colors duration-350 z-900 p-4 rounded-full cursor-pointer"
            >
                <FaArrowUp />
            </button>
        }
    </div>
  )
}

export default Backtotop