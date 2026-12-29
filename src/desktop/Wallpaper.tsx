/**
 * Pixel landscape wallpaper.
 * Style direction: INSPO.md ui/11 (willow river) + ui/12 (flower meadow).
 * Technique: 40px-step silhouettes (smooth pixel curves) + gradient fills
 * + blur-filter clouds for a painterly pastel feel.
 */

/** Builds a stepped (right-angle only) closed polygon from waypoints. */
function stepped(pts: [number, number][], floor: number): string {
  let d = `M 0,${floor} L 0,${pts[0][1]}`;
  for (let i = 0; i + 1 < pts.length; i++) {
    d += ` L ${pts[i + 1][0]},${pts[i][1]} L ${pts[i + 1][0]},${pts[i + 1][1]}`;
  }
  return d + ` L 1280,${pts[pts.length - 1][1]} L 1280,${floor} Z`;
}

/* Far hills — lavender, peaks ~y 284 around x 500 */
const FAR: [number, number][] = [
  [0,430],[40,424],[80,415],[120,405],[160,393],[200,379],[240,363],
  [280,347],[320,331],[360,315],[400,301],[440,290],[480,284],[520,282],
  [560,285],[600,293],[640,304],[680,316],[720,327],[760,338],[800,348],
  [840,359],[880,371],[920,383],[960,394],[1000,403],[1040,411],
  [1080,417],[1120,422],[1160,426],[1200,428],[1240,430],[1280,431],
];

/* Mid hills — periwinkle, slightly lower */
const MID: [number, number][] = [
  [0,510],[40,504],[80,496],[120,486],[160,474],[200,462],[240,450],
  [280,440],[320,431],[360,423],[400,417],[440,412],[480,409],[520,408],
  [560,411],[600,417],[640,425],[680,434],[720,444],[760,454],[800,464],
  [840,474],[880,483],[920,491],[960,498],[1000,503],[1040,507],
  [1080,510],[1120,511],[1160,512],[1200,512],[1240,511],[1280,510],
];

/* Near hills — slate teal */
const NEAR: [number, number][] = [
  [0,580],[40,573],[80,565],[120,555],[160,544],[200,533],[240,522],
  [280,513],[320,505],[360,499],[400,494],[440,491],[480,489],[520,489],
  [560,491],[600,497],[640,505],[680,513],[720,522],[760,531],[800,540],
  [840,549],[880,557],[920,563],[960,568],[1000,572],[1040,575],
  [1080,576],[1120,577],[1160,578],[1200,578],[1240,579],[1280,580],
];

const FLOWERS = [
  { cx: 148,  cy: 622, r: 5, fill: '#f7bfd0' },
  { cx: 265,  cy: 695, r: 6, fill: '#c9b6ec' },
  { cx: 580,  cy: 648, r: 4, fill: '#fbe3a1' },
  { cx: 652,  cy: 714, r: 5, fill: '#bfe1ea' },
  { cx: 740,  cy: 668, r: 6, fill: '#c9b6ec' },
  { cx: 848,  cy: 702, r: 5, fill: '#fbe3a1' },
  { cx: 952,  cy: 742, r: 5, fill: '#f7bfd0' },
  { cx: 1058, cy: 684, r: 6, fill: '#bfe1ea' },
  { cx: 1148, cy: 726, r: 5, fill: '#c9b6ec' },
  { cx: 1205, cy: 652, r: 4, fill: '#fbe3a1' },
  { cx: 215,  cy: 752, r: 5, fill: '#bfe1ea' },
  { cx: 762,  cy: 752, r: 4, fill: '#f7bfd0' },
  { cx: 1012, cy: 776, r: 6, fill: '#c9b6ec' },
  { cx: 476,  cy: 772, r: 5, fill: '#fbe3a1' },
  { cx: 340,  cy: 740, r: 4, fill: '#f7bfd0' },
  { cx: 900,  cy: 762, r: 5, fill: '#c9b6ec' },
];

