"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "./content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="header">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>Benedict Garrett</Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav className={open ? "nav open" : "nav"}>
        {nav.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
            className={path === n.href ? "active" : ""}>{n.label}</Link>
        ))}
      </nav>
    </header>
  );
}
