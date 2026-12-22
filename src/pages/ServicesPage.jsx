import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Phone, Sparkles } from 'lucide-react'
import { SALON_INFO, SERVICE_CATEGORIES, SERVICES } from '../data/salonData'

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory)

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#F2EDE6] border-b border-[#E4DDD4] py-16 lg:py-22">
        <div className="container-editorial">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow text-[#7B5C3B]">Service Menu</p>
            <h1 className="text-[2.75rem] sm:text-[3.6rem] leading-[1.05] font-medium text-[#1A1614]">
              Personalized cutting, color, and restorative hair care.
            </h1>
            <p className="text-base leading-[1.7] text-[#625850] max-w-2xl">
              Every service begins with a tailored consultation. Because hair length, texture, and
              color history vary for each guest, transparent custom pricing is confirmed by phone
              or in-chair before we begin.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="mt-10 flex flex-wrap items-center gap-2.5"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[42px] px-5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A1614] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] text-[#625850] border border-[#E4DDD4] hover:border-[#9E7B56] hover:text-[#1A1614]'
                  }`}
                >
                  {category.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-[#FAF8F5] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {filtered.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col h-full rounded-3xl bg-[#FFFFFF] border border-[#E4DDD4] overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(26,22,20,0.3)]"
              >
                <div className="aspect-[16/11] w-full overflow-hidden bg-[#F2EDE6] border-b border-[#E4DDD4]/70">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow text-[#7B5C3B]">{service.categoryLabel}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#625850]">
                      <Clock className="w-3.5 h-3.5 text-[#9E7B56]" aria-hidden="true" />
                      {service.duration}
                    </span>
                  </div>

                  <h2 className="mt-3 text-[1.6rem] leading-[1.15] font-medium text-[#1A1614]">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-[1.7] text-[#625850]">
                    {service.description}
                  </p>

                  <div className="mt-auto pt-5 border-t border-[#E4DDD4] flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1614]">
                      {service.pricing}
                    </span>
                    <Link
                      to="/book"
                      state={{ service: service.title }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#7B5C3B] hover:text-[#1A1614] transition-colors whitespace-nowrap"
                    >
                      <span>Request</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Consultation Notice Banner */}
          <div className="mt-16 rounded-3xl bg-[#1A1614] text-[#FAF8F5] p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#D4B895]">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span className="eyebrow">Complimentary Quote Guidance</span>
              </div>
              <h2 className="text-[1.95rem] sm:text-[2.4rem] leading-tight font-medium">
                Unsure which service fits your hair goals?
              </h2>
              <p className="text-sm text-[#CFC6BC] leading-relaxed">
                Call our Cary studio at {SALON_INFO.phoneDisplay} or send a quick request with your
                hair goals and we will recommend the right appointment time and custom estimate.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link to="/book" className="btn-light">
                <span>Request Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a href={SALON_INFO.phoneHref} className="btn-outline-light">
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Studio</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
