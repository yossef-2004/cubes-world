export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="شعار عالم المكعبات"
    >
      {/* مكعب سفلي أيسر */}
      <rect x="4" y="34" width="26" height="26" rx="6" fill="#ef4444" />
      <circle cx="12" cy="42" r="2.4" fill="#fecaca" />
      <circle cx="22" cy="42" r="2.4" fill="#fecaca" />
      {/* مكعب سفلي أيمن */}
      <rect x="34" y="34" width="26" height="26" rx="6" fill="#3b82f6" />
      <circle cx="42" cy="42" r="2.4" fill="#bfdbfe" />
      <circle cx="52" cy="42" r="2.4" fill="#bfdbfe" />
      {/* مكعب علوي */}
      <rect x="19" y="4" width="26" height="26" rx="6" fill="#facc15" />
      <circle cx="27" cy="12" r="2.4" fill="#fef08a" />
      <circle cx="37" cy="12" r="2.4" fill="#fef08a" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="leading-tight">
        <span
          className={`block text-xl font-black ${light ? "text-white" : "text-slate-900"}`}
        >
          عالم المكعبات
        </span>
        <span
          className={`block text-[11px] font-bold tracking-[0.25em] ${light ? "text-yellow-300" : "text-blue-600"}`}
        >
          CUBES WORLD
        </span>
      </span>
    </span>
  );
}
