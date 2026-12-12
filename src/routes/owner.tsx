import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { FileUp, Lock, LogOut, Plus, Save, ShieldAlert, Trash2, X } from "lucide-react";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { DynamicPlaceholderInput } from "@/components/DynamicPlaceholderField";
import { OwnerCollections } from "@/components/OwnerCollections";
import { SectionIndex } from "@/components/PixelPrimitives";
import { fileToStored, formatBytes, type StoredFile } from "@/lib/owner";
import {
  PROFILE,
  SECTIONS,
  SECTION_ORDER,
  SOCIALS,
  type SectionKey,
  type SocialLink,
} from "@/lib/portfolio";
import { useCollection } from "@/lib/use-collection";
import { useOwner } from "@/lib/use-owner";

export const Route = createFileRoute("/owner")({
  head: () => ({
    meta: [
      { title: "Owner studio — Vedang Tiwari" },
      {
        name: "description",
        content:
          "Private owner interface for Vedang Tiwari's site: edit the About Me text and upload the resume and CV files visitors download.",
      },
      { property: "og:title", content: "Owner studio — Vedang Tiwari" },
      {
        property: "og:description",
        content: "Edit About Me and upload the resume and CV served to visitors.",
      },
    ],
  }),
  component: OwnerPage,
});

const MAX_BYTES = 4 * 1024 * 1024; // localStorage-friendly ceiling

type OwnerTab = "overview" | "about" | "files" | "socials" | "all-sections" | SectionKey;

