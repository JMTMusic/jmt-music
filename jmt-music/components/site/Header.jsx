import Link from "next/link";
import { START_URL } from "@/lib/site-links";

const nav = [
  ["Work", "/work/"],
  ["Services", "/services/"],
  ["How it works", "/how-it-works/"],
  ["About", "/about/"]
];

export function Header() {
  return (
    <header className="jmt-header">
      <Link href="/" className="jmt-logo" aria-label="JMT Music home">
        <b>JMT</b><span>Music</span>
      </Link>
      <nav className="nl" aria-label="Main">
        {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <a href={START_URL} className="jmt-header-cta">Start a project</a>
    </header>
  );
}
