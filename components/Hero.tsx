"use client";

import { personalData, siteCopy } from "@/lib/data";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FiGithub, FiDownload, FiChevronsDown, FiArrowRight } from "react-icons/fi";

const heroVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom: number = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * custom,
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

const floatAnimation: Variants = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative section-padding overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50/50 to-purple-50/30 dark:from-slate-900 dark:via-slate-900/95 dark:to-indigo-950/50"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-indigo-400/20 to-pink-400/20 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="container relative z-10 grid gap-12 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <motion.span
            className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/80 px-4 py-1.5 text-sm font-medium text-blue-700 shadow-lg shadow-blue-500/10 backdrop-blur-sm transition-all hover:shadow-blue-500/20 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            whileHover={{ scale: 1.05 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
            </span>
            {siteCopy.hero.badge}
          </motion.span>
          
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            custom={2}
            className="space-y-4"
          >
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent dark:from-white dark:via-blue-200 dark:to-white">
                {personalData.name}
              </span>
            </h1>
            <p className="text-xl font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">
              {personalData.title}
            </p>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {personalData.summary}
            </p>
          </motion.div>
          
          <motion.div
            className="flex flex-wrap gap-4"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:shadow-xl hover:shadow-blue-600/40 hover:-translate-y-0.5"
            >
              View Work
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white/50 px-6 py-3 text-sm font-semibold text-slate-900 backdrop-blur-sm transition-all hover:border-blue-300 hover:bg-white hover:shadow-lg hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800/50 dark:text-white dark:hover:border-blue-500 dark:hover:bg-slate-800"
            >
              <FiDownload /> Download CV
            </Link>
            <Link
              href={personalData.github}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition-all hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/40 hover:-translate-y-0.5 dark:bg-white dark:text-slate-950 dark:shadow-white/20 dark:hover:bg-slate-100"
            >
              <FiGithub /> GitHub
            </Link>
          </motion.div>
          
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            custom={4}
            className="flex flex-wrap gap-6 text-sm text-slate-500 dark:text-slate-400"
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
              {personalData.location}
            </span>
            <Link
              href={`mailto:${personalData.email}`}
              className="text-blue-600 underline-offset-2 transition-colors hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
            >
              {personalData.email}
            </Link>
            <Link
              href={personalData.linkedin}
              target="_blank"
              className="text-blue-600 underline-offset-2 transition-colors hover:text-blue-700 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
            >
              LinkedIn
            </Link>
          </motion.div>
        </div>
        
        <motion.div
          className="flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          variants={floatAnimation}
        >
          <div className="relative">
            {/* Animated gradient border */}
            <div className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 opacity-75 blur-2xl animate-pulse"></div>
            
            {/* Main image container */}
            <motion.div
              className="relative h-80 w-80 overflow-hidden rounded-[32px] border-4 border-white shadow-2xl dark:border-slate-900"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Profile Image */}
              <Image
                src="/images/my-face.png"
                alt={personalData.name}
                fill
                className="object-cover"
                priority
              />
              
              {/* Code overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-br from-blue-900/40 via-transparent to-purple-900/40 bg-black/60">
                <div className="h-full w-full overflow-hidden p-4 font-mono text-xs leading-relaxed text-blue-100/80">
                  <motion.div
                    animate={{ y: [0, -100, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="opacity-70">
                      <span className="text-purple-300">const</span> <span className="text-blue-200">developer</span> = {"{"}<br />
                      &nbsp;&nbsp;<span className="text-green-300">name</span>: <span className="text-yellow-200">"{personalData.name}"</span>,<br />
                      &nbsp;&nbsp;<span className="text-green-300">role</span>: <span className="text-yellow-200">"{personalData.title}"</span>,<br />
                      &nbsp;&nbsp;<span className="text-green-300">passion</span>: <span className="text-yellow-200">"Building"</span>,<br />
                      &nbsp;&nbsp;<span className="text-green-300">skills</span>: [<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-yellow-200">"React"</span>,<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-yellow-200">"TypeScript"</span>,<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-yellow-200">"Next.js"</span>,<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-yellow-200">"Node.js"</span><br />
                      &nbsp;&nbsp;],<br />
                      &nbsp;&nbsp;<span className="text-green-300">code</span>: <span className="text-purple-300">function</span>() {"{"}<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-300">return</span> <span className="text-yellow-200">"Clean & Efficient"</span>;<br />
                      &nbsp;&nbsp;{"}"}<br />
                      {"}"};<br />
                      <br />
                      <span className="text-blue-300">// Always learning</span><br />
                      <span className="text-purple-300">while</span> (<span className="text-blue-200">true</span>) {"{"}<br />
                      &nbsp;&nbsp;<span className="text-blue-200">developer</span>.<span className="text-green-300">learn</span>();<br />
                      &nbsp;&nbsp;<span className="text-blue-200">developer</span>.<span className="text-green-300">build</span>();<br />
                      &nbsp;&nbsp;<span className="text-blue-200">developer</span>.<span className="text-green-300">improve</span>();<br />
                      {"}"}
                    </div>
                  </motion.div>
                </div>
              </div>
              
              {/* Gradient overlay for better blending */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 z-20 pointer-events-none"></div>
              
              {/* Decorative corner accent */}
              <div className="absolute bottom-0 right-0 h-24 w-24 bg-gradient-to-tl from-blue-600/30 to-transparent z-20"></div>
            </motion.div>
            
            {/* Scroll hint */}
            <motion.div
              className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-medium text-slate-600 shadow-lg backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <FiChevronsDown className="text-blue-600 dark:text-blue-400" />
              {siteCopy.hero.scrollHint}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
