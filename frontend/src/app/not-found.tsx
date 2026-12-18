import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-pad pt-20">
      <div className="container-shell max-w-[760px]">
        <p className="eyebrow">Google One</p>
        <h1 className="mt-4 text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#1f1f1f]">Page not found</h1>
        <p className="mt-5 text-[1.15rem] leading-8 text-[#444746]">The page you’re looking for isn’t available in this clone.</p>
        <Link href="/" className="btn-primary mt-8">Go to overview</Link>
      </div>
    </div>
  );
}
