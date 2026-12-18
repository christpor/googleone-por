import Image from "next/image";
import Link from "next/link";

const blocks = [
  { title: "Create with Gemini", body: "Bring your ideas to life across video, images, and music with simple prompts and powerful creative tools.", image: "https://lh3.googleusercontent.com/iw6sXwWHnQoWSXb2mI0WDFyQYjlElTWj8oE8QmSbjOr09VbTpn0HK0Hxr2Q-xqNOnjSdcOj7CVduKXb7Jg3rWQIBeMkJ1ioigc6TEQ=e365-pa-nu-s0", alt: "Creative AI interface" },
  { title: "Refine every detail", body: "Explore variations, iterate quickly, and polish your work until it matches your vision.", image: "https://lh3.googleusercontent.com/w0uASAPfyPEUZLYElBNRz-uDt1rtNjkK5b_p8qoqP92TBMMLlNrykq74nD0nfN5wUyyjigv7TwGT0uibNwwrIpZW3ynnOiAnyAPq7w=e365-pa-nu-s0", alt: "Gemini workspace" },
  { title: "Move from concept to output", body: "Use Google AI plans to support brainstorming, production, and delivery in one workflow.", image: "https://lh3.googleusercontent.com/Yi033ONUq8U9C9uTEWqrfVx7q8StArV2RvodMWKC1uQqS5uwHNra9RQzIIrL7X_E0H5z4AXoJC80Y_SDA2mqDbnI520VVngAC5jt=e365-pa-nu-s0", alt: "AI project workflow" },
];

export default function CreativeProsPage() {
  return (
    <div className="bg-white">
      <section className="section-pad pt-14 md:pt-20">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="eyebrow">Google AI for creative pros</p>
            <h1 className="display-title mt-5 text-[#1f1f1f]">Make your next creative breakthrough</h1>
            <p className="mt-7 max-w-[620px] text-[1.15rem] leading-[1.9] text-[#444746]">Use Gemini and Google AI tools to generate, refine, and ship your best ideas.</p>
            <Link href="https://one.google.com/ai" className="btn-primary mt-9">Get started</Link>
          </div>
          <div className="overflow-hidden rounded-[32px] bg-[#f8fafd]">
            <Image src={blocks[0].image} alt={blocks[0].alt} width={1200} height={900} className="h-auto w-full" priority />
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f8fafd]">
        <div className="container-shell space-y-8 md:space-y-10">
          {blocks.map((b, i) => (
            <div key={b.title} className="grid items-center gap-8 rounded-[36px] border border-[#e6ebf2] bg-white p-6 md:p-10 lg:grid-cols-2 lg:gap-12">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#1f1f1f]">{b.title}</h2>
                <p className="mt-5 max-w-[560px] text-[1.05rem] leading-[1.9] text-[#444746]">{b.body}</p>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="overflow-hidden rounded-[28px] bg-[#f8fafd]">
                  <Image src={b.image} alt={b.alt} width={1200} height={900} className="h-auto w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
