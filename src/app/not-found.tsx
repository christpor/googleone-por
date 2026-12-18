import Link from "next/link";
export default function NotFound() {
  return (
    <div className="section-pad">
      <div className="container-shell max-w-[760px]">
        <p className="text-sm font-medium text-[#5f6368]">Google One</p>
        <h1 className="mt-4 text-5xl font-medium tracking-[-0.03em]">Page not found</h1>
        <p className="mt-5 text-lg text-[#5f6368]">The page you’re looking for isn’t available in this clone.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-[#1a73e8] px-6 py-3 text-sm font-medium text-white">Go to overview</Link>
      </div>
    </div>
  );
}
