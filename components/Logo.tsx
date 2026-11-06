import { useId } from "react";

export function LogoMark({ className = "size-7" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7A5CFF" />
          <stop offset="0.5" stopColor="#00D4FF" />
          <stop offset="1" stopColor="#FF5CA8" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="8.5" fill={`url(#${id})`} />
      <ellipse
        cx="16"
        cy="16"
        rx="14.5"
        ry="5.2"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="1.4"
        transform="rotate(-24 16 16)"
      />
      <circle cx="28.4" cy="10.6" r="1.7" fill="#FFB347" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-[17px] font-extrabold tracking-[0.14em]">MONUVA</span>
    </span>
  );
}
