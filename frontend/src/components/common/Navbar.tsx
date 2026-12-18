"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { navItems, cta } from "@/data/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setExploreOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8eaed] bg-white/95 backdrop-blur">
      <div className="container-shell flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2.5 text-[1.375rem] font-normal tracking-[-0.01em] text-[#5f6368]">
            <span className="relative inline-flex h-7 w-7 items-center justify-center" aria-hidden="true">
              <span className="absolute h-3 w-3 rounded-full bg-[#4285f4] left-0 top-2" />
              <span className="absolute h-3 w-3 rounded-full bg-[#ea4335] left-2 top-0" />
              <span className="absolute h-3 w-3 rounded-full bg-[#fbbc04] right-0 top-2" />
              <span className="absolute h-3 w-3 rounded-full bg-[#34a853] left-2 bottom-0" />
            </span>
            <span className="text-[#444746]">Google One</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item) => {
              if (item.children) {
                const active = item.children.some((c) => c.href === pathname);
                return (
                  <div key={item.label} className="relative">
                    <button
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-4 py-2 text-[1rem] font-medium transition-colors hover:bg-[#f1f3f4]",
                        active ? "text-[#0b57d0]" : "text-[#444746]"
                      )}
                      onClick={() => setExploreOpen((v) => !v)}
                      aria-expanded={exploreOpen}
                      aria-haspopup="menu"
                      type="button"
                    >
                      {item.label}
                      <ChevronDown size={16} className={cn("transition-transform", exploreOpen && "rotate-180")} />
                    </button>
                    {exploreOpen && (
                      <div className="absolute left-0 top-[calc(100%+10px)] min-w-[240px] rounded-2xl border border-[#e3e3e3] bg-white p-2 shadow-[0_8px_24px_rgba(60,64,67,0.16)]" role="menu">
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            target={c.external ? "_blank" : undefined}
                            rel={c.external ? "noreferrer" : undefined}
                            className="block rounded-xl px-4 py-3 text-[1rem] text-[#444746] hover:bg-[#f8f9fa]"
                            onClick={() => setExploreOpen(false)}
                          >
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
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[1rem] font-medium transition-colors hover:bg-[#f1f3f4]",
                    active ? "text-[#0b57d0]" : "text-[#444746]"
                  )}
                >
                  {item.label}
                  {active && <span className="absolute inset-x-4 -bottom-[22px] h-[3px] rounded-full bg-[#0b57d0]" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link href={cta.href} className="hidden btn-primary sm:inline-flex">
            {cta.label}
          </Link>
          <button className="inline-flex rounded-full p-2.5 text-[#444746] hover:bg-[#f1f3f4] lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)} type="button">
            <Menu size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/20 lg:hidden" onClick={() => setOpen(false)}>
          <div className="ml-auto flex h-full w-[min(360px,92vw)] flex-col bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-8 flex items-center justify-between">
              <span className="text-[1.375rem] text-[#444746]">Google One</span>
              <button aria-label="Close menu" className="rounded-full p-2 hover:bg-[#f1f3f4]" onClick={() => setOpen(false)} type="button"><X /></button>
            </div>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  {!item.children ? (
                    <Link href={item.href} className={cn("block rounded-xl px-3 py-3 text-[1.0625rem] hover:bg-[#f8f9fa]", pathname === item.href ? "text-[#0b57d0]" : "text-[#1f1f1f]")} onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  ) : (
                    <div className="px-3 py-2">
                      <p className="px-0 py-2 text-[1.0625rem] text-[#1f1f1f]">{item.label}</p>
                      <div className="ml-2 border-l border-[#e8eaed] pl-3">
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noreferrer" : undefined} className="block rounded-xl px-3 py-2 text-[1rem] text-[#5f6368] hover:bg-[#f8f9fa]" onClick={() => setOpen(false)}>
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <Link href={cta.href} className="btn-primary mt-8 w-full">{cta.label}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
