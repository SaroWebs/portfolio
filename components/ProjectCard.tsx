"use client";

import type { ProjectItem } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { FiGithub, FiGlobe, FiCheckCircle, FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";

type ProjectCardProps = {
  project: ProjectItem;
  className?: string;
};

export function ProjectCard({ project, className = "" }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/60 bg-white shadow-xl shadow-blue-500/5 transition-all duration-500 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-900/30 dark:hover:border-blue-500/50 dark:hover:shadow-blue-500/10 ${className}`}
    >
      {/* Image container with overlay */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/80 via-slate-900/40 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        {/* Tech stack badge */}
        <motion.div
          className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-white/95 px-4 py-1.5 text-xs font-semibold text-slate-900 shadow-lg backdrop-blur-md dark:border-slate-700/50 dark:bg-slate-900/95 dark:text-slate-100"
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {project.technologies.join(" · ")}
        </motion.div>

        {/* Hover overlay with quick links */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-gradient-to-br from-blue-600/90 via-indigo-600/90 to-purple-600/90 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-white/30"
              onClick={(e) => e.stopPropagation()}
            >
              <FiGithub className="text-xl" />
            </Link>
          )}
          {project.demo && (
            <Link
              href={project.demo}
              target="_blank"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-white/30"
              onClick={(e) => e.stopPropagation()}
            >
              <FiGlobe className="text-xl" />
            </Link>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.description}
          </p>
        </div>

        {/* Features list */}
        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
          {project.features.map((feature, index) => (
            <motion.li
              key={feature}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-2"
            >
              <FiCheckCircle className="mt-0.5 flex-shrink-0 text-green-500 transition-transform group-hover:scale-110 dark:text-green-400" />
              <span>{feature}</span>
            </motion.li>
          ))}
        </ul>

        {/* Action buttons */}
        <div className="mt-auto flex flex-wrap gap-3 pt-4 text-sm font-semibold">
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border-2 border-slate-200 bg-white px-4 py-2 text-slate-900 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
            >
              <FiGithub /> Code
            </Link>
          )}
          {project.demo && (
            <Link
              href={project.demo}
              target="_blank"
              className="group/btn inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-white shadow-lg shadow-blue-600/30 transition-all hover:shadow-xl hover:shadow-blue-600/40 dark:from-blue-500 dark:to-indigo-500"
            >
              <FiGlobe /> Live Demo
              <FiArrowUpRight className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          )}
          {!!project.isCompanyProjects && (
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400">
              Company Project
            </span>
          )}
        </div>
      </div>

      {/* Decorative corner gradient */}
      <div className="absolute -right-12 -top-12 h-24 w-24 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-400/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute -bottom-12 -left-12 h-24 w-24 rounded-full bg-gradient-to-tr from-indigo-400/20 to-pink-400/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.article>
  );
}
