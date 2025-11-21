"use client";

import { personalData } from "@/lib/data";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200/50 bg-gradient-to-b from-white to-slate-50 py-12 text-sm text-slate-500 dark:border-slate-800/50 dark:from-slate-950 dark:to-slate-900 dark:text-slate-400">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-gradient-to-br from-blue-400/10 to-purple-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-tl from-indigo-400/10 to-pink-400/10 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <Link
              href="/"
              className="text-xl font-bold text-slate-900 transition-colors hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
            >
              {personalData.name.split(" ")[0]}
              <span className="text-blue-600 dark:text-blue-400">.</span>
            </Link>
            <p className="max-w-xs text-slate-600 dark:text-slate-400">
              Building digital experiences with passion and precision.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex gap-6"
          >
            <Link
              href="/projects"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              Projects
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
            >
              Contact
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-4"
          >
            <Link
              href={personalData.github}
              target="_blank"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
            >
              <FiGithub />
            </Link>
            <Link
              href={personalData.linkedin}
              target="_blank"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
            >
              <FiLinkedin />
            </Link>
            <Link
              href={`mailto:${personalData.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
            >
              <FiMail />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/50 pt-8 dark:border-slate-800/50 md:flex-row"
        >
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} {personalData.name}. Made with
            <FiHeart className="text-red-500" />
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
