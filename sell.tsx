import Link from "next/link";

const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5";

export default function Sell() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="flex items-center justify-between bg-white px-6 py-4">
        <Link href="/" className="text-2xl font-extrabold">Circlo</Link>
        <Link href="/about" className="text-blue-800">About us</Link>
      </header>

      <main className="mx-auto max-w-xl px-6 py-10">
        <h1 className="text-3xl font-bold">Post a listing</h1>

        <form className="mt-6 space-y-4">
          <label className="block font-semibold">
            Item name
            <input name="title" required className={field} />
          </label>

          <label className="block font-semibold">
            Sell or rent
            <select name="type" className={field}>
              <option>Sell</option>
              <option>Rent (per month)</option>
            </select>
          </label>

          <label className="block font-semibold">
            Category
            <select name="category" className={field}>
              <option>Books</option>
              <option>Electronics</option>
              <option>Cycles</option>
              <option>Hostel essentials</option>
            </select>
          </label>

          <label className="block font-semibold">
            Price (₹)
            <input type="number" name="price" min="0" required className={field} />
          </label>

          <label className="block font-semibold">
            College
            <input name="college" required className={field} />
          </label>

          <label className="block font-semibold">
            Description
            <textarea name="details" rows={4} className={field} />
          </label>

          <label className="block font-semibold">
            Photo
            <input type="file" name="photo" accept="image/*" className={field} />
          </label>

          <button type="submit" className="rounded-lg bg-blue-800 px-5 py-3 text-white">
            Post listing
          </button>
        </form>
      </main>
    </div>
  );
}
