// Lightweight stroke icon set — premium, consistent, currentColor driven.
const P = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const paths = {
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" {...P} />
      <path d="M3.5 19c.6-3.2 3-5 5.5-5s4.9 1.8 5.5 5" {...P} />
      <path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 19c-.3-2-1.2-3.6-2.5-4.6" {...P} />
    </>
  ),
  pulse: (
    <path d="M3 12h3.2l2-6 3.6 12 2.4-8 1.6 2H21" {...P} />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.2" {...P} />
      <path d="M12 7.5V12l3 2" {...P} />
    </>
  ),
  coin: (
    <>
      <ellipse cx="12" cy="6.5" rx="7" ry="2.8" {...P} />
      <path d="M5 6.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11" {...P} />
      <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" {...P} />
    </>
  ),
  ai: (
    <>
      <path d="M12 3l1.6 4.2L18 8.8l-3.4 2.8L15.4 16 12 13.6 8.6 16l.8-4.4L6 8.8l4.4-1.6z" {...P} />
      <circle cx="18.5" cy="5.5" r="1.1" {...P} />
      <circle cx="5.5" cy="17" r="1" {...P} />
    </>
  ),
  spark: (
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" {...P} />
  ),
  home: (
    <path d="M4 10.5 12 4l8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5" {...P} />
  ),
  face: (
    <>
      <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" {...P} />
      <circle cx="9.4" cy="11" r=".9" fill="currentColor" stroke="none" />
      <circle cx="14.6" cy="11" r=".9" fill="currentColor" stroke="none" />
      <path d="M9.5 14.6c1.4 1.2 3.6 1.2 5 0" {...P} />
    </>
  ),
  bell: (
    <path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5 2 5.7H4.5C5 15 6.5 14 6.5 10ZM10 19a2 2 0 0 0 4 0" {...P} />
  ),
  chart: (
    <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" {...P} />
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" {...P} />
      <path d="M19 12a7 7 0 0 0-.1-1.3l1.8-1.4-2-3.4-2.1.8a7 7 0 0 0-2.3-1.3L13.8 3h-3.6l-.4 2.4a7 7 0 0 0-2.3 1.3l-2.1-.8-2 3.4 1.8 1.4A7 7 0 0 0 5 12c0 .4 0 .9.1 1.3l-1.8 1.4 2 3.4 2.1-.8c.7.5 1.5 1 2.3 1.3l.4 2.4h3.6l.4-2.4c.8-.3 1.6-.8 2.3-1.3l2.1.8 2-3.4-1.8-1.4c.1-.4.1-.9.1-1.3Z" {...P} />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" {...P} />
      <path d="m16 16 4 4" {...P} />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" {...P} />,
  back: <path d="M15 5l-7 7 7 7" {...P} />,
  chevron: <path d="M9 5l7 7-7 7" {...P} />,
  filter: <path d="M4 6h16M7 12h10M10 18h4" {...P} />,
  whatsapp: (
    <path d="M4 20l1.4-4A8 8 0 1 1 9 19.4L4 20Zm5.2-11.3c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.5 3.9 2.2.8 2.7.7 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.6.8c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.7-1.7Z" {...P} />
  ),
  camera: (
    <>
      <path d="M4 8.5A2 2 0 0 1 6 6.5h1.4l1-1.6h5.2l1 1.6H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" {...P} />
      <circle cx="12" cy="12.5" r="3.2" {...P} />
    </>
  ),
  check: <path d="M5 12.5 10 17.5 19 7" {...P} />,
  x: <path d="M6 6l12 12M18 6 6 18" {...P} />,
  edit: <path d="M4 20h4l10-10-4-4L4 16v4ZM13.5 6.5l4 4" {...P} />,
  trash: <path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13" {...P} />,
  phone: (
    <path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" {...P} />
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="15" rx="2.5" {...P} />
      <path d="M4 9.5h16M8 3.5v4M16 3.5v4" {...P} />
    </>
  ),
  shield: (
    <path d="M12 3.5 5 6v5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6l-7-2.5ZM9.3 12l1.9 1.9 3.6-3.8" {...P} />
  ),
  flame: (
    <path d="M12 3c1 2.5.5 4-1 5.5C9 10 8 11.5 8 13.5a4 4 0 0 0 8 0c0-1.3-.4-2.4-1-3.2.2 1-.4 2-1.4 2.2.8-2 .3-4-1.6-6Z" {...P} />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" {...P} />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M18.5 5.5l-1.4 1.4M6.9 17.1l-1.4 1.4" {...P} />
    </>
  ),
  moon: <path d="M20 13.5A7.5 7.5 0 1 1 10.5 4 6 6 0 0 0 20 13.5Z" {...P} />,
  upload: <path d="M12 16V5M8 9l4-4 4 4M5 18h14" {...P} />,
  dumbbell: (
    <path d="M3 9v6M6 7v10M9 11h6M18 7v10M21 9v6" {...P} />
  ),
  trend: <path d="M4 16l5-5 3 3 7-8M14 6h5v5" {...P} />,
  dot: <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />,
  send: <path d="M5 12 19 5l-4 14-3.5-5.5L17 7 9.5 12.5 5 12Z" {...P} />,
  scanFace: (
    <>
      <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" {...P} />
      <path d="M9 9v2M15 9v2M9.5 14.5c1.4 1.3 3.6 1.3 5 0" {...P} />
    </>
  ),
  id: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" {...P} />
      <circle cx="9" cy="11" r="2" {...P} />
      <path d="M6 16c.4-1.5 1.6-2.2 3-2.2s2.6.7 3 2.2M14 9.5h4M14 12.5h4M14 15.5h2.5" {...P} />
    </>
  ),
  star: (
    <path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 .98 5.7L12 16.6 6.93 19.2l.98-5.7-4.1-4 5.7-.8z" {...P} />
  ),
}

export function Icon({ name, size = 22, className = '', strokeWidth }) {
  const node = paths[name] || paths.dot
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      style={strokeWidth ? { strokeWidth } : undefined}
      aria-hidden="true"
    >
      {node}
    </svg>
  )
}
