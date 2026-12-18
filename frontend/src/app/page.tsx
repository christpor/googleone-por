import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { home, aiPlans, articles, faqs } from "@/data/site";
import { Reveal } from "@/components/common/Reveal";

function PlanCard({ plan }: { plan: (typeof aiPlans)[number] }) {
  return (
    <div className={`relative flex h-full flex-col rounded-[28px] border p-8 card-shadow ${plan.featured ? "border-[#a8c7fa] bg-[#f8fbff]" : "border-[#e3e3e3] bg-white"}`}>
      {plan.badge && <p className="mb-5 text-sm font-medium text-[#1a73e8]">{plan.badge}</p>}
      <h3 className="text-[2rem] leading-tight font-medium tracking-[-0.02em] text-[#1f1f1f]">{plan.name}</h3>
      <div className="mt-5 flex items-end gap-1 text-[#1f1f1f]">
        {plan.price ? <span className="text-base text-[#5f6368]">{plan.price}</span> : null}
        <span className="text-4xl font-medium tracking-[-0.03em]">{plan.price ? "" : ""}</span>
        <span className="pb-1 text-sm text-[#5f6368]">{plan.period}</span>
      </div>
      <p className="mt-3 text-lg font-medium text-[#1f1f1f]">{plan.storage}</p>
      <p className="mt-4 text-[15px] leading-7 text-[#5f6368]">{plan.description}</p>
      <Link href={plan.href} className={`mt-7 inline-flex w-fit items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition ${plan.featured ? "bg-[#1a73e8] text-white hover:bg-[#185abc]" : "border border-[#747775] text-[#1a73e8] hover:bg-[#f6fafe]"}`}>
        {plan.cta}
      </Link>
      <ul className="mt-8 space-y-3 border-t border-[#e8eaed] pt-6">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3 text-sm leading-6 text-[#444746]">
            <Check size={18} className="mt-0.5 shrink-0 text-[#1a73e8]" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-hidden bg-white">
      <section className="section-pad pt-16 md:pt-24">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <Reveal>
            <div className="max-w-[680px]">
              <p className="mb-5 text-[1.1rem] font-medium text-[#5f6368]">{home.eyebrow}</p>
              <h1 className="display-title text-[#1f1f1f]">
                More storage and <span className="text-[#1a73e8]">Google AI</span> in one subscription
              </h1>
              <p className="mt-8 max-w-[620px] text-xl leading-9 text-[#444746]">{home.heroBody}</p>
              <div className="mt-10">
                <Link href={home.heroCta.href} className="inline-flex items-center rounded-full bg-[#1a73e8] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#185abc]">
                  {home.heroCta.label}
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}><div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(circle_at_20%_20%,#e8f0fe,transparent_45%),radial-gradient(circle_at_80%_30%,#fce8e6,transparent_35%),radial-gradient(circle_at_60%_80%,#e6f4ea,transparent_35%)]" />
            <Image src={home.heroImage} alt={home.heroImageAlt} width={900} height={900} className="h-auto w-full rounded-[32px]" priority />
          </div></Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#f8f9fa]">
        <div className="container-shell">
          <div className="max-w-[760px]">
            <h2 className="section-title">{home.aiPlansTitle}</h2>
            <p className="mt-5 text-xl text-[#5f6368]">{home.aiPlansBody}</p>
            <p className="mt-4 max-w-[760px] text-sm leading-6 text-[#5f6368]">{home.aiPlansNote}</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {aiPlans.map((plan) => <PlanCard key={plan.name} plan={plan} />)}
          </div>
          <p className="mt-8 text-sm text-[#5f6368]">Age restrictions, language availability, system requirements, and other restrictions may apply. Your Google Account gives you 15 GB of storage, which is included as part of the total storage offered in Google One plans.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <h2 className="section-title">{home.storagePlansTitle}</h2>
            </div>
            <Link href="/about/plans" className="hidden items-center gap-2 text-sm font-medium text-[#1a73e8] hover:underline md:inline-flex">Compare plans <ArrowRight size={16} /></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {home.storagePlans.map((plan) => (
              <div key={plan.name} className="rounded-[28px] border border-[#e3e3e3] bg-white p-8">
                <h3 className="text-3xl font-medium tracking-[-0.02em]">{plan.name}</h3>
                <p className="mt-4 text-lg text-[#444746]">{plan.storage}</p>
                <p className="mt-1 text-sm text-[#5f6368]">{plan.period}</p>
                <Link href={plan.href} className="mt-8 inline-flex rounded-full border border-[#747775] px-6 py-3 text-sm font-medium text-[#1a73e8] hover:bg-[#f6fafe]">{plan.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f8f9fa]">
        <div className="container-shell">
          <div className="mx-auto max-w-[860px] text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#444746] card-shadow">
              <span className="h-2 w-2 rounded-full bg-[#1a73e8]" /> {home.aiFeatureTitle}
            </p>
            <h2 className="section-title">{home.aiFeatureHeadline}</h2>
            <p className="mx-auto mt-6 max-w-[700px] text-xl leading-9 text-[#5f6368]">{home.aiFeatureBody}</p>
            <Link href={home.aiFeatureCta.href} className="mt-8 inline-flex items-center rounded-full bg-[#1a73e8] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#185abc]">{home.aiFeatureCta.label}</Link>
          </div>

          <div className="mt-16 space-y-8">
            {home.featureBlocks.map((block, i) => (
              <div key={block.title} className={`grid items-center gap-8 rounded-[36px] bg-white p-6 md:p-10 lg:grid-cols-2 ${i === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className={i === 1 ? "lg:order-2" : ""}>
                  <p className="text-sm font-medium text-[#5f6368]">{block.eyebrow}</p>
                  <h3 className="mt-4 text-[clamp(2rem,4vw,3.3rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#1f1f1f]">{block.title}</h3>
                  <p className="mt-6 max-w-[560px] text-lg leading-8 text-[#5f6368]">{block.body}</p>
                </div>
                <div className={i === 1 ? "lg:order-1" : ""}>
                  <Image src={block.image} alt={block.alt} width={1200} height={900} className="h-auto w-full rounded-[28px] bg-[#f8f9fa]" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href={home.exploreCta.href} className="inline-flex items-center gap-2 rounded-full border border-[#747775] px-6 py-3 text-sm font-medium text-[#1a73e8] hover:bg-[#f6fafe]">
              {home.exploreCta.label} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <h2 className="section-title max-w-[760px]">{home.storageSectionTitle}</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {home.storageBlocks.map((block) => (
              <div key={block.title} className="rounded-[28px] bg-[#f8f9fa] p-7">
                <Image src={block.image} alt={block.alt} width={900} height={700} className="h-56 w-full rounded-[20px] object-contain bg-white p-4" />
                <h3 className="mt-8 text-2xl font-medium tracking-[-0.02em] text-[#1f1f1f]">{block.title}</h3>
                <p className="mt-4 text-[15px] leading-7 text-[#5f6368]">{block.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f8f9fa]">
        <div className="container-shell grid items-center gap-10 rounded-[36px] bg-white p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <p className="text-sm font-medium text-[#5f6368]">{home.perk.eyebrow}</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-[1.08] font-medium tracking-[-0.03em]">{home.perk.title}</h2>
            <p className="mt-6 text-lg leading-8 text-[#5f6368]">{home.perk.body}</p>
            <Link href={home.perk.cta.href} className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#1a73e8] hover:underline">{home.perk.cta.label} <ArrowRight size={16} /></Link>
          </div>
          <Image src={home.perk.image} alt={home.perk.alt} width={1200} height={900} className="h-auto w-full rounded-[28px]" />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="section-title">Keep up with the world of Google One</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {articles.map((a) => (
              <Link key={a.slug} href={a.href} className="group rounded-[28px] border border-[#e3e3e3] bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
                <Image src={a.image} alt={a.title} width={900} height={700} className="h-48 w-full rounded-[20px] object-cover bg-[#f8f9fa]" />
                <h3 className="mt-5 text-[1.35rem] leading-8 font-medium tracking-[-0.02em] text-[#1f1f1f] group-hover:text-[#1a73e8]">{a.title}</h3>
                <p className="mt-4 text-sm text-[#5f6368]">{a.readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f8f9fa]">
        <div className="container-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <h2 className="section-title">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group rounded-[24px] border border-[#e3e3e3] bg-white px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-[#1f1f1f]">
                  <span>{faq.q}</span>
                  <ChevronDown className="shrink-0 text-[#5f6368] transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 pr-8 text-[15px] leading-7 text-[#5f6368]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-8 rounded-[36px] bg-[#1a73e8] px-8 py-12 text-white lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">Get more out of Google with Google One</h2>
            <p className="mt-5 max-w-[700px] text-lg leading-8 text-white/85">Get the latest updates and news from Google One, delivered to your inbox.</p>
          </div>
          <Link href="https://one.google.com/settings" className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#1a73e8] hover:bg-[#f8f9fa]">Subscribe</Link>
        </div>
      </section>
    </div>
  );
}
