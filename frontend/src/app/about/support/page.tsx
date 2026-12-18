import Link from "next/link";

export default function SupportPage() {
  return (
    <div className="bg-white section-pad pt-14 md:pt-20">
      <div className="container-shell max-w-[920px]">
        <p className="eyebrow">Google One</p>
        <h1 className="display-title mt-5 text-[#1f1f1f]">Google One support</h1>
        <p className="mt-7 max-w-[760px] text-[1.15rem] leading-[1.9] text-[#444746]">Get help with plans, storage, backup, and membership benefits through official Google One support.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="https://support.google.com/googleone/" className="btn-primary">Visit Google One Help</Link>
          <Link href="/faq" className="btn-secondary">Read FAQs</Link>
        </div>
      </div>
    </div>
  );
}
