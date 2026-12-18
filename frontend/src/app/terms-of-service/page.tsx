import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="bg-white section-pad pt-14 md:pt-20">
      <div className="container-shell max-w-[920px]">
        <p className="eyebrow">Google One</p>
        <h1 className="display-title mt-5 text-[#1f1f1f]">Google One Terms of Service</h1>
        <p className="mt-7 max-w-[760px] text-[1.1rem] leading-[1.9] text-[#444746]">This page summarizes where to find the official Google One terms. For the complete and current legal terms, use the official Google links below.</p>
        <div className="mt-10 space-y-6 text-[1.02rem] leading-[1.9] text-[#444746]">
          <p>Google One memberships are subject to the Google One Terms of Service, Google Terms of Service, and Google Privacy Policy.</p>
          <p>Plan availability, pricing, benefits, and offers vary by country and account eligibility. Some AI features have age, language, and system requirements.</p>
          <p>Family sharing allows eligible plans to be shared with up to five other people. Each person’s storage and content remain private.</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="https://one.google.com/terms-of-service" className="btn-primary">Official Google One terms</Link>
          <Link href="https://policies.google.com/terms" className="btn-secondary">Google Terms of Service</Link>
          <Link href="https://policies.google.com/privacy" className="btn-secondary">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
