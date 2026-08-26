import React from 'react'
import ContactForm from '@/components/ContactForm'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Get in touch with our team for inquiries, appointments, or emergency assistance.
        </p>
      </section>

      <div className="container mx-auto py-16 px-6 grid md:grid-cols-2 gap-12 items-start">
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-6">We&apos;re Here to Help</h2>
            <p className="text-muted-foreground mb-8">
              Whether you have a medical inquiry, need to schedule an appointment, or have questions about our services, our dedicated staff is ready to assist you.
            </p>
          </div>
          
          <div className="flex items-center gap-4 p-6 bg-card rounded-lg shadow-sm border border-border">
             <div className="bg-teal-500 text-white p-4 rounded-full">
               <FaPhoneAlt size={24} />
             </div>
             <div>
               <h3 className="font-bold text-foreground">Emergency Call</h3>
               <p className="text-muted-foreground">+254 800 123 567</p>
             </div>
          </div>

          <div className="flex items-center gap-4 p-6 bg-card rounded-lg shadow-sm border border-border">
             <div className="bg-teal-500 text-white p-4 rounded-full">
               <FaEnvelope size={24} />
             </div>
             <div>
               <h3 className="font-bold text-foreground">Email Address</h3>
               <p className="text-muted-foreground">contact@hospital.com</p>
             </div>
          </div>
          
          <div className="flex items-center gap-4 p-6 bg-card rounded-lg shadow-sm border border-border">
             <div className="bg-teal-500 text-white p-4 rounded-full">
               <FaMapMarkerAlt size={24} />
             </div>
             <div>
               <h3 className="font-bold text-foreground">Location</h3>
               <p className="text-muted-foreground">123 Health Ave, Medical City</p>
             </div>
          </div>
        </div>
        
        <div className="flex bg-card rounded-xl shadow-lg border border-border">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}

export default ContactPage