// DripDivider — the page's signature motif: a hand-piped icing drip that
// separates every major section, as if the page itself were being frosted.
// `from` is the colour the drip is made of (matches the section above),
// `to` is the background colour of the section below.
export default function DripDivider({ from = "#FFF8F0", to = "#FFFFFF", flip = false }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}
      style={{ backgroundColor: to }}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="w-full h-[48px] sm:h-[72px] block"
      >
        <path
          d="M0,0 L1440,0 L1440,40
             C1380,40 1366,70 1326,70
             C1286,70 1280,42 1240,42
             C1200,42 1192,78 1150,78
             C1108,78 1104,38 1062,38
             C1020,38 1014,66 972,66
             C930,66 926,46 884,46
             C842,46 836,72 794,72
             C752,72 748,40 706,40
             C664,40 660,68 618,68
             C576,68 572,44 530,44
             C488,44 484,74 442,74
             C400,74 396,36 354,36
             C312,36 308,64 266,64
             C224,64 220,42 178,42
             C136,42 132,70 90,70
             C48,70 44,40 0,40 Z"
          fill={from}
        />
      </svg>
    </div>
  );
}
