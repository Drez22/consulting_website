export default function Arrow({ className = "arrow", up = false }: { className?: string; up?: boolean }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
    >
      {up ? <path d="M4.5 11.5l7-7M5.5 4.5h6v6" /> : <path d="M2 8h11M9 4l4 4-4 4" />}
    </svg>
  );
}
