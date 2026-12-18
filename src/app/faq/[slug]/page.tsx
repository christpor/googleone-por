import Link from "next/link";
import { notFound } from "next/navigation";
import { faqs } from "@/data/site";

const pages: Record<string,{title:string; intro:string; items:{q:string;a:string}[]}> = {
  "plan-sharing": { title:"Plan sharing", intro:"Learn how sharing works with Google One.", items:[faqs[5], faqs[2]] },
  "plans-pricing": { title:"Plans & pricing", intro:"Understand Google One plans and pricing.", items:[faqs[0], faqs[2], faqs[4]] },
  "storage": { title:"Storage", intro:"How storage works across Google products.", items:[faqs[2], faqs[1], faqs[0]] },
  "member-benefits": { title:"Member benefits", intro:"See what comes with Google One membership.", items:[faqs[1], faqs[4], faqs[3]] },
  "privacy-security": { title:"Privacy & security", intro:"How Google One handles your data and security.", items:[{q:"Is my content private when I share storage?",a:"Yes. Everyone gets their own space, and your content remains private to you, even when you’re sharing storage."}, faqs[1]] },
  "google-products": { title:"Google products", intro:"How Google One works with Google products.", items:[faqs[0], faqs[2]] },
  "google-one-app": { title:"Google One app", intro:"Manage your plan and storage with the Google One app.", items:[{q:"What can I do in the Google One app?",a:"You can manage your plan, back up your device, and use the storage manager to free up space in your Google Account."}, faqs[1]] },
  "international": { title:"International", intro:"Availability and regional information for Google One.", items:[{q:"Is Google One available everywhere?",a:"Google One plans and benefits vary by country. Check the official Google One site for availability in your region."}] },
  "google-experts": { title:"Google experts", intro:"Help and support options for Google One.", items:[{q:"Where can I get help with Google One?",a:"Visit Google One Help for support articles and contact options available for your plan."}] },
  "partners": { title:"Partners", intro:"Partner-related questions for Google One.", items:[{q:"Does Google One work with partner offers?",a:"Some plans and benefits may be offered through partners. Terms and availability depend on the offer and region."}] },
};

export function generateStaticParams(){ return Object.keys(pages).map(slug=>({slug})); }

export default async function FaqDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return notFound();
  return (
    <div className="bg-white section-pad pt-16 md:pt-24">
      <div className="container-shell max-w-[900px]">
        <Link href="/faq" className="text-sm font-medium text-[#1a73e8] hover:underline">FAQ</Link>
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] font-medium tracking-[-0.03em]">{page.title}</h1>
        <p className="mt-6 text-xl leading-9 text-[#5f6368]">{page.intro}</p>
        <div className="mt-12 space-y-4">
          {page.items.map((faq) => (
            <details key={faq.q} className="group rounded-[24px] border border-[#e3e3e3] bg-white px-6 py-5" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-[#1f1f1f]"><span>{faq.q}</span><span className="text-[#5f6368] group-open:rotate-45 transition text-2xl leading-none">+</span></summary>
              <p className="mt-4 pr-8 text-[15px] leading-7 text-[#5f6368]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
