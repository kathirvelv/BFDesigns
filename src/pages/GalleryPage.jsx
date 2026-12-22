import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Expand, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/salonData'

const GALLERY_FILTERS = [
  { id: 'all', label: 'All Looks' },
  { id: 'color', label: 'Color & Dimension' },
  { id: 'cuts', label: 'Cuts & Styling' },
  { id: 'treatments', label: 'Care & Texture' },
  { id: 'events', label: 'Occasion Styling' },
  { id: 'studio', label: 'The Studio' },
]

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedItem, setSelectedItem] = useState(null)

  const items =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter)

  useEffect(() => {
    if (!selectedItem) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedItem(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedItem])

  return (
    <>
      <section className="bg-[#F2EDE6] border-b border-[#E4DDD4] py-16 lg:py-22">
        <div className="container-editorial">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow text-[#7B5C3B]">Lookbook & Inspiration</p>
            <h1 className="text-[2.75rem] sm:text-[3.6rem] leading-[1.05] font-medium text-[#1A1614]">
              Curated hair finishes & studio atmosphere.
            </h1>
            <p className="text-base leading-[1.7] text-[#625850] max-w-2xl">
              Browse editorial styling inspiration across dimensional color, tailored cutting,
              bridal updos, and serene salon details. Select any look to view it full-frame.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery"
            className="mt-10 flex flex-wrap items-center gap-2.5"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[42px] px-5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1A1614] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] text-[#625850] border border-[#E4DDD4] hover:border-[#9E7B56] hover:text-[#1A1614]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF8F5] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group text-left flex flex-col h-full rounded-3xl overflow-hidden bg-[#FFFFFF] border border-[#E4DDD4] transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(26,22,20,0.35)] cursor-pointer"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2EDE6] border-b border-[#E4DDD4]/70">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FAF8F5]/90 backdrop-blur-sm border border-[#E4DDD4] flex items-center justify-center text-[#1A1614] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="eyebrow text-[#7B5C3B]">{item.categoryLabel}</p>
                  <h2 className="mt-2 text-[1.55rem] leading-tight font-medium text-[#1A1614]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#625850] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-16 text-center space-y-5">
            <p className="text-sm text-[#625850]">
              Have a reference photo in mind? Bring it to your consultation at BFDesigns.
            </p>
            <Link to="/book" className="btn-primary">
              <span>Book Your Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#1A1614]/82 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#FAF8F5] border border-[#E4DDD4] shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF8F5]/95 border border-[#E4DDD4] flex items-center justify-center text-[#1A1614] hover:border-[#9E7B56] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 bg-[#F2EDE6] max-h-[65vh] md:max-h-[82vh] overflow-hidden">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-5 p-7 sm:p-8 flex flex-col justify-center space-y-5">
              <p className="eyebrow text-[#7B5C3B]">{selectedItem.categoryLabel}</p>
              <h2 className="text-[2rem] leading-tight font-medium text-[#1A1614]">
                {selectedItem.title}
              </h2>
              <p className="text-sm leading-[1.7] text-[#625850]">
                {selectedItem.caption}
              </p>
              <div className="pt-2">
                <Link
                  to="/book"
                  state={{ service: selectedItem.title }}
                  className="btn-primary w-full"
                  onClick={() => setSelectedItem(null)}
                >
                  <span>Request This Look</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
