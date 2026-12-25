const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
};
const star = (points, outer, inner, turn = 0) =>
  `M${Array.from({ length: points * 2 }, (_, i) => polar(i % 2 ? inner : outer, turn + (180 / points) * i)).join("L")}Z`;
const square = (r, turn) => `M${[0, 90, 180, 270].map((d) => polar(r, d + turn)).join("L")}Z`;

/** Khatam: the eight-fold star of Islamic geometry, built up in interlaced layers. */
export function Khatam() {
  // {8/3}: every third point of an octagon, one unbroken line
  const weave = `M${Array.from({ length: 8 }, (_, i) => polar(134, i * 135)).join("L")}Z`;
  return (
    <svg className="khatam" viewBox="-200 -200 400 400" aria-hidden="true">
      <path className="fill" d={star(8, 192, 147)} />
      {[square(192, 0), square(192, 45), square(180, 0), square(180, 45), weave, star(8, 80, 66)].map((d) => (
        <path key={d} pathLength="1" d={d} />
      ))}
    </svg>
  );
}

const ICONS = {
  wedding: (
    <>
      <circle cx="-15" cy="9" r="25" />
      <circle cx="15" cy="9" r="25" />
      <path d="M-24-17L-31-29L-23-37H-7L1-29L-6-17M-31-29H1M-23-37L-15-17L-7-37" />
    </>
  ),
  reception: (
    <>
      <path d="M0-52V-40M-9-40H9L22-22H-22ZM-22-22L-27 24H27L22-22M-9-22L-11 24M9-22L11 24M-27 24L-16 38H16L27 24M0 38V50" />
      <path className="dot" d="M0-8C8 3 7 13 0 14C-7 13-8 3 0-8Z" />
    </>
  )
};

export function EventIcon({ id }) {
  return (
    <svg className="event-icon" viewBox="-60 -60 120 120" aria-hidden="true">
      {ICONS[id]}
    </svg>
  );
}

/** Scalloped jharokha outline, reusable as a CSS clip-path. */
export function Shapes() {
  return (
    <svg width="0" height="0" className="shapes" aria-hidden="true">
      <clipPath id="plaque" clipPathUnits="objectBoundingBox">
        <path d="M.5 0C.54 .05 .6 .055 .66 .055C.72 .055 .77 .08 .79 .13C.87 .13 .91 .18 .91 .26C.96 .29 .985 .34 .98 .4C.975 .44 .985 .47 1 .5C.985 .53 .975 .56 .98 .6C.985 .66 .96 .71 .91 .74C.91 .82 .87 .87 .79 .87C.77 .92 .72 .945 .66 .945C.6 .945 .54 .95 .5 1C.46 .95 .4 .945 .34 .945C.28 .945 .23 .92 .21 .87C.13 .87 .09 .82 .09 .74C.04 .71 .015 .66 .02 .6C.025 .56 .015 .53 0 .5C.015 .47 .025 .44 .02 .4C.015 .34 .04 .29 .09 .26C.09 .18 .13 .13 .21 .13C.23 .08 .28 .055 .34 .055C.4 .055 .46 .05 .5 0Z" />
      </clipPath>
      <clipPath id="window" clipPathUnits="objectBoundingBox">
        <path d="M.5 0C.53 .05 .58 .07 .64 .07C.7 .07 .74 .09 .77 .13C.83 .12 .88 .15 .9 .21C.96 .22 1 .28 1 .35V.93C.97 .93 .95 .96 .95 1H.05C.05 .96 .03 .93 0 .93V.35C0 .28 .04 .22 .1 .21C.12 .15 .17 .12 .23 .13C.26 .09 .3 .07 .36 .07C.42 .07 .47 .05 .5 0Z" />
      </clipPath>
    </svg>
  );
}
