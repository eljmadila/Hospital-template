'use client'
import React from 'react'
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"

const STEPS = ["Personal Info", "Appointment Details", "Confirm"]

const DEPARTMENTS = [
  "General Medicine",
  "Pediatrics",
  "Cardiology",
  "Dermatology",
  "Orthopedics",
  "Gynecology",
]

function BookConsultationPage() {

  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
  })

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => setStep((s) => Math.min(s + 1, STEPS.length - 1))
  const prevStep = () => setStep((s) => Math.max(s - 1, 0))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Consultation booked:", formData)
  }

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Book a Consultation</h1>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Schedule an appointment with one of our specialists in just a few steps.
        </p>
      </section>

      <div className="py-16 flex justify-center items-center px-4">
        <div className="bg-card p-8 rounded-xl shadow-md border border-border w-full max-w-2xl">
          <h2 className="text-2xl font-bold text-center text-primary mb-2">Schedule Your Visit</h2>
          <p className="text-muted-foreground text-center mb-8">Fill in your details below to book an appointment</p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col gap-8">
            {/* Progress indicator */}
            <div className="flex gap-2">
              {STEPS.map((label, i) => (
                <div
                  key={label}
                  className={`flex-1 h-2 rounded-full transition-colors duration-300 ${
                    i <= step ? "bg-blue-600" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>

            <h2 className="font-bold text-xl">{STEPS[step]}</h2>

            {step === 0 && (
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="firstName">First Name</FieldLabel>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone">Phone</FieldLabel>
                  <Input
                    id="phone"
                    placeholder="+254 700 000 000"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                </Field>
              </FieldGroup>
            )}

            {step === 1 && (
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="department">Department</FieldLabel>
                  <select
                    id="department"
                    value={formData.department}
                    onChange={(e) => updateField("department", e.target.value)}
                    className="border rounded-md p-2 text-sm bg-background"
                  >
                    <option value="">Select a department</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="date">Preferred Date</FieldLabel>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => updateField("date", e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="time">Preferred Time</FieldLabel>
                  <Input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => updateField("time", e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="reason">Reason for Visit</FieldLabel>
                  <Input
                    id="reason"
                    placeholder="Brief description of your symptoms or reason"
                    value={formData.reason}
                    onChange={(e) => updateField("reason", e.target.value)}
                  />
                </Field>
              </FieldGroup>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-3 text-sm bg-muted/50 rounded-lg p-5 border border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name</span>
                  <span className="font-medium">{formData.firstName} {formData.lastName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email</span>
                  <span className="font-medium">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone</span>
                  <span className="font-medium">{formData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Department</span>
                  <span className="font-medium">{formData.department || "—"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date & Time</span>
                  <span className="font-medium">{formData.date || "—"} {formData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reason</span>
                  <span className="font-medium">{formData.reason || "—"}</span>
                </div>
              </div>
            )}

            <div className="flex justify-between">
              {step > 0 && (
                <Button type="button" variant="outline" className='cursor-pointer' onClick={prevStep}>
                  Back
                </Button>
              )}

              {step < STEPS.length - 1 ? (
                <Button type="button" className="ml-auto bg-indigo-500 hover:bg-indigo-700 transition-colors duration-300 cursor-pointer" onClick={nextStep}>
                  Next
                </Button>
              ) : (
                <Button type="submit" className="ml-auto bg-green-600 hover:bg-green-700 transition-colors duration-300 cursor-pointer">
                  Confirm Booking
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BookConsultationPage