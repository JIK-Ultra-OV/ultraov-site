import type { ReactNode } from "react";

/** Decorative line icon used in the homepage cards. */
export function CardIcon({ children }: { children: ReactNode }) {
  return (
    <div className="card-icon" aria-hidden="true">
      {/* biome-ignore lint/a11y/noSvgWithoutTitle: decorative, hidden from assistive technology by the wrapper */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </div>
  );
}
