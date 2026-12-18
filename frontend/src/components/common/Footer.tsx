import Link from "next/link";
import { footerLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#e8eaed] bg-white">
      <div className="container-shell flex flex-col gap-8 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[1rem] text-[#5f6368]">
          <Link href="https://about.google/" className="hover:text-[#1f1f1f]">About Google</Link>
          <Link href="https://about.google/products/?tip=conversions" className="hover:text-[#1f1f1f]">Google products</Link>
          <Link href="https://policies.google.com/privacy" className="hover:text-[#1f1f1f]">Privacy</Link>
          <Link href="https://policies.google.com/terms" className="hover:text-[#1f1f1f]">Terms</Link>
        </div>
        <div className="flex items-center gap-5 text-[1rem] text-[#5f6368]">
          <Link href={footerLinks.help.href} className="inline-flex items-center gap-2 rounded-full px-2 py-2 hover:bg-[#f8f9fa] hover:text-[#1f1f1f]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#5f6368] text-[0.8125rem]">?</span>
            Help
          </Link>
          <span className="text-[#5f6368]">English (United States)</span>
        </div>
      </div>
    </footer>
  );
}
