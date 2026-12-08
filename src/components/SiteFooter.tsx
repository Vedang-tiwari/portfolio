import { Link } from "@tanstack/react-router";
import { PROFILE, SECTIONS, SECTION_ORDER, SOCIALS } from "@/lib/portfolio";
import { useRegistration } from "@/lib/use-registration";
import { useOwner } from "@/lib/use-owner";
import { EarthFooterFrame } from "./EarthFooterFrame";

export function SiteFooter() {
  const { registration } = useRegistration();
  const { content } = useOwner();

  const uploaded = content.cv;
  const href = uploaded?.dataUrl ?? PROFILE.cvUrl;
  const fileName = uploaded?.name ?? PROFILE.cvFileName;
  const socials = content.socials ?? SOCIALS;

  const notifyDownload = () => {
    if (!registration) return;
    fetch("/api/register-cv", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "notify-download",
        email: registration.email,
        name: registration.name,
      }),
    }).catch(() => {});
  };

  return (
    <footer className="mt-20">
      {/* Signature Pixelated Earth closing frame */}
      <EarthFooterFrame />

      {/* Electric-purple stepped pixel edge into deep black end screen */}
      <div className="pixel-checker-purple" aria-hidden="true" />
      <div className="border-t-2 border-[#7418e8] bg-[#080808] text-[#f4f4f0]">
        <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-12 min-[1380px]:pb-12 sm:px-8">
          {/* Retro transmission banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3b3b3b] pb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#b685ff]">
                [STATUS // END OF TRANSMISSION]
              </p>
              <p className="mt-3 font-display text-xl uppercase leading-snug text-[#f4f4f0] sm:text-2xl">
                THANKS FOR SCROLLING
                <span className="animate-pixel-blink ml-2 inline-block text-[#b7ff5a]">_</span>
              </p>
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 border-2 border-[#b7ff5a] bg-[#b7ff5a] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#080808] shadow-[4px_4px_0_0_#7418e8] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              INITIATE CONTACT ↗
            </a>
          </div>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-base font-bold uppercase tracking-[0.12em] text-[#b7ff5a]">
                {PROFILE.siteName}
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#aaa99f]">
                {PROFILE.degree} — {PROFILE.role}, {PROFILE.location}.
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-3 inline-block font-mono text-xs text-[#f4f4f0] underline decoration-[#b7ff5a] decoration-2 underline-offset-4 hover:text-[#b7ff5a]"
              >
                {PROFILE.email}
              </a>
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#b685ff]">
                Portfolio
              </p>
              <ul className="mt-3 space-y-2">
                {SECTION_ORDER.map((key) => (
                  <li key={key}>
                    <Link
                      to={SECTIONS[key].path}
                      className="font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:text-[#b7ff5a]"
                    >
                      {SECTIONS[key].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#b685ff]">
                More
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    to="/about"
                    className="font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:text-[#b7ff5a]"
                  >
                    About me
                  </Link>
                </li>
                <li>
                  {registration ? (
                    <a
                      href={href}
                      download={fileName}
                      onClick={notifyDownload}
                      className="font-mono text-xs uppercase tracking-[0.1em] text-[#b7ff5a] underline underline-offset-4 hover:text-[#c5ff69]"
                    >
                      Download CV
                    </a>
                  ) : (
                    <Link
                      to="/resume"
                      className="font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:text-[#b7ff5a]"
                    >
                      Register to unlock CV
                    </Link>
                  )}
                </li>
                <li>
                  <Link
                    to="/owner"
                    className="font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:text-[#b7ff5a]"
                  >
                    Owner studio
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#b685ff]">
                Elsewhere
              </p>
              <ul className="mt-3 space-y-2">
                {socials.map((s) => {
                  const isMail = s.href.startsWith("mailto:");
                  return (
                    <li key={`${s.label}-${s.href}`}>
                      <a
                        href={s.href}
                        target={isMail ? undefined : "_blank"}
                        rel={isMail ? undefined : "noreferrer noopener"}
                        className="font-mono text-xs text-[#aaa99f] transition-colors hover:text-[#b7ff5a]"
                      >
                        <span className="uppercase tracking-[0.08em] text-[#f4f4f0]">
                          {s.label}
                        </span>{" "}
                        {s.handle && <span className="text-[#77766f]">{s.handle}</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-[#3b3b3b] pt-6">
            <p className="font-mono text-xs text-[#77766f]">
              © {new Date().getFullYear()} {PROFILE.name}. Built with React + TanStack Router.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
