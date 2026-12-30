import Link from "next/link";

export default function Listing() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="flex items-center justify-between bg-white px-6 py-4">
        <Link href="/" className="text-2xl font-extrabold">Circlo</Link>
        <Link href="/sell" className="text-blue-800">Sell or rent</Link>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <Link href="/" className="text-blue-800">Back to listings</Link>

        <div className="mt-5 grid gap-8 md:grid-cols-2">
          <div className="grid min-h-72 place-items-center rounded-xl bg-slate-200">
            Item photo
          </div>

          <div>
            <h1 className="text-3xl font-bold">Scientific calculator</h1>
            <p className="mt-2 text-3xl font-bold">₹600</p>
            <p>For sale</p>

            <h2 className="mt-5 text-lg font-semibold">Description</h2>
            <p>Used for two semesters. All buttons work.</p>

            <h2 className="mt-5 text-lg font-semibold">Seller</h2>
            <p>Student at VIT Vellore</p>

            <Link
              href="/login"
              className="mt-6 inline-block rounded-lg bg-blue-800 px-5 py-3 text-white"
            >
              Contact seller
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
