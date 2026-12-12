import { useEffect, useRef, useState, type CSSProperties } from "react";

function useRotatingSuggestion(
  suggestions: readonly string[],
  active: boolean,
  hasOverflow: boolean,
): { suggestion: string; index: number; reducedMotion: boolean } {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    setIndex(0);
  }, [suggestions]);

  useEffect(() => {
    if (!active || reducedMotion || suggestions.length <= 1) return;
    const intervalMs = hasOverflow ? 6800 : 3400;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % suggestions.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [active, reducedMotion, suggestions.length, hasOverflow]);

  const safeIdx = suggestions.length > 0 ? index % suggestions.length : 0;
  return {
    suggestion: suggestions[safeIdx] ?? "",
    index: safeIdx,
    reducedMotion,
  };
}

/**
 * Single-line text input whose placeholder cycles dynamically across suggestions
 * and slides horizontally when a hint overflows the visible input width.
 */
export function DynamicPlaceholderInput({
  suggestions,
  value,
  onChange,
  maxLength,
  type = "text",
  required = false,
  className = "",
  wrapperClassName = "",
}: {
  suggestions: readonly string[];
  value: string;
  onChange: (value: string) => void;
  maxLength?: number | undefined;
  type?: "text" | "url" | "email";
  required?: boolean;
  className?: string;
  wrapperClassName?: string;
}) {
  const [focused, setFocused] = useState(false);
  const [overflowPx, setOverflowPx] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const showOverlay = value.length === 0 && !focused && suggestions.length > 0;
  const { suggestion, index, reducedMotion } = useRotatingSuggestion(
    suggestions,
    showOverlay,
    overflowPx > 4,
  );

  useEffect(() => {
    const measure = () => {
      const box = boxRef.current;
      const text = textRef.current;
      if (!box || !text || !showOverlay) {
        setOverflowPx(0);
        return;
      }
      const diff = Math.ceil(text.scrollWidth - box.clientWidth);
      setOverflowPx(diff > 4 ? diff : 0);
    };

    measure();
    const box = boxRef.current;
    if (!box || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [suggestion, showOverlay]);

  const shouldSlideHorizontally = showOverlay && overflowPx > 4 && !reducedMotion;
  const marqueeStyle = shouldSlideHorizontally
    ? ({
        "--slide-distance": `-${overflowPx + 12}px`,
        "--slide-duration": `${Math.max(4.5, Math.min(9.5, overflowPx / 32))}s`,
      } as CSSProperties)
    : undefined;

  return (
    <div className={`relative ${wrapperClassName}`}>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        maxLength={maxLength}
        placeholder={showOverlay ? "" : suggestion}
        aria-placeholder={suggestion}
        className={`overflow-x-auto ${className}`}
      />
      {showOverlay && (
        <div
          ref={boxRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3 right-3 flex items-center overflow-hidden"
        >
          <span
            key={index}
            ref={textRef}
            style={marqueeStyle}
            className={`whitespace-nowrap text-sm text-[#77766f] ${
              shouldSlideHorizontally
                ? "animate-placeholder-marquee"
                : !reducedMotion
                  ? "animate-placeholder-slide"
                  : ""
            }`}
          >
            {suggestion}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Multi-line textarea with dynamic rotating section-aware placeholder hints.
 */
export function DynamicPlaceholderTextarea({
  suggestions,
  value,
  onChange,
  maxLength,
  rows = 4,
  className = "",
  wrapperClassName = "",
}: {
  suggestions: readonly string[];
  value: string;
  onChange: (value: string) => void;
  maxLength?: number | undefined;
  rows?: number;
  className?: string;
  wrapperClassName?: string;
}) {
  const [focused, setFocused] = useState(false);
  const showOverlay = value.length === 0 && !focused && suggestions.length > 0;
  const { suggestion, index, reducedMotion } = useRotatingSuggestion(
    suggestions,
    showOverlay,
    false,
  );

  return (
    <div className={`relative ${wrapperClassName}`}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={rows}
        maxLength={maxLength}
        placeholder={showOverlay ? "" : suggestion}
        aria-placeholder={suggestion}
        className={className}
      />
      {showOverlay && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-2 overflow-hidden"
        >
          <span
            key={index}
            className={`line-clamp-3 block text-sm text-[#77766f] ${
              !reducedMotion ? "animate-placeholder-slide" : ""
            }`}
          >
            {suggestion}
          </span>
        </div>
      )}
    </div>
  );
}