export function Wallpaper() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1280 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <defs>
        {/* Sky: deep pastel blue at top → pale lavender blush near horizon */}
        <linearGradient id="w-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#6e9fd0" />
          <stop offset="38%"  stopColor="#a4c4ea" />
          <stop offset="68%"  stopColor="#c8ddf4" />
          <stop offset="84%"  stopColor="#dcd2f0" />
          <stop offset="100%" stopColor="#d2c4e6" />
        </linearGradient>

        {/* Hill fills — lighter at the ridge, slightly deeper toward bottom */}
        <linearGradient id="w-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#cdbce8" />
          <stop offset="100%" stopColor="#b8a8d8" />
        </linearGradient>
        <linearGradient id="w-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#aab0d6" />
          <stop offset="100%" stopColor="#96a0c4" />
        </linearGradient>
        <linearGradient id="w-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#8aaabe" />
          <stop offset="100%" stopColor="#7698ac" />
        </linearGradient>
        <linearGradient id="w-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#9ebc86" />
          <stop offset="100%" stopColor="#88a870" />
        </linearGradient>
        <linearGradient id="w-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#aed0e0" />
          <stop offset="100%" stopColor="#90bcce" />
        </linearGradient>

        {/* Soft-cloud blur — applied to cloud groups */}
        <filter id="w-cloud" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="w-wisp" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* ── Sky ── */}
      <rect width="1280" height="800" fill="url(#w-sky)" />

      {/* ── Soft clouds (blurred ellipses) ── */}
      <g filter="url(#w-cloud)" opacity="0.96">
        {/* Left cloud */}
        <ellipse cx="172" cy="98"  rx="138" ry="54" fill="#f0f4ff" />
        <ellipse cx="140" cy="74"  rx="92"  ry="54" fill="#f0f4ff" />
        <ellipse cx="232" cy="90"  rx="82"  ry="42" fill="#f0f4ff" />
        {/* Centre cloud */}
        <ellipse cx="680" cy="82"  rx="115" ry="44" fill="#f0f4ff" />
        <ellipse cx="648" cy="60"  rx="74"  ry="44" fill="#f0f4ff" />
        <ellipse cx="740" cy="76"  rx="68"  ry="36" fill="#f0f4ff" />
        {/* Right cloud */}
        <ellipse cx="1068" cy="92" rx="122" ry="47" fill="#f0f4ff" />
        <ellipse cx="1038" cy="68" rx="82"  ry="47" fill="#f0f4ff" />
        <ellipse cx="1136" cy="84" rx="72"  ry="38" fill="#f0f4ff" />
        {/* Small puff top-right */}
        <ellipse cx="900"  cy="58" rx="78"  ry="32" fill="#f0f4ff" />
        <ellipse cx="876"  cy="42" rx="52"  ry="32" fill="#f0f4ff" />
      </g>

      {/* ── Pink horizon wisps ── */}
      <g filter="url(#w-wisp)" opacity="0.55">
        <ellipse cx="345"  cy="148" rx="148" ry="24" fill="#f0c8de" />
        <ellipse cx="800"  cy="162" rx="128" ry="22" fill="#f0c8de" />
        <ellipse cx="1148" cy="142" rx="118" ry="24" fill="#f0c8de" />
        <ellipse cx="128"  cy="158" rx="88"  ry="16" fill="#f0c8de" />
      </g>

      {/* ── Terrain layers (back to front) ── */}
      <path d={stepped(FAR,  800)} fill="url(#w-far)"  />
      <path d={stepped(MID,  800)} fill="url(#w-mid)"  />
      <path d={stepped(NEAR, 800)} fill="url(#w-near)" />

      {/* ── Meadow ── */}
      <rect x="0" y="580" width="1280" height="220" fill="url(#w-meadow)" />

      {/* ── River ── */}
      <rect x="362" y="580" width="68"  height="220" fill="url(#w-river)" opacity="0.82" />
      <rect x="362" y="665" width="195" height="58"  fill="url(#w-river)" opacity="0.82" />
      <rect x="542" y="580" width="68"  height="105" fill="url(#w-river)" opacity="0.82" />

      {/* ── Meadow flowers ── */}
      {FLOWERS.map(({ cx, cy, r, fill }) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={fill} opacity="0.9" />
      ))}
    </svg>
  );
}
