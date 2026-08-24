import React from 'react'
import Services from '@/components/Services'

function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Comprehensive medical services tailored to support your health and well-being.
        </p>
      </section>
      
      <div className="py-12 bg-white">
        <Services />
      </div>
    </div>
  )
}

export default ServicesPage