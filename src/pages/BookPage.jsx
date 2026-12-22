import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUpRight, CheckCircle2, Clock, MapPin, Phone } from 'lucide-react'
import { SALON_INFO, SERVICES } from '../data/salonData'

export function BookPage() {
  const location = useLocation()
  const preselectedService = location.state?.service || ''

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: preselectedService,
    preferredTime: '',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!formData.phone.trim()) nextErrors.phone = 'Please provide a phone number to reach you.'
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setSubmitted(true)
  }

  const inputClass =
    'w-full min-h-[48px] px-4 rounded-xl bg-[#FAF8F5] border border-[#E4DDD4] text-sm text-[#1A1614] placeholder:text-[#8E8276] focus:border-[#9E7B56] focus:outline-none focus:ring-2 focus:ring-[#9E7B56]/20 transition-colors'

  return (
    <>
      <section className="bg-[#F2EDE6] border-b border-[#E4DDD4] py-16 lg:py-22">
        <div className="container-editorial">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow text-[#7B5C3B]">Book & Contact</p>
            <h1 className="text-[2.75rem] sm:text-[3.6rem] leading-[1.05] font-medium text-[#1A1614]">
              Reserve your time at BFDesigns.
            </h1>
            <p className="text-base leading-[1.7] text-[#625850] max-w-2xl">
              Send your preferred service and timing below, or call our Cary studio directly at{' '}
              <a
                href={SALON_INFO.phoneHref}
                className="font-semibold text-[#1A1614] whitespace-nowrap underline decoration-[#9E7B56] underline-offset-4 hover:text-[#7B5C3B]"
              >
                {SALON_INFO.phoneDisplay}
              </a>{' '}
              for immediate confirmation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF8F5] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Request Form */}
            <div className="lg:col-span-7 p-6 sm:p-9 rounded-3xl bg-[#FFFFFF] border border-[#E4DDD4]">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#F2EDE6] flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-[#7B5C3B]" aria-hidden="true" />
                  </div>
                  <h2 className="text-[2.1rem] leading-tight font-medium text-[#1A1614]">
                    Request received, {formData.name}.
                  </h2>
                  <p className="text-sm leading-[1.7] text-[#625850] max-w-md mx-auto">
                    Thank you for reaching out to BFDesigns. This online form captures your inquiry
                    locally — to lock in your exact slot and confirm current studio hours, please
                    call{' '}
                    <a
                      href={SALON_INFO.phoneHref}
                      className="font-semibold text-[#1A1614] underline decoration-[#9E7B56] underline-offset-4"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a href={SALON_INFO.phoneHref} className="btn-primary">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call Now to Confirm</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          service: '',
                          preferredTime: '',
                          notes: '',
                        })
                      }}
                      className="btn-secondary cursor-pointer"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="text-[1.9rem] leading-tight font-medium text-[#1A1614]">
                      Appointment Request
                    </h2>
                    <p className="text-sm text-[#625850]">
                      Fields marked with * are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1614] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={inputClass}
                        required
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#9E3A2F]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1614] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (919) 000-0000"
                        className={inputClass}
                        required
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#9E3A2F]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1614] mb-2"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#9E3A2F]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1614] mb-2"
                      >
                        Service Interest
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select a service...</option>
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="General Consultation">General Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTime"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1614] mb-2"
                    >
                      Preferred Day / Time Window
                    </label>
                    <input
                      id="preferredTime"
                      name="preferredTime"
                      type="text"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      placeholder="e.g., Weekday afternoon or Saturday morning"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1614] mb-2"
                    >
                      Hair Goals & Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Share hair length, recent color history, or inspiration details..."
                      className={`${inputClass} py-3 resize-y min-h-[116px]`}
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Send Appointment Request
                  </button>
                </form>
              )}
            </div>

            {/* Studio Details & Map */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="p-7 rounded-3xl bg-[#1A1614] text-[#FAF8F5] space-y-6">
                <h2 className="text-[1.8rem] leading-tight font-medium">Studio Details</h2>

                <div className="space-y-4 text-sm text-[#CFC6BC]">
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 hover:text-[#FAF8F5] transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#D4B895] shrink-0 mt-1" aria-hidden="true" />
                    <span className="leading-relaxed">
                      <span className="block font-semibold text-[#FAF8F5]">
                        {SALON_INFO.street}
                      </span>
                      {SALON_INFO.cityStateZip}
                      <br />
                      {SALON_INFO.country}
                    </span>
                  </a>

                  <a
                    href={SALON_INFO.phoneHref}
                    className="flex items-center gap-3.5 hover:text-[#FAF8F5] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#D4B895] shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-[#FAF8F5]">{SALON_INFO.phoneDisplay}</span>
                  </a>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#D4B895] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{SALON_INFO.availabilityNote}</span>
                  </div>
                </div>

                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light w-full"
                >
                  <span>Open Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="rounded-3xl overflow-hidden border border-[#E4DDD4] bg-[#F2EDE6] h-[300px]">
                <iframe
                  title="BFDesigns Hair Salon Map"
                  src={SALON_INFO.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
