import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="bg-white section-pad pt-16 md:pt-24">
      <div className="container-shell max-w-[900px]">
        <p className="text-sm font-medium text-[#5f6368]">Google One</p>
        <h1 className="display-title mt-5">Google One Terms of Service</h1>
        <p className="mt-7 text-lg leading-8 text-[#5f6368]">This page summarizes where to find the official Google One terms. For the complete and current legal terms, use the official Google links below.</p>
        <div className="mt-10 space-y-6 text-[17px] leading-8 text-[#444746]">
          <p>Google One memberships are subject to the Google One Terms of Service, Google Terms of Service, and Google Privacy Policy.</p>
          <p>Plan availability, pricing, benefits, and offers vary by country and account eligibility. Some AI features have age, language, and system requirements.</p>
          <p>Family sharing allows eligible plans to be shared with up to five other people. Each person’s storage and content remain private.</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="https://one.google.com/terms-of-service" className="rounded-full bg-[#1a73e8] px-6 py-3 text-sm font-medium text-white">Official Google One terms</Link>
          <Link href="https://policies.google.com/terms" className="rounded-full border border-[#747775] px-6 py-3 text-sm font-medium text-[#1a73e8]">Google Terms of Service</Link>
          <Link href="https://policies.google.com/privacy" className="rounded-full border border-[#747775] px-6 py-3 text-sm font-medium text-[#1a73e8]">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
