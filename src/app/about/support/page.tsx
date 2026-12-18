import Link from "next/link";

export default function SupportPage() {
  return (
    <div className="bg-white section-pad pt-16 md:pt-24">
      <div className="container-shell max-w-[900px]">
        <p className="text-sm font-medium text-[#5f6368]">Google One</p>
        <h1 className="display-title mt-5">Google One support</h1>
        <p className="mt-7 text-xl leading-9 text-[#5f6368]">Get help with plans, storage, backup, and membership benefits.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link href="https://support.google.com/googleone/" className="rounded-[24px] border border-[#e3e3e3] p-6 hover:bg-[#f8f9fa]"><h2 className="text-2xl font-medium">Visit Help Center</h2><p className="mt-3 text-[#5f6368] leading-7">Browse support articles and troubleshooting guides.</p></Link>
          <Link href="/faq" className="rounded-[24px] border border-[#e3e3e3] p-6 hover:bg-[#f8f9fa]"><h2 className="text-2xl font-medium">Read FAQs</h2><p className="mt-3 text-[#5f6368] leading-7">Quick answers about plans, storage, sharing, and more.</p></Link>
        </div>
      </div>
    </div>
  );
}
