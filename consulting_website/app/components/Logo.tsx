// Wordmark plus a small "structured system" mark: three nodes resolving into a line.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="4" cy="5" r="2.2" fill="currentColor" opacity="0.55" />
        <circle cx="11" cy="3.5" r="2.2" fill="currentColor" opacity="0.55" />
        <circle cx="18" cy="6" r="2.2" fill="currentColor" opacity="0.55" />
        <path d="M2 17h18" stroke="#43876F" strokeWidth="2.5" />
        <path d="M4 7.5L8 15M11 6v9M18 8.5L14 15" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
      </svg>
      <span className="font-semibold tracking-[-0.02em] text-[1.0625rem]">Drezdan Analytics</span>
    </span>
  );
}
