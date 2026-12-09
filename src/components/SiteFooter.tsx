import { Link } from "@tanstack/react-router";
import { PROFILE, SECTIONS, SECTION_ORDER, SOCIALS } from "@/lib/portfolio";
import { useOwner } from "@/lib/use-owner";
import { useRegistration } from "@/lib/use-registration";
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
      {/* Reference-matched Earth + Lime band + Phone + Lower-right Panel composition */}
      <EarthFooterFrame
        registration={registration}
        href={href}
        fileName={fileName}
        onDownload={notifyDownload}
      />

      {/* Functional portfolio footer bar seamlessly continuing the dark grid base */}
      <div className="border-t border-[#2B2B2B] bg-[#0A0A0A] text-[#F2F2F2]">
        <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-12 min-[1380px]:pb-12 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-base font-bold uppercase tracking-[0.12em] text-[#B4FE83]">
                {PROFILE.siteName}
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#aaa99f]">
                {PROFILE.degree} — {PROFILE.role}, {PROFILE.location}.
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-3 inline-block font-mono text-xs text-[#F2F2F2] underline decoration-[#B4FE83] decoration-2 underline-offset-4 hover:text-[#B4FE83]"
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
                      className="font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:text-[#B4FE83]"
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
                    className="font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:text-[#B4FE83]"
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
                      className="font-mono text-xs uppercase tracking-[0.1em] text-[#B4FE83] underline underline-offset-4 hover:text-[#c5ff69]"
                    >
                      Download CV
                    </a>
                  ) : (
                    <Link
                      to="/resume"
                      className="font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:text-[#B4FE83]"
                    >
                      Register to unlock CV
                    </Link>
                  )}
                </li>
                <li>
                  <Link
                    to="/owner"
                    className="font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:text-[#B4FE83]"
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
                        className="font-mono text-xs text-[#aaa99f] transition-colors hover:text-[#B4FE83]"
                      >
                        <span className="uppercase tracking-[0.08em] text-[#F2F2F2]">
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

          <div className="mt-10 border-t border-[#2B2B2B] pt-6">
            <p className="font-mono text-xs text-[#77766f]">
              © {new Date().getFullYear()} {PROFILE.name}. Built with React + TanStack Router.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
