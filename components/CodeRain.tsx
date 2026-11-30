type Column = { lines: string[]; duration: number; offset: number };

/**
 * Faint DM Mono code columns rising behind a hero. Each column is two identical halves and the
 * `ro-rise` keyframe moves it up by exactly half, so the loop is seamless. Pure CSS, no JS.
 */
export default function CodeRain({
  columns,
  opacity,
  repeat = 1,
}: {
  columns: Column[];
  /** Alpha of the light-green text (design: 0.13 home, 0.12 case studies) */
  opacity: number;
  /** Copies of the unique lines per half, so short lists still fill tall heroes */
  repeat?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex justify-around overflow-hidden font-mono text-[13px] leading-[2.1]"
      style={{ color: `rgba(176,238,211,${opacity})` }}
    >
      {columns.map((col, c) => {
        const half = Array.from({ length: repeat }, () => col.lines).flat();
        return (
          <ul
            key={c}
            className="ro-rise m-0 list-none p-0 whitespace-nowrap"
            style={{ marginTop: col.offset, animationDuration: `${col.duration}s` }}
          >
            {[...half, ...half].map((line, i) => (
              <li key={i} className="whitespace-pre">
                {line}
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
