const RadarSVG = () => (
  <svg viewBox="0 0 300 300" className="w-full h-full">
    {/* Concentric circles */}
    {[40, 80, 120, 150].map((r) => (
      <circle key={r} cx="150" cy="150" r={r} fill="none" stroke="hsl(72 65% 50% / 0.15)" strokeWidth="0.5" />
    ))}
    {/* Crosshair */}
    <line x1="150" y1="0" x2="150" y2="300" stroke="hsl(72 65% 50% / 0.1)" strokeWidth="0.5" />
    <line x1="0" y1="150" x2="300" y2="150" stroke="hsl(72 65% 50% / 0.1)" strokeWidth="0.5" />
    {/* Sweep */}
    <g className="radar-sweep">
      <path d="M150,150 L150,0 A150,150 0 0,1 256,44 Z" fill="hsl(72 65% 50% / 0.06)" />
    </g>
    {/* Center dot */}
    <circle cx="150" cy="150" r="3" fill="hsl(72 65% 50%)" className="pulse-dot" />
    {/* Expanding pulse ring */}
    <circle cx="150" cy="150" r="3" fill="none" stroke="hsl(72 65% 50%)" strokeWidth="1" className="radar-pulse-ring" />
    <circle cx="150" cy="150" r="3" fill="none" stroke="hsl(72 65% 50%)" strokeWidth="0.5" className="radar-pulse-ring-2" />
    {/* Coords */}
    <text x="10" y="290" fill="hsl(80 25% 21%)" fontSize="8" fontFamily="'Share Tech Mono', monospace">N 46.4825 · E 30.7233</text>
    <text x="200" y="20" fill="hsl(80 25% 21%)" fontSize="8" fontFamily="'Share Tech Mono', monospace">ALT 12408 HDG 047°</text>
  </svg>
);

export default RadarSVG;
