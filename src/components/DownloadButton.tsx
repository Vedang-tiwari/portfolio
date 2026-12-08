import { Download, Lock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useOwner } from "@/lib/use-owner";
import { useRegistration } from "@/lib/use-registration";
import { PROFILE } from "@/lib/portfolio";

type Kind = "resume" | "cv";

const LABELS: Record<Kind, string> = { resume: "Resume", cv: "CV" };

/**
 * Download button for the owner's resume / CV.
 *
 * Visitors must complete 6-digit OTP registration before the download link
 * unlocks; until then, routes them to /resume. Uses the owner-uploaded file
 * when present, otherwise the static fallback in /public/cv.
 */
export function DownloadButton({ kind, size = "md" }: { kind: Kind; size?: "sm" | "md" }) {
  const { content } = useOwner();
  const { registration } = useRegistration();

  const uploaded = content[kind];
  const href = uploaded?.dataUrl ?? PROFILE.cvUrl;
  const fileName = uploaded?.name ?? PROFILE.cvFileName;

  const base =
    size === "sm"
      ? "inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b7ff5a]"
      : "inline-flex items-center gap-2 border-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b7ff5a]";

  const unlockedStyle =
    "border-[#b7ff5a] bg-[#b7ff5a] text-[#080808] shadow-[3px_3px_0_0_#000000] hover:bg-[#c5ff69]";
  const lockedStyle =
    "border-[#b7ff5a] bg-[#101010] text-[#b7ff5a] shadow-[3px_3px_0_0_#7418e8] hover:bg-[#b7ff5a] hover:text-[#080808]";
  const icon = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  if (!registration) {
    return (
      <Link to="/resume" className={`${base} ${lockedStyle}`}>
        <Lock className={icon} aria-hidden="true" />
        Register to Unlock {LABELS[kind]}
      </Link>
    );
  }

  const handleDownloadClick = () => {
    if (registration) {
      fetch("/api/register-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "notify-download",
          email: registration.email,
          name: registration.name,
        }),
      }).catch(() => {});
    }
  };

  return (
    <a
      href={href}
      download={fileName}
      onClick={handleDownloadClick}
      className={`${base} ${unlockedStyle}`}
    >
      <Download className={icon} aria-hidden="true" />
      Download {LABELS[kind]}
    </a>
  );
}
