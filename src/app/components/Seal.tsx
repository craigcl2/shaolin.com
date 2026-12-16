// The site's mark: a vermilion seal carved with 山 ("mountain") – for Song
// Mountain, home of Shaolin. Drawn with shapes, so it needs no Chinese font.

export function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden focusable="false">
      <rect x="3" y="3" width="58" height="58" rx="7" className="fill-accent" />
      <rect
        x="9"
        y="9"
        width="46"
        height="46"
        rx="3"
        fill="none"
        strokeWidth="2"
        className="stroke-accent-ink"
        opacity="0.85"
      />
      <path d="M29.5 15h5v33h-5zM17 25h5v23h-5zM42 25h5v23h-5zM17 43h30v5H17z" className="fill-accent-ink" />
    </svg>
  );
}
