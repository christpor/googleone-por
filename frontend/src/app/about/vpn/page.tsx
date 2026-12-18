import Link from "next/link";

export default function VpnPage() {
  return (
    <div className="bg-white section-pad pt-16 md:pt-24">
      <div className="container-shell max-w-[900px]">
        <p className="text-sm font-medium text-[#5f6368]">Google One</p>
        <h1 className="display-title mt-5">VPN by Google One</h1>
        <p className="mt-7 text-xl leading-9 text-[#5f6368]">VPN by Google One is no longer available. Learn about current Google One plans for storage and Google AI features.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/about/plans" className="rounded-full bg-[#1a73e8] px-6 py-3 text-sm font-medium text-white">See plans</Link>
          <Link href="https://support.google.com/googleone/" className="rounded-full border border-[#747775] px-6 py-3 text-sm font-medium text-[#1a73e8]">Get help</Link>
        </div>
      </div>
    </div>
  );
}
