/**
 * Pixel-art landscape wallpaper.
 * Style direction: INSPO.md ui/11 (willow river) + ui/12 (flower meadow).
 * Technique: 8px stepped hill silhouettes (y snapped to 4px grid), willow
 * trees with drooping tendril curtains, pixel cross-flowers, blurred clouds.
 */

/** Snap a value to the nearest multiple of 4 (one pixel unit). */
function snap(n: number) {
  return Math.round(n / 4) * 4;
}

/**
 * Interpolate coarse control points to finer x-spacing, snapping y to 4px.
 * This turns smooth waypoints into an authentic pixel-art staircase.
 */
function subdivide(ctl: [number, number][], step = 8): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i + 1 < ctl.length; i++) {
    const [x0, y0] = ctl[i];
    const [x1, y1] = ctl[i + 1];
    for (let x = x0; x < x1; x += step) {
      const t = (x - x0) / (x1 - x0);
      out.push([x, snap(y0 + (y1 - y0) * t)]);
    }
  }
  const last = ctl[ctl.length - 1];
  out.push([last[0], snap(last[1])]);
  return out;
}

/** Builds a right-angle (stepped) closed polygon path from waypoints. */
function stepped(pts: [number, number][], floor: number): string {
  if (pts.length === 0) return '';
  let d = `M 0,${floor} L 0,${pts[0][1]}`;
  for (let i = 0; i + 1 < pts.length; i++) {
    d += ` L ${pts[i + 1][0]},${pts[i][1]} L ${pts[i + 1][0]},${pts[i + 1][1]}`;
  }
  return d + ` L 1280,${pts[pts.length - 1][1]} L 1280,${floor} Z`;
}

/* Hill silhouettes -- control points at 40px spacing, subdivided to 8px. */
const FAR = subdivide([
  [0,430],[40,424],[80,415],[120,405],[160,393],[200,379],[240,363],
  [280,347],[320,331],[360,315],[400,301],[440,290],[480,284],[520,282],
  [560,285],[600,293],[640,304],[680,316],[720,327],[760,338],[800,348],
  [840,359],[880,371],[920,383],[960,394],[1000,403],[1040,411],
  [1080,417],[1120,422],[1160,426],[1200,428],[1240,430],[1280,431],
]);

const MID = subdivide([
  [0,510],[40,504],[80,496],[120,486],[160,474],[200,462],[240,450],
  [280,440],[320,431],[360,423],[400,417],[440,412],[480,409],[520,408],
  [560,411],[600,417],[640,425],[680,434],[720,444],[760,454],[800,464],
  [840,474],[880,483],[920,491],[960,498],[1000,503],[1040,507],
  [1080,510],[1120,511],[1160,512],[1200,512],[1240,511],[1280,510],
]);

const NEAR = subdivide([
  [0,580],[40,573],[80,565],[120,555],[160,544],[200,533],[240,522],
  [280,513],[320,505],[360,499],[400,494],[440,491],[480,489],[520,489],
  [560,491],[600,497],[640,505],[680,513],[720,522],[760,531],[800,540],
  [840,549],[880,557],[920,563],[960,568],[1000,572],[1040,575],
  [1080,576],[1120,577],[1160,578],[1200,578],[1240,579],[1280,580],
]);

/**
 * Pixel-art willow tree.
 * Renders: trunk → drooping tendril curtain → round canopy mass (which
 * covers the top of the tendrils so they appear to hang below the canopy).
 */
