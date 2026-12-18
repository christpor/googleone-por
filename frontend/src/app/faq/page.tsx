import Link from "next/link";
import { faqs } from "@/data/site";
import { ChevronDown } from "lucide-react";

const links = [
  ["Plan sharing", "/faq/plan-sharing"],
  ["Plans & pricing", "/faq/plans-pricing"],
  ["Storage", "/faq/storage"],
  ["Member benefits", "/faq/member-benefits"],
  ["Privacy & security", "/faq/privacy-security"],
  ["Google products", "/faq/google-products"],
  ["Google One app", "/faq/google-one-app"],
  ["International", "/faq/international"],
  ["Google experts", "/faq/google-experts"],
  ["Partners", "/faq/partners"],
];

export default function FaqIndex() {
  return (
    <div className="bg-white section-pad pt-14 md:pt-20">
      <div className="container-shell max-w-[980px]">
        <p className="eyebrow">Google One</p>
        <h1 className="display-title mt-5 text-[#1f1f1f]">Frequently asked questions</h1>
        <p className="mt-7 max-w-[760px] text-[1.2rem] leading-[1.9] text-[#444746]">Find answers about Google One plans, storage, sharing, and benefits.</p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-2xl border border-[#dde3ea] px-5 py-4 text-[1.0625rem] text-[#1f1f1f] hover:bg-[#f8fafd] hover:border-[#cfd8e3] transition-colors">
              {label}
            </Link>
          ))}
        </div>
        <div className="mt-14 divide-y divide-[#dde3ea] rounded-[28px] border border-[#dde3ea] bg-white px-6 md:px-8">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[1.15rem] font-medium leading-8 text-[#1f1f1f]">
                <span>{faq.q}</span>
                <ChevronDown className="mt-1 shrink-0 text-[#5f6368] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="max-w-[860px] pb-7 pr-10 text-[1.0625rem] leading-7 text-[#444746]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