function OwnerPage() {
  const { hydrated, isOwner, content, signIn, signOut, saveAbout, saveFile, saveSocials } =
    useOwner();
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [draft, setDraft] = useState("");
  const [aboutStatus, setAboutStatus] = useState("");
  const [fileStatus, setFileStatus] = useState("");
  const [activeTab, setActiveTab] = useState<OwnerTab>("overview");

  const currentAboutText = (content.about ?? PROFILE.about).join("\n\n");
  const hasUnsavedAbout = draft !== currentAboutText;

  // Seed the editor with the current About Me copy once state is hydrated.
  useEffect(() => {
    if (!hydrated) return;
    setDraft((content.about ?? PROFILE.about).join("\n\n"));
  }, [hydrated, content.about]);

  if (!hydrated) {
    return <section className="mx-auto max-w-[1240px] px-5 py-20" aria-busy="true" />;
  }

  // ---------------------------------------------------------- owner sign-in
  if (!isOwner) {
    return (
      <section className="mx-auto max-w-[540px] px-5 py-16 sm:px-8">
        <SectionIndex index="ADMIN" label="RESTRICTED CONSOLE" tone="purple" />
        <h1 className="mt-5 break-words font-display text-[1.25rem] uppercase text-[#f4f4f0] sm:text-3xl">
          Owner sign-in
        </h1>
        <div className="rule-pixel mt-5 w-24" />
        <p className="mt-6 text-sm text-[#aaa99f]">
          This page is the editable interface. Visitors never see edit or upload controls.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!signIn(code)) setCodeError("Incorrect passcode.");
            else setCodeError("");
            setCode("");
          }}
          className="mt-8 grid gap-4 border border-[#3b3b3b] bg-[#171717] p-6 shadow-[4px_4px_0_0_#7418e8]"
        >
          <label className="text-sm">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f4f0]">
              Owner passcode
            </span>
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              aria-invalid={Boolean(codeError)}
              aria-describedby={codeError ? "owner-code-error" : undefined}
              autoComplete="current-password"
              className="mt-2 w-full border border-[#3b3b3b] bg-[#080808] px-3 py-2.5 text-sm text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
            />
          </label>
          {codeError && (
            <p
              id="owner-code-error"
              role="alert"
              className="border border-[#ff5c65] bg-[#ff5c65]/10 p-2.5 font-mono text-xs text-[#ff5c65]"
            >
              {codeError}
            </p>
          )}
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 justify-self-start border-2 border-[#b7ff5a] bg-[#b7ff5a] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#080808] shadow-[3px_3px_0_0_#000000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            Enter owner mode
          </button>
        </form>
      </section>
    );
  }

  const tabs: Array<{ id: OwnerTab; label: string }> = [
    { id: "overview", label: "Overview" },
    { id: "about", label: hasUnsavedAbout ? "About *" : "About" },
    { id: "files", label: "Files / CV" },
    { id: "socials", label: "Social Links" },
    { id: "all-sections", label: "All Sections" },
    ...SECTION_ORDER.map((k) => ({ id: k as OwnerTab, label: SECTIONS[k].label })),
  ];

  // ------------------------------------------------------------ owner tools
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#3b3b3b] pb-6">
        <div>
          <SectionIndex index="STUDIO" label="OWNER MODE ACTIVE" />
          <h1 className="mt-4 break-words font-display text-[1.25rem] uppercase text-[#f4f4f0] sm:text-3xl">
            Owner studio
          </h1>
          <p className="mt-2 text-sm text-[#aaa99f]">
            Editable interface — changes sync across localStorage and `/api/portfolio`.
          </p>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#3b3b3b] bg-[#171717] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#aaa99f] transition-colors hover:border-[#ff5c65] hover:text-[#ff5c65]"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Leave owner mode
        </button>
      </div>

      {/* Left-side desktop & tablet sidebar / horizontal mobile tab bar */}
      <div className="mt-8 grid gap-8 md:grid-cols-[205px_1fr] md:items-start lg:grid-cols-[240px_1fr]">
        <aside aria-label="Owner Studio navigation" className="md:sticky md:top-20">
          <ul className="flex gap-1.5 overflow-x-auto border border-[#3b3b3b] bg-[#171717] p-2 md:flex-col">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <li key={tab.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[38px] w-full items-center justify-between px-3 py-2 text-left font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "border border-[#b7ff5a] bg-[#b7ff5a] font-bold text-[#080808]"
                        : "border border-transparent text-[#aaa99f] hover:border-[#3b3b3b] hover:bg-[#101010] hover:text-[#f4f4f0]"
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="min-w-0">
          {activeTab === "overview" && (
            <OwnerOverview
              aboutCount={(content.about ?? PROFILE.about).length}
              cvFile={content.cv}
              socialsCount={(content.socials ?? SOCIALS).length}
              onSelectTab={setActiveTab}
            />
          )}

          {activeTab === "about" && (
            <div className="border border-[#3b3b3b] bg-[#171717] p-6 shadow-[4px_4px_0_0_#000000]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#b7ff5a]">
                    BIOGRAPHY // PUBLIC COPY
                  </p>
                  <h2 className="mt-2 font-display text-lg uppercase text-[#f4f4f0] sm:text-xl">
                    Edit About Me
                  </h2>
                </div>
                {hasUnsavedAbout && (
                  <span className="border border-[#ffd166] bg-[#ffd166]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#ffd166]">
                    Unsaved changes
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-[#aaa99f]">
                One paragraph per blank line. Saved text replaces the About Me copy everywhere.
              </p>
              <textarea
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setAboutStatus("");
                }}
                rows={12}
                aria-label="About Me paragraphs"
                className="mt-4 w-full border border-[#3b3b3b] bg-[#080808] px-3.5 py-3 text-sm leading-relaxed text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
              />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const paras = draft
                      .split(/\n{2,}/)
                      .map((p) => p.trim())
                      .filter(Boolean);
                    saveAbout(paras.length ? paras : null);
                    setAboutStatus("Saved About Me.");
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#b7ff5a] bg-[#b7ff5a] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#080808] transition-transform hover:-translate-y-0.5"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save About Me
                </button>
                <button
                  type="button"
                  onClick={() => {
                    saveAbout(null);
                    setDraft(PROFILE.about.join("\n\n"));
                    setAboutStatus("Default About Me restored.");
                  }}
                  className="min-h-[40px] border border-[#3b3b3b] bg-[#080808] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#aaa99f] transition-colors hover:border-[#f4f4f0] hover:text-[#f4f4f0]"
                >
                  Restore default text
                </button>
                {aboutStatus && (
                  <span role="status" className="font-mono text-xs text-[#b7ff5a]">
                    {aboutStatus}
                  </span>
                )}
              </div>
            </div>
          )}

          {activeTab === "files" && (
            <div className="border border-[#3b3b3b] bg-[#171717] p-6 shadow-[4px_4px_0_0_#000000]">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#b7ff5a]">
                DOCUMENTS // CV FILE
              </p>
              <h2 className="mt-2 font-display text-lg uppercase text-[#f4f4f0] sm:text-xl">
                Files
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <UploadCard
                  label="CV"
                  file={content.cv}
                  onPick={(f) => {
                    saveFile("cv", f);
                    setFileStatus(
                      f
                        ? `Uploaded ${f.name} (${formatBytes(f.size)}) to browser storage.`
                        : "Removed uploaded CV; visitors use static fallback.",
                    );
                  }}
                />
              </div>
              {fileStatus && (
                <p role="status" className="mt-4 font-mono text-xs text-[#b7ff5a]">
                  {fileStatus}
                </p>
              )}
              <p className="mt-4 text-sm text-[#aaa99f]">
                Files are stored in this browser. Keep each under {formatBytes(MAX_BYTES)}; for
                larger documents drop the PDF in{" "}
                <code className="font-mono text-[#b7ff5a]">public/cv/</code> instead.
              </p>
            </div>
          )}

          {activeTab === "socials" && (
            <div className="border border-[#3b3b3b] bg-[#171717] p-6 shadow-[4px_4px_0_0_#000000]">
              <SocialsManager
                socials={content.socials ?? SOCIALS}
                isCustom={content.socials !== null}
                onSave={saveSocials}
              />
            </div>
          )}

          {(activeTab === "all-sections" || SECTION_ORDER.includes(activeTab as SectionKey)) && (
            <OwnerCollections
              activeSection={activeTab === "all-sections" ? "all" : (activeTab as SectionKey)}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function OwnerOverview({
  aboutCount,
  cvFile,
  socialsCount,
  onSelectTab,
}: {
  aboutCount: number;
  cvFile: StoredFile | null;
  socialsCount: number;
  onSelectTab: (tab: OwnerTab) => void;
}) {
  const projects = useCollection("projects").items;
  const skills = useCollection("skills").items;
  const achievements = useCollection("achievements").items;
  const certificates = useCollection("certificates").items;
  const notes = useCollection("notes").items;
  const blog = useCollection("blog").items;

  const sectionHint = (items: typeof projects, baseHint: string) => {
    const pinned = items.filter((i) => Boolean(i.pinned)).length;
    return pinned > 0 ? `${pinned} pinned · ${baseHint}` : baseHint;
  };

  const summaryCards: Array<{ tab: OwnerTab; label: string; value: string; hint: string }> = [
    { tab: "about", label: "About Copy", value: `${aboutCount} paras`, hint: "Edit bio text" },
    {
      tab: "files",
      label: "CV Document",
      value: cvFile ? cvFile.name : "Static fallback",
      hint: cvFile ? formatBytes(cvFile.size) : "public/cv/ fallback",
    },
    { tab: "socials", label: "Social Links", value: `${socialsCount}`, hint: "Connect platforms" },
    {
      tab: "projects",
      label: "Projects",
      value: `${projects.length}`,
      hint: sectionHint(projects, "Manage builds"),
    },
    {
      tab: "skills",
      label: "Skills & stack",
      value: `${skills.length}`,
      hint: sectionHint(skills, "Capability blocks"),
    },
    {
      tab: "achievements",
      label: "Achievements",
      value: `${achievements.length}`,
      hint: sectionHint(achievements, "Milestones"),
    },
    {
      tab: "certificates",
      label: "Certificates",
      value: `${certificates.length}`,
      hint: sectionHint(certificates, "With PDFs"),
    },
    {
      tab: "notes",
      label: "Notes",
      value: `${notes.length}`,
      hint: sectionHint(notes, "Study refs"),
    },
    {
      tab: "blog",
      label: "Blog",
      value: `${blog.length}`,
      hint: sectionHint(blog, "Articles"),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="border border-[#ffd166]/60 bg-[#171717] p-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#ffd166]" aria-hidden="true" />
          <div className="text-sm text-[#aaa99f]">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#ffd166]">
              CLIENT-SIDE STUDIO GATE NOTICE
            </p>
            <p className="mt-1">
              Owner Studio sign-in uses a client-side UI passcode gate (
              <code className="font-mono text-[#f4f4f0]">src/lib/owner.ts</code>), not server-side
              token auth on <code className="font-mono text-[#f4f4f0]">POST /api/portfolio</code>.
            </p>
          </div>
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <li key={card.tab}>
            <button
              type="button"
              onClick={() => onSelectTab(card.tab)}
              className="flex h-full w-full flex-col border border-[#3b3b3b] bg-[#171717] p-4 text-left transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#b7ff5a] hover:shadow-[3px_3px_0_0_#b7ff5a]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#b7ff5a]">
                {card.label}
              </span>
              <span className="mt-2 truncate font-sans text-xl font-bold text-[#f4f4f0]">
                {card.value}
              </span>
              <span className="mt-1 font-mono text-xs text-[#77766f]">{card.hint} →</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Owner-only manager for the "Connect with Me" links.
 * Visitors never render this component.
 */
function SocialsManager({
  socials,
  isCustom,
  onSave,
}: {
  socials: SocialLink[];
  isCustom: boolean;
  onSave: (next: SocialLink[] | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("");
  const [handle, setHandle] = useState("");
  const [href, setHref] = useState("");
  const [socialStatus, setSocialStatus] = useState("");
  /** index to delete, "reset" for restore-defaults, null when idle */
  const [pending, setPending] = useState<number | "reset" | null>(null);

  function add(e: React.FormEvent) {
    e.preventDefault();
    if (!label.trim() || !href.trim()) return;
    const trimmedLabel = label.trim();
    onSave([...socials, { label: trimmedLabel, handle: handle.trim(), href: href.trim() }]);
    setLabel("");
    setHandle("");
    setHref("");
    setOpen(false);
    setSocialStatus(`Added ${trimmedLabel}.`);
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#b7ff5a]">
            PLATFORMS // PUBLIC CONTACT
          </p>
          <h2 className="mt-2 font-display text-lg uppercase text-[#f4f4f0] sm:text-xl">
            Connect with Me
          </h2>
          <p className="mt-2 text-sm text-[#aaa99f]">
            These links appear in the About section, Contact block, and Footer.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {isCustom && (
            <button
              type="button"
              onClick={() => setPending("reset")}
              className="min-h-[38px] border border-[#3b3b3b] bg-[#080808] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:border-[#f4f4f0] hover:text-[#f4f4f0]"
            >
              Restore defaults
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#b7ff5a] bg-[#b7ff5a] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#080808] transition-transform hover:-translate-y-0.5"
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
            {open ? "Cancel" : "Add Social Media/Platform"}
          </button>
        </div>
      </div>

      {open && (
        <form
          onSubmit={add}
          className="mt-5 grid gap-4 border border-[#b7ff5a]/60 bg-[#080808] p-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <label className="text-sm">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
              Platform
            </span>
            <DynamicPlaceholderInput
              suggestions={["GitHub", "Hugging Face", "X / Twitter", "LinkedIn"]}
              value={label}
              onChange={setLabel}
              required
              maxLength={80}
              wrapperClassName="mt-1.5"
              className="w-full border border-[#3b3b3b] bg-[#101010] px-3 py-2 text-sm text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
            />
          </label>
          <label className="text-sm">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">
              Handle
            </span>
            <DynamicPlaceholderInput
              suggestions={["@Vedang-tiwari", "@iblamevedang", "in/vedang-tiwari"]}
              value={handle}
              onChange={setHandle}
              maxLength={120}
              wrapperClassName="mt-1.5"
              className="w-full border border-[#3b3b3b] bg-[#101010] px-3 py-2 text-sm text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
            />
          </label>
          <label className="text-sm sm:col-span-2 lg:col-span-1">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#f4f4f0]">URL</span>
            <DynamicPlaceholderInput
              suggestions={[
                "https://github.com/Vedang-tiwari",
                "https://huggingface.co/vedang",
                "https://linkedin.com/in/vedang-tiwari",
              ]}
              value={href}
              onChange={setHref}
              type="url"
              required
              maxLength={600}
              wrapperClassName="mt-1.5"
              className="w-full border border-[#3b3b3b] bg-[#101010] px-3 py-2 text-sm text-[#f4f4f0] focus-visible:border-[#b7ff5a]"
            />
          </label>
          <div className="sm:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="min-h-[40px] border border-[#b7ff5a] bg-[#b7ff5a] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#080808] transition-transform hover:-translate-y-0.5"
            >
              Save platform
            </button>
          </div>
        </form>
      )}

      {socials.length === 0 ? (
        <p className="mt-6 text-sm text-[#aaa99f]">No links yet.</p>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {socials.map((s, i) => (
            <li
              key={`${s.label}-${s.href}`}
              className="flex items-center justify-between gap-3 border border-[#3b3b3b] bg-[#101010] px-4 py-3"
            >
              <span className="min-w-0 text-sm">
                <span className="font-semibold text-[#f4f4f0]">{s.label}</span>{" "}
                <span className="font-mono text-xs text-[#b7ff5a]">{s.handle}</span>
              </span>
              <button
                type="button"
                onClick={() => setPending(i)}
                aria-label={`Delete ${s.label}`}
                className="inline-flex min-h-[34px] items-center gap-1 border border-[#3b3b3b] bg-[#171717] px-2.5 py-1 font-mono text-xs text-[#aaa99f] transition-colors hover:border-[#ff5c65] hover:text-[#ff5c65]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDelete
        open={pending !== null}
        title={
          pending === "reset"
            ? "Restore default links?"
            : `Delete ${typeof pending === "number" ? socials[pending]?.label : ""}?`
        }
        description={
          pending === "reset"
            ? "Every custom link you added will be removed."
            : "This link will be removed from the About and Contact sections."
        }
        onCancel={() => setPending(null)}
        onConfirm={() => {
          if (pending === "reset") {
            onSave(null);
            setSocialStatus("Default social links restored.");
          } else if (typeof pending === "number") {
            const removed = socials[pending]?.label;
            onSave(socials.filter((_, idx) => idx !== pending));
            setSocialStatus(removed ? `Removed ${removed}.` : "Link removed.");
          }
          setPending(null);
        }}
      />
      {socialStatus && (
        <p role="status" className="mt-4 font-mono text-xs text-[#b7ff5a]">
          {socialStatus}
        </p>
      )}
    </>
  );
}

/** Upload / replace / remove one document. Owner-only by construction. */
function UploadCard({
  label,
  file,
  onPick,
}: {
  label: string;
  file: StoredFile | null;
  onPick: (file: StoredFile | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = e.target.files?.[0];
    e.target.value = "";
    if (!picked) return;
    if (picked.size > MAX_BYTES) {
      setError(`That file is ${formatBytes(picked.size)} — too large for browser storage.`);
      return;
    }
    try {
      onPick(await fileToStored(picked));
      setError("");
    } catch {
      setError("Upload failed. Try a smaller file.");
    }
  }

  return (
    <div className="border border-[#3b3b3b] bg-[#101010] p-5 shadow-[3px_3px_0_0_#7418e8]">
      <h3 className="font-sans text-lg font-bold text-[#f4f4f0]">{label}</h3>
      {file ? (
        <p className="mt-2 text-sm text-[#aaa99f]">
          <span className="font-mono text-[#b7ff5a]">{file.name}</span> · {formatBytes(file.size)}
        </p>
      ) : (
        <p className="mt-2 text-sm text-[#aaa99f]">
          No file uploaded — visitors get the placeholder in{" "}
          <code className="font-mono text-[#b7ff5a]">public/cv/</code>.
        </p>
      )}
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleChange}
        className="hidden"
      />
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#b7ff5a] bg-[#b7ff5a] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#080808] transition-transform hover:-translate-y-0.5"
        >
          <FileUp className="h-4 w-4" aria-hidden="true" />
          {file ? `Replace ${label}` : `Upload ${label}`}
        </button>
        {file && (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex min-h-[38px] items-center gap-1 border border-[#3b3b3b] bg-[#171717] px-3 py-2 font-mono text-xs uppercase text-[#aaa99f] transition-colors hover:border-[#ff5c65] hover:text-[#ff5c65]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Remove
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 font-mono text-xs text-[#ff5c65]">
          {error}
        </p>
      )}
      <ConfirmDelete
        open={confirming}
        title={`Remove the uploaded ${label}?`}
        description="Visitors will fall back to the placeholder document."
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          onPick(null);
          setConfirming(false);
        }}
      />
    </div>
  );
}
