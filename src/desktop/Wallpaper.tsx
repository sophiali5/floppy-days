/**
 * Pixel landscape wallpaper -- pastel sky, stepped lavender hills,
 * sage meadow, blocky clouds, river, scattered dots.
 * Direction from INSPO.md ui/11 and ui/12 (style only, no assets copied).
 * SVG designed at 1280×800; scales to fill any viewport with slice behaviour.
 */
export function Wallpaper() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1280 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      {/* ── Sky ── */}
      <rect width="1280" height="800" fill="#c8daf2" />

      {/* ── White cloud blocks ── */}
      {/* Left cluster */}
      <rect x="80"  y="58" width="150" height="26" fill="#edf4fc" />
      <rect x="100" y="40" width="110" height="30" fill="#edf4fc" />
      <rect x="195" y="52" width="78"  height="20" fill="#edf4fc" />
      {/* Centre cluster */}
      <rect x="530" y="78"  width="130" height="22" fill="#edf4fc" />
      <rect x="555" y="62"  width="90"  height="26" fill="#edf4fc" />
      {/* Right cluster */}
      <rect x="1040" y="180" width="180" height="24" fill="#edf4fc" />
      <rect x="1070" y="162" width="130" height="26" fill="#edf4fc" />
      {/* Far-right small puff */}
      <rect x="880" y="68" width="100" height="20" fill="#edf4fc" />
      <rect x="900" y="54" width="68"  height="22" fill="#edf4fc" />

      {/* ── Pink cloud strip ── */}
      <rect x="295"  y="122" width="210" height="18" fill="#f4dde8" />
      <rect x="650"  y="130" width="195" height="18" fill="#f4dde8" />
      <rect x="985"  y="110" width="185" height="22" fill="#f4dde8" />
      <rect x="130"  y="145" width="120" height="14" fill="#f4dde8" />

      {/* ── Far hills — lavender stepped silhouette ── */}
      <path
        fill="#c0b4dc"
        d="
          M 0 800 L 0 390
          L 80  390 L 80  360 L 160 360 L 160 330
          L 240 330 L 240 310 L 340 310 L 340 330
          L 440 330 L 440 300 L 540 300 L 540 320
          L 620 320 L 620 340 L 700 340 L 700 318
          L 780 318 L 780 298 L 860 298 L 860 328
          L 940 328 L 940 358 L 1020 358 L 1020 388
          L 1100 388 L 1100 420 L 1180 420 L 1180 450
          L 1280 450 L 1280 800 Z
        "
      />

      {/* ── Near hills — blue-grey stepped silhouette ── */}
      <path
        fill="#b0c4d8"
        d="
          M 0 800 L 0 490
          L 100 490 L 100 510 L 200 510 L 200 488
          L 300 488 L 300 468 L 400 468 L 400 488
          L 480 488 L 480 510 L 580 510 L 580 488
          L 660 488 L 660 468 L 740 468 L 740 500
          L 820 500 L 820 522 L 900 522 L 900 500
          L 980 500 L 980 478 L 1060 478 L 1060 500
          L 1140 500 L 1140 522 L 1220 522 L 1220 540
          L 1280 540 L 1280 800 Z
        "
      />

      {/* ── Meadow — sage green with stepped ledges ── */}
      <path
        fill="#b0cc9a"
        d="
          M 0 800 L 0 540
          L 160 540 L 160 558 L 320 558 L 320 540
          L 480 540 L 480 554 L 620 554 L 620 540
          L 780 540 L 780 555 L 920 555 L 920 540
          L 1080 540 L 1080 558 L 1240 558 L 1240 540
          L 1280 540 L 1280 800 Z
        "
      />

      {/* ── River — winding light-blue strip through meadow ── */}
      <rect x="370" y="590" width="80"  height="210" fill="#a8d4e0" />
      <rect x="370" y="668" width="210" height="62"  fill="#a8d4e0" />
      <rect x="558" y="590" width="82"  height="100" fill="#a8d4e0" />

      {/* ── Scattered meadow dots ── */}
      {[
        { x: 148,  y: 618, r: 5, fill: '#f7bfd0' },
        { x: 318,  y: 678, r: 6, fill: '#c9b6ec' },
        { x: 580,  y: 648, r: 5, fill: '#fbe3a1' },
        { x: 638,  y: 710, r: 6, fill: '#bfe1ea' },
        { x: 728,  y: 660, r: 5, fill: '#c9b6ec' },
        { x: 838,  y: 700, r: 6, fill: '#fbe3a1' },
        { x: 948,  y: 738, r: 5, fill: '#f7bfd0' },
        { x: 1048, y: 680, r: 5, fill: '#bfe1ea' },
        { x: 1138, y: 720, r: 6, fill: '#c9b6ec' },
        { x: 1198, y: 648, r: 5, fill: '#fbe3a1' },
        { x: 218,  y: 748, r: 5, fill: '#bfe1ea' },
        { x: 758,  y: 748, r: 5, fill: '#f7bfd0' },
        { x: 1010, y: 772, r: 6, fill: '#c9b6ec' },
        { x: 480,  y: 770, r: 5, fill: '#fbe3a1' },
      ].map(({ x, y, r, fill }) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />
      ))}
    </svg>
  );
}
