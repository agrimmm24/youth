import React from 'react'

const shapes = {
  smile: (size=32) => (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="smile avatar">
      <circle cx="32" cy="32" r="30" fill="#FFECB3" stroke="#111" />
      <circle cx="22" cy="26" r="4" fill="#111" />
      <circle cx="42" cy="26" r="4" fill="#111" />
      <path d="M20 40 Q32 50 44 40" stroke="#111" strokeWidth="4" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  spark: (size=32) => (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="spark avatar">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#C7D2FE" stroke="#111"/>
      <path d="M32 10 L38 28 L56 32 L38 36 L32 54 L26 36 L8 32 L26 28 Z" fill="#4338CA"/>
    </svg>
  )
}

export default function Avatar({ who='smile', size=28 }){
  const Icon = shapes[who] || shapes.smile
  return <div className="inline-flex" aria-hidden="true">{Icon(size)}</div>
}
