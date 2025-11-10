import React, { useState } from 'react'

export default function Logo() {
  const [useImage, setUseImage] = useState(true)

  return (
    <div className="logo-root" aria-hidden={false}>
      {useImage ? (
        <img
          className="logo-svg"
          src="/moneybag.png"
          alt="OPM logo"
          onError={() => setUseImage(false)}
        />
      ) : (
        <svg
          className="logo-svg"
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="OPM logo"
        >
          <defs>
            <linearGradient id="g1" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#ffd700" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Bag outline */}
          <path
            d="M20 22c0-6 4-10 12-10s12 4 12 10c0 2.5-.5 4.5-1.5 6c-1.6 2.5-4 4.5-6.5 6.5C33 37 30 39 28 41c-2-2-5-4-7-6c-2-2-3-4.5-3.5-7.5C17 25 20 23 20 22z"
            fill="url(#g1)"
            stroke="#000"
            strokeWidth="1"
            opacity="0.98"
          />

          {/* Bag tie */}
          <rect x="28" y="12" width="8" height="4" rx="1" fill="#000" opacity="0.9" />

          {/* Dollar sign */}
          <text
            x="50%"
            y="52%"
            textAnchor="middle"
            fontSize="22"
            fontFamily="Segoe UI, Roboto, Arial, sans-serif"
            fontWeight="700"
            fill="#000"
            dy="0.25em"
          >
            $
          </text>
        </svg>
      )}
    </div>
  )
}
