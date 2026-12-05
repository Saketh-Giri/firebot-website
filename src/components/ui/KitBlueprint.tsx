import type { ComponentType } from "react";

export type BlueprintKind =
  | "marble-coaster"
  | "airplane-launcher"
  | "cardboard-chords"
  | "hurricane-housing";

export function KitBlueprint({
  kind,
  className = "",
}: {
  kind: BlueprintKind;
  className?: string;
}) {
  const Drawing = drawings[kind];
  return (
    <div className={"kit-diagram " + className}>
      <svg
        viewBox="0 0 400 240"
        className="size-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <Baseline />
        <Drawing />
      </svg>
    </div>
  );
}

const structure = "#171918";
const guide = "#777e76";
const ember = "#b8121a";

const circlePath = (cx: number, cy: number, r: number) =>
  `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0`;

const roundedRectPath = (
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) =>
  `M ${x + r} ${y} H ${x + w - r} a ${r} ${r} 0 0 1 ${r} ${r} V ${y + h - r} a ${r} ${r} 0 0 1 ${-r} ${r} H ${x + r} a ${r} ${r} 0 0 1 ${-r} ${-r} V ${y + r} a ${r} ${r} 0 0 1 ${r} ${-r} Z`;

function Baseline() {
  const ticks = Array.from({ length: 19 }, (_, i) => 20 + i * 20);
  return (
    <g stroke={guide} strokeWidth={1}>
      <path d="M 14 214 H 386" />
      {ticks.map((x) => (
        <path key={x} d={`M ${x} 214 v ${x % 100 === 0 ? 7 : 4}`} />
      ))}
    </g>
  );
}

function MarbleCoaster() {
  const track =
    "M 22 54 C 70 54 84 168 138 168 C 192 168 196 62 250 62 C 304 62 312 176 378 176";
  const posts: [number, number][] = [
    [78, 111],
    [138, 168],
    [194, 115],
    [250, 62],
    [310, 119],
    [378, 176],
  ];
  return (
    <>
      <g stroke={guide} strokeDasharray="3 5" strokeWidth={1.2}>
        {posts.map(([x, y]) => (
          <path key={x} d={`M ${x} ${y + 4} V 212`} />
        ))}
      </g>
      <path d={track} stroke={structure} strokeWidth={2.2} />
      <path
        d={track}
        stroke={guide}
        strokeWidth={1}
        transform="translate(0 6)"
      />

      <path d="M 12 54 H 30" stroke={structure} strokeWidth={2.6} />
      <g>
        <circle r={5.5} fill={ember} stroke="none" cx={250} cy={56} />
      </g>
    </>
  );
}

function AirplaneLauncher() {
  const arc = "M 168 122 Q 262 6 388 88";
  const plane = "M 26 0 L -22 -14 L -11 0 L -22 14 Z M 26 0 L -11 0";

  const pegA = { foot: [80, 177], top: [72.6, 165.1] } as const;
  const pegB = { foot: [140, 140], top: [132.6, 128.1] } as const;
  return (
    <>
      <path d="M 36 204 L 168 122" stroke={structure} strokeWidth={2.4} />
      <path
        d="M 168 122 V 212 M 104 162 V 212"
        stroke={guide}
        strokeDasharray="3 5"
        strokeWidth={1.2}
      />
      <path
        d={`M ${pegA.foot[0]} ${pegA.foot[1]} L ${pegA.top[0]} ${pegA.top[1]} M ${pegB.foot[0]} ${pegB.foot[1]} L ${pegB.top[0]} ${pegB.top[1]}`}
        stroke={structure}
        strokeWidth={2}
      />
      <path
        d={`M ${pegA.top[0]} ${pegA.top[1]} L ${pegB.top[0]} ${pegB.top[1]}`}
        stroke={ember}
        strokeOpacity={0.85}
        strokeWidth={1.4}
      />
      <path d={circlePath(pegA.top[0], pegA.top[1], 2.4)} stroke={ember} />
      <path d={circlePath(pegB.top[0], pegB.top[1], 2.4)} stroke={ember} />
      <path
        d={arc}
        stroke={ember}
        strokeOpacity={0.6}
        strokeDasharray="4 7"
        strokeWidth={1.3}
      />
      <g>
        <g transform="translate(269 60) rotate(-9)">
          <path
            d={plane}
            fill="rgba(246,86,79,0.18)"
            stroke={ember}
            strokeWidth={1.6}
          />
        </g>
      </g>
    </>
  );
}

