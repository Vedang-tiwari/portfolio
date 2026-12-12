import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PROFILE, type Registration } from "@/lib/portfolio";

/**
 * 97x39 crisp pixel-art Earth sampled directly from the supplied reference
 * (`media_1796814143548_2e404213.jpg`, 1538x867 composition), with the cursor
 * artifact healed and the lower-left circular silhouette completed behind the
 * overlapping phone bezel. Zero animal/ape/NFT motifs.
 */
const EARTH_ROWS = [
  "........................................BSSSSSWSWWWWWWWWW........................................",
  ".....................................SSSSSSWWWWWSSSSSLLWWWWWWW...................................",
  "..................................SSSSSWWWWLSSSSLLLLLLLLLLLLWWWWW................................",
  "...............................OSSSGGGSSSLLGGGLLLLLLLLLLLLLLLLLWWWWW.............................",
  "..............................OOFFSSWBSWWWWLLBBLLWWSSSSSSSLLLLLLLLWWWW...........................",
  "............................FFSSSFFFWWWCSWBBICWWSWWWSSSSSSWLLLLLLLSSSWWW.........................",
  ".........................OFFFFFFFFFOLLLLOBBBBSCBSSSWWSSSSSIWWWLGLLLLLLLSSW.......................",
  "......................DOOFFFFFFFFFLLLLFFFOFBSWWCCCSWWWCBBSICBCCWWWLLLLSSLWW......................",
  "......................OOFFFFFFFFFIFFLLLFLFFFFFBBBBBCWBBBBOIIBBCCIIIIWWSWSLWWW....................",
  "....................OOFFFFFFFFFFILLLLLLLLLLFFFOFOFBOBDOOOODIBBBBBBIIIIWWWWWSWW...................",
  "..................FFOOFFFFFFFFFIIIILLLLLLLLFFFFFFFOCCBBBBBBBBBBBBBBIIIIWWWLLLLWW.................",
  ".................FFFFFFFFFFFFGGFGIGLLLSLLLFFFFFFFFFFFCOBBBBBBBOOBIIWIIICIIBGLLLLW................",
  "................FOFOFFBBBBGGGGGGGGGGLLLBLFFFFFFFFFFFFFCCCCBBBOOBBBIICCCCIIICWLLWSS...............",
  "...............FOOFFFFFFGGFGGGGGGGGGSLLLLLLFFFFBSIFFFFFFFFOIBOBIBBCCCOOBBCCIILLLLWW..............",
  "..............LFOFFLSSGFFFFGGGGGGGGGLLLIILLLLFFOFSFLCFFFFBDIBOISBOBWICBBIBBCILLLLSWS.............",
  ".............DCOOFFGSLFFFFFGGGGGGGGGLLLLILLLLGOFFLFCLFFFFGDICOIIBOBWICBBCBBCILLLLLSWD............",
  "............DOBBFFFGLGFFFGGFGGGGGGGGLLLLLGLLLLGGOFFDFFFDDBDWWBCCIOBIIIBBBCBBICBLBLLSWD...........",
  "...........DFCBFFFOGBBSSFGGFGGGGGGLLLLLLLLLLLLLLFDDDDOIFFFFWWWSCBOBWWIBBBBBBBCBBLLSSSWD..........",
  "...........OFCDFFDDFFOLFFGGGGGGGGGGGGGGGSSLGGGGLLBBBBCIIIIWWWWWCBBBIWCCCBBBBBCWICSSWLSW..........",
  "..........DFCCDDDDDDGDFGGGGGGGFFWFGFGWGIWWGGGGGGLWIIIIIIIWWWWWWIIIIICWWWBBBBBSWIWWWWLLWD.........",
  ".........DOODDDDDDFFDFGFFGGGGGDGGGWWGGWBBWWGGGGOLICIIIIIIIWWIIIIIIIBIIBWWWBBIWWWCSWSSSLWD........",
  "........DFFDDDDDDDDFFFFFGGGGGGGFGGSSIIWWWWWWGGGGIIIIOBIIIIIWBBIIIIBBBIIIIIIBIWWWWWWGGGGSWD.......",
  ".......DFFDDDDDDDDDDFFFGFGGGGGGGGGOCWWWWWWWWWGLLCDOOOOBBBIBIBBBBBBBBBBBIIBBBIWWWWSGSGGGSWWD......",
  ".......DDDDDDDDDDDGFFFFFFGGGGGGGGGFFSWWWWWIWWILWCDOOOOBBBBBIIBBBBBBBBBBBIIBBIIWWWWWLLGGSSWW......",
  ".......FDDDDDDDDDDDFFFFFFFGGGGGGGGFGSSSSCCIIIIIWICOOOOBBBBBBBBBBBBBBBBIIIBBBIIIWWWGGGGGGGLW......",
  ".......FDDDDDDDDDDFFGFFFFFGGGGGGGGFGGLLWSCCIIIIICBOOBBBBBBBBBBBBBBBWBBBBBBBBBIILSGGGGGGGGGWW.....",
  "......DDDDDDDDDDDDFGFFFGFFGGGGGGGGFGGLLLLCCOIIOIOOOOBBBBBBBBBBBBBBBBBBBBBBBBBICCIWGGGGGGGGSW.....",
  ".....DDDDDDDDDDDDGFFFFFLGFGFGGGDGWDDGLLLLDOOOOOOOOOOOOBBBBBBBBBBBBBBBBBBBBBBBIBCWCGGGGGGGGGWW....",
  ".....DDDDDDDDDDDDFFFFGGFGFFGGGGGGGGGGLLGGDOOOOOOOOOOOOBBBBBBBBBBBBBBBBBBBOOBIWWIIGGGGGGGGGGLW....",
  "....DDDDDDDDDDDDDFFFFFFFGGFGFGGGGWGGGLLGDDOOOOOOOOOOOOOOBBBBBBBBBBBBBBBBBBOOCCISGGGGGGGGGGGGWW...",
  "....DDDFFFFFFFFFFFFFFFFGGGFFFFFGGLIFGGLGDOOOOOBOOOOOOOOOOOBOOOBBBBBBBBBBBBOOBIILGGGGGGGGGGGGLW...",
  "...DDDFFFFFFFFFFFFFBFFFFFFFFFFFFFGGGGGFDOOOOOOOOOOOOOOOOOOOOBOBBBBBBBBBBWBOBBILLGGGGGGGGGGGGGSW..",
  "...DDDFFFFFFFFFFFFFFFFFFFFFFFFFFFFGGGFFGOOOOOOSOOBBBOOOOOOOOOBBBBBOOBBBBBBBOBBLGGGGGGGGGGGWGGSW..",
  "...DDDFFFFFFFFFFFDFFFFFFFFDCFFFFFFFGGLLLLOOOOSOSBSWOOBOOOOOOOOBBBBOOBBBBBBBOBBGGGGGGGGGGGGWWSSW..",
  "..DDDFFFFFFFFFFFFDFFFFFFFFDDFFFFFFFDGGLLBOOOOOSSOWSSOOOOOOOOOOBBBOOOOOOOOOOOBBBGGGGGGGGGGGWWSSWW.",
  "..DDDFFFFFFFFFFFFDDFFFFFFFFDFFDFDDDFGGGLLOOOOOOSSSSSBOOOOOOOOOBOOOOOOOOOOOOOCLLLGGGGGGGGSWWWWSSW.",
  "..DDDFFFFFFFFFFFFDDDFFFFFFFDDDDDDDFGDGGLLBBOOOOBOSOOOOOOOCOOOOOSSOOOOBOOOOOOOOOLGGGGWWWWWWWWWWSW.",
  "..DDDFFFFFFFFFFFFDDDDDDFFGDOOOOOOODDFDFLLBOBOOOOOOOOOOOOOOOOOOOOOOOOOBOOOOOOOOOFGGGWWWWWWWWWWWWSW",
  "..DDDFFFFFFFFFFFFDDDDDDDFDBOOOOOCOODDDDDDBBBOOBBBOOOOOOOOOOOOOOOOOOOOOOSOOOOOOOOOSFBWWWWWWWWWWSSW",
];

