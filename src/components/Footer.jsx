import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, Star } from 'lucide-react'
import { Logo } from './Logo'
import { NAV_LINKS, SALON_INFO } from '../data/salonData'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1A1614] text-[#FAF8F5] border-t border-[#2E2723]">
      <div className="container-editorial py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex">
              <Logo variant="light" size="lg" />
            </Link>
            <p className="text-sm text-[#CFC6BC] leading-relaxed max-w-md">
              An independent hair salon in Cary, North Carolina dedicated to thoughtful
              consultations, precision cutting, dimensional color, and calm studio care near
              Morrisville.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#26201D] border border-[#3B322D] text-xs text-[#E8E0D6]">
              <Star className="w-3.5 h-3.5 fill-[#D4B895] text-[#D4B895]" aria-hidden="true" />
              <span className="font-medium">{SALON_INFO.ratingLabel}</span>
              <span className="text-[#8E8276]">•</span>
              <span className="text-[#CFC6BC]">{SALON_INFO.ownership}</span>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#D4B895]">
              Explore
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#CFC6BC] hover:text-[#FAF8F5] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact column */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#D4B895]">
              Visit & Connect
            </h3>
            <div className="space-y-4 text-sm text-[#CFC6BC]">
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-[#FAF8F5] transition-colors leading-relaxed"
              >
                <MapPin className="w-4 h-4 text-[#D4B895] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {SALON_INFO.street}
                  <br />
                  {SALON_INFO.cityStateZip}
                  <br />
                  {SALON_INFO.country}
                </span>
              </a>

              <a
                href={SALON_INFO.phoneHref}
                className="flex items-center gap-3 hover:text-[#FAF8F5] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4B895] shrink-0" aria-hidden="true" />
                <span>{SALON_INFO.phoneDisplay}</span>
              </a>

              <p className="text-xs text-[#A89C90] leading-relaxed pt-1">
                Please call ahead for current studio hours and appointment availability.
              </p>

              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4B895] hover:text-[#FAF8F5] transition-colors pt-1"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-[#2E2723] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A89C90]">
          <p>© {year} {SALON_INFO.name}. All rights reserved.</p>
          <p>
            {SALON_INFO.nearbyArea} · Hair Salon
          </p>
        </div>
      </div>
    </footer>
  )
}
