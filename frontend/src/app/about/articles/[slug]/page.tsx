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
      <section className="section-pad pt-16 md:pt-24">
        <div className="container-shell max-w-[920px]">
          <Link href="/" className="text-sm font-medium text-[#1a73e8] hover:underline">Google One</Link>
          <h1 className="mt-6 text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#1f1f1f]">{article.title}</h1>
          <p className="mt-8 text-xl leading-9 text-[#5f6368]">{article.intro}</p>
        </div>
        <div className="container-shell mt-10 max-w-[1100px]">
          <Image src={article.hero} alt={article.heroAlt} width={1400} height={900} className="w-full h-auto rounded-[32px] bg-[#f8f9fa]" priority />
        </div>
      </section>
      <section className="pb-20">
        <div className="container-shell max-w-[820px] space-y-12">
          {article.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-3xl font-medium tracking-[-0.02em] text-[#1f1f1f]">{s.heading}</h2>
              <div className="mt-5 space-y-5">
                {s.body.map((p) => <p key={p} className="text-lg leading-8 text-[#444746]">{p}</p>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