function Willow({ cx, groundY, scale = 1 }: { cx: number; groundY: number; scale?: number }) {
  const p = 4; // pixel unit

  const rx  = snap(88 * scale);
  const ry  = snap(96 * scale);
  const cy  = snap(groundY - 240 * scale); // canopy centre
  const tx  = snap(cx - 4 * scale);        // trunk left edge
  const tw  = Math.max(p, snap(8 * scale));

  // Tendrils start inside the lower canopy and hang to the ground.
  const tendrilTop = snap(cy + ry * 0.35);
  const maxLen     = groundY - tendrilTop + snap(24 * scale);

  const tendrils: Array<{ x: number; h: number }> = [];
  for (let tx2 = cx - rx; tx2 <= cx + rx; tx2 += p * 2) {
    const dist = Math.abs(tx2 - cx) / rx;        // 0 at centre → 1 at edge
    const len  = snap((1 - dist * dist * dist) * maxLen);
    if (len >= p) tendrils.push({ x: snap(tx2), h: len });
  }

  return (
    <g>
      {/* Trunk -- visible from canopy bottom to ground */}
      <rect x={tx} y={cy} width={tw} height={groundY - cy} fill="#6b4c3b" />
      {/* Drooping tendrils (drawn before canopy so canopy hides their tops) */}
      {tendrils.map((t) => (
        <rect key={t.x} x={t.x} y={tendrilTop} width={p} height={t.h}
              fill="#7aab78" opacity={0.88} />
      ))}
      {/* Main canopy mass -- sits on top of tendril tops */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#7aab78" />
      {/* Highlight (lighter, slightly up-left) */}
      <ellipse cx={cx - snap(16 * scale)} cy={cy - snap(18 * scale)}
               rx={snap(rx * 0.46)} ry={snap(ry * 0.36)}
               fill="#9ec498" opacity={0.65} />
      {/* Shadow fringe at canopy bottom */}
      <ellipse cx={cx} cy={snap(cy + ry * 0.32)}
               rx={snap(rx * 0.72)} ry={snap(ry * 0.28)}
               fill="#5a8a56" opacity={0.38} />
    </g>
  );
}

/**
 * Pixel-art cross-shaped flower: four petals (colour) around a butter centre.
 * All geometry snapped to 4px grid so it looks like hand-drawn pixel art.
 */
function PixelFlower({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  const p = 4;
  return (
    <g>
      <rect x={cx - p}     y={cy - p * 2} width={p * 2} height={p} fill={color} />
      <rect x={cx - p}     y={cy + p}     width={p * 2} height={p} fill={color} />
      <rect x={cx - p * 2} y={cy - p}     width={p}     height={p * 2} fill={color} />
      <rect x={cx + p}     y={cy - p}     width={p}     height={p * 2} fill={color} />
      <rect x={cx - p}     y={cy - p}     width={p * 2} height={p * 2} fill="#fbe3a1" />
    </g>
  );
}

/** Three-blade pixel grass tuft. */
function GrassTuft({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#6a9452">
      <rect x={x}      y={y - 12} width={4} height={12} />
      <rect x={x + 8}  y={y - 16} width={4} height={16} />
      <rect x={x + 16} y={y - 10} width={4} height={10} />
    </g>
  );
}

/* Flowers -- kept clear of the river band (x 362-610) */
const FLOWERS: Array<{ cx: number; cy: number; color: string }> = [
  { cx: 100,  cy: 640, color: '#f7bfd0' },
  { cx: 148,  cy: 624, color: '#c9b6ec' },
  { cx: 216,  cy: 668, color: '#bfe1ea' },
  { cx: 264,  cy: 636, color: '#f7bfd0' },
  { cx: 340,  cy: 628, color: '#c9b6ec' },
  { cx: 640,  cy: 616, color: '#c9b6ec' },
  { cx: 700,  cy: 648, color: '#bfe1ea' },
  { cx: 760,  cy: 652, color: '#f7bfd0' },
  { cx: 848,  cy: 636, color: '#c9b6ec' },
  { cx: 952,  cy: 660, color: '#bfe1ea' },
  { cx: 1056, cy: 628, color: '#f7bfd0' },
  { cx: 1148, cy: 644, color: '#c9b6ec' },
  { cx: 1200, cy: 636, color: '#bfe1ea' },
];

/* Grass tufts -- dotted along the horizon, away from river and willows */
const TUFTS: Array<{ x: number; y: number }> = [
  { x: 60,  y: 592 }, { x: 120, y: 596 }, { x: 316, y: 592 },
  { x: 620, y: 592 }, { x: 680, y: 596 }, { x: 780, y: 592 },
  { x: 920, y: 596 }, { x: 1020, y: 592 }, { x: 1120, y: 596 },
  { x: 1220, y: 592 },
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
        {/* Sky: deep blue-teal at top → soft lavender blush at horizon */}
        <linearGradient id="w-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#6e9fd0" />
          <stop offset="38%"  stopColor="#a4c4ea" />
          <stop offset="68%"  stopColor="#c8ddf4" />
          <stop offset="84%"  stopColor="#dcd2f0" />
          <stop offset="100%" stopColor="#d2c4e6" />
        </linearGradient>

        {/* Hill fills -- lighter at ridge, darker toward base */}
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

        {/* Painterly blur for clouds */}
        <filter id="w-cloud" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="w-wisp" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* ── Sky ── */}
      <rect width="1280" height="800" fill="url(#w-sky)" />

      {/* ── Soft blurred clouds ── */}
      <g filter="url(#w-cloud)" opacity="0.96">
        <ellipse cx="172"  cy="98"  rx="138" ry="54" fill="#f0f4ff" />
        <ellipse cx="140"  cy="74"  rx="92"  ry="54" fill="#f0f4ff" />
        <ellipse cx="232"  cy="90"  rx="82"  ry="42" fill="#f0f4ff" />
        <ellipse cx="680"  cy="82"  rx="115" ry="44" fill="#f0f4ff" />
        <ellipse cx="648"  cy="60"  rx="74"  ry="44" fill="#f0f4ff" />
        <ellipse cx="740"  cy="76"  rx="68"  ry="36" fill="#f0f4ff" />
        <ellipse cx="1068" cy="92"  rx="122" ry="47" fill="#f0f4ff" />
        <ellipse cx="1038" cy="68"  rx="82"  ry="47" fill="#f0f4ff" />
        <ellipse cx="1136" cy="84"  rx="72"  ry="38" fill="#f0f4ff" />
        <ellipse cx="900"  cy="58"  rx="78"  ry="32" fill="#f0f4ff" />
        <ellipse cx="876"  cy="42"  rx="52"  ry="32" fill="#f0f4ff" />
      </g>

      {/* ── Pink horizon wisps ── */}
      <g filter="url(#w-wisp)" opacity="0.55">
        <ellipse cx="345"  cy="148" rx="148" ry="24" fill="#f0c8de" />
        <ellipse cx="800"  cy="162" rx="128" ry="22" fill="#f0c8de" />
        <ellipse cx="1148" cy="142" rx="118" ry="24" fill="#f0c8de" />
        <ellipse cx="128"  cy="158" rx="88"  ry="16" fill="#f0c8de" />
      </g>

      {/* ── Terrain layers (back to front, 8px pixel steps) ── */}
      <path d={stepped(FAR,  800)} fill="url(#w-far)"  />
      <path d={stepped(MID,  800)} fill="url(#w-mid)"  />
      <path d={stepped(NEAR, 800)} fill="url(#w-near)" />

      {/* ── Meadow ── */}
      <rect x="0" y="580" width="1280" height="220" fill="url(#w-meadow)" />

      {/* ── River ── */}
      <rect x="362" y="580" width="68"  height="220" fill="url(#w-river)" opacity="0.82" />
      <rect x="362" y="665" width="195" height="58"  fill="url(#w-river)" opacity="0.82" />
      <rect x="542" y="580" width="68"  height="105" fill="url(#w-river)" opacity="0.82" />

      {/* ── Willow trees ── */}
      <Willow cx={240}  groundY={580} scale={1.0} />
      <Willow cx={1060} groundY={580} scale={0.75} />

      {/* ── Grass tufts along the horizon ── */}
      {TUFTS.map(({ x, y }) => <GrassTuft key={x} x={x} y={y} />)}

      {/* ── Pixel cross-flowers on the meadow ── */}
      {FLOWERS.map(({ cx, cy, color }) => (
        <PixelFlower key={`${cx}-${cy}`} cx={cx} cy={cy} color={color} />
      ))}
    </svg>
  );
}
