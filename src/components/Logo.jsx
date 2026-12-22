import React from 'react'

/**
 * Bespoke BFDesigns geometric monogram emblem + serif wordmark.
 * Supports "dark" (espresso ink for light surfaces) and "light" (ivory ink for dark surfaces).
 */
export function Logo({ variant = 'dark', size = 'md', className = '' }) {
  const isLight = variant === 'light'
  const markBg = isLight ? '#FAF8F5' : '#1A1614'
  const ringStroke = isLight ? '#B8966E' : '#B8966E'
  const letterPrimary = isLight ? '#1A1614' : '#FAF8F5'
  const letterAccent = isLight ? '#7B5C3B' : '#D4B895'
  const textColor = isLight ? 'text-[#FAF8F5]' : 'text-[#1A1614]'
  const subColor = isLight ? 'text-[#D4B895]' : 'text-[#7B5C3B]'

  const dimensions =
    size === 'sm'
      ? { icon: 'w-9 h-9', word: 'text-[1.35rem]', sub: 'text-[0.58rem]' }
      : size === 'lg'
        ? { icon: 'w-12 h-12', word: 'text-[1.8rem]', sub: 'text-[0.65rem]' }
        : { icon: 'w-10 h-10', word: 'text-[1.5rem]', sub: 'text-[0.6rem]' }

  return (
    <span className={`inline-flex items-center gap-3 select-none shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dimensions.icon} shrink-0`}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill={markBg} />
        <rect
          x="5.5"
          y="5.5"
          width="53"
          height="53"
          rx="12.5"
          stroke={ringStroke}
          strokeWidth="1.25"
          strokeOpacity="0.8"
        />
        {/* B letterform */}
        <path
          d="M18.5 18H28.2C32.1 18 34.6 20 34.6 23.3C34.6 25.6 33.1 27.4 30.8 28.1C33.8 28.7 35.8 30.9 35.8 34C35.8 37.9 32.8 40.5 28.2 40.5H18.5V18Z"
          stroke={letterPrimary}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M22.8 28.1H29.1"
          stroke={letterPrimary}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* F letterform */}
        <path
          d="M39.5 18H48.5M39.5 18V40.5M39.5 28.1H46.5"
          stroke={letterAccent}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle studio diamond accent */}
        <path d="M32 45.8L34.2 48L32 50.2L29.8 48L32 45.8Z" fill={ringStroke} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.04em] ${dimensions.word} ${textColor}`}
          style={{ lineHeight: 0.98 }}
        >
          BFDesigns
        </span>
        <span
          className={`font-sans font-semibold uppercase tracking-[0.26em] mt-1 ${dimensions.sub} ${subColor}`}
          style={{ lineHeight: 1 }}
        >
          Hair Studio
        </span>
      </span>
    </span>
  )
}
