import Link from "next/link";

const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5";

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-white px-6 py-4">
        <Link href="/" className="text-2xl font-extrabold">Circlo</Link>
      </header>

      <main className="mx-auto mt-10 max-w-sm rounded-xl bg-white p-6">
        <h1 className="text-3xl font-bold">Log in</h1>

        <form className="mt-6 space-y-4">
          <label className="block font-semibold">
            Email
            <input type="email" name="email" autoComplete="email" required className={field} />
          </label>

          <label className="block font-semibold">
            Password
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              required
              className={field}
            />
          </label>

          <button type="submit" className="w-full rounded-lg bg-blue-800 py-3 text-white">
            Log in
          </button>
        </form>

        <p className="mt-4">
          New to Circlo?{" "}
          <Link href="/signup" className="text-blue-800">Create an account</Link>
        </p>
      </main>
    </div>
  );
}
