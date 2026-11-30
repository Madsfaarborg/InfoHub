import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-inner">
    <Link className="footer-brand" href="/" aria-label="InfoHub home"><BrandMark /> InfoHub</Link>
    <Link href="/about">How we choose <ArrowUpRight size={14} aria-hidden="true" /></Link>
  </div></footer>;
}
