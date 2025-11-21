import { ContactForm } from "@/components/ContactForm";
import { personalData, siteCopy } from "@/lib/data";
import Link from "next/link";
import { FiLinkedin, FiGithub, FiMapPin } from "react-icons/fi";

export default function ContactPage() {
  return (
    <main className="section-padding min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="container grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Contact
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            {siteCopy.contactPage.heading}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            {siteCopy.contactPage.body}
          </p>
          <div className="space-y-3 rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-blue-500/5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-sm uppercase tracking-widest text-slate-500">Email</p>
              <Link href={`mailto:${personalData.email}`} className="text-lg font-semibold text-blue-600">
                {personalData.email}
              </Link>
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest text-slate-500">Phone</p>
              <Link href={`tel:${personalData.phone}`} className="text-lg font-semibold text-blue-600">
                {personalData.phone}
              </Link>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <FiMapPin className="text-blue-600" />
              {personalData.location}
            </div>
            <div className="flex gap-3">
              <Link
                href={personalData.linkedin}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <FiLinkedin /> LinkedIn
              </Link>
              <Link
                href={personalData.github}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <FiGithub /> GitHub
              </Link>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </main>
  );
}

