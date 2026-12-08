import { ArrowUpRight } from "lucide-react";
import { SOCIALS } from "@/lib/portfolio";
import { useOwner } from "@/lib/use-owner";

/**
 * "Contact Me" — read-only list of the owner's social/platform links.
 * Owner-managed links (from /owner) win over the defaults in portfolio.ts.
 * No add/delete controls here: visitors and owner see the same list.
 */
export function ConnectWithMe({
  title = "Contact Me",
  className = "",
}: {
  title?: string;
  className?: string;
}) {
  const { content } = useOwner();
  const links = content.socials ?? SOCIALS;

  return (
    <div className={className}>
      <div className="inline-flex items-center gap-2 border border-[#3b3b3b] bg-[#080808] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em]">
        <span className="h-2 w-2 bg-[#b7ff5a]" aria-hidden="true" />
        <span className="text-[#b7ff5a]">07 // CHANNELS</span>
      </div>
      <h2 className="mt-4 font-display text-[1.25rem] uppercase text-[#f4f4f0] sm:text-3xl">
        {title}
      </h2>
      <div className="rule-pixel mt-4 w-20" />
      {links.length === 0 ? (
        <p className="mt-6 border border-[#3b3b3b] bg-[#171717] p-4 font-mono text-xs uppercase tracking-[0.12em] text-[#aaa99f]">
          No links published yet.
        </p>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((s) => {
            const isMail = s.href.startsWith("mailto:");
            return (
              <li key={`${s.label}-${s.href}`}>
                <a
                  href={s.href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noreferrer noopener"}
                  className="group flex items-center justify-between gap-3 border border-[#3b3b3b] bg-[#171717] px-4 py-3.5 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#b7ff5a] hover:shadow-[3px_3px_0_0_#b7ff5a]"
                >
                  <div className="min-w-0">
                    <span className="block font-sans text-sm font-bold text-[#f4f4f0] group-hover:text-[#b7ff5a]">
                      {s.label}
                    </span>
                    {s.handle && (
                      <span className="mt-0.5 block truncate font-mono text-xs text-[#aaa99f]">
                        {s.handle}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#77766f] transition-colors group-hover:text-[#b7ff5a]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
