import { useAboutStats } from "@/lib/use-about-stats";

/**
 * About-section stat tiles. Values are derived from the live data source
 * (section collections + PROFILE.codingSince), never hard-coded.
 */
export function AboutStats({ className = "" }: { className?: string }) {
  const stats = useAboutStats();

  return (
    <ul className={`grid grid-cols-2 gap-4 self-start ${className}`}>
      {stats.map((s, idx) => {
        const topAccent =
          idx === 0
            ? "border-t-[3px] border-t-[#b7ff5a]"
            : idx === 1
              ? "border-t-[3px] border-t-[#7418e8]"
              : "border-t-[3px] border-t-[#626262]";

        const valueColor =
          idx === 0 ? "text-[#b7ff5a]" : idx === 1 ? "text-[#b685ff]" : "text-[#f4f4f0]";

        return (
          <li
            key={s.key}
            className={`border border-[#3b3b3b] bg-[#171717] p-5 shadow-[3px_3px_0_0_#000000] ${topAccent}`}
          >
            <p className={`font-display text-2xl font-bold sm:text-3xl ${valueColor}`}>{s.value}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#aaa99f]">
              {s.label}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
