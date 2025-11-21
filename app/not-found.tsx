import Link from "next/link";
import { siteCopy } from "@/lib/data";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center dark:bg-slate-950">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">404</p>
      <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white">
        {siteCopy.notFound.heading}
      </h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">{siteCopy.notFound.body}</p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30"
      >
        Return Home
      </Link>
    </main>
  );
}

