import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const emailAddress = "atifjhangir238@gmail.com";

const emailLink =
  `https://mail.google.com/mail/?view=cm&fs=1` +
  `&to=${encodeURIComponent(emailAddress)}` +
  `&su=${encodeURIComponent("Project Inquiry for Atif Jahangir")}` +
  `&body=${encodeURIComponent(
    "Hello Atif,\n\nI would like to discuss a project with you.\n\nProject details:\n",
  )}`;

const whatsappLink =
  "https://wa.me/923170380674?text=" +
  encodeURIComponent("Hello Atif, I would like to discuss a project with you.");

const githubLink = "https://github.com/Atifjahangir238/";

const linkedinLink = "https://www.linkedin.com/in/atif-jahangir-184569364/";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-128 w-lg -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/8 blur-[120px]" />

      <div className="section-shell relative">
        <div className="overflow-hidden rounded-4xl border border-[#1E3A5F]/80 bg-linear-to-br from-[#0D1928] via-[#0B1421] to-[#08111D] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.34)] sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <span className="section-kicker">Contact</span>

              <h2 className="mt-4 max-w-2xl text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-[1.02] tracking-tighter text-white">
                Have a Project <span className="gradient-text">in Mind?</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
                Whether you need a backend API, MERN Stack application, mobile
                app, ETL pipeline, cloud solution, or computer vision prototype,
                let&apos;s discuss how I can help bring your idea to life.
              </p>

              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/[0.07] bg-white/[0.035] px-4 py-2 text-xs font-semibold text-slate-300">
                <Send size={14} className="text-cyan-300" />
                Usually available for project discussions
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {/* Gmail */}
              <a
                href={emailLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Send an email to ${emailAddress}`}
                className="group flex items-center gap-4 rounded-2xl border border-cyan-300/20 bg-linear-to-r from-cyan-400/15 to-blue-500/15 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-cyan-400 to-blue-500 text-[#06111E] shadow-[0_9px_24px_rgba(34,211,238,0.18)]">
                  <Mail size={22} strokeWidth={2.3} />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
                    Send an Email
                  </span>

                  <span className="mt-1 block truncate text-sm font-bold text-white">
                    {emailAddress}
                  </span>
                </span>

                <ArrowUpRight
                  size={19}
                  className="ml-auto shrink-0 text-cyan-200 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* WhatsApp */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Atif Jahangir on WhatsApp"
                className="group flex items-center gap-4 rounded-2xl border border-emerald-400/20 bg-linear-to-r from-emerald-400/15 to-teal-400/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-emerald-400 to-teal-500 text-[#06130E] shadow-[0_9px_24px_rgba(16,185,129,0.18)]">
                  <MessageCircle size={22} strokeWidth={2.3} />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                    Chat on WhatsApp
                  </span>

                  <span className="mt-1 block text-sm font-bold text-white">
                    +92 317 0380674
                  </span>
                </span>

                <ArrowUpRight
                  size={19}
                  className="ml-auto shrink-0 text-emerald-200 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/Atifjahangir238/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Atif Jahangir's GitHub profile"
                className="group flex items-center gap-4 rounded-2xl border border-slate-400/20 bg-linear-to-r from-slate-400/10 to-slate-700/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-slate-300/50"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-slate-200 to-slate-400 text-[#06111E]">
                  <FaGithub size={22} />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
                    View GitHub
                  </span>

                  <span className="mt-1 block truncate text-sm font-bold text-white">
                    Atifjahangir238
                  </span>
                </span>

                <ArrowUpRight
                  size={19}
                  className="ml-auto shrink-0 text-slate-300 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/atif-jahangir-184569364/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Atif Jahangir's LinkedIn profile"
                className="group flex items-center gap-4 rounded-2xl border border-blue-400/20 bg-linear-to-r from-blue-500/15 to-cyan-400/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300/50"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-white">
                  <FaLinkedinIn size={22} />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
                    Connect on LinkedIn
                  </span>

                  <span className="mt-1 block truncate text-sm font-bold text-white">
                    Atif Jahangir
                  </span>
                </span>

                <ArrowUpRight
                  size={19}
                  className="ml-auto shrink-0 text-blue-200 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
