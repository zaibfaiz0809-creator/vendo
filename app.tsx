import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="flex items-center justify-between bg-white px-6 py-4">
        <Link href="/" className="text-2xl font-extrabold">Circlo</Link>
        <Link href="/" className="text-blue-800">Home</Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-4xl font-bold">About Circlo</h1>
        <p className="mt-3">
          Circlo is a marketplace where students across India can buy, sell and
          rent the things they need for college.
        </p>

        <h2 className="mt-8 text-xl font-semibold">Why Circlo</h2>
        <p className="mt-2">
          Books, cycles and calculators often sit unused after a semester, while
          other students are looking for them. Circlo helps them find each other.
        </p>

        <h2 className="mt-8 text-xl font-semibold">What you can do</h2>
        <ul className="mt-2 list-disc pl-5">
          <li>Buy second-hand items from other students</li>
          <li>Sell things you no longer use</li>
          <li>Rent what you only need for a short time</li>
        </ul>

        <h2 className="mt-8 text-xl font-semibold">Where we&apos;re starting</h2>
        <p className="mt-2">
          We&apos;re launching first at VIT Vellore, with students across India
          in mind.
        </p>
      </main>
    </div>
  );
}
