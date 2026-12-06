import Image from "next/image";

// width/height are the files' real pixel sizes; the display size comes from `style`
// and `sizes` keeps the downloaded file small.
// Passing a scaled, rounded pair instead makes one side match the rendered size by chance,
// and next/image then warns that only one dimension was changed.
const WORDMARK = { width: 1800, height: 204 };
const SYMBOL = { width: 900, height: 542 };

export function BrandSymbol({ height, className = "", priority }: { height: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/symbol-color.png"
      alt=""
      {...SYMBOL}
      sizes={`${Math.ceil((height * SYMBOL.width) / SYMBOL.height)}px`}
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
        {...WORDMARK}
        sizes={`${Math.ceil((text * WORDMARK.width) / WORDMARK.height)}px`}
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
        {...WORDMARK}
        sizes={`${Math.ceil((height * WORDMARK.width) / WORDMARK.height)}px`}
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
