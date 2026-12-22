import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin, Phone, Star } from 'lucide-react'
import { FAQS, PILLARS, SALON_INFO } from '../data/salonData'

export function AboutPage() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      {/* Header */}
      <section className="bg-[#F2EDE6] border-b border-[#E4DDD4] py-16 lg:py-22">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="eyebrow text-[#7B5C3B]">About BFDesigns</p>
              <h1 className="text-[2.75rem] sm:text-[3.5rem] leading-[1.06] font-medium text-[#1A1614]">
                An independent hair studio shaped by calm detail.
              </h1>
              <p className="text-base leading-[1.75] text-[#625850]">
                Situated at 2739 NC-55 Ste 210 in Cary, North Carolina, BFDesigns serves guests
                across Cary and neighboring Morrisville with thoughtful, individualized hair care.
                Rather than a rushed high-volume floor, our studio focuses on attentive
                consultations, clean shaping, and finishes that hold their effortless polish week
                after week.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/book" className="btn-primary">
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>View on Maps</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] overflow-hidden border border-[#E4DDD4] bg-[#FAF8F5] aspect-[4/3] shadow-[0_28px_60px_-36px_rgba(26,22,20,0.4)]">
                <img
                  src="/images/studio-detail.jpg"
                  alt="Calm wash basin and restorative hair treatment ritual at BFDesigns"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="bg-[#FAF8F5] py-14 border-b border-[#E4DDD4]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 text-center">
            <div className="p-6 rounded-3xl bg-[#F2EDE6]/70 border border-[#E4DDD4]">
              <div className="inline-flex items-center justify-center gap-1.5 text-[#7B5C3B]">
                <Star className="w-4 h-4 fill-[#9E7B56] text-[#9E7B56]" aria-hidden="true" />
                <span className="font-serif text-[2.2rem] leading-none text-[#1A1614]">5.0</span>
              </div>
              <p className="mt-2 eyebrow text-[#625850]">Listed Rating</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#F2EDE6]/70 border border-[#E4DDD4]">
              <p className="font-serif text-[2.2rem] leading-none text-[#1A1614]">Independent</p>
              <p className="mt-2 eyebrow text-[#625850]">Locally Owned Salon</p>
            </div>

            <div className="p-6 rounded-3xl bg-[#F2EDE6]/70 border border-[#E4DDD4]">
              <p className="font-serif text-[2.2rem] leading-none text-[#1A1614]">NC-55 Suite</p>
              <p className="mt-2 eyebrow text-[#625850]">Cary & Morrisville</p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Grid */}
      <section className="bg-[#FAF8F5] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="max-w-xl mb-12 space-y-3">
            <p className="eyebrow text-[#7B5C3B]">Our Standards</p>
            <h2 className="text-[2.2rem] sm:text-[2.7rem] leading-[1.08] font-medium text-[#1A1614]">
              What you can expect at every visit.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="flex flex-col h-full p-7 lg:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E4DDD4]"
              >
                <span className="font-serif text-[2rem] leading-none text-[#9E7B56]">
                  {pillar.number}
                </span>
                <h3 className="mt-5 text-[1.6rem] leading-tight font-medium text-[#1A1614]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#625850]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-[#F2EDE6] border-t border-[#E4DDD4] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="eyebrow text-[#7B5C3B]">Common Questions</p>
              <h2 className="text-[2.2rem] sm:text-[2.6rem] leading-[1.08] font-medium text-[#1A1614]">
                Everything to know before your first visit.
              </h2>
              <p className="text-sm leading-[1.7] text-[#625850]">
                Have a specific question about color history, styling, or scheduling? Give us a
                call directly.
              </p>
              <div className="pt-2 space-y-2.5 text-sm text-[#1A1614]">
                <a
                  href={SALON_INFO.phoneHref}
                  className="flex items-center gap-2.5 font-semibold hover:text-[#7B5C3B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#7B5C3B]" aria-hidden="true" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#625850] hover:text-[#1A1614] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#7B5C3B]" aria-hidden="true" />
                  <span>{SALON_INFO.fullAddress}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl bg-[#FAF8F5] border border-[#E4DDD4] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-[1.3rem] leading-snug font-medium text-[#1A1614]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#7B5C3B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-[1.7] text-[#625850] border-t border-[#E4DDD4]/70 pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
