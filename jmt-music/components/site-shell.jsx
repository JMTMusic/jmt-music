"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

// App areas that bring their own layout (admin, client portal, project intake).
const BYPASS = ["/control-center", "/dashboard", "/studio", "/start-your-project", "/project-setup", "/portal", "/login"];

export function SiteShell({ children }) {
  const pathname = usePathname() ?? "/";
  if (BYPASS.some((p) => pathname.startsWith(p))) return children;

  return (
    <div className="jmt-site">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
