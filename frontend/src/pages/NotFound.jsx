import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f8f6] p-6">
      <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold text-emerald-800">Page not found</p>
        <h1 className="mt-2 text-6xl font-bold text-slate-950">404</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">That address doesn’t lead to a page in this workspace.</p>
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-800 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">
          Back to workspace
        </Link>
      </section>
    </main>
  );
}