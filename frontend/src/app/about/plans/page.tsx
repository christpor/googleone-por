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
      <section className="section-pad pt-14 md:pt-20">
        <div className="container-shell max-w-[920px]">
          <p className="eyebrow">Google One</p>
          <h1 className="display-title mt-5 text-[#1f1f1f]">Choose the Google One plan that's right for you</h1>
          <p className="mt-7 max-w-[760px] text-[1.2rem] leading-[1.9] text-[#444746]">Compare storage and Google AI plans. Pricing and availability vary by country. Sign in on Google One to see exact local pricing.</p>
        </div>
      </section>

      <section className="pb-8 md:pb-10">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {home.storagePlans.map((p) => (
            <div key={p.name} className="surface-card p-8">
              <p className="text-[0.9375rem] font-medium text-[#5f6368]">Google storage plan</p>
              <h2 className="mt-3 text-[2rem] font-medium tracking-[-0.02em] text-[#1f1f1f]">{p.name}</h2>
              <p className="mt-4 text-[1.25rem] font-medium text-[#1f1f1f]">{p.storage}</p>
              <p className="mt-1 text-[1rem] text-[#5f6368]">{p.period}</p>
              <Link href={p.href} className="btn-secondary mt-8">{p.cta}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-[#f8fafd]">
        <div className="container-shell">
          <h2 className="section-title text-[#1f1f1f]">Google AI plans</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {aiPlans.map((plan) => (
              <div key={plan.name} className={`rounded-[32px] border bg-white p-8 ${plan.featured ? "border-[#c2d7ff] shadow-[0_10px_30px_rgba(66,133,244,0.10)]" : "border-[#dde3ea]"}`}>
                <p className="text-[0.9375rem] font-medium text-[#0b57d0]">{plan.badge}</p>
                <h3 className="mt-3 text-[2rem] font-medium tracking-[-0.02em] text-[#1f1f1f]">{plan.name}</h3>
                <p className="mt-3 text-[1.25rem] font-medium text-[#1f1f1f]">{plan.storage}</p>
                <p className="mt-4 text-[1.0625rem] leading-7 text-[#444746]">{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-3 text-[1rem] leading-6 text-[#444746]">
                      <Check size={18} className="mt-0.5 shrink-0 text-[#0b57d0]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href={plan.href} className={plan.featured ? "btn-primary mt-8 w-fit" : "btn-secondary mt-8 w-fit"}>{plan.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <h2 className="section-title text-[#1f1f1f]">Compare plans</h2>
          <div className="mt-10 overflow-x-auto rounded-[28px] border border-[#dde3ea] bg-white">
            <table className="min-w-[760px] w-full border-collapse text-left">
              <thead className="bg-[#f8fafd]">
                <tr>
                  <th className="p-5 text-[0.9375rem] font-medium text-[#5f6368]">Feature</th>
                  <th className="p-5 text-[0.9375rem] font-medium text-[#5f6368]">Storage plans</th>
                  <th className="p-5 text-[0.9375rem] font-medium text-[#5f6368]">AI Plus</th>
                  <th className="p-5 text-[0.9375rem] font-medium text-[#5f6368]">AI Pro</th>
                  <th className="p-5 text-[0.9375rem] font-medium text-[#5f6368]">AI Ultra</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.feature} className="border-t border-[#e8eaed] align-top">
                    <td className="p-5 text-[1rem] font-medium text-[#1f1f1f]">{r.feature}</td>
                    {r.values.map((v, i) => <td key={i} className="p-5 text-[1rem] leading-7 text-[#444746]">{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[1rem] leading-7 text-[#5f6368]">For full local pricing and availability, see the official Google One plans page.</p>
        </div>
      </section>
    </div>
  );
}
