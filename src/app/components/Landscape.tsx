// Ink-wash mountain landscape: Shaolin Temple on its terrace below a low sun
// (a moon in dark mode), its mountain gate on the slope, a pagoda forest on
// the far hill, layered ridges fading into mist and a pine on the rocks.
// An artist's impression – no plaque text or official marks.
// Colours come from CSS variables in globals.css.
//
// The drawing is 1600 × 900 and covers its box ("slice"). Anchored to the
// right, so on narrow screens the sun, temple and pine stay in view. How much
// of the top and bottom is cut depends on the box's shape, so pages fade the
// bottom into the background themselves (a CSS overlay), not in the drawing.

const STARS: [number, number, number][] = [
  [120, 80, 1.4], [260, 150, 1.1], [380, 60, 1.6], [520, 120, 1.2], [640, 40, 1.4],
  [760, 160, 1.1], [880, 90, 1.7], [980, 40, 1.2], [1100, 120, 1.3], [1220, 70, 1.6],
  [1340, 140, 1.1], [1460, 60, 1.5], [1550, 170, 1.2], [300, 250, 1], [690, 240, 1.2],
  [1420, 260, 1], [40, 190, 1.3], [1010, 200, 0.9],
];

// Foliage pads of the pine: [cx, cy, rx, ry].
const PINE_PADS: [number, number, number, number][] = [
  [1322, 606, 60, 13], [1300, 598, 30, 9], [1350, 598, 34, 10],
  [1510, 634, 50, 12], [1530, 626, 26, 8],
  [1462, 578, 44, 11], [1478, 571, 22, 7],
  [1336, 553, 46, 11], [1318, 546, 22, 7],
  [1398, 538, 40, 11], [1404, 529, 22, 8],
];

function rect(x: number, y: number, w: number, h: number) {
  return `M${x} ${y}h${w}v${h}h${-w}Z`;
}

/** A tiered pagoda (stupa) standing on (0, 0), drawn upward. */
function pagodaPath(tiers: number) {
  const parts = [rect(-19, -6, 38, 6)];
  let y = -6;
  let w = 26;
  let h = 14;
  for (let tier = 0; tier < tiers; tier++) {
    parts.push(rect(-w / 2, y - h, w, h));
    y -= h;
    const half = (w + 14) / 2;
    // Eave with upturned tips.
    parts.push(
      `M${-half} ${y + 1}Q0 ${y - 3} ${half} ${y + 1}L${half + 2} ${y - 4}Q0 ${y - 8} ${-half - 2} ${y - 4}Z`,
    );
    y -= 4;
    w *= 0.86;
    h *= 0.82;
  }
  parts.push(`M-1.6 ${y}L-0.8 ${y - 20}L0.8 ${y - 20}L1.6 ${y}Z`);
  return parts.join("");
}

// The Pagoda Forest on the far hill: [x, y, scale, tiers].
const STUPAS: [number, number, number, number][] = [
  [916, 451, 0.24, 5], [938, 444, 0.34, 7], [955, 441, 0.2, 3],
  [971, 437, 0.28, 5], [990, 434, 0.4, 7], [1008, 432, 0.22, 4],
];

/**
 * A hall roof seen from the front: concave slopes, eaves that turn up at the
 * tips and a ridge with a curled ornament at each end. The eave line is at y,
 * the ridge h above it; w and ridge are half-widths.
 */
function roofPath(cx: number, y: number, w: number, h: number, ridge: number, lift: number) {
  const left = cx - w, right = cx + w, rl = cx - ridge, rr = cx + ridge, top = y - h;
  const pull = (w - ridge) * 0.2;
  return (
    `M${left} ${y - lift}Q${cx} ${y + lift} ${right} ${y - lift}` +
    `Q${rr + pull} ${y - h * 0.3} ${rr} ${top}L${rl} ${top}Q${rl - pull} ${y - h * 0.3} ${left} ${y - lift}Z` +
    rect(rl - 1, top - 3, ridge * 2 + 2, 3) +
    `M${rr} ${top - 2}q5 -1 6 -9q2 6 -1 9Z` +
    `M${rl} ${top - 2}q-5 -1 -6 -9q-2 6 1 9Z`
  );
}

// The temple, standing on (0, 0): a double-roofed main hall flanked by two
// smaller halls, all on a stone terrace.
const SIDE_HALLS = [-125, 125];
const TEMPLE = {
  walls: [rect(-66, -40, 132, 32), rect(-52, -60, 104, 8), ...SIDE_HALLS.map((x) => rect(x - 22, -30, 44, 22))].join(""),
  doors: [
    ...[-48, -24, 0, 24, 48].map((x) => rect(x - 6, -32, 12, 24)),
    ...SIDE_HALLS.map((x) => rect(x - 5, -24, 10, 16)),
  ].join(""),
  roofs: [
    roofPath(0, -60, 76, 26, 36, 6),
    roofPath(0, -40, 92, 12, 70, 6),
    ...SIDE_HALLS.map((x) => roofPath(x, -30, 32, 15, 14, 4)),
    rect(-155, -8, 310, 8),
  ].join(""),
};

// The mountain gate, standing on (0, 0): arched doorway and a (blank) name plaque.
const GATE = {
  ground: rect(-30, 0, 60, 18),
  walls: rect(-22, -30, 44, 30),
  door: "M-8 0V-12A8 8 0 0 1 8 -12V0Z",
  plaque: rect(-8, -28, 16, 6),
  roof: roofPath(0, -30, 32, 13, 16, 4),
};

