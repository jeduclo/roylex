/**
 * The X of the logo at poster scale. The falling stroke is engraved in fine
 * lines, like a banknote; the rising stroke is solid. It draws itself once.
 */
const SLOPE = 0.74; // same angle as the logo
const LINES = 17;

export function CrossArt({ className = "" }: { className?: string }) {
  const h = 1000;
  const fall = (x: number) => `M${x} 0L${x + h * SLOPE} ${h}`;
  const band = (x: number, w: number) => `M${x} ${h}H${x + w}L${x + w + h * SLOPE} 0H${x + h * SLOPE}Z`;
  return (
    <svg className={`art ${className}`} viewBox="0 0 1000 1000" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <g className="art-lines">
        {Array.from({ length: LINES }, (_, i) => (
          <path key={i} d={fall(40 + i * 18)} pathLength={1} style={{ animationDelay: `${i * 35}ms` }} />
        ))}
      </g>
      <path className="art-gap" d={band(18, 334)} />
      <path className="art-rise" d={band(50, 270)} />
      <path className="art-echo" d={band(392, 26)} />
    </svg>
  );
}
