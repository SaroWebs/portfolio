"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { personalData } from "@/lib/data";
import { motion } from "framer-motion";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const firstName = personalData.name.split(" ")[0];
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/80 shadow-lg shadow-blue-500/5 backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-950/80"
    >
      <div className="container flex items-center justify-between py-4">
        <Link
          href="/"
          className="group text-lg font-bold text-slate-900 transition-colors hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
        >
          {firstName}
          <span className="text-blue-600 transition-transform group-hover:inline-block group-hover:animate-bounce dark:text-blue-400">.</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex dark:text-slate-300">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300 hover:w-full" />
            </Link>
          ))}
          <Link
            href="/resume.pdf"
            className="rounded-full border-2 border-slate-200 bg-white px-4 py-2 text-slate-900 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
          >
            Download CV
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
      <nav className="container mt-2 flex gap-3 overflow-x-auto pb-4 text-sm font-semibold text-slate-600 md:hidden dark:text-slate-300">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap rounded-full border-2 border-slate-200 bg-white px-4 py-2 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-500 dark:hover:text-blue-400"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/resume.pdf"
          className="whitespace-nowrap rounded-full border-2 border-blue-200 bg-blue-50 px-4 py-2 text-blue-600 shadow-sm transition-all hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400"
        >
          Download CV
        </Link>
      </nav>
    </motion.header>
  );
}