const EARTH_PALETTE: Record<string, string> = {
  D: "#152631", // deep navy / shadow rim
  O: "#1A6C90", // deep teal ocean
  B: "#2F8AAE", // mid ocean blue
  C: "#54B8C9", // shallow cyan
  I: "#A6E3D8", // pale aqua highlight
  F: "#346738", // deep forest green
  G: "#4F9449", // mid land green
  L: "#88C966", // lime-green land
  S: "#D1CEA3", // pale cream / sand rim
  W: "#F0EFDE", // clouds / polar off-white
};

interface PixelRun {
  x: number;
  y: number;
  w: number;
  fill: string;
}

const EARTH_RUNS: PixelRun[] = [];
EARTH_ROWS.forEach((row, y) => {
  let x = 0;
  while (x < row.length) {
    const ch = row.charAt(x);
    let end = x + 1;
    while (end < row.length && row.charAt(end) === ch) {
      end += 1;
    }
    const fill = EARTH_PALETTE[ch];
    if (fill) {
      EARTH_RUNS.push({ x, y, w: end - x, fill });
    }
    x = end;
  }
});

// Irregular darker pixel-tile texture (30x11 grid matching reference upper canvas)
const BG_DARK_TILES = [
  ".#.#.##.##################.###",
  ".#...##..##..#.###############",
  "...................#..########",
  "....................#.###.####",
  "...............#............##",
  "#.............................",
  "###...........................",
  "####...#......................",
  "#######.......................",
  "#......#......................",
  "#####.##.................#....",
];