/** `foreground={false}` leaves out the pine and rocks, for short banners. */
export function Landscape({ className, foreground = true }: { className?: string; foreground?: boolean }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMaxYMid slice"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id="ls-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ls-sky-top" />
          <stop offset="0.75" className="ls-sky-bottom" />
        </linearGradient>
        <radialGradient id="ls-glow">
          <stop offset="0" className="ls-glow" stopOpacity="0.5" />
          <stop offset="1" className="ls-glow" stopOpacity="0" />
        </radialGradient>
        {/* Each mist band ends below the top of the next ridge, so its
            lower edge is always hidden. */}
        <linearGradient id="ls-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ls-mist" stopOpacity="0" />
          <stop offset="0.5" className="ls-mist" stopOpacity="0.92" />
          <stop offset="1" className="ls-mist" stopOpacity="0.92" />
        </linearGradient>
      </defs>

      {/* Sky, stars (dark mode only), sun or moon */}
      <rect width="1600" height="900" fill="url(#ls-sky)" />
      {STARS.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} className="ls-star" />
      ))}
      <circle cx="1150" cy="395" r="320" fill="url(#ls-glow)" />
      <circle cx="1150" cy="395" r="105" className="ls-sun" />
      <rect x="930" y="352" width="400" height="9" rx="4.5" className="ls-streak" opacity="0.6" />
      <rect x="1090" y="378" width="260" height="6" rx="3" className="ls-streak" opacity="0.5" />

      {/* Birds */}
      <g className="birds">
        <path className="ls-bird" d="M990 286q7-7 14 0q7-7 14 0" />
        <path className="ls-bird" d="M1026 306q5-5 10 0q5-5 10 0" />
        <path className="ls-bird" d="M962 314q5-5 10 0q5-5 10 0" />
      </g>

      {/* Far ridge, with the Pagoda Forest */}
      <path
        className="ls-ridge-1"
        d="M0 520C90 500 160 470 240 468C320 466 360 500 430 492C500 484 540 440 610 436C680 432 720 470 790 474C860 478 900 445 970 432C1030 421 1070 432 1110 428C1160 424 1190 400 1240 392C1300 383 1340 410 1400 418C1470 428 1530 400 1600 392V900H0Z"
      />
      {STUPAS.map(([x, y, s, tiers]) => (
        <path key={x} d={pagodaPath(tiers)} className="ls-ridge-2" transform={`translate(${x} ${y}) scale(${s})`} />
      ))}
      <rect x="-60" y="420" width="1720" height="230" fill="url(#ls-mist)" className="mist-drift" />

      {/* Middle ridge, levelled at the top for the temple terrace */}
      <path
        className="ls-ridge-2"
        d="M0 640C70 610 130 570 200 560C270 550 300 585 360 580C420 575 450 530 500 522C550 514 580 548 640 556C700 564 740 540 800 536C860 532 900 560 960 566C1000 566 1020 548 1032 520C1040 492 1040 470 1046 460L1434 460C1444 470 1456 494 1476 512C1506 536 1540 515 1600 500V900H0Z"
      />

      {/* Shaolin Temple and its mountain gate */}
      <g transform="translate(998 560) scale(1.2)" className="ls-gate">
        <path d={GATE.ground} className="ls-ridge-2" />
        <path d={GATE.walls} className="ls-wall" />
        <path d={GATE.door} className="ls-door" />
        <path d={GATE.plaque} className="ls-plaque" />
        <path d={GATE.roof} className="ls-ridge-3" />
      </g>
      <g transform="translate(1240 460) scale(1.25)">
        <path d={TEMPLE.walls} className="ls-wall" />
        <path d={TEMPLE.doors} className="ls-door" />
        <path d={TEMPLE.roofs} className="ls-ridge-3" />
      </g>
      <rect x="-60" y="540" width="1720" height="230" fill="url(#ls-mist)" className="mist-drift-slow" />

      {/* Near ridge */}
      <path
        className="ls-ridge-3"
        d="M0 760C80 730 150 690 230 684C310 678 350 715 420 720C490 725 540 690 610 682C690 673 730 705 800 712C870 719 920 690 990 676C1060 662 1100 640 1170 636C1240 632 1280 660 1340 668C1400 676 1460 650 1520 640C1560 634 1585 636 1600 638V900H0Z"
      />
      <rect x="-60" y="660" width="1720" height="241" fill="url(#ls-mist)" opacity="0.6" className="mist-drift" />

      {/* Foreground rocks and pine */}
      {foreground ? (
        <g>
          <path className="ls-ridge-4" d="M0 900V820C70 818 140 835 220 858C260 870 300 885 330 900Z" />
          <path
            className="ls-ridge-4"
            d="M1000 900C1060 855 1130 820 1210 805C1290 790 1340 770 1400 752C1460 734 1530 722 1600 716V900Z"
          />
          <path
            className="ls-ridge-4"
            d="M1444 748C1446 700 1432 668 1412 640C1394 614 1386 590 1392 556L1400 557C1396 588 1404 610 1421 634C1442 663 1458 698 1460 748Z"
          />
          <path className="ls-branch" strokeWidth="5" d="M1418 640C1395 628 1365 620 1330 612" />
          <path className="ls-branch" strokeWidth="5" d="M1428 655C1455 650 1480 646 1505 638" />
          <path className="ls-branch" strokeWidth="4" d="M1404 602C1422 594 1440 588 1460 582" />
          <path className="ls-branch" strokeWidth="4" d="M1394 576C1378 570 1360 564 1340 556" />
          {PINE_PADS.map(([cx, cy, rx, ry]) => (
            <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} className="ls-ridge-4" />
          ))}
        </g>
      ) : null}
    </svg>
  );
}
