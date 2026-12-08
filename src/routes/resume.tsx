import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { DownloadButton } from "@/components/DownloadButton";
import { SectionIndex } from "@/components/PixelPrimitives";
import { validateRealEmail } from "@/lib/email-validator";
import { PROFILE, RESUME, type Registration } from "@/lib/portfolio";
import { useRegistration } from "@/lib/use-registration";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume & CV Access — Vedang Tiwari" },
      {
        name: "description",
        content:
          "Verify your email address to unlock Vedang Tiwari's full resume and downloadable CV.",
      },
      { property: "og:title", content: "Resume & CV Access — Vedang Tiwari" },
      {
        property: "og:description",
        content: "Verify email to unlock the full resume and download the CV.",
      },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  const { registration, hydrated, register: saveRegistration, clear } = useRegistration();

  // Form step state: "details" | "otp"
  const [step, setStep] = useState<"details" | "otp">("details");
  const [formData, setFormData] = useState({ name: "", email: "", purpose: "" });
  const [otp, setOtp] = useState("");

  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  // Step 1: Submit details -> Request OTP code
  async function handleSendOtp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setInfo("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const purpose = formData.purpose.trim();

    if (name.length < 2 || name.length > 80) {
      setError("Please enter your real full name (2–80 characters).");
      return;
    }

    const validation = validateRealEmail(email);
    if (!validation.valid) {
      setError(validation.reason || "Please enter a valid, non-disposable email address.");
      return;
    }

    if (purpose.length > 300) {
      setError("Please keep the reason under 300 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/register-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send-otp", name, email, purpose }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(
          data.error || "Failed to send verification code. Please check your email address.",
        );
        setLoading(false);
        return;
      }

      setInfo(data.message || `Verification code sent to ${email}. Check your email inbox!`);
      setStep("otp");
    } catch {
      setError(
        "Network error connecting to verification server. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  // Step 2: Submit OTP -> Verify & Unlock
  async function handleVerifyOtp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setInfo("");

    const cleanOtp = otp.trim();
    if (cleanOtp.length !== 6 || !/^\d{6}$/.test(cleanOtp)) {
      setError("Please enter the complete 6-digit numerical code sent to your email.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/register-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify-otp",
          email: formData.email.trim(),
          otp: cleanOtp,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        setError(data.error || "Invalid or expired verification code. Please try again.");
        setLoading(false);
        return;
      }

      // Access granted!
      const entry: Registration = data.entry || {
        name: formData.name.trim(),
        email: formData.email.trim(),
        purpose: formData.purpose.trim(),
        registeredAt: new Date().toISOString(),
      };

      saveRegistration(entry);
    } catch {
      setError("Verification server unavailable. Please try again in a few moments.");
    } finally {
      setLoading(false);
    }
  }

  // Resend OTP
  async function handleResendCode() {
    setError("");
    setInfo("");
    setLoading(true);

    try {
      const response = await fetch("/api/register-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "send-otp",
          name: formData.name.trim(),
          email: formData.email.trim(),
          purpose: formData.purpose.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Could not resend verification code.");
      } else {
        setInfo(`A new 6-digit code was sent to ${formData.email.trim()}.`);
      }
    } catch {
      setError("Could not reach verification server.");
    } finally {
      setLoading(false);
    }
  }

  function handleLockReset() {
    clear();
    setStep("details");
    setOtp("");
    setError("");
    setInfo("");
  }

  if (!hydrated) {
    return <section className="mx-auto max-w-[920px] px-5 py-20" aria-busy="true" />;
  }

  if (!registration) {
    return (
      <section className="mx-auto max-w-[520px] px-5 py-16 sm:px-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#b7ff5a] bg-[#171717] text-[#b7ff5a] shadow-[3px_3px_0_0_#7418e8]">
            {step === "details" ? (
              <Lock className="h-5 w-5" aria-hidden="true" />
            ) : (
              <KeyRound className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div className="min-w-0">
            <SectionIndex
              index={step === "details" ? "STEP 01" : "STEP 02"}
              label={step === "details" ? "VISITOR REGISTRATION" : "EMAIL OTP CHECK"}
              tone={step === "details" ? "lime" : "purple"}
            />
            <h1 className="mt-4 break-words font-display text-[1.1rem] uppercase leading-snug text-[#f4f4f0] sm:text-2xl">
              {step === "details" ? "Register to Unlock CV" : "Verify Email Address"}
            </h1>
            <p className="mt-2 text-sm text-[#aaa99f]">
              {step === "details"
                ? "Enter your real email to receive a 6-digit verification code and access the CV."
                : `Enter the 6-digit OTP code sent to ${formData.email.trim()}`}
            </p>
          </div>
        </div>
        <div className="rule-pixel mt-6 w-28" />

        {step === "details" ? (
          <form
            onSubmit={handleSendOtp}
            className="mt-8 grid gap-5 border border-[#3b3b3b] bg-[#171717] p-6 shadow-[4px_4px_0_0_#7418e8]"
            noValidate
          >
            <label className="text-sm">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f4f0]">
                Full Name *
              </span>
              <input
                name="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "resume-form-error" : undefined}
                placeholder="Enter your full name (e.g. Alex Smith)"
                autoComplete="name"
                className="mt-2 w-full border border-[#3b3b3b] bg-[#080808] px-3.5 py-2.5 text-sm text-[#f4f4f0] placeholder:text-[#77766f] focus-visible:border-[#b7ff5a]"
              />
            </label>

            <label className="text-sm">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f4f0]">
                Real Email Address *
              </span>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                aria-invalid={Boolean(error)}
                aria-describedby={
                  error ? "resume-form-error resume-email-hint" : "resume-email-hint"
                }
                placeholder="Enter your real email (e.g. alex@gmail.com)"
                autoComplete="email"
                className="mt-2 w-full border border-[#3b3b3b] bg-[#080808] px-3.5 py-2.5 text-sm text-[#f4f4f0] placeholder:text-[#77766f] focus-visible:border-[#b7ff5a]"
              />
              <span
                id="resume-email-hint"
                className="mt-1.5 block font-mono text-[11px] leading-relaxed text-[#aaa99f]"
              >
                We will send a 6-digit verification code to this address. Made-up/disposable emails
                are blocked.
              </span>
            </label>

            <label className="text-sm">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f4f0]">
                Purpose / Reason (optional)
              </span>
              <textarea
                name="purpose"
                rows={3}
                maxLength={300}
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                placeholder="Why are you interested in downloading the CV? (e.g. Hiring for AI/ML Engineer role, collaboration...)"
                className="mt-2 w-full border border-[#3b3b3b] bg-[#080808] px-3.5 py-2.5 text-sm text-[#f4f4f0] placeholder:text-[#77766f] focus-visible:border-[#b7ff5a]"
              />
            </label>

            {error && (
              <div
                id="resume-form-error"
                role="alert"
                className="border border-[#ff5c65] bg-[#ff5c65]/10 p-3 font-mono text-xs font-medium text-[#ff5c65]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border-2 border-[#b7ff5a] bg-[#b7ff5a] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#080808] shadow-[4px_4px_0_0_#000000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-50"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {loading ? "Sending Verification Code..." : "Send Email Verification Code"}
            </button>
          </form>
        ) : (
          <form
            onSubmit={handleVerifyOtp}
            className="mt-8 grid gap-5 border border-[#7418e8] bg-[#171717] p-6 shadow-[4px_4px_0_0_#b7ff5a]"
            noValidate
          >
            <div className="border border-[#3b3b3b] bg-[#080808] p-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#b7ff5a]" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#b7ff5a]">
                    Verification code sent
                  </p>
                  <p className="mt-1 text-[#aaa99f]">
                    We sent a 6-digit code to{" "}
                    <strong className="text-[#f4f4f0]">{formData.email.trim()}</strong>. Please
                    enter it below to confirm your identity.
                  </p>
                </div>
              </div>
            </div>

            <label className="text-sm">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#f4f4f0]">
                6-Digit Verification Code (OTP) *
              </span>
              <input
                name="otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                autoFocus
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "resume-otp-error" : undefined}
                placeholder="123456"
                autoComplete="one-time-code"
                className="mt-2 w-full border-2 border-[#3b3b3b] bg-[#080808] py-3 text-center font-mono text-2xl font-bold tracking-[0.4em] text-[#b7ff5a] placeholder:text-[#3b3b3b] focus-visible:border-[#b7ff5a]"
              />
            </label>

            {info && (
              <div
                role="status"
                className="border border-[#a8f06a] bg-[#a8f06a]/10 p-3 font-mono text-xs font-medium text-[#a8f06a]"
              >
                {info}
              </div>
            )}

            {error && (
              <div
                id="resume-otp-error"
                role="alert"
                className="border border-[#ff5c65] bg-[#ff5c65]/10 p-3 font-mono text-xs font-medium text-[#ff5c65]"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border-2 border-[#b7ff5a] bg-[#b7ff5a] px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#080808] shadow-[4px_4px_0_0_#000000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-50"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {loading ? "Verifying Code..." : "Verify Code & Unlock CV"}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#3b3b3b] pt-3 font-mono text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep("details");
                  setOtp("");
                  setError("");
                  setInfo("");
                }}
                className="inline-flex min-h-[36px] items-center gap-1 text-[#aaa99f] hover:text-[#f4f4f0]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Edit Name / Email
              </button>

              <button
                type="button"
                onClick={handleResendCode}
                disabled={loading}
                className="min-h-[36px] font-semibold uppercase tracking-[0.1em] text-[#b7ff5a] hover:underline disabled:opacity-50"
              >
                Resend Code
              </button>
            </div>
          </form>
        )}
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[920px] px-5 py-16 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#3b3b3b] pb-6">
        <div>
          <SectionIndex index="CLEARANCE" label="VERIFIED VISITOR" />
          <h1 className="mt-4 font-display text-[1.35rem] uppercase text-[#f4f4f0] sm:text-4xl">
            Resume
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-[#f4f4f0]">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#b7ff5a]" aria-hidden="true" />
            <span>Verified &amp; Unlocked for</span>
            <span className="text-[#b7ff5a] underline underline-offset-4">{registration.name}</span>
            <span className="text-[#aaa99f]">({registration.email})</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DownloadButton kind="cv" size="sm" />
          <button
            type="button"
            onClick={handleLockReset}
            className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#3b3b3b] bg-[#171717] px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#aaa99f] transition-colors hover:border-[#ff5c65] hover:text-[#ff5c65]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Re-register / Lock
          </button>
        </div>
      </div>

      <p className="mt-8 border border-[#3b3b3b] bg-[#171717] p-6 text-base leading-relaxed text-[#aaa99f] sm:text-lg">
        {RESUME.summary}
      </p>

      <h2 className="mt-12 font-display text-xl uppercase text-[#f4f4f0] sm:text-2xl">
        Experience
      </h2>
      <ul className="mt-5 space-y-5">
        {RESUME.experience.map((job) => (
          <li
            key={job.role}
            className="border border-[#3b3b3b] border-l-[3px] border-l-[#b7ff5a] bg-[#171717] p-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#b7ff5a]">
              {job.period}
            </p>
            <h3 className="mt-2 font-sans text-lg font-bold text-[#f4f4f0]">
              {job.role} — {job.org}
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#aaa99f]">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-display text-xl uppercase text-[#f4f4f0] sm:text-2xl">Education</h2>
      <ul className="mt-5 space-y-5">
        {RESUME.education.map((ed) => (
          <li
            key={ed.degree}
            className="border border-[#3b3b3b] border-l-[3px] border-l-[#7418e8] bg-[#171717] p-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#b685ff]">
              {ed.period}
            </p>
            <h3 className="mt-2 font-sans text-lg font-bold text-[#f4f4f0]">
              {ed.degree} — {ed.org}
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#aaa99f]">
              {ed.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <p className="mt-10 font-mono text-xs text-[#aaa99f]">
        Prefer a PDF? Use the download button above — default static fallback:{" "}
        <code className="text-[#b7ff5a]">{PROFILE.cvUrl}</code>.
      </p>
    </section>
  );
}
