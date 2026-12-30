import Link from "next/link";

const categories = ["Books", "Electronics", "Cycles", "Hostel essentials"];

const listings = [
  { id: 1, title: "Scientific calculator", price: "₹600", type: "For sale" },
  { id: 2, title: "Bicycle", price: "₹500 per month", type: "For rent" },
  { id: 3, title: "Data structures textbook", price: "₹250", type: "For sale" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-4">
        <Link href="/" className="text-2xl font-extrabold">Circlo</Link>
        <nav className="flex gap-4 text-blue-800">
          <Link href="/about">About us</Link>
          <Link href="/sell">Sell or rent</Link>
          <Link href="/login">Log in</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="max-w-xl text-4xl font-bold">
          Buy, sell and rent with students across India
        </h1>
        <p className="mt-3">
          Find what you need for college, or pass on what you no longer use.
        </p>

        <h2 className="mt-10 text-xl font-semibold">Categories</h2>
        <ul className="mt-3 flex flex-wrap gap-3">
          {categories.map((category) => (
            <li key={category} className="rounded-lg bg-white px-4 py-2">
              {category}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-xl font-semibold">Recent listings</h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((item) => (
            <article key={item.id} className="rounded-xl bg-white p-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-xl font-bold">{item.price}</p>
              <p>{item.type}, VIT Vellore</p>
            </article>
          ))}
        </div>
      </main>

      <footer className="bg-white px-6 py-4">© 2026 Circlo</footer>
    </div>
  );
}
