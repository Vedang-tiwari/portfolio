import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PROFILE, SECTIONS, SECTION_ORDER } from "@/lib/portfolio";
import { CvButton } from "./CvButton";

const NAV = [
  { to: "/about", label: "About" },
  ...SECTION_ORDER.map((k) => ({ to: SECTIONS[k].path, label: SECTIONS[k].label })),
  { to: "/owner", label: "Owner" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#3b3b3b] bg-[#101010]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-5 sm:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          {/* 2x2 cyber-brutalist pixel brand mark */}
          <span
            className="grid h-6 w-6 grid-cols-2 grid-rows-2 border border-[#f4f4f0]"
            aria-hidden="true"
          >
            <span className="bg-[#b7ff5a]" />
            <span className="bg-[#7418e8]" />
            <span className="bg-[#202020]" />
            <span className="bg-[#f4f4f0]" />
          </span>
          <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#f4f4f0] transition-colors group-hover:text-[#b7ff5a] sm:text-sm">
            {PROFILE.siteName}
          </span>
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-0.5 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap border-b-2 border-transparent px-1.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#aaa99f] transition-colors hover:bg-[#171717] hover:text-[#f4f4f0] min-[1200px]:px-2.5 min-[1200px]:text-xs min-[1200px]:tracking-[0.1em]"
              activeProps={{
                className: "!border-[#b7ff5a] bg-[#171717] font-semibold !text-[#b7ff5a]",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <div className="hidden shrink-0 sm:block">
            <CvButton size="sm" />
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center border border-[#3b3b3b] bg-[#171717] transition-colors hover:border-[#b7ff5a] lg:hidden"
          >
            <span className="flex flex-col gap-[4px]">
              <span className="h-[2px] w-4 bg-[#b7ff5a]" />
              <span className="h-[2px] w-4 bg-[#f4f4f0]" />
              <span className="h-[2px] w-4 bg-[#7418e8]" />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="pixel-grid border-t border-[#3b3b3b] px-5 py-4 sm:px-8 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center border border-[#3b3b3b] bg-[#171717] px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#aaa99f] hover:border-[#b7ff5a] hover:text-[#f4f4f0]"
                  activeProps={{
                    className: "!border-[#b7ff5a] bg-[#202020] font-bold !text-[#b7ff5a]",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 sm:hidden">
            <CvButton size="sm" />
          </div>
        </nav>
      )}
    </header>
  );
}
