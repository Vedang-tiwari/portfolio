import { createFileRoute } from "@tanstack/react-router";
import { AboutStats } from "@/components/AboutStats";
import { AboutText } from "@/components/AboutText";
import { ConnectWithMe } from "@/components/ConnectWithMe";
import { CvButton } from "@/components/CvButton";
import { GitHubActivity } from "@/components/GitHubActivity";
import { SectionIndex } from "@/components/PixelPrimitives";
import { PROFILE } from "@/lib/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vedang Tiwari" },
      {
        name: "description",
        content:
          "Vedang Tiwari: final-year B.Tech CSE (AIML) student working on applied machine learning, AI engineering and forward-deployed engineering.",
      },
      { property: "og:title", content: "About — Vedang Tiwari" },
      {
        property: "og:description",
        content: "Final-year CSE (AIML) student working on applied ML and AI engineering.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <section className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8">
      <SectionIndex index="00" label="PROFILE DOSSIER" />
      <h1 className="mt-5 font-display text-[1.35rem] uppercase text-[#f4f4f0] sm:text-3xl lg:text-4xl">
        About me
      </h1>
      <div className="rule-pixel mt-6 w-28" />

      {/* Owner-editable copy (see /owner); falls back to PROFILE.about */}
      <AboutText className="mt-8 border border-[#3b3b3b] bg-[#171717] p-6 text-base text-[#aaa99f] shadow-[4px_4px_0_0_#000000] sm:p-8 sm:text-lg" />

      <AboutStats className="mt-8" />

      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          { k: "Education", v: PROFILE.degree, href: undefined },
          { k: "Role", v: PROFILE.role, href: undefined },
          { k: "Based in", v: PROFILE.location, href: undefined },
          { k: "Email", v: PROFILE.email, href: `mailto:${PROFILE.email}` },
        ].map((row) => (
          <div
            key={row.k}
            className="border border-[#3b3b3b] bg-[#171717] p-4 transition-colors hover:border-[#b7ff5a]"
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#b7ff5a]">
              {row.k}
            </dt>
            <dd className="mt-1.5 font-sans text-sm font-medium text-[#f4f4f0]">
              {row.href ? (
                <a
                  href={row.href}
                  className="underline decoration-[#b7ff5a] decoration-2 underline-offset-4 hover:text-[#b7ff5a]"
                >
                  {row.v}
                </a>
              ) : (
                row.v
              )}
            </dd>
          </div>
        ))}
      </dl>

      {/* Live GitHub contribution graph (24h cached + SWR) */}
      <GitHubActivity variant="full" className="mt-12" />

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <CvButton />
      </div>

      {/* Connect with Me — owner-managed links, view-only for everyone */}
      <ConnectWithMe className="mt-16" />
    </section>
  );
}
