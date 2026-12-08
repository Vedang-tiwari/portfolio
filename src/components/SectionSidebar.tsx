/**
 * SectionSidebar — fixed pixel quick-navigation rail for the home page.
 *
 * Appears once the visitor scrolls past the hero and highlights the section
 * currently in view in deterministic document order, plus quick access to
 * Owner Studio (/owner).
 */
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  User,
  FolderGit2,
  Cpu,
  Trophy,
  BadgeCheck,
  NotebookPen,
  PenLine,
  Mail,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** id must match the element id rendered on the home page — same order. */
const NAV: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "certificates", label: "Certificates", icon: BadgeCheck },
  { id: "notes", label: "Notes", icon: NotebookPen },
  { id: "blog", label: "Blog", icon: PenLine },
  { id: "contact", label: "Contact", icon: Mail },
];

export function SectionSidebar() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    /**
     * Deterministic scroll-highlight logic:
     * walk sections in fixed order and keep the LAST one whose top edge has
     * passed an anchor line one-third down the viewport.
     */
    const onScroll = () => {
      setVisible(window.scrollY > 240);

      const anchor = window.innerHeight * 0.33;
      let current = NAV[0]!.id;
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - anchor <= 0) current = id;
        else break;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = NAV[NAV.length - 1]!.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className={cn(
        "fixed z-40 transition-all duration-300",
        "left-1/2 bottom-3 max-w-[calc(100vw-24px)] -translate-x-1/2 min-[1380px]:left-4 min-[1380px]:top-1/2 min-[1380px]:bottom-auto min-[1380px]:max-w-none min-[1380px]:translate-x-0 min-[1380px]:-translate-y-1/2",
        visible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none translate-y-3 opacity-0 min-[1380px]:translate-y-[calc(-50%+0.75rem)]",
      )}
    >
      <ul className="flex items-center gap-1 overflow-x-auto border border-[#3b3b3b] bg-[#171717]/95 p-1.5 shadow-[4px_4px_0_0_#000000] backdrop-blur min-[1380px]:flex-col min-[1380px]:gap-1.5">
        {NAV.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-label={label}
                aria-current={isActive ? "true" : undefined}
                title={label}
                className={cn(
                  "flex h-9 w-9 items-center justify-center border transition-colors min-[1380px]:h-10 min-[1380px]:w-10",
                  isActive
                    ? "border-[#b7ff5a] bg-[#b7ff5a] text-[#080808]"
                    : "border-transparent text-[#aaa99f] hover:border-[#7418e8] hover:bg-[#7418e8] hover:text-[#f4f4f0]",
                )}
              >
                <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
              </a>
            </li>
          );
        })}
        <li className="shrink-0 border-l border-[#3b3b3b] pl-1 min-[1380px]:border-l-0 min-[1380px]:border-t min-[1380px]:pl-0 min-[1380px]:pt-1.5">
          <Link
            to="/owner"
            aria-label="Owner Studio"
            title="Owner Studio"
            className="flex h-9 w-9 items-center justify-center border border-[#3b3b3b] bg-[#080808] text-[#b7ff5a] transition-colors hover:border-[#b7ff5a] hover:bg-[#7418e8] hover:text-[#f4f4f0] min-[1380px]:h-10 min-[1380px]:w-10"
          >
            <SlidersHorizontal className="h-[17px] w-[17px]" aria-hidden="true" />
          </Link>
        </li>
      </ul>
    </nav>
  );
}