const DARK_TILE_RECTS: Array<{ x: number; y: number }> = [];
BG_DARK_TILES.forEach((row, y) => {
  for (let x = 0; x < row.length; x += 1) {
    if (row.charAt(x) === "#") DARK_TILE_RECTS.push({ x, y });
  }
});

function BackgroundPixelGrid() {
  return (
    <svg
      viewBox="0 0 30 11"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 h-[65.6%] w-full"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <pattern id="footer-sq-grid" width="1" height="1" patternUnits="userSpaceOnUse">
          <path d="M 1 0 L 0 0 0 1" fill="none" stroke="#2B2B2B" strokeWidth="0.032" />
        </pattern>
      </defs>
      <rect width="30" height="11" fill="#1B1B1B" />
      {DARK_TILE_RECTS.map((tile, idx) => (
        <rect key={idx} x={tile.x} y={tile.y} width={1} height={1} fill="#111111" />
      ))}
      <rect width="30" height="11" fill="url(#footer-sq-grid)" />
    </svg>
  );
}

function ScreenGridBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundColor: "#161616",
        backgroundImage:
          "linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)",
        backgroundSize: "34px 34px",
      }}
    />
  );
}

function PhoneScreenContent({
  registration,
  href,
  fileName,
  onDownload,
  compact = false,
}: {
  registration: Registration | null;
  href: string;
  fileName: string;
  onDownload: () => void;
  compact?: boolean;
}) {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-[#161616] text-[#F2F2F2]">
      <ScreenGridBackdrop />

      <div className="relative z-10 flex flex-1 flex-col justify-between pt-[10%]">
        {/* Oversized clipped pixel heading */}
        <div className="overflow-hidden whitespace-nowrap px-1">
          <p
            className={`font-display uppercase leading-none tracking-[0.04em] text-[#F2F2F2] ${
              compact ? "text-2xl" : "text-[2.45cqw]"
            }`}
          >
            CONNECT/C
          </p>
        </div>

        {/* Two-column narrow uppercase monospaced copy + lime x x x marker */}
        <div
          className={`mt-[8%] grid grid-cols-[34%_66%] gap-2 px-[7%] font-mono uppercase leading-[1.35] text-[#D8D8D2] ${
            compact ? "text-[10px]" : "text-[0.68cqw]"
          }`}
        >
          <div>
            <p>
              CONNECT
              <br />
              WITH
              <br />
              VEDANG
            </p>
            <p
              className={`mt-[12%] font-bold tracking-[0.2em] text-[#B4FE83] ${
                compact ? "text-[11px]" : "text-[0.72cqw]"
              }`}
            >
              × × ×
            </p>
          </div>
          <p>
            EXPLORE VEDANG TIWARI&apos;S AI/ML BUILDS, TECHNICAL NOTES, CREDENTIALS AND ACCESS THE
            FULL RESUME &amp; CV VIA VERIFIED EMAIL.
          </p>
        </div>

        {/* Centered lime-green pixel CTA */}
        <div className="my-auto flex justify-center py-[10%]">
          {registration ? (
            <a
              href={href}
              download={fileName}
              onClick={onDownload}
              className={`text-center font-display uppercase leading-[1.35] text-[#B4FE83] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4FE83] ${
                compact ? "text-base" : "text-[1.22cqw]"
              }`}
            >
              ( DOWNLOAD
              <br />
              RESUME )
            </a>
          ) : (
            <Link
              to="/resume"
              className={`text-center font-display uppercase leading-[1.35] text-[#B4FE83] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4FE83] ${
                compact ? "text-base" : "text-[1.22cqw]"
              }`}
            >
              ( UNLOCK
              <br />
              RESUME )
            </Link>
          )}
        </div>
      </div>

      {/* Bottom dark grey bar with small lime pixel icon & label */}
      <div
        className={`relative z-10 flex items-center gap-2.5 border-t border-[#323232] bg-[#222222]/95 px-[7%] py-[6%] font-mono uppercase tracking-[0.08em] text-[#E6E6E0] ${
          compact ? "text-[11px]" : "text-[0.72cqw]"
        }`}
      >
        <span
          className="grid h-4 w-4 shrink-0 grid-cols-3 grid-rows-3 gap-[1px]"
          aria-hidden="true"
        >
          <span className="col-span-3 bg-[#B4FE83]" />
          <span className="bg-[#B4FE83]" />
          <span className="bg-[#161616]" />
          <span className="bg-[#B4FE83]" />
          <span className="col-span-3 bg-[#B4FE83]" />
        </span>
        <span className="truncate">{PROFILE.siteName}</span>
      </div>
    </div>
  );
}