function CardboardChords() {
  const strings = [122, 130, 138, 146];
  return (
    <>
      <path
        d={roundedRectPath(52, 72, 192, 124, 16)}
        stroke={structure}
        strokeWidth={2}
      />

      <path
        d="M 76 72 v -6 M 96 72 v -6 M 116 72 v -6 M 136 72 v -6 M 156 72 v -6 M 176 72 v -6 M 196 72 v -6 M 216 72 v -6"
        stroke={guide}
        strokeWidth={1}
      />
      <path d={circlePath(146, 134, 26)} stroke={structure} strokeWidth={2} />
      <path
        d="M 244 116 H 358 M 244 152 H 358"
        stroke={structure}
        strokeWidth={2}
      />
      <path
        d="M 358 106 H 382 V 162 H 358 Z"
        stroke={structure}
        strokeWidth={1.8}
      />
      <path d="M 84 114 V 154" stroke={structure} strokeWidth={3} />
      <path
        d="M 270 116 V 152 M 292 116 V 152 M 312 116 V 152 M 330 116 V 152 M 346 116 V 152"
        stroke={guide}
        strokeWidth={1}
      />
      {[112, 126, 142, 156].map((y) => (
        <path
          key={y}
          d={circlePath(390, y, 2.6)}
          stroke={guide}
          strokeWidth={1.2}
        />
      ))}
      {strings.map((y, i) => (
        <path
          key={y}
          d={`M 84 ${y} Q 230 ${y} 376 ${y}`}
          stroke={i === 1 ? ember : "#555b58"}
          strokeWidth={i === 1 ? 1.4 : 1}
        />
      ))}
      <g stroke={ember} strokeWidth={1}>
        {[0, 1, 2].map((n) => (
          <circle
            key={n}
            cx={146}
            cy={134}
            r={34 + n * 12}
            strokeOpacity={0.35 - n * 0.1}
          />
        ))}
      </g>
    </>
  );
}

function HurricaneHousing() {
  const streams = [
    { y: 70, w: 120 },
    { y: 96, w: 90 },
    { y: 130, w: 110 },
    { y: 172, w: 80 },
  ];
  return (
    <>
      <path
        d="M 190 212 V 118 H 330 V 212"
        stroke={structure}
        strokeWidth={2.2}
      />
      <path
        d="M 176 124 L 260 56 L 344 124"
        stroke={structure}
        strokeWidth={2.2}
      />

      <path
        d="M 190 212 L 330 118 M 190 118 L 330 212"
        stroke={ember}
        strokeOpacity={0.8}
        strokeWidth={1.3}
      />
      <path
        d="M 260 56 V 118"
        stroke={guide}
        strokeDasharray="3 5"
        strokeWidth={1.2}
      />
      <path
        d="M 225 118 V 212 M 295 118 V 212"
        stroke={guide}
        strokeWidth={1}
      />
      <path
        d="M 246 212 V 166 H 274 V 212"
        stroke={structure}
        strokeWidth={1.6}
      />
      <path
        d="M 190 212 v 6 M 330 212 v 6"
        stroke={structure}
        strokeWidth={2.6}
      />
      <g stroke={ember} strokeWidth={1.3}>
        {streams.map(({ y, w }) => (
          <path key={y} d={`M 20 ${y} h ${w}`} strokeOpacity={0.55} />
        ))}
      </g>
    </>
  );
}

const drawings: Record<BlueprintKind, ComponentType> = {
  "marble-coaster": MarbleCoaster,
  "airplane-launcher": AirplaneLauncher,
  "cardboard-chords": CardboardChords,
  "hurricane-housing": HurricaneHousing,
};
