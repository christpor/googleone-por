import Link from "next/link";

export default function VpnPage() {
  return (
    <div className="bg-white section-pad pt-14 md:pt-20">
      <div className="container-shell max-w-[920px]">
        <p className="eyebrow">Google One</p>
        <h1 className="display-title mt-5 text-[#1f1f1f]">VPN by Google One is no longer available</h1>
        <p className="mt-7 max-w-[760px] text-[1.15rem] leading-[1.9] text-[#444746]">VPN by Google One is no longer available. You can still explore Google One plans for more storage and Google AI features.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/about/plans" className="btn-primary">Compare plans</Link>
          <Link href="https://support.google.com/googleone/" className="btn-secondary">Get support</Link>
        </div>
      </div>
    </div>
  );
}
