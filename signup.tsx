import Link from "next/link";

const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5";

export default function Signup() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-white px-6 py-4">
        <Link href="/" className="text-2xl font-extrabold">Circlo</Link>
      </header>

      <main className="mx-auto mt-10 max-w-sm rounded-xl bg-white p-6">
        <h1 className="text-3xl font-bold">Create an account</h1>

        <form className="mt-6 space-y-4">
          <label className="block font-semibold">
            Full name
            <input name="name" autoComplete="name" required className={field} />
          </label>

          <label className="block font-semibold">
            College
            <input name="college" required className={field} />
          </label>

          <label className="block font-semibold">
            Email
            <input type="email" name="email" autoComplete="email" required className={field} />
          </label>

          <label className="block font-semibold">
            Password (at least 8 characters)
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              minLength={8}
              required
              className={field}
            />
          </label>

          <button type="submit" className="w-full rounded-lg bg-blue-800 py-3 text-white">
            Create account
          </button>
        </form>

        <p className="mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-800">Log in</Link>
        </p>
      </main>
    </div>
  );
}
