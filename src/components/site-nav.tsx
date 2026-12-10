"use client";

import { type MouseEvent, type ReactNode, useState } from "react";

type SiteNavProps = {
  label: string;
  children: ReactNode;
};

/**
 * Collapsible mobile menu. The links are rendered on the server and passed in as
 * children, so the page works without JavaScript; this only adds the toggle.
 */
export function SiteNav({ label, children }: SiteNavProps) {
  const [open, setOpen] = useState(false);

  function closeOnLinkClick(event: MouseEvent<HTMLElement>) {
    if ((event.target as Element).closest("a")) {
      setOpen(false);
    }
  }

  return (
    <>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="hoofdmenu"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        Menu
      </button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: the click bubbles up from the links, which are keyboard accessible themselves */}
      <nav
        className={open ? "site-nav open" : "site-nav"}
        id="hoofdmenu"
        aria-label={label}
        onClick={closeOnLinkClick}
      >
        {children}
      </nav>
    </>
  );
}
