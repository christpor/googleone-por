import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articleDetails } from "@/data/articles";

export function generateStaticParams() {
  return articleDetails.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articleDetails.find((a) => a.slug === slug);
  if (!article) return notFound();
  return (
    <article className="bg-white">
      <section className="section-pad pt-14 md:pt-20 pb-10 md:pb-12">
        <div className="container-shell max-w-[920px]">
          <Link href="/" className="text-[1rem] font-medium text-[#0b57d0] hover:underline">Google One</Link>
          <h1 className="mt-6 text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#1f1f1f]">{article.title}</h1>
          <p className="mt-8 max-w-[820px] text-[1.25rem] leading-[1.9] text-[#444746]">{article.intro}</p>
        </div>
        <div className="container-shell mt-10 max-w-[1120px]">
          <div className="overflow-hidden rounded-[32px] bg-[#f8fafd]">
            <Image src={article.hero} alt={article.heroAlt} width={1400} height={900} className="h-auto w-full" priority />
          </div>
        </div>
      </section>
      <section className="pb-20 md:pb-24">
        <div className="container-shell max-w-[820px] space-y-12">
          {article.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-[2rem] leading-[1.2] font-medium tracking-[-0.02em] text-[#1f1f1f]">{s.heading}</h2>
              <div className="mt-5 space-y-5">
                {s.body.map((p) => <p key={p} className="text-[1.15rem] leading-[1.9] text-[#444746]">{p}</p>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
