// iPhone 16 Pro titanium frame. Children render inside the 393x852 screen.
export default function PhoneFrame({ children }) {
  return (
    <div className="relative" style={{ width: 393, height: 852 }}>
      {/* outer titanium band */}
      <div
        className="absolute inset-0 phone-shell"
        style={{
          borderRadius: 58,
          background: 'linear-gradient(150deg,#3a3a3c,#1c1c1e 40%,#0a0a0b 70%,#2a2a2c)',
          padding: 11,
        }}
      >
        {/* inner bezel */}
        <div className="w-full h-full rounded-[48px] bg-black overflow-hidden relative" style={{ boxShadow: 'inset 0 0 2px 1px rgba(255,255,255,0.12)' }}>
          {/* screen */}
          <div className="absolute inset-0 overflow-hidden rounded-[48px]">{children}</div>

          {/* Dynamic Island */}
          <div className="absolute top-[11px] left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 bg-black rounded-full"
               style={{ width: 120, height: 34 }}>
            <span className="absolute right-3 w-2.5 h-2.5 rounded-full" style={{ background: 'radial-gradient(circle at 35% 35%,#2b3550,#06080d)' }} />
          </div>
        </div>
      </div>

      {/* side buttons */}
      <div className="absolute -left-[2px] top-[150px] w-[3px] h-9 rounded-l bg-[#2a2a2c]" />
      <div className="absolute -left-[2px] top-[200px] w-[3px] h-14 rounded-l bg-[#2a2a2c]" />
      <div className="absolute -left-[2px] top-[270px] w-[3px] h-14 rounded-l bg-[#2a2a2c]" />
      <div className="absolute -right-[2px] top-[220px] w-[3px] h-20 rounded-r bg-[#2a2a2c]" />
    </div>
  )
}
