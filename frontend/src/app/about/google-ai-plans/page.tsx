import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { aiPlans } from "@/data/site";

const perks = [
  { title: "Boost productivity", body: "Access Gemini in Gmail, Docs, Sheets, Drive, and more to draft, summarize, and get work done faster.", image: "https://lh3.googleusercontent.com/w0uASAPfyPEUZLYElBNRz-uDt1rtNjkK5b_p8qoqP92TBMMLlNrykq74nD0nfN5wUyyjigv7TwGT0uibNwwrIpZW3ynnOiAnyAPq7w=e365-pa-nu-s0", alt: "Gemini in Google apps" },
  { title: "Unleash creativity", body: "Create images, video, and music with advanced AI tools and bring ideas to life with simple prompts.", image: "https://lh3.googleusercontent.com/iw6sXwWHnQoWSXb2mI0WDFyQYjlElTWj8oE8QmSbjOr09VbTpn0HK0Hxr2Q-xqNOnjSdcOj7CVduKXb7Jg3rWQIBeMkJ1ioigc6TEQ=e365-pa-nu-s0", alt: "Creative AI interface" },
  { title: "Code and build faster", body: "Use higher model access and coding tools to plan, build, and refine projects with confidence.", image: "https://lh3.googleusercontent.com/Yi033ONUq8U9C9uTEWqrfVx7q8StArV2RvodMWKC1uQqS5uwHNra9RQzIIrL7X_E0H5z4AXoJC80Y_SDA2mqDbnI520VVngAC5jt=e365-pa-nu-s0", alt: "AI coding workspace" },
];

export default function GoogleAiPlansPage() {
  return (
    <div className="bg-white">
      <section className="section-pad pt-14 md:pt-20">
        <div className="container-shell max-w-[980px] text-center">
          <p className="eyebrow">Google One</p>
          <h1 className="display-title mt-5 text-[#1f1f1f]">Google AI plans with cloud storage</h1>
          <p className="mx-auto mt-8 max-w-[760px] text-[1.2rem] leading-[1.9] text-[#444746]">
            Get more access to Gemini, creative tools, and premium benefits, plus storage for Google Photos, Drive, and Gmail.
          </p>
        </div>
      </section>

      <section className="section-pad bg-[#f8fafd] pt-10">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {aiPlans.map((plan) => (
            <div key={plan.name} className={`rounded-[32px] border bg-white p-8 md:p-9 ${plan.featured ? "border-[#c2d7ff] shadow-[0_10px_30px_rgba(66,133,244,0.10)]" : "border-[#dde3ea]"}`}>
              {plan.badge && <p className="text-[0.9375rem] font-medium text-[#0b57d0]">{plan.badge}</p>}
              <h2 className="mt-4 text-[2rem] leading-[1.15] font-medium tracking-[-0.02em] text-[#1f1f1f]">{plan.name}</h2>
              <p className="mt-5 text-[1.6rem] font-medium tracking-[-0.02em] text-[#1f1f1f]">{plan.storage}</p>
              <p className="mt-4 text-[1.0625rem] leading-7 text-[#444746]">{plan.description}</p>
              <Link href={plan.href} className={plan.featured ? "btn-primary mt-8 w-fit" : "btn-secondary mt-8 w-fit"}>{plan.cta}</Link>
              <ul className="mt-8 space-y-4 border-t border-[#dde3ea] pt-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[1rem] leading-6 text-[#444746]">
                    <Check size={18} className="mt-0.5 shrink-0 text-[#0b57d0]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell space-y-8 md:space-y-10">
          {perks.map((p, i) => (
            <div key={p.title} className="grid items-center gap-8 rounded-[36px] border border-[#e6ebf2] bg-[#f8fafd] p-6 md:p-10 lg:grid-cols-2 lg:gap-12">
              <div className={i === 1 ? "lg:order-2" : ""}>
                <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#1f1f1f]">{p.title}</h2>
                <p className="mt-5 max-w-[560px] text-[1.15rem] leading-[1.9] text-[#444746]">{p.body}</p>
              </div>
              <div className={i === 1 ? "lg:order-1" : ""}>
                <div className="overflow-hidden rounded-[28px] bg-white">
                  <Image src={p.image} alt={p.alt} width={1200} height={900} className="h-auto w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
