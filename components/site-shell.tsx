"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { groups } from "@/components/navigation";

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  function switchTheme() {
    const next = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
    try {
      localStorage.setItem("ahied-theme", next ? "dark" : "light");
    } catch {}
  }
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <Link className="top-name" href="/">
          <span>
            Md. Ahied Mahi Chowdhury
            <small>Computer Science · Research &amp; Engineering</small>
          </span>
        </Link>
        <div className="top-controls">
          <a
            className="top-cv"
            href="/assets/CV_academics_Md_Ahied_Mahi_Chowdhury.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Academic CV <span>PDF</span>
          </a>
          <button
            className="theme"
            onClick={switchTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title="Change appearance"
            type="button"
          >
            {dark ? (
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
              </svg>
            ) : (
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
              </svg>
            )}
          </button>
          <button
            className="mobile-menu"
            aria-controls="site-navigation"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
            type="button"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"}
              />
            </svg>
          </button>
        </div>
      </header>
      <div className="shell">
        <aside
          className={open ? "sidebar open" : "sidebar"}
          id="site-navigation"
        >
          <nav aria-label="Portfolio navigation">
            {groups.map((group) => (
              <div className="nav-group" key={group.label}>
                <div className="nav-label">{group.label}</div>
                {group.items.map((item) => {
                  const current = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={current ? "nav-item current" : "nav-item"}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
          <div className="sidebar-links">
            <a
              href="https://orcid.org/0009-0008-1826-924X"
              target="_blank"
              rel="noopener noreferrer"
            >
              ORCID
            </a>
            <a
              href="https://github.com/NawsherAhiad"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/muhammed-ahiad/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </aside>
        <main id="main" className="content min-w-0">
          {children}
          <footer className="footer">
            <span>© 2026 Md. Ahied Mahi Chowdhury</span>
            <Link href="/contact">Contact &amp; CV</Link>
          </footer>
        </main>
      </div>
    </>
  );
}
