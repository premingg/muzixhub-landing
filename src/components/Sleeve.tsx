// A stable geometric print keeps tracks without artwork visually distinct.
const inks = ["#ff906a", "#c8b5ff", "#cdff38", "#89dbe6", "#ff9bc1"];

export function Sleeve({ seed }: { seed: string }) {
  const index = Array.from(seed).reduce((sum, c) => sum + c.charCodeAt(0), 0);
  return (
    <svg viewBox="0 0 100 100" className="block size-full" aria-hidden="true" focusable="false">
      <rect width="100" height="100" fill={inks[index % inks.length]} />
      <g transform={"rotate(" + (index % 180) + " 50 50)"} stroke="#121116" fill="none">
        {Array.from({ length: 13 }, (_, n) => (
          <ellipse key={n} cx={n * 6 + 14} cy="50" rx={16 + index % 14} ry="41" strokeWidth="1.8" />
        ))}
      </g>
      <circle cx="50" cy="50" r="10" fill="#121116" />
      <circle cx="50" cy="50" r="2.5" fill="white" />
    </svg>
  );
}
