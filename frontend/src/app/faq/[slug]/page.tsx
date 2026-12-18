import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/site";

const pages: Record<string, { title: string; intro: string; items: { q: string; a: string }[] }> = {
  "plan-sharing": { title: "Plan sharing", intro: "Learn how sharing works with Google One.", items: [faqs[5], faqs[2]] },
  "plans-pricing": { title: "Plans & pricing", intro: "Understand Google One plans and pricing.", items: [faqs[0], faqs[2], faqs[4]] },
  "storage": { title: "Storage", intro: "How storage works across Google products.", items: [faqs[2], faqs[1], faqs[0]] },
  "member-benefits": { title: "Member benefits", intro: "See what comes with Google One membership.", items: [faqs[1], faqs[4], faqs[3]] },
  "privacy-security": { title: "Privacy & security", intro: "How Google One handles your data and security.", items: [{ q: "Is my content private when I share storage?", a: "Yes. Everyone gets their own space, and your content remains private to you, even when you’re sharing storage." }, faqs[1]] },
  "google-products": { title: "Google products", intro: "How Google One works with Google products.", items: [faqs[0], faqs[2]] },
  "google-one-app": { title: "Google One app", intro: "Manage your plan and storage with the Google One app.", items: [{ q: "What can I do in the Google One app?", a: "You can manage your plan, back up your device, and use the storage manager to free up space in your Google Account." }, faqs[1]] },
  "international": { title: "International", intro: "Availability and regional information for Google One.", items: [{ q: "Is Google One available everywhere?", a: "Google One plans and benefits vary by country. Check the official Google One site for availability in your region." }] },
  "google-experts": { title: "Google experts", intro: "Help and support options for Google One.", items: [{ q: "Where can I get help with Google One?", a: "Visit Google One Help for support articles and contact options available for your plan." }] },
  "partners": { title: "Partners", intro: "Partner-related questions for Google One.", items: [{ q: "Does Google One work with partner offers?", a: "Some plans and benefits may be offered through partners. Terms and availability depend on the offer and region." }] },
};

export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }

export default async function FaqDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return notFound();
  return (
    <div className="bg-white section-pad pt-14 md:pt-20">
      <div className="container-shell max-w-[920px]">
        <Link href="/faq" className="text-[1rem] font-medium text-[#0b57d0] hover:underline">FAQ</Link>
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#1f1f1f]">{page.title}</h1>
        <p className="mt-6 max-w-[760px] text-[1.2rem] leading-[1.9] text-[#444746]">{page.intro}</p>
        <div className="mt-12 divide-y divide-[#dde3ea] rounded-[28px] border border-[#dde3ea] bg-white px-6 md:px-8">
          {page.items.map((faq) => (
            <details key={faq.q} className="group py-1" open>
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
