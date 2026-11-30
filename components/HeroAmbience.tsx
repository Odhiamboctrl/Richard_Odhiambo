import AgentNetwork from "./AgentNetwork";
import AmbienceController from "./AmbienceController";
import CodeRain from "./CodeRain";

/** Dot grid, code rain, agent network with parallax, and pointer glow. All decorative. */
export default function HeroAmbience(
  props: { variant: "home"; columns: string[][] } | { variant: "case"; columns: string[][]; accent: string },
) {
  const home = props.variant === "home";
  // Column timings and offsets from the design heroes
  const timing = home
    ? [
        { duration: 60, offset: 0 },
        { duration: 75, offset: -220 },
        { duration: 68, offset: -120 },
      ]
    : [
        { duration: 60, offset: 0 },
        { duration: 72, offset: -160 },
      ];

  return (
    <AmbienceController glow={home ? { x: 900, y: 260, radius: 520 } : { x: 1000, y: 220, radius: 480 }}>
      <div className="ro-dots absolute inset-0" />
      <CodeRain
        opacity={home ? 0.13 : 0.12}
        repeat={home ? 1 : 2}
        columns={props.columns.map((lines, i) => ({ lines, ...timing[i % timing.length] }))}
      />
      <AgentNetwork variant={props.variant} accent={props.variant === "case" ? props.accent : undefined} />
    </AmbienceController>
  );
}
