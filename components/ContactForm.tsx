"use client";

import { useState, useMemo } from "react";

type FormState = "idle" | "loading" | "success" | "error";

const RATE_LIMIT_WINDOW = 30000; // 30 seconds

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [lastSubmit, setLastSubmit] = useState<number | null>(null);
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";

  const isRateLimited = useMemo(() => {
    if (!lastSubmit) return false;
    return Date.now() - lastSubmit < RATE_LIMIT_WINDOW;
  }, [lastSubmit]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!endpoint) {
      setFormState("error");
      setMessage("Contact service is not configured. Please try again later.");
      return;
    }
    if (isRateLimited) {
      setFormState("error");
      setMessage("Please wait a few seconds before sending another message.");
      return;
    }

    setFormState("loading");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setFormState("success");
        setMessage("Message sent successfully! I will get back to you shortly.");
        event.currentTarget.reset();
        setLastSubmit(Date.now());
      } else {
        throw new Error("Request failed");
      }
    } catch (error) {
      console.error(error);
      setFormState("error");
      setMessage("Something went wrong. Please email me directly instead.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-blue-500/5 dark:border-slate-800 dark:bg-slate-900"
    >
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          placeholder="Your name"
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-500/40"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="name@email.com"
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-500/40"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Write how I can help…"
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-blue-500/40"
        />
      </div>
      <button
        type="submit"
        disabled={formState === "loading" || isRateLimited}
        className="flex w-full items-center justify-center rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition enabled:hover:-translate-y-0.5 enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {formState === "loading" ? "Sending..." : "Send Message"}
      </button>
      {message && (
        <p
          role="status"
          className={`text-sm font-medium ${
            formState === "success" ? "text-green-600" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}

