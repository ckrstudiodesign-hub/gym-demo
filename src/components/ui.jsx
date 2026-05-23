import { motion } from 'framer-motion'
import { statusMeta } from '../lib/format'
import { Icon } from '../lib/icons'

// Tactile, spring-loaded button. Glows on press.
export function Tap({ children, className = '', onClick, as = 'button', ...rest }) {
  const Comp = motion[as] || motion.button
  return (
    <Comp
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 520, damping: 24 }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  )
}

// Primary glowing CTA
export function GlowButton({ children, icon, onClick, className = '', tone = 'warm' }) {
  const grad =
    tone === 'ai'
      ? 'linear-gradient(100deg,#46C8FF,#B98CFF)'
      : tone === 'whatsapp'
        ? 'linear-gradient(100deg,#25D366,#12a350)'
        : 'linear-gradient(100deg,#FF7A1A,#FFB23E)'
  const shadow =
    tone === 'ai'
      ? '0 14px 40px -12px rgba(120,160,255,0.65)'
      : tone === 'whatsapp'
        ? '0 14px 40px -12px rgba(37,211,102,0.6)'
        : '0 14px 40px -12px rgba(255,138,40,0.6)'
  return (
    <Tap
      onClick={onClick}
      className={`relative flex items-center justify-center gap-2 rounded-2xl px-5 py-4 font-semibold text-white overflow-hidden ${className}`}
      style={{ background: grad, boxShadow: shadow }}
    >
      <span className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'linear-gradient(100deg,rgba(255,255,255,.25),transparent)' }} />
      {icon && <Icon name={icon} size={19} />}
      <span className="relative">{children}</span>
    </Tap>
  )
}

export function StatusDot({ status, withLabel = false }) {
  const m = statusMeta[status]
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="relative grid place-items-center" style={{ width: 8, height: 8 }}>
        <span className="absolute inset-0 rounded-full" style={{ background: m.color }} />
        {status === 'active' && (
          <span className="absolute inset-0 rounded-full animate-ping" style={{ background: m.color, opacity: 0.5 }} />
        )}
      </span>
      {withLabel && (
        <span className="text-[11px] font-semibold tracking-wide" style={{ color: m.color }}>
          {m.label}
        </span>
      )}
    </span>
  )
}

export function Pill({ children, color = '#1C1A17', bg = 'rgba(28,26,23,0.06)', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${className}`}
      style={{ color, background: bg }}
    >
      {children}
    </span>
  )
}

// Section header inside screens
export function SectionTitle({ children, action, onAction }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="font-display text-[15px] font-semibold text-graphite">{children}</h3>
      {action && (
        <Tap onClick={onAction} className="text-[12px] font-semibold text-orange flex items-center gap-0.5">
          {action} <Icon name="chevron" size={13} />
        </Tap>
      )}
    </div>
  )
}
