"use client";

import Link from "next/link";
import { EmailLink } from "@/components/layout/EmailLink";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { INDEXABLE_ROUTES } from "@/lib/routes";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <header className="masthead sticky top-0 z-50">
      <nav
        className="measure"
        aria-label="Main navigation"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            trigger.current?.focus();
          }
        }}
      >
        <Link
          prefetch={false}
          href="/"
          className="monogram"
          aria-label="Dhiman Seal - Home"
        >
          DS
        </Link>
        <button
          type="button"
          ref={trigger}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X /> : <Menu />} Menu
        </button>
        <div
          id="mobile-menu"
          className={open ? "contents-list shown" : "contents-list"}
        >
          {INDEXABLE_ROUTES.map(({ navigationLabel, path }) => (
            <Link
              prefetch={false}
              key={path}
              href={path}
              aria-current={pathname === path ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {navigationLabel}
            </Link>
          ))}
        </div>
        <EmailLink variant="nav" />
        <label className="theme">
          <select
            aria-label="Theme"
            title="Theme"
            ref={(select) => {
              if (select) {
                select.value = document.documentElement.style.colorScheme;
                select.parentElement!.style.visibility = "visible";
              }
            }}
            onChange={({ currentTarget: { value } }) => {
              document.documentElement.style.colorScheme = value;
              try {
                if (value) localStorage.setItem("theme", value);
                else localStorage.removeItem("theme");
              } catch {
                // Storage can be disabled. Keep the choice for this page.
              }
            }}
          >
            <option value="">Auto</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </nav>
    </header>
  );
}
