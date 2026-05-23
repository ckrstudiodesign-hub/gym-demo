import { useEffect, useRef, useState } from 'react'

export default function Counter({ to, decimals = 0, duration = 1.4, prefix = '', suffix = '', className = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef()
  useEffect(() => {
    let raf
    const start = performance.now()
    const ease = (t) => 1 - Math.pow(1 - t, 4)
    const tick = (now) => {
      const p = Math.min((now - start) / (duration * 1000), 1)
      setVal(to * ease(p))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, duration])
  const shown = val.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
  return (
    <span ref={ref} className={`tnum ${className}`}>
      {prefix}
      {shown}
      {suffix}
    </span>
  )
}
