const items = [
  "AI Short Film",
  "Music Video",
  "Mood Playlists",
  "Roblox Experience",
  "Cinematic Trailer",
  "3D Previz",
  "Open Source",
  "macOS Apps",
  "Model Benchmarks",
  "Agent Tooling",
];

export default function Marquee({ label }: { label: string }) {
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-line bg-ink-2 py-5" aria-label={label}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-2 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-2 to-transparent" />
      <div className="flex overflow-hidden">
        <ul className="animate-marquee flex shrink-0 items-center gap-10 pr-10 motion-reduce:animate-none">
          {row.map((t, i) => (
            <li key={i} aria-hidden={i >= items.length} className="font-display flex items-center gap-10 whitespace-nowrap text-xl font-semibold tracking-tight text-fg-2 md:text-2xl">
              {t}
              <span className="size-1.5 rounded-full bg-gradient-to-br from-violet to-cyan" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
