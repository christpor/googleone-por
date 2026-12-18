"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { navItems, cta } from "@/data/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8eaed] bg-white/92 backdrop-blur-md">
      <div className="container-shell flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 text-[22px] font-medium tracking-[-0.02em] text-[#444746]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[conic-gradient(#4285f4_0deg_90deg,#ea4335_90deg_180deg,#fbbc04_180deg_270deg,#34a853_270deg_360deg)]" aria-hidden="true">
              <span className="h-4 w-4 rounded-full bg-white" />
            </span>
            <span>Google One</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="relative">
                    <button
                      className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-[#444746] hover:bg-[#f1f3f4]"
                      onClick={() => setExploreOpen((v) => !v)}
                      aria-expanded={exploreOpen}
                      aria-haspopup="menu"
                    >
                      {item.label} <ChevronDown size={16} />
                    </button>
                    {exploreOpen && (
                      <div className="absolute left-0 top-full mt-2 min-w-[240px] rounded-2xl border border-[#e8eaed] bg-white p-2 shadow-lg" role="menu">
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} target={c.external ? "_blank" : undefined} className="block rounded-xl px-4 py-3 text-sm text-[#444746] hover:bg-[#f8f9fa]" onClick={() => setExploreOpen(false)}>
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className={cn("rounded-full px-4 py-2 text-sm font-medium hover:bg-[#f1f3f4]", active ? "text-[#1a73e8]" : "text-[#444746]")}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link href={cta.href} className="hidden rounded-full bg-[#1a73e8] px-6 py-3 text-sm font-medium text-white hover:bg-[#185abc] sm:inline-flex">
            {cta.label}
          </Link>
          <button className="inline-flex rounded-full p-2 hover:bg-[#f1f3f4] lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu />
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/20 lg:hidden" onClick={() => setOpen(false)}>
          <div className="ml-auto flex h-full w-[min(360px,92vw)] flex-col bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()} data-lenis-prevent>
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xl font-medium text-[#444746]">Google One</span>
              <button aria-label="Close menu" className="rounded-full p-2 hover:bg-[#f1f3f4]" onClick={() => setOpen(false)}><X /></button>
            </div>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link href={item.children ? item.children[0].href : item.href} className="block rounded-xl px-3 py-3 text-[15px] text-[#1f1f1f] hover:bg-[#f8f9fa]" onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                  {item.children && <div className="ml-3 border-l border-[#e8eaed] pl-3">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} target={c.external ? "_blank" : undefined} className="block rounded-xl px-3 py-2 text-sm text-[#5f6368] hover:bg-[#f8f9fa]" onClick={() => setOpen(false)}>{c.label}</Link>
                    ))}
                  </div>}
                </div>
              ))}
            </nav>
            <Link href={cta.href} className="mt-8 inline-flex justify-center rounded-full bg-[#1a73e8] px-6 py-3 text-sm font-medium text-white">{cta.label}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
