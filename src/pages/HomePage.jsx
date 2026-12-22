import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MapPin, Phone, Star } from 'lucide-react'
import { GALLERY_ITEMS, PILLARS, SALON_INFO, SERVICES } from '../data/salonData'

export function HomePage() {
  const featuredServices = SERVICES.filter((s) => s.featured)
  const previewGallery = GALLERY_ITEMS.slice(0, 4)

  return (
    <>
      {/* Editorial Hero */}
      <section className="relative bg-[#FAF8F5] pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-x-clip">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-7 animate-fade-up">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F2EDE6] border border-[#E4DDD4]">
                <Star className="w-3.5 h-3.5 fill-[#9E7B56] text-[#9E7B56]" aria-hidden="true" />
                <span className="eyebrow text-[#7B5C3B]">
                  {SALON_INFO.ratingLabel} · Cary, NC Studio
                </span>
              </div>

              <h1 className="text-[2.85rem] sm:text-[3.75rem] lg:text-[4.4rem] leading-[1.03] tracking-[-0.015em] font-medium text-[#1A1614]">
                Effortless hair,{' '}
                <span className="italic font-normal text-[#7B5C3B]">thoughtfully</span>{' '}
                designed for you.
              </h1>

              <p className="text-[1.02rem] sm:text-[1.08rem] leading-[1.7] text-[#625850] max-w-[34rem]">
                Welcome to BFDesigns — an independent hair salon on NC-55 in Cary, minutes from
                Morrisville. Experience consultation-first cutting, luminous dimensional color,
                and calm one-on-one styling tailored to your everyday look.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link to="/book" className="btn-primary">
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link to="/services" className="btn-secondary">
                  <span>Explore Services</span>
                </Link>
              </div>

              {/* Studio Info Strip */}
              <div className="pt-6 mt-2 border-t border-[#E4DDD4] grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <span className="w-9 h-9 rounded-full bg-[#F2EDE6] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#7B5C3B]" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-snug">
                    <span className="block font-semibold text-[#1A1614] group-hover:text-[#7B5C3B] transition-colors">
                      {SALON_INFO.street}
                    </span>
                    <span className="block text-[#625850]">{SALON_INFO.cityStateZip}</span>
                  </span>
                </a>

                <a href={SALON_INFO.phoneHref} className="flex items-start gap-3 group">
                  <span className="w-9 h-9 rounded-full bg-[#F2EDE6] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4 text-[#7B5C3B]" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-snug">
                    <span className="block font-semibold text-[#1A1614] group-hover:text-[#7B5C3B] transition-colors">
                      {SALON_INFO.phoneDisplay}
                    </span>
                    <span className="block text-[#625850]">Call for hours & availability</span>
                  </span>
                </a>
              </div>
            </div>

            {/* Hero Image Composition */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-[2rem] overflow-hidden border border-[#E4DDD4] bg-[#F2EDE6] shadow-[0_30px_70px_-38px_rgba(26,22,20,0.45)] aspect-[4/3] lg:aspect-[5/4]">
                <img
                  src="/images/hero-salon.jpg"
                  alt="Warm sunlit interior of BFDesigns Hair Salon in Cary, North Carolina"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Floating Editorial Accent Card */}
              <div className="hidden sm:flex items-center gap-4 absolute -bottom-6 -left-6 bg-[#1A1614] text-[#FAF8F5] px-5 py-4 rounded-2xl shadow-xl border border-[#3B322D]">
                <div className="text-center pr-4 border-r border-[#3B322D]">
                  <p className="font-serif text-3xl leading-none text-[#D4B895]">5.0</p>
                  <p className="text-[0.62rem] uppercase tracking-[0.18em] text-[#CFC6BC] mt-1">
                    Rating
                  </p>
                </div>
                <div className="text-xs leading-relaxed">
                  <p className="font-semibold text-[#FAF8F5]">Independent Studio</p>
                  <p className="text-[#CFC6BC]">Cary · Morrisville, NC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Pillars */}
      <section className="bg-[#F2EDE6] border-y border-[#E4DDD4] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="space-y-3 max-w-xl">
              <p className="eyebrow text-[#7B5C3B]">The BFDesigns Approach</p>
              <h2 className="text-[2.2rem] sm:text-[2.8rem] leading-[1.08] font-medium text-[#1A1614]">
                Craftsmanship built around calm, personal care.
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1A1614] hover:text-[#7B5C3B] transition-colors shrink-0 pb-1 border-b border-[#9E7B56]"
            >
              <span>About the Studio</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="flex flex-col h-full p-7 lg:p-8 rounded-3xl bg-[#FAF8F5] border border-[#E4DDD4]"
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

      {/* Signature Services Preview */}
      <section className="bg-[#FAF8F5] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <p className="eyebrow text-[#7B5C3B]">Signature Menu</p>
              <h2 className="text-[2.2rem] sm:text-[2.8rem] leading-[1.08] font-medium text-[#1A1614]">
                Services tailored to texture, tone, and lifestyle.
              </h2>
            </div>
            <Link to="/services" className="btn-secondary shrink-0">
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col h-full rounded-3xl bg-[#FFFFFF] border border-[#E4DDD4] overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(26,22,20,0.35)]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F2EDE6] border-b border-[#E4DDD4]/70">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <p className="eyebrow text-[#7B5C3B]">{service.categoryLabel}</p>
                  <h3 className="mt-2.5 text-[1.45rem] leading-[1.15] font-medium text-[#1A1614]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#625850]">
                    {service.description}
                  </p>
                  <div className="mt-auto pt-5 border-t border-[#E4DDD4]/80 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1A1614]">{service.duration}</span>
                    <Link
                      to="/book"
                      state={{ service: service.title }}
                      className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-[#7B5C3B] hover:text-[#1A1614] transition-colors"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook Strip */}
      <section className="bg-[#1A1614] text-[#FAF8F5] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <p className="eyebrow text-[#D4B895]">Visual Lookbook</p>
              <h2 className="text-[2.2rem] sm:text-[2.8rem] leading-[1.08] font-medium text-[#FAF8F5]">
                Soft dimension, clean shapes, luminous finishes.
              </h2>
            </div>
            <Link to="/gallery" className="btn-outline-light shrink-0">
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
            {previewGallery.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#26201D] border border-[#3B322D] aspect-[3/4] block"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/85 via-[#1A1614]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[#D4B895] font-semibold">
                    {item.categoryLabel}
                  </p>
                  <p className="font-serif text-lg sm:text-xl text-[#FAF8F5] mt-1 leading-tight">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Map Section */}
      <section className="bg-[#FAF8F5] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6 p-7 sm:p-9 rounded-3xl bg-[#F2EDE6] border border-[#E4DDD4]">
              <p className="eyebrow text-[#7B5C3B]">Visit BFDesigns</p>
              <h2 className="text-[2.2rem] sm:text-[2.6rem] leading-[1.08] font-medium text-[#1A1614]">
                Conveniently located in Cary, near Morrisville.
              </h2>
              <p className="text-sm sm:text-[0.95rem] leading-[1.7] text-[#625850]">
                Find us along NC-55 in Suite 210. Call ahead to confirm current hours, custom
                pricing, or to schedule your consultation directly with our studio.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#7B5C3B] shrink-0 mt-1" aria-hidden="true" />
                  <p className="text-sm text-[#1A1614] leading-relaxed">
                    <span className="font-semibold">{SALON_INFO.street}</span>
                    <br />
                    {SALON_INFO.cityStateZip}, {SALON_INFO.country}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#7B5C3B] shrink-0" aria-hidden="true" />
                  <a
                    href={SALON_INFO.phoneHref}
                    className="text-sm font-semibold text-[#1A1614] hover:text-[#7B5C3B] transition-colors"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a href={SALON_INFO.phoneHref} className="btn-secondary">
                  <span>Call Studio</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[360px] rounded-3xl overflow-hidden border border-[#E4DDD4] bg-[#F2EDE6]">
              <iframe
                title="BFDesigns Hair Salon Location on Google Maps"
                src={SALON_INFO.mapsEmbedUrl}
                className="w-full h-full min-h-[360px] border-0 grayscale-[20%] contrast-[1.03]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
