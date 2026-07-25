'use client'

import React from 'react'

function BoyIcon({ className }) {
  return (
    <svg viewBox="0 0 120 140" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Cap */}
      <path d="M30 40 Q60 8 90 40 L92 46 L28 46 Z" fill="#1e40af" />
      <ellipse cx="60" cy="46" rx="34" ry="4" fill="#1e3a8a" />
      <circle cx="60" cy="32" r="3" fill="#fbbf24" />
      {/* Face */}
      <ellipse cx="60" cy="62" rx="22" ry="22" fill="#fcd7b6" />
      {/* Ears */}
      <circle cx="38" cy="64" r="4" fill="#fcd7b6" />
      <circle cx="82" cy="64" r="4" fill="#fcd7b6" />
      {/* Eyes */}
      <circle cx="52" cy="60" r="2.4" fill="#0f172a" />
      <circle cx="68" cy="60" r="2.4" fill="#0f172a" />
      {/* Cheeks */}
      <circle cx="48" cy="70" r="2.5" fill="#fca5a5" opacity="0.6" />
      <circle cx="72" cy="70" r="2.5" fill="#fca5a5" opacity="0.6" />
      {/* Smile */}
      <path d="M53 72 Q60 78 67 72" stroke="#0f172a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Neck */}
      <rect x="54" y="82" width="12" height="8" fill="#fcd7b6" />
      {/* Shirt */}
      <path d="M30 128 Q30 96 50 90 L60 100 L70 90 Q90 96 90 128 Z" fill="#2563eb" />
      <path d="M50 90 L60 100 L70 90 L60 108 Z" fill="#1d4ed8" />
      {/* Buttons */}
      <circle cx="60" cy="114" r="1.6" fill="#fbbf24" />
      <circle cx="60" cy="122" r="1.6" fill="#fbbf24" />
    </svg>
  )
}

function GirlIcon({ className }) {
  return (
    <svg viewBox="0 0 120 140" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Hair back */}
      <path d="M30 68 Q26 34 60 24 Q94 34 90 68 L90 90 L30 90 Z" fill="#7c2d12" />
      {/* Bow */}
      <path d="M38 30 L50 26 L50 38 Z" fill="#ec4899" />
      <path d="M62 30 L50 26 L50 38 Z" fill="#ec4899" />
      <circle cx="50" cy="32" r="3" fill="#be185d" />
      {/* Face */}
      <ellipse cx="60" cy="62" rx="22" ry="22" fill="#fcd7b6" />
      {/* Bangs */}
      <path d="M40 46 Q60 38 80 46 Q78 56 60 54 Q42 56 40 46 Z" fill="#7c2d12" />
      {/* Ears */}
      <circle cx="38" cy="64" r="4" fill="#fcd7b6" />
      <circle cx="82" cy="64" r="4" fill="#fcd7b6" />
      {/* Eyes */}
      <circle cx="52" cy="62" r="2.4" fill="#0f172a" />
      <circle cx="68" cy="62" r="2.4" fill="#0f172a" />
      {/* Cheeks */}
      <circle cx="48" cy="72" r="2.6" fill="#f9a8d4" opacity="0.7" />
      <circle cx="72" cy="72" r="2.6" fill="#f9a8d4" opacity="0.7" />
      {/* Smile */}
      <path d="M53 74 Q60 80 67 74" stroke="#0f172a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Neck */}
      <rect x="54" y="82" width="12" height="8" fill="#fcd7b6" />
      {/* Dress */}
      <path d="M28 128 Q28 96 50 90 L60 102 L70 90 Q92 96 92 128 Z" fill="#ec4899" />
      <path d="M50 90 L60 102 L70 90 L60 112 Z" fill="#db2777" />
      {/* Dots on dress */}
      <circle cx="46" cy="116" r="1.5" fill="#fff" />
      <circle cx="58" cy="122" r="1.5" fill="#fff" />
      <circle cx="70" cy="116" r="1.5" fill="#fff" />
      <circle cx="64" cy="110" r="1.5" fill="#fff" />
      <circle cx="52" cy="110" r="1.5" fill="#fff" />
    </svg>
  )
}

export default function GenderSelector({ value, onChange }) {
  const options = [
    {
      key: 'laki-laki',
      label: 'Laki-laki',
      Icon: BoyIcon,
      selectedRing: 'ring-blue-500',
      selectedBg: 'bg-blue-50',
      selectedBorder: 'border-blue-400',
      hoverBorder: 'hover:border-blue-300',
    },
    {
      key: 'wanita',
      label: 'wanita',
      Icon: GirlIcon,
      selectedRing: 'ring-pink-500',
      selectedBg: 'bg-pink-50',
      selectedBorder: 'border-pink-400',
      hoverBorder: 'hover:border-pink-300',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((opt) => {
        const active = value === opt.key
        const { Icon } = opt
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChange(opt.key)}
            className={`group relative flex flex-col items-center gap-2 rounded-2xl border-2 bg-white p-4 transition-all ${
              active
                ? `${opt.selectedBorder} ${opt.selectedBg} ring-2 ${opt.selectedRing} ring-offset-2`
                : `border-[var(--border)] ${opt.hoverBorder}`
            }`}
            aria-pressed={active}
          >
            <Icon className="h-24 w-24" />
            <span className={`text-sm font-semibold ${active ? 'text-foreground' : 'text-[var(--muted)]'}`}>
              {opt.label}
            </span>
            {active && (
              <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                ✓
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
