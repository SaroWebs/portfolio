"use client";

import { skills, siteCopy } from "@/lib/data";
import { FiCode, FiDatabase, FiTool, FiUsers } from "react-icons/fi";
import { motion } from "framer-motion";

const categories = [
  { key: "frontend", label: "Frontend", icon: FiCode, gradient: "from-blue-500 to-cyan-500" },
  { key: "backend", label: "Backend", icon: FiDatabase, gradient: "from-indigo-500 to-purple-500" },
  { key: "tools", label: "Tools", icon: FiTool, gradient: "from-violet-500 to-pink-500" },
  { key: "other", label: "Leadership & Delivery", icon: FiUsers, gradient: "from-orange-500 to-red-500" },
] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative section-padding overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-48 h-96 w-96 rounded-full bg-gradient-to-br from-blue-400/10 to-purple-400/10 blur-3xl" />
        <div className="absolute bottom-1/4 -right-48 h-96 w-96 rounded-full bg-gradient-to-tl from-indigo-400/10 to-pink-400/10 blur-3xl" />
      </div>

      <div className="container relative z-10 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            {siteCopy.skills.heading}
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
            {siteCopy.skills.description}
          </p>
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map(({ key, label, icon: Icon, gradient }) => (
            <motion.div
              key={key}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200/60 bg-white/80 p-6 shadow-xl shadow-blue-500/5 backdrop-blur-sm transition-all duration-500 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/20 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/50 dark:hover:shadow-blue-500/10"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-5`} />
              
              {/* Header */}
              <div className="relative flex items-center gap-3">
                <motion.div
                  className={`rounded-2xl bg-gradient-to-br ${gradient} p-3 text-white shadow-lg`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className="text-xl" />
                </motion.div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {label}
                </h3>
              </div>

              {/* Skills tags */}
              <div className="relative mt-4 flex flex-wrap gap-2">
                {skills[key].map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="group/tag relative overflow-hidden rounded-full border border-slate-200/70 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500"
                  >
                    {/* Gradient overlay on hover */}
                    <span className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 transition-opacity group-hover/tag:opacity-10`} />
                    <span className="relative">{skill}</span>
                  </motion.span>
                ))}
              </div>

              {/* Decorative corner elements */}
              <div className="absolute -right-8 -top-8 h-16 w-16 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -bottom-8 -left-8 h-16 w-16 rounded-full bg-gradient-to-tr from-indigo-400/20 to-pink-400/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
