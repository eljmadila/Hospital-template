import React from 'react'
import ContactForm from '@/components/ContactForm'

function RegisterPage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Patient Registration</h1>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Join our hospital network to access personalized care and medical records.
        </p>
      </section>

      <div className="py-16 flex justify-center items-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200 w-full max-w-2xl">
          <h2 className="text-2xl font-bold text-center text-blue-900 mb-2">Create an Account</h2>
          <p className="text-slate-500 text-center mb-8">Fill in your details below to get started</p>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}

export default RegisterPage