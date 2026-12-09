const center = 500;
const outerRadius = 486;
const innerRadius = 474;
const segmentGap = 2.4;

const segmentLengths = [
  11, 17, 8, 21, 14, 10, 24, 9, 15, 19, 7, 23,
  12, 16, 8, 20, 13, 9, 22, 14, 18, 10, 16,
];

const connections = [
  [18, 126, 67], [48, 214, 118], [76, 294, 154], [103, 351, 222],
  [137, 246, 281], [164, 32, 218], [191, 118, 302], [223, 188, 54],
  [249, 328, 121], [276, 74, 196], [302, 252, 358], [331, 154, 264],
] as const;

const segmentScale = (360 - segmentGap * segmentLengths.length) /
  segmentLengths.reduce((total, length) => total + length, 0);

function point(radius: number, degrees: number) {
  const radians = (degrees - 90) * (Math.PI / 180);
  return {
    x: center + radius * Math.cos(radians),
    y: center + radius * Math.sin(radians),
  };
}

function arcPath(start: number, end: number, radius: number) {
  const from = point(radius, start);
  const to = point(radius, end);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${to.x.toFixed(2)} ${to.y.toFixed(2)}`;
}

function connectionPath(start: number, end: number, bend: number) {
  const from = point(innerRadius, start);
  const to = point(innerRadius, end);
  const control = point(innerRadius * 0.34, bend);
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} Q ${control.x.toFixed(2)} ${control.y.toFixed(2)} ${to.x.toFixed(2)} ${to.y.toFixed(2)}`;
}

export default function CircosRing({ layer = "back" }: { layer?: "back" | "front" }) {
  const segments = segmentLengths.map((length, index) => {
    const start = segmentLengths
      .slice(0, index)
      .reduce((angle, previousLength) => angle + previousLength * segmentScale + segmentGap, segmentGap / 2);
    const scaledLength = length * segmentScale;
    const end = start + scaledLength;
    return <path key={index} d={arcPath(start, end, outerRadius)} />;
  });

  return (
    <svg className={`home-hero__circos home-hero__circos--${layer}`} viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g className="home-hero__circos-segments" fill="none" stroke="var(--accent)" strokeWidth="22" strokeLinecap="butt" opacity="0.92">
        {segments}
      </g>
      <g className="home-hero__circos-connections" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity="0.32">
        {connections
          .filter((_, index) => layer === "back" || [1, 3, 5, 8, 10].includes(index))
          .map(([start, end, bend], index) => <path key={index} d={connectionPath(start, end, bend)} />)}
      </g>
    </svg>
  );
}
