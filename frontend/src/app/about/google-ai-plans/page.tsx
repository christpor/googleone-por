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
      <section className="section-pad pt-16 md:pt-24">
        <div className="container-shell max-w-[980px] text-center">
          <p className="text-sm font-medium text-[#5f6368]">Google One</p>
          <h1 className="display-title mt-5">Google AI plans with cloud storage</h1>
          <p className="mx-auto mt-8 max-w-[760px] text-xl leading-9 text-[#5f6368]">
            Get more access to Gemini, creative tools, and premium benefits, plus storage for Google Photos, Drive, and Gmail.
          </p>
        </div>
      </section>
      <section className="section-pad bg-[#f8f9fa] pt-10">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {aiPlans.map((plan) => (
            <div key={plan.name} className={`rounded-[28px] border bg-white p-8 card-shadow ${plan.featured ? "border-[#a8c7fa]" : "border-[#e3e3e3]"}`}>
              {plan.badge && <p className="text-sm font-medium text-[#1a73e8]">{plan.badge}</p>}
              <h2 className="mt-4 text-4xl font-medium tracking-[-0.02em]">{plan.name}</h2>
              <p className="mt-4 text-lg font-medium">{plan.storage}</p>
              <p className="mt-4 text-[15px] leading-7 text-[#5f6368]">{plan.description}</p>
              <Link href={plan.href} className={`mt-7 inline-flex rounded-full px-6 py-3 text-sm font-medium ${plan.featured ? "bg-[#1a73e8] text-white" : "border border-[#747775] text-[#1a73e8]"}`}>{plan.cta}</Link>
              <ul className="mt-8 space-y-3 border-t border-[#e8eaed] pt-6">
                {plan.features.map((f) => <li key={f} className="flex gap-3 text-sm leading-6 text-[#444746]"><Check size={18} className="mt-0.5 shrink-0 text-[#1a73e8]" /><span>{f}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell space-y-8">
          {perks.map((p, i) => (
            <div key={p.title} className={`grid items-center gap-8 rounded-[36px] bg-[#f8f9fa] p-6 md:p-10 lg:grid-cols-2 ${i===1?"lg:[&>*:first-child]:order-2":""}`}>
              <div className={i===1?"lg:order-2":""}>
                <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-medium tracking-[-0.03em] leading-[1.08]">{p.title}</h2>
                <p className="mt-5 text-lg leading-8 text-[#5f6368] max-w-[560px]">{p.body}</p>
              </div>
              <div className={i===1?"lg:order-1":""}><Image src={p.image} alt={p.alt} width={1200} height={900} className="w-full h-auto rounded-[28px] bg-white" /></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
