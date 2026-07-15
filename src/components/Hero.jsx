import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Cloud,
  Code2,
  Database,
  GitFork,
  BriefcaseBusiness,
  Mail,
  MessageCircle,
  ServerCog,
  Sparkles,
} from 'lucide-react';

const techBadges = ['Azure', 'React', 'Node.js', 'Express.js', 'Python', 'SQL', 'MongoDB', 'Docker'];

const socialLinks = [
  { label: 'LinkedIn', href: '#', icon: BriefcaseBusiness, placeholder: true },
  { label: 'GitHub', href: '#', icon: GitFork, placeholder: true },
  { label: 'Email', href: 'mailto:atifjhangir238@gmail.com', icon: Mail },
  { label: 'WhatsApp', href: 'https://wa.me/923170380674', icon: MessageCircle },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 lg:pb-24 lg:pt-32">
      <div className="grid-pattern pointer-events-none absolute inset-0" />
      <div className="pulse-soft pointer-events-none absolute -left-36 top-32 h-96 w-96 rounded-full bg-cyan-400/12 blur-[110px]" />
      <div className="pulse-soft pointer-events-none absolute -right-36 top-24 h-120 w-120 rounded-full bg-blue-500/13 blur-[125px]" />

      <div className="section-shell relative z-10 grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="reveal inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3.5 py-2 text-xs font-bold text-emerald-300 shadow-[0_0_30px_rgba(16,185,129,0.08)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for Freelance Projects &amp; Opportunities
          </div>

          <h1 className="reveal reveal-delay-1 mt-7 max-w-4xl text-[clamp(2.85rem,7vw,5.7rem)] font-black leading-[0.98] tracking-[-0.055em] text-white">
            Building Scalable Solutions with <span className="gradient-text">Data, AI</span> &amp;{' '}
            <span className="gradient-text">Modern Applications</span>
          </h1>

          <p className="reveal reveal-delay-2 mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            I&apos;m <strong className="font-semibold text-slate-100">Atif Jahangir</strong>, an Azure Data Engineer,
            MERN Stack and App Developer specializing in scalable backend systems, REST APIs, ETL pipelines,
            databases, cloud technologies, deployment, and computer vision solutions.
          </p>

          <div className="reveal reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-3.5 text-sm font-extrabold text-[#06111E] shadow-[0_12px_38px_rgba(34,211,238,0.2)] transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(59,130,246,0.3)]"
            >
              View My Work
              <ArrowDownRight size={18} strokeWidth={2.5} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1E3A5F] bg-white/[0.035] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/[0.07]"
            >
              Contact Me
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="reveal reveal-delay-3 mt-9 flex items-center gap-3">
            <span className="mr-1 hidden text-xs font-bold uppercase tracking-[0.18em] text-slate-500 sm:block">Connect</span>
            {socialLinks.map(({ label, href, icon: Icon, placeholder }) => (
              <a
                key={label}
                href={href}
                target={placeholder ? undefined : '_blank'}
                rel={placeholder ? undefined : 'noreferrer'}
                onClick={placeholder ? (event) => event.preventDefault() : undefined}
                title={placeholder ? `${label} link — replace with your profile URL` : label}
                className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#0B1220]/80 text-slate-400 transition hover:-translate-y-1 hover:border-cyan-300/50 hover:text-cyan-200"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-140 lg:mx-0 lg:justify-self-end">
          <div className="absolute inset-12 rounded-full bg-linear-to-br from-cyan-400/15 via-blue-500/15 to-emerald-400/10 blur-[80px]" />

          <div className="card-glow relative overflow-hidden rounded-4xl border border-[#1E3A5F]/90 bg-[#0B1220]/90 p-3 shadow-[0_28px_90px_rgba(0,0,0,0.42)] backdrop-blur-xl">
            <div className="overflow-hidden rounded-[1.45rem] border border-white/6 bg-[#07101C]">
              <div className="flex items-center justify-between border-b border-white/6 px-5 py-4">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <Code2 size={14} />
                  atif.portfolio
                </div>
              </div>

              <div className="relative min-h-107.5 p-5 sm:p-7">
                <div className="absolute right-7 top-7 h-36 w-36 rounded-full border border-cyan-300/15" />
                <div className="absolute right-12 top-12 h-26 w-26 rounded-full border border-blue-400/20" />
                <div className="absolute right-[4.65rem] top-[4.65rem] grid h-16 w-16 place-items-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.17)]">
                  <Cloud size={30} />
                </div>

                <div className="relative z-10 max-w-[320px] rounded-2xl border border-white/[0.07] bg-[#0D1827]/90 p-5 shadow-[0_18px_35px_rgba(0,0,0,0.24)]">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-linear-to-br from-cyan-400/20 to-blue-500/20 text-cyan-200">
                      <ServerCog size={21} />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Solution Stack</p>
                      <h2 className="mt-1 font-bold text-white">End-to-End Engineering</h2>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {[
                      ['Azure Data Engineering', Cloud],
                      ['Backend APIs', Braces],
                      ['MERN Applications', Code2],
                      ['Mobile Apps', ServerCog],
                      ['Computer Vision', Sparkles],
                    ].map(([label, Icon], index) => (
                      <div key={label} className="flex items-center gap-3 text-sm text-slate-300">
                        <span className="grid h-7 w-7 place-items-center rounded-lg border border-white/6 bg-white/[0.035] text-cyan-200">
                          <Icon size={14} />
                        </span>
                        <span>{label}</span>
                        <span className="ml-auto font-mono text-[10px] text-slate-600">0{index + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="float-slow absolute bottom-7 right-5 rounded-2xl border border-blue-400/20 bg-[#0D1827]/95 p-4 shadow-[0_20px_42px_rgba(0,0,0,0.3)] sm:right-7">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500/15 text-blue-300">
                      <Database size={21} />
                    </span>
                    <div>
                      <p className="text-xs text-slate-500">Data flow</p>
                      <p className="text-sm font-bold text-white">Extract → Transform → Load</p>
                    </div>
                  </div>
                </div>

                <div className="float-slow-delay absolute bottom-28 left-3 flex max-w-72.5 flex-wrap gap-2 sm:left-8">
                  {techBadges.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#1E3A5F] bg-[#0B1220]/95 px-2.5 py-1.5 text-[11px] font-bold text-slate-300 shadow-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
