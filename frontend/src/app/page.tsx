import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { home, aiPlans, articles, faqs } from "@/data/site";
import { Reveal } from "@/components/common/Reveal";

function PlanCard({ plan }: { plan: (typeof aiPlans)[number] }) {
  const isFeatured = Boolean(plan.featured);
  return (
    <div className={["relative flex h-full flex-col rounded-[32px] border p-8 md:p-9", isFeatured ? "border-[#c2d7ff] bg-[#f3f7ff] shadow-[0_10px_30px_rgba(66,133,244,0.10)]" : "border-[#dde3ea] bg-white"].join(" ")}>
      {plan.badge && <p className="mb-5 text-[0.9375rem] font-medium tracking-[0.01em] text-[#0b57d0]">{plan.badge}</p>}
      <h3 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.02em] text-[#1f1f1f]">{plan.name}</h3>
      <div className="mt-6 min-h-[44px]">
        <p className="text-[1.2rem] leading-7 text-[#444746]">{plan.price ? `${plan.price} ` : ""}<span className="text-[#5f6368]">{plan.period}</span></p>
        <p className="mt-2 text-[1.75rem] leading-9 font-medium tracking-[-0.02em] text-[#1f1f1f]">{plan.storage}</p>
      </div>
      <p className="mt-5 text-[1.0625rem] leading-7 text-[#444746]">{plan.description}</p>
      <Link href={plan.href} className={isFeatured ? "btn-primary mt-8 w-fit" : "btn-secondary mt-8 w-fit"}>
        {plan.cta}
      </Link>
      <div className="mt-8 border-t border-[#dde3ea] pt-6">
        <ul className="space-y-4">
          {plan.features.map((f) => (
            <li key={f} className="flex gap-3 text-[1rem] leading-6 text-[#444746]">
              <Check size={18} className="mt-0.5 shrink-0 text-[#0b57d0]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white">
      <section className="overflow-hidden pb-10 pt-10 md:pb-16 md:pt-14">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.02fr_.98fr] lg:gap-8">
          <div className="max-w-[720px] py-4 lg:py-10">
            <Reveal delay={0}>
              <p className="eyebrow mb-5">{home.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="display-title text-[#1f1f1f]">
                More storage and <span className="text-[#0b57d0]">Google AI</span> in one subscription
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-[640px] text-[1.25rem] leading-[1.75] text-[#444746]">{home.heroBody}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-10">
                <Link href={home.heroCta.href} className="btn-primary px-8">
                  {home.heroCta.label}
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="relative mx-auto w-full max-w-[760px]">
              <div className="absolute inset-[-6%_-4%_-8%_-2%] -z-10 rounded-[48px] bg-[radial-gradient(circle_at_18%_22%,#dbeafe_0%,transparent_34%),radial-gradient(circle_at_82%_28%,#fde2e1_0%,transparent_28%),radial-gradient(circle_at_68%_82%,#dff3e3_0%,transparent_30%),radial-gradient(circle_at_35%_70%,#fff4cc_0%,transparent_24%)]" />
              <Image
                src={home.heroImage}
                alt={home.heroImageAlt}
                width={1200}
                height={1200}
                className="h-auto w-full"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-[#f8fafd]">
        <div className="container-shell">
          <Reveal>
            <div className="max-w-[820px]">
              <h2 className="section-title text-[#1f1f1f]">{home.aiPlansTitle}</h2>
              <p className="mt-5 text-[1.25rem] leading-8 text-[#444746]">{home.aiPlansBody}</p>
              <p className="mt-4 max-w-[860px] text-[1rem] leading-7 text-[#5f6368]">{home.aiPlansNote}</p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {aiPlans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.05}>
                <PlanCard plan={plan} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-[980px] text-[0.9375rem] leading-6 text-[#5f6368]">
            Age restrictions, language availability, system requirements, and other restrictions may apply. Your Google Account gives you 15 GB of storage, which is included as part of the total storage offered in Google One plans.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <h2 className="section-title text-[#1f1f1f]">{home.storagePlansTitle}</h2>
              <p className="mt-4 text-[1.15rem] leading-8 text-[#5f6368]">Simple plans with more space for your photos, files, and email.</p>
            </div>
            <Link href="/about/plans" className="hidden items-center gap-2 text-[1rem] font-medium text-[#0b57d0] hover:underline md:inline-flex">
              Compare plans <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {home.storagePlans.map((plan) => (
              <div key={plan.name} className="surface-card p-8">
                <h3 className="text-[2rem] leading-tight font-medium tracking-[-0.02em] text-[#1f1f1f]">{plan.name}</h3>
                <p className="mt-5 text-[1.25rem] font-medium text-[#1f1f1f]">{plan.storage}</p>
                <p className="mt-1 text-[1rem] text-[#5f6368]">{plan.period}</p>
                <Link href={plan.href} className="btn-secondary mt-8">{plan.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f8fafd]">
        <div className="container-shell">
          <Reveal>
            <div className="mx-auto max-w-[920px] text-center">
              <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-[#dde3ea] bg-white px-4 py-2 text-[0.9375rem] font-medium text-[#444746] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#0b57d0]" />
                {home.aiFeatureTitle}
              </p>
              <h2 className="section-title text-[#1f1f1f]">{home.aiFeatureHeadline}</h2>
              <p className="mx-auto mt-6 max-w-[760px] text-[1.15rem] leading-[1.9] text-[#444746]">{home.aiFeatureBody}</p>
              <Link href={home.aiFeatureCta.href} className="btn-primary mt-9 px-8">{home.aiFeatureCta.label}</Link>
            </div>
          </Reveal>

          <div className="mt-16 space-y-8 md:space-y-10">
            {home.featureBlocks.map((block, i) => (
              <Reveal key={block.title} delay={i * 0.04}>
                <div className="grid items-center gap-8 rounded-[36px] border border-[#e6ebf2] bg-white p-6 md:p-10 lg:grid-cols-2 lg:gap-12">
                  <div className={i === 1 ? "lg:order-2" : ""}>
                    <p className="text-[1rem] font-medium leading-6 text-[#5f6368]">{block.eyebrow}</p>
                    <h3 className="mt-4 text-[clamp(2rem,4vw,3.35rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#1f1f1f]">{block.title}</h3>
                    <p className="mt-6 max-w-[560px] text-[1.15rem] leading-[1.9] text-[#444746]">{block.body}</p>
                  </div>
                  <div className={i === 1 ? "lg:order-1" : ""}>
                    <div className="overflow-hidden rounded-[28px] bg-[#f8fafd]">
                      <Image src={block.image} alt={block.alt} width={1400} height={1000} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 50vw" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href={home.exploreCta.href} className="btn-secondary">
              {home.exploreCta.label} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <Reveal>
            <h2 className="section-title max-w-[820px] text-[#1f1f1f]">{home.storageSectionTitle}</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {home.storageBlocks.map((block, i) => (
              <Reveal key={block.title} delay={i * 0.04}>
                <div className="h-full">
                  <div className="overflow-hidden rounded-[28px] bg-[#f8fafd] p-6 md:p-8">
                    <Image src={block.image} alt={block.alt} width={900} height={700} className="mx-auto h-[260px] w-full object-contain" sizes="(max-width: 1024px) 100vw, 33vw" />
                  </div>
                  <h3 className="mt-7 text-[2rem] leading-[1.2] font-medium tracking-[-0.02em] text-[#1f1f1f]">{block.title}</h3>
                  <p className="mt-4 text-[1.0625rem] leading-7 text-[#444746]">{block.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f8fafd]">
        <div className="container-shell">
          <div className="grid items-center gap-10 rounded-[36px] border border-[#e6ebf2] bg-white p-7 md:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12">
            <div>
              <p className="text-[1rem] font-medium text-[#5f6368]">{home.perk.eyebrow}</p>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-[1.12] font-medium tracking-[-0.03em] text-[#1f1f1f]">{home.perk.title}</h2>
              <p className="mt-6 max-w-[620px] text-[1.15rem] leading-[1.9] text-[#444746]">{home.perk.body}</p>
              <Link href={home.perk.cta.href} className="mt-8 inline-flex items-center gap-2 text-[1rem] font-medium text-[#0b57d0] hover:underline">
                {home.perk.cta.label} <ArrowRight size={16} />
              </Link>
            </div>
            <div className="overflow-hidden rounded-[28px] bg-[#f8fafd]">
              <Image src={home.perk.image} alt={home.perk.alt} width={1400} height={1000} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="section-title max-w-[760px] text-[#1f1f1f]">Keep up with the world of Google One</h2>
            <Link href="/about/articles/3-ways-to-use-google-ai-plans" className="hidden items-center gap-2 text-[1rem] font-medium text-[#0b57d0] hover:underline md:inline-flex">
              View articles <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {articles.map((a) => (
              <Link key={a.slug} href={a.href} className="group rounded-[28px] border border-[#dde3ea] bg-white p-4 transition duration-200 hover:-translate-y-1 hover:shadow-[0_10px_28px_rgba(60,64,67,0.10)]">
                <div className="overflow-hidden rounded-[20px] bg-[#f8fafd]">
                  <Image src={a.image} alt={a.title} width={900} height={700} className="h-[210px] w-full object-cover transition duration-300 group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" />
                </div>
                <h3 className="mt-5 min-h-[96px] text-[1.45rem] leading-[1.45] font-medium tracking-[-0.02em] text-[#1f1f1f]">{a.title}</h3>
                <p className="mt-5 text-[1rem] text-[#5f6368]">{a.readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f8fafd]">
        <div className="container-shell grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="section-title text-[#1f1f1f]">Frequently asked questions</h2>
          </div>
          <div className="divide-y divide-[#dde3ea] rounded-[28px] border border-[#dde3ea] bg-white px-6 md:px-8">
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
      </section>

      <section className="pb-20 pt-4 md:pb-24">
        <div className="container-shell">
          <div className="grid gap-8 rounded-[36px] bg-[#0b57d0] px-8 py-10 text-white md:px-12 md:py-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em]">Get more out of Google with Google One</h2>
              <p className="mt-5 max-w-[760px] text-[1.15rem] leading-8 text-white/88">Get the latest updates and news from Google One, delivered to your inbox.</p>
            </div>
            <Link href="https://one.google.com/settings" className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-8 py-3 text-[1rem] font-medium text-[#0b57d0] hover:bg-[#f8f9fa]">
              Subscribe
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
