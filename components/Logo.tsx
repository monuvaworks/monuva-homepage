import Image from "next/image";

const RATIO = 1800 / 204;
const SYMBOL_RATIO = 900 / 542;

export function BrandSymbol({ height, className = "", priority }: { height: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/symbol-color.png"
      alt=""
      width={Math.round(height * SYMBOL_RATIO)}
      height={height}
      priority={priority}
      className={`block shrink-0 ${className}`}
      style={{ height, width: "auto" }}
    />
  );
}

export function Logo({ height = 34, priority }: { height?: number; priority?: boolean }) {
  const text = Math.round(height * 0.3);
  return (
    <span className="inline-flex items-center" style={{ gap: height * 0.3 }} aria-label="MONUVA" role="img">
      <BrandSymbol height={height} priority={priority} />
      <Image
        src="/brand/wordmark-white.png"
        alt=""
        width={Math.round(text * RATIO)}
        height={text}
        priority={priority}
        className="block shrink-0"
        style={{ height: text, width: "auto" }}
      />
    </span>
  );
}

const divisionColor = {
  Studio: "#FF5CA8",
  Labs: "#00D4FF",
} as const;

export function Wordmark({
  height = 15,
  division,
  className = "",
  priority,
}: {
  height?: number;
  division?: keyof typeof divisionColor;
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`inline-flex items-baseline ${className}`} style={{ gap: height * 0.55 }}>
      <Image
        src="/brand/wordmark-white.png"
        alt="MONUVA"
        width={Math.round(height * RATIO)}
        height={height}
        priority={priority}
        className="block shrink-0 self-center"
        style={{ height, width: "auto" }}
      />
      {division && (
        <span
          className="font-display font-normal leading-none tracking-[-0.01em]"
          style={{ color: divisionColor[division], fontSize: height * 1.42, transform: `translateY(${height * 0.07}px)` }}
        >
          {division}
        </span>
      )}
    </span>
  );
}
