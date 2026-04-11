import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-amber-700">Product Prototype</p>
      <h1 className="mt-4 font-serif text-5xl text-slate-950">
        Unity <em className="text-amber-700">Handled It</em>
      </h1>
      <p className="mt-6 max-w-3xl text-slate-700">
        Customer application prototype covering onboarding, prevention flows, wellbeing credits, Exchange, privacy
        controls, and behavioral rules from the specification.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/onboarding" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-amber-200">
          Start onboarding flow
        </Link>
        <Link href="/home" className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium">
          Open main app
        </Link>
      </div>
    </div>
  );
}
