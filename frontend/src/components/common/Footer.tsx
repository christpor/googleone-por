import Link from "next/link";
import { footerLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#e8eaed] bg-white py-10">
      <div className="container-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#5f6368]">
          <Link href="https://about.google/" className="hover:text-[#1f1f1f]">About Google</Link>
          <Link href="https://about.google/products/?tip=conversions" className="hover:text-[#1f1f1f]">Google products</Link>
          <Link href="https://policies.google.com/privacy" className="hover:text-[#1f1f1f]">Privacy</Link>
          <Link href="https://policies.google.com/terms" className="hover:text-[#1f1f1f]">Terms</Link>
        </div>
        <div className="flex items-center gap-4 text-sm text-[#5f6368]">
          <Link href={footerLinks.help.href} className="rounded-full border border-[#dadce0] px-4 py-2 hover:bg-[#f8f9fa]">Help</Link>
          <span className="font-medium text-[#444746]">Google One</span>
        </div>
      </div>
    </footer>
  );
}
