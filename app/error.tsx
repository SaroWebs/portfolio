"use client";

import { useEffect } from "react";
import { siteCopy } from "@/lib/data";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center dark:bg-slate-950">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
        {siteCopy.error.heading}
      </h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300">{siteCopy.error.body}</p>
      <button
        onClick={reset}
        className="mt-6 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30"
      >
        Try Again
      </button>
    </main>
  );
}

