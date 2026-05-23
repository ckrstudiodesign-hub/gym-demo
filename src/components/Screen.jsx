import { motion } from 'framer-motion'
import AmbientBackground from './AmbientBackground'
import StatusBar from './StatusBar'
import { Icon } from '../lib/icons'
import { Tap } from './ui'

export function Screen({ children, variant = 'cream', dust = true, className = '', padBottom = true }) {
  return (
    <div className="absolute inset-0">
      <AmbientBackground variant={variant} dust={dust} />
      <StatusBar dark={variant === 'cream'} />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`relative h-full overflow-y-auto no-scrollbar ${padBottom ? 'pb-28' : 'pb-6'} ${className}`}
      >
        {children}
      </motion.div>
    </div>
  )
}

// Top header with optional back + title + right action
export function Header({ title, subtitle, onBack, right, light = false, big }) {
  const tc = light ? 'text-ivory' : 'text-graphite'
  const sc = light ? 'text-ivory/60' : 'text-graphite/50'
  return (
    <div className="px-5 pt-14 pb-2 flex items-center gap-3">
      {onBack && (
        <Tap
          onClick={onBack}
          className={`grid place-items-center rounded-2xl glass ${light ? 'glass-dark' : ''}`}
          style={{ width: 40, height: 40, color: light ? '#FCFAF5' : '#1C1A17' }}
        >
          <Icon name="back" size={20} />
        </Tap>
      )}
      <div className="flex-1 min-w-0">
        {subtitle && <div className={`text-[11px] font-semibold uppercase tracking-widest ${sc}`}>{subtitle}</div>}
        <h1 className={`font-display font-semibold ${big ? 'text-[26px]' : 'text-[20px]'} ${tc} leading-tight truncate`}>
          {title}
        </h1>
      </div>
      {right}
    </div>
  )
}
