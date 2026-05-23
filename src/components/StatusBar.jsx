// iOS-style status bar. `dark` = dark text (on light screens).
export default function StatusBar({ dark = true }) {
  const c = dark ? '#1C1A17' : '#FCFAF5'
  return (
    <div
      className="absolute top-0 inset-x-0 z-50 flex items-center justify-between px-7 pt-3 text-[13px] font-semibold pointer-events-none select-none"
      style={{ color: c }}
    >
      <span className="tnum tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5">
        {/* signal */}
        <svg width="17" height="11" viewBox="0 0 17 11" fill={c}>
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        {/* wifi */}
        <svg width="16" height="11" viewBox="0 0 16 11" fill={c}>
          <path d="M8 2.2c2.5 0 4.8 1 6.5 2.6l-1.4 1.5A7 7 0 0 0 8 4.3 7 7 0 0 0 2.9 6.3L1.5 4.8A9.3 9.3 0 0 1 8 2.2Z" />
          <path d="M8 6c1.3 0 2.5.5 3.4 1.4L8 11 4.6 7.4A4.8 4.8 0 0 1 8 6Z" />
        </svg>
        {/* battery */}
        <svg width="26" height="12" viewBox="0 0 26 12">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3" fill="none" stroke={c} strokeOpacity="0.45" />
          <rect x="2" y="2" width="16" height="8" rx="1.6" fill={c} />
          <rect x="23" y="3.5" width="2" height="5" rx="1" fill={c} fillOpacity="0.5" />
        </svg>
      </div>
    </div>
  )
}
