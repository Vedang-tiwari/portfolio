import { useEffect, useRef, useState } from "react";

/**
 * Signature Pixelated Earth closing frame (from CARTOONUI.md & VEDANGSUI.md Section 9).
 * Original pixel-mosaic SVG emerging from the bottom dark grid directly above
 * the public footer. Purely decorative (aria-hidden), zero animal/ape imagery,
 * zero horizontal overflow, and static under prefers-reduced-motion.
 */

// 36x18 pixel grid encoding a stylized top-hemisphere pixel globe:
// '.' = transparent, 'D' = deep shadow ocean, 'O' = ocean teal, 'C' = shallow cyan,
// 'G' = deep green land, 'L' = lime continent, 'S' = pale sand highlight, 'I' = polar cap
const EARTH_ROWS = [
  "..............IIIIIIII..............",
  "..........IIIICCCCCCCCOOOO..........",
  "........IICCCGGGGLLGGGCOOOOO........",
  "......CCGGGLLLLSSLLLLGGCOOOOOO......",
  ".....CCGGLLLLSSSSLLLLLGCOOOOOOO.....",
  "....OOOGGLLLSSLLGGGLLLGGOOOOOOOO....",
  "...OOOOOGGGLLLLGCOOOOGGGGOOOOOODD...",
  "..OOOOOOOGGLLLCOOOOOOGGLLLGOOOOODD..",
  "..OOOOOOOGGLLCOOOOOOGGGLLLLLGOOODD..",
  ".OOOOOOOOOGGCOOOOOOGGLLSSSLLLGOOODD.",
  ".OOOOOOGGGOOOOOOOOOGGLLSSLLLLGGOODD.",
  ".OOOOOGGLLGGOOOOOOOGGLLLLLLLGGGODDD.",
  "OOOOOOGGLLLLGOOOOOOOGGLLLLGGGGOODDDD",
  "OOOOOOGGLLSLGOOOOOOOOGGGGGGGGOOODDDD",
  "OOOOOOOGGLLLGOOOOOOOOOGGGGGGOOOODDDD",
  "OOOOOOOOGGGGOOOOOOOOOOOGGGGOOOODDDDD",
  "OOOOOOOOOGGOOOOOOOOOOOOOGGOOOODDDDDD",
  "DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD",
];

const PALETTE: Record<string, string> = {
  I: "#d8f5e5",
  C: "#2a8bb0",
  O: "#14536e",
  D: "#0a2838",
  G: "#3c9d43",
  L: "#b7ff5a",
  S: "#e6dfa8",
};

const PIXEL_RECTS: Array<{ x: number; y: number; fill: string }> = [];
EARTH_ROWS.forEach((row, y) => {
  for (let x = 0; x < row.length; x += 1) {
    const ch = row.charAt(x);
    const fill = PALETTE[ch];
    if (fill) {
      PIXEL_RECTS.push({ x, y, fill });
    }
  }
});

// Subtle space dither blocks floating around the planet silhouette
const SPACE_DITHER = [
  { x: 4, y: 3, fill: "#3b3b3b" },
  { x: 7, y: 1, fill: "#b7ff5a" },
  { x: 28, y: 1, fill: "#7418e8" },
  { x: 31, y: 4, fill: "#3b3b3b" },
  { x: 2, y: 7, fill: "#7418e8" },
  { x: 33, y: 8, fill: "#b7ff5a" },
  { x: 1, y: 12, fill: "#3b3b3b" },
  { x: 34, y: 12, fill: "#3b3b3b" },
];

export function EarthFooterFrame() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pixel-grid relative overflow-hidden border-t border-[#3b3b3b] pt-14"
      aria-hidden="true"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="rule-lime w-full" />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span className="inline-flex items-center gap-2 text-[#b7ff5a]">
            <span className="h-2 w-2 bg-[#b7ff5a]" />
            GLOBAL SYSTEMS / CONNECTED
          </span>
          <span className="text-[#aaa99f]">BUILDING SYSTEMS THAT REACH BEYOND THE SCREEN.</span>
        </div>
      </div>

      {/* Pixelated Earth rising from the bottom boundary */}
      <div className="mt-10 flex justify-center overflow-hidden px-2">
        <div
          className={`w-[108vw] max-w-[760px] transition-transform duration-700 ease-out sm:w-[82vw] lg:w-[60%] ${
            revealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-90"
          }`}
        >
          <svg
            viewBox="0 0 36 18"
            className="block h-auto w-full [image-rendering:pixelated]"
            shapeRendering="crispEdges"
            role="presentation"
          >
            {SPACE_DITHER.map((px, i) => (
              <rect key={`d-${i}`} x={px.x} y={px.y} width={1} height={1} fill={px.fill} />
            ))}
            {PIXEL_RECTS.map((px, i) => (
              <rect key={`e-${i}`} x={px.x} y={px.y} width={1} height={1} fill={px.fill} />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
