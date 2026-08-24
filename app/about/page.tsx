import React from 'react'
import About from '@/components/About'
import Stats from '@/components/Stats'
import Partenairs from '@/components/Partenairs'

function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header */}
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Discover our commitment to providing world-class healthcare and compassionate medical services.
        </p>
      </section>

      {/* Main Content */}
      <div className="py-12 bg-zinc-50">
        <About />
      </div>
      
      {/* Additional Components */}
      <div className="py-12 bg-white">
        <Stats />
      </div>
      <div className="py-12 bg-zinc-50 flex justify-center">
        <Partenairs />
      </div>
    </div>
  )
}

export default AboutPage