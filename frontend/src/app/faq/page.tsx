import Link from "next/link";
import { faqs } from "@/data/site";

const links = [
  ["Plan sharing","/faq/plan-sharing"],["Plans & pricing","/faq/plans-pricing"],["Storage","/faq/storage"],["Member benefits","/faq/member-benefits"],["Privacy & security","/faq/privacy-security"],["Google products","/faq/google-products"],["Google One app","/faq/google-one-app"],["International","/faq/international"],["Google experts","/faq/google-experts"],["Partners","/faq/partners"],
];

export default function FaqIndex() {
  return (
    <div className="bg-white section-pad pt-16 md:pt-24">
      <div className="container-shell max-w-[980px]">
        <p className="text-sm font-medium text-[#5f6368]">Google One</p>
        <h1 className="display-title mt-5">Frequently asked questions</h1>
        <p className="mt-7 text-xl leading-9 text-[#5f6368]">Find answers about Google One plans, storage, sharing, and benefits.</p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {links.map(([label,href]) => <Link key={href} href={href} className="rounded-2xl border border-[#e3e3e3] px-5 py-4 text-[#1f1f1f] hover:bg-[#f8f9fa]">{label}</Link>)}
        </div>
        <div className="mt-14 space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-[24px] border border-[#e3e3e3] bg-white px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-[#1f1f1f]"><span>{faq.q}</span><span className="text-[#5f6368] group-open:rotate-45 transition text-2xl leading-none">+</span></summary>
              <p className="mt-4 pr-8 text-[15px] leading-7 text-[#5f6368]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
