import Link from "next/link";
import { Check } from "lucide-react";
import { aiPlans, home } from "@/data/site";

const rows = [
  { feature: "Storage", values: ["30 GB / 100 GB / 200 GB", "400 GB", "5 TB", "20 TB+"] },
  { feature: "Gemini access", values: ["—", "More access", "Expanded access", "Highest access"] },
  { feature: "Gemini in Gmail, Docs & more", values: ["—", "Gmail", "Gmail, Docs, Sheets, Drive, Slides", "All included"] },
  { feature: "Premium benefits", values: ["—", "—", "YouTube Premium Lite (select countries)", "YouTube Premium Family (select countries)"] },
];

export default function PlansPage() {
  return (
    <div className="bg-white">
      <section className="section-pad pt-16 md:pt-24">
        <div className="container-shell max-w-[900px]">
          <p className="text-sm font-medium text-[#5f6368]">Google One</p>
          <h1 className="display-title mt-5">Choose the Google One plan that's right for you</h1>
          <p className="mt-7 text-xl leading-9 text-[#5f6368] max-w-[760px]">Compare storage and Google AI plans. Pricing and availability vary by country. Sign in on Google One to see exact local pricing.</p>
        </div>
      </section>
      <section className="pb-10">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {home.storagePlans.map((p) => (
            <div key={p.name} className="rounded-[28px] border border-[#e3e3e3] p-8">
              <p className="text-sm font-medium text-[#5f6368]">Google storage plan</p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.02em]">{p.name}</h2>
              <p className="mt-4 text-lg">{p.storage}</p>
              <Link href={p.href} className="mt-7 inline-flex rounded-full border border-[#747775] px-6 py-3 text-sm font-medium text-[#1a73e8]">{p.cta}</Link>
            </div>
          ))}
        </div>
      </section>
      <section className="section-pad bg-[#f8f9fa]">
        <div className="container-shell">
          <h2 className="section-title">Google AI plans</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {aiPlans.map((plan) => (
              <div key={plan.name} className={`rounded-[28px] border bg-white p-8 ${plan.featured ? "border-[#a8c7fa]" : "border-[#e3e3e3]"}`}>
                <p className="text-sm font-medium text-[#1a73e8]">{plan.badge}</p>
                <h3 className="mt-3 text-3xl font-medium tracking-[-0.02em]">{plan.name}</h3>
                <p className="mt-3 text-lg">{plan.storage}</p>
                <p className="mt-4 text-[15px] leading-7 text-[#5f6368]">{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.slice(0,4).map((f)=><li key={f} className="flex gap-3 text-sm text-[#444746]"><Check size={18} className="mt-0.5 shrink-0 text-[#1a73e8]"/><span>{f}</span></li>)}
                </ul>
                <Link href={plan.href} className={`mt-7 inline-flex rounded-full px-6 py-3 text-sm font-medium ${plan.featured ? "bg-[#1a73e8] text-white" : "border border-[#747775] text-[#1a73e8]"}`}>{plan.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <h2 className="section-title">Compare plans</h2>
          <div className="mt-10 overflow-x-auto rounded-[28px] border border-[#e3e3e3]">
            <table className="min-w-[760px] w-full border-collapse text-left">
              <thead className="bg-[#f8f9fa]"><tr>
                <th className="p-5 text-sm font-medium text-[#5f6368]">Feature</th>
                <th className="p-5 text-sm font-medium text-[#5f6368]">Storage plans</th>
                <th className="p-5 text-sm font-medium text-[#5f6368]">AI Plus</th>
                <th className="p-5 text-sm font-medium text-[#5f6368]">AI Pro</th>
                <th className="p-5 text-sm font-medium text-[#5f6368]">AI Ultra</th>
              </tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.feature} className="border-t border-[#e8eaed]">
                    <td className="p-5 text-sm font-medium text-[#1f1f1f]">{r.feature}</td>
                    {r.values.map((v,i)=><td key={i} className="p-5 text-sm text-[#444746]">{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm text-[#5f6368]">For full local pricing and availability, see the official Google One plans page.</p>
        </div>
      </section>
    </div>
  );
}