export function EarthFooterFrame({
  registration,
  href,
  fileName,
  onDownload,
}: {
  registration: Registration | null;
  href: string;
  fileName: string;
  onDownload: () => void;
}) {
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
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden bg-[#1B1B1B]">
      {/* Edge-to-edge backdrop matching 65.5% upper grid / lower #B4FE83 lime split on ultra-wide viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-[65.5%] lg:block"
        style={{
          backgroundColor: "#1B1B1B",
          backgroundImage:
            "linear-gradient(to right, #2B2B2B 1px, transparent 1px), linear-gradient(to bottom, #2B2B2B 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[65.5%] hidden bg-[#B4FE83] lg:block"
      />

      {/* Desktop (>= 1024px): exact 1538x867 proportional overlapping reference layout */}
      <div
        className="relative mx-auto hidden w-full max-w-[1538px] overflow-hidden lg:block"
        style={{ aspectRatio: "1538 / 867", containerType: "inline-size" }}
      >
        {/* Layers 1 & 2: Charcoal background + square grid + irregular darker pixel tiles */}
        <BackgroundPixelGrid />

        {/* Layer 3: Centered pixel-art Earth */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-[12.3%] top-[13%] z-10 w-[73.8%] transition-transform duration-700 ease-out ${
            revealed ? "translate-y-0" : "translate-y-4"
          }`}
        >
          <svg
            viewBox="0 0 97 39"
            className="block h-auto w-full [image-rendering:pixelated]"
            shapeRendering="crispEdges"
            role="presentation"
          >
            {EARTH_RUNS.map((run, i) => (
              <rect key={i} x={run.x} y={run.y} width={run.w} height={1} fill={run.fill} />
            ))}
          </svg>
        </div>

        {/* Layer 4: Full-width solid bright lime horizontal band (starts at y = 568/867 = 65.5%) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-[65.5%] z-20 bg-[#B4FE83]"
        />

        {/* Layer 5: Left overlapping rounded black smartphone mockup (x=3.4%..25.0%, y=48.2%..) */}
        <div
          className="absolute bottom-[-2%] left-[3.4%] top-[48.2%] z-30 w-[21.6%] rounded-[2.2cqw] bg-[#040404] p-[0.62cqw] ring-1 ring-[#6A6A6A]"
          style={{ boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55)" }}
        >
          <div className="h-full w-full overflow-hidden rounded-[1.7cqw] border border-[#2B2B2B]">
            <PhoneScreenContent
              registration={registration}
              href={href}
              fileName={fileName}
              onDownload={onDownload}
            />
          </div>
        </div>

        {/* Layer 6: Large rounded black display panel entering from lower-right (x=31.15%, y=75.5%) */}
        <div className="absolute bottom-[-8%] left-[31.15%] right-[-6%] top-[75.5%] z-30 rounded-tl-[2.4cqw] bg-[#040404] p-[0.85cqw] ring-1 ring-[#5A5A5A]">
          <div className="relative h-full w-full overflow-hidden rounded-tl-[1.7cqw] border border-[#2B2B2B] bg-[#161616]">
            <ScreenGridBackdrop />
            <div className="relative z-10 overflow-hidden whitespace-nowrap pl-[6%] pt-[3.6%]">
              <p className="font-display text-[5.1cqw] uppercase leading-none tracking-[0.04em] text-[#F2F2F2]">
                COMMUNITY/
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive stacked layout (< 1024px) preserving Earth, lime band, phone & panel without overflow */}
      <div className="relative lg:hidden">
        <div className="relative overflow-hidden pt-10">
          <BackgroundPixelGrid />
          <div aria-hidden="true" className="relative z-10 mx-auto w-[112%] max-w-[740px] px-2">
            <svg
              viewBox="0 0 97 39"
              className="block h-auto w-full [image-rendering:pixelated]"
              shapeRendering="crispEdges"
              role="presentation"
            >
              {EARTH_RUNS.map((run, i) => (
                <rect key={i} x={run.x} y={run.y} width={run.w} height={1} fill={run.fill} />
              ))}
            </svg>
          </div>
        </div>

        <div className="bg-[#B4FE83] px-5 pb-10 pt-4 sm:px-8">
          <div className="mx-auto max-w-[1000px] md:grid md:grid-cols-[290px_1fr] md:items-end md:gap-6">
            <div className="mx-auto -mt-14 w-full max-w-[330px] rounded-[28px] bg-[#040404] p-2.5 ring-1 ring-[#6A6A6A] md:mx-0 md:-mt-20">
              <div className="h-[400px] overflow-hidden rounded-[22px] border border-[#2B2B2B]">
                <PhoneScreenContent
                  registration={registration}
                  href={href}
                  fileName={fileName}
                  onDownload={onDownload}
                  compact
                />
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-tl-[24px] rounded-tr-[24px] bg-[#040404] p-2.5 ring-1 ring-[#5A5A5A] md:mt-0 md:rounded-tr-none">
              <div className="relative overflow-hidden rounded-tl-[18px] rounded-tr-[18px] border border-[#2B2B2B] bg-[#161616] px-5 py-7 md:min-h-[260px] md:rounded-tr-none md:px-7 md:py-9">
                <ScreenGridBackdrop />
                <p className="relative z-10 truncate font-display text-2xl uppercase text-[#F2F2F2] sm:text-3xl md:text-4xl">
                  COMMUNITY/
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
