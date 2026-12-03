"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BrandMark } from "./brand-mark";
import { usePresence } from "./motion";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const panel = usePresence<HTMLElement>(open);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");
    const resize = () => { setMobile(media.matches); if (!media.matches) setOpen(false); };
    resize(); media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, [open]);
  const links = [
    { href: "/tasks", label: "Model picker" },
    { href: "/models", label: "Models" },
    { href: "/frontier-personalities", label: "Frontier Personalities" },
    { href: "/compare", label: "Compare" },
    { href: "/news", label: "AI Tech News" },
  ];
  return <header ref={header} className="site-header">
    <div className="header-inner">
      <Link href="/" className="wordmark" aria-label="InfoHub home" onClick={() => setOpen(false)}>
        <BrandMark /> InfoHub
      </Link>
      <nav ref={panel.ref} id="main-navigation" className={panel.present ? "main-nav is-open" : "main-nav"} aria-hidden={mobile && !open ? true : undefined} inert={mobile && !open} data-closing={mobile && !open} aria-label="Main navigation" onBlur={event => { if (mobile && !event.currentTarget.contains(event.relatedTarget as Node) && event.relatedTarget !== button.current) setOpen(false); }}>
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={(pathname === link.href || pathname.startsWith(`${link.href}/`)) ? "page" : undefined}>{link.label}</Link>)}
        <Link className="mobile-about" href="/about" onClick={() => setOpen(false)} aria-current={pathname === "/about" ? "page" : undefined}>How we choose</Link>
      </nav>
      <Link className="header-about" href="/about">How we choose <ArrowUpRight size={14} aria-hidden="true" /></Link>
      <button ref={button} aria-controls="main-navigation" className="menu-toggle icon-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
  </header>;
}

