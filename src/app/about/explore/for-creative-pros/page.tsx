import Image from "next/image";
import Link from "next/link";

const blocks = [
  { title: "Create with Google AI", body: "Bring your ideas to life across video, images, and music with simple prompts. Easily refine your creations until they match your exact vision.", image: "https://lh3.googleusercontent.com/iw6sXwWHnQoWSXb2mI0WDFyQYjlElTWj8oE8QmSbjOr09VbTpn0HK0Hxr2Q-xqNOnjSdcOj7CVduKXb7Jg3rWQIBeMkJ1ioigc6TEQ=e365-pa-nu-s0", alt: "Creative AI interface" },
  { title: "Build and iterate faster", body: "Move from concept to polished output with AI tools that help you explore directions, generate variations, and speed up production.", image: "https://lh3.googleusercontent.com/w0uASAPfyPEUZLYElBNRz-uDt1rtNjkK5b_p8qoqP92TBMMLlNrykq74nD0nfN5wUyyjigv7TwGT0uibNwwrIpZW3ynnOiAnyAPq7w=e365-pa-nu-s0", alt: "Gemini workspace" },
  { title: "Ship with confidence", body: "Use advanced models and creative workflows to produce standout work for clients, audiences, and your own projects.", image: "https://lh3.googleusercontent.com/Yi033ONUq8U9C9uTEWqrfVx7q8StArV2RvodMWKC1uQqS5uwHNra9RQzIIrL7X_E0H5z4AXoJC80Y_SDA2mqDbnI520VVngAC5jt=e365-pa-nu-s0", alt: "AI agent workspace" },
];

export default function CreativeProsPage() {
  return (
    <div className="bg-white">
      <section className="section-pad pt-16 md:pt-24">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-[#5f6368]">Google AI for creative pros</p>
            <h1 className="display-title mt-5">Bring your next creative masterpiece to life</h1>
            <p className="mt-7 text-xl leading-9 text-[#5f6368] max-w-[620px]">Use Google AI plans to create, iterate, and produce with more speed and control.</p>
            <Link href="https://one.google.com/ai" className="mt-9 inline-flex rounded-full bg-[#1a73e8] px-7 py-3.5 text-sm font-medium text-white">Get started</Link>
          </div>
          <Image src={blocks[0].image} alt={blocks[0].alt} width={1200} height={900} className="w-full h-auto rounded-[32px] bg-[#f8f9fa]" priority />
        </div>
      </section>
      <section className="section-pad bg-[#f8f9fa]">
        <div className="container-shell space-y-8">
          {blocks.map((b, i) => (
            <div key={b.title} className={`grid items-center gap-8 rounded-[36px] bg-white p-6 md:p-10 lg:grid-cols-2 ${i%2===1?"lg:[&>*:first-child]:order-2":""}`}>
              <div className={i%2===1?"lg:order-2":""}>
                <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-medium tracking-[-0.03em] leading-[1.08]">{b.title}</h2>
                <p className="mt-5 text-lg leading-8 text-[#5f6368] max-w-[560px]">{b.body}</p>
              </div>
              <div className={i%2===1?"lg:order-1":""}><Image src={b.image} alt={b.alt} width={1200} height={900} className="w-full h-auto rounded-[28px] bg-[#f8f9fa]" /></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
