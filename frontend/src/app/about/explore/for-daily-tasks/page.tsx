import Image from "next/image";
import Link from "next/link";

const blocks = [
  { title: "Offload your busywork to Gemini", body: "Gemini acts as your personal assistant inside the tools you use every day. Draft documents, organize data, conduct deeper search, and hand off multi-step web tasks to AI.", image: "https://lh3.googleusercontent.com/SAGst618AF4WgW1Dg2ataAL2UeXn83R8h62B3Wv_xDuGpR1C7dWXPPp0lPOrp63rvkJhZYSFGn98d4PcTMdfv7cWmvzhFAKniSL=e365-pa-nu-s0", alt: "Gemini daily tasks UI" },
  { title: "Wrangle your daily to-dos", body: "Keep track of what matters with help that can summarize, plan, and organize across your day.", image: "https://lh3.googleusercontent.com/EZdA4TO47jpFOP5sCUFmh_6a_LPDDTJmObPXpPGwtK2BRDKlCt09c1KqEbqkUwWssAed61eBE-7vObp4CfLnSEy_kx8W1vLeFKnW=e365-pa-nu-s0", alt: "Daily planning with Gemini" },
  { title: "Make the right call, faster", body: "Use Gemini to compare options, draft responses, and move from idea to action with less effort.", image: "https://lh3.googleusercontent.com/CAeByYiSiJbbULRA6wnzQXJjXGvcljyHPIz6DSIT-okOH7Rgunl1RNl10XTJ6rbr4MurdDQG-ipYq20mCn5YSQ3X7v9Q9uSXgS5y=e365-pa-nu-s0", alt: "Gemini prompt cards" },
];

export default function DailyTasksPage() {
  return (
    <div className="bg-white">
      <section className="section-pad pt-14 md:pt-20">
        <div className="container-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="eyebrow">Google AI for daily tasks</p>
            <h1 className="display-title mt-5 text-[#1f1f1f]">Tackle your daily to-do list, faster</h1>
            <p className="mt-7 max-w-[620px] text-[1.15rem] leading-[1.9] text-[#444746]">Put Gemini to work in every part of your day.</p>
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
