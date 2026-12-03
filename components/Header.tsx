"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/lib/portfolio";
const nav = [
  ["/", "Accueil"],
  ["/a-propos", "À propos"],
  ["/competences", "Compétences"],
  ["/projets", "Projets"],
  ["/formations", "Formations"],
  ["/cv", "CV"],
  ["/contact", "Contact"],
];
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="navShell">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brandMark">
            {profile.initials}
            <span>.</span>
          </span>
          <span>
            {profile.name}
            <small> / dev</small>
          </span>
        </Link>
        <nav
          id="main-navigation"
          aria-label="Navigation principale"
          className={open ? "nav navOpen" : "nav"}
        >
          {nav.map(([href, label]) => {
            const active =
              href === "/"
                ? path === "/"
                : path === href || path.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="navActions">
          <ThemeToggle />
          <button
            className="iconButton mobileMenu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}