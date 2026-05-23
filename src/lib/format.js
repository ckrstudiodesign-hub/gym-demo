export const fmtNum = (n) => n.toLocaleString('en-US')

export const fmtAED = (n) =>
  'AED ' + n.toLocaleString('en-US', { maximumFractionDigits: 0 })

export function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

// Deterministic warm gradient from a string seed (for avatar fallback)
export function gradientFor(seed) {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 360
  const a = h
  const b = (h + 38) % 360
  return `linear-gradient(135deg, hsl(${a} 70% 62%), hsl(${b} 78% 52%))`
}

export const statusMeta = {
  active: { label: 'Active', color: '#34D29A', glow: 'rgba(52,210,154,0.35)' },
  expiring: { label: 'Expiring', color: '#FFB23E', glow: 'rgba(255,178,62,0.4)' },
  expired: { label: 'Expired', color: '#FF6B6B', glow: 'rgba(255,107,107,0.4)' },
  inactive: { label: 'Inactive', color: '#9AA0A6', glow: 'rgba(154,160,166,0.3)' },
}
