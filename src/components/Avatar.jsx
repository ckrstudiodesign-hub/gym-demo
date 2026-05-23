import { useState } from 'react'
import { initials, gradientFor } from '../lib/format'

export default function Avatar({ member, size = 48, ring, className = '' }) {
  const [err, setErr] = useState(false)
  const showImg = member.photo && !err
  return (
    <div
      className={`relative shrink-0 rounded-full overflow-hidden ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: ring ? `0 0 0 2px ${ring}, 0 0 14px -2px ${ring}` : undefined,
      }}
    >
      {showImg ? (
        <img
          src={member.photo}
          alt={member.name}
          onError={() => setErr(true)}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div
          className="w-full h-full grid place-items-center font-display font-semibold text-white"
          style={{ background: gradientFor(member.name), fontSize: size * 0.36 }}
        >
          {initials(member.name)}
        </div>
      )}
    </div>
  )
}
