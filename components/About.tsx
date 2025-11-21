"use client";

import { personalData, siteCopy } from "@/lib/data";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-950">
      <div className="container grid gap-10 lg:grid-cols-[3fr_2fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            About
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            {siteCopy.about.heading}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {personalData.summary}
          </p>
          {siteCopy.about.paragraphs.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {paragraph}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          className="relative space-y-6 overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-50/80 via-blue-50/30 to-indigo-50/30 p-6 shadow-xl shadow-blue-500/10 backdrop-blur-sm dark:border-slate-800 dark:from-slate-900/80 dark:via-blue-950/30 dark:to-indigo-950/30 dark:shadow-blue-500/5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Decorative gradient orbs */}
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-gradient-to-tr from-indigo-400/20 to-pink-400/20 blur-3xl" />

          {siteCopy.about.storyPoints.map((point, index) => (
            <motion.div
              key={point.year}
              variants={itemVariants}
              whileHover={{ x: 4, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border-l-4 border-blue-500 bg-white/60 p-4 pl-5 shadow-md backdrop-blur-sm transition-all hover:border-indigo-500 hover:shadow-lg dark:border-blue-400 dark:bg-slate-900/60 dark:hover:border-indigo-400"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
              
              <div className="relative">
                <div className="flex items-center gap-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                    {point.year}
                  </p>
                  <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent dark:from-blue-800" />
                </div>
                <h3 className="mt-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {point.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {point.detail}
                </p>
              </div>

              {/* Decorative dot */}
              <div className="absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg transition-transform group-hover:scale-125 dark:border-slate-900" />
            </motion.div>
          ))}

          {/* Timeline line decoration */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-200 to-transparent dark:via-blue-800" />
        </motion.div>
      </div>
    </section>
  );
}
