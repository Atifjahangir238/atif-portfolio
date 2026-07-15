import { Boxes, ChartNoAxesCombined, Layers3 } from "lucide-react";

const achievements = [
  {
    title: "Scalable Backend Development",
    copy: "Clean APIs, authentication, database design, and maintainable server architecture.",
    icon: Boxes,
  },
  {
    title: "Data-Driven Applications",
    copy: "Reliable workflows that convert raw data into useful, actionable information.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "End-to-End Product Development",
    copy: "From interface and API to deployment, integration, and continuous improvement.",
    icon: Layers3,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative border-y border-white/4 bg-[#0B1220]/45 py-24 sm:py-28"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <span className="section-kicker">About Me</span>
            <h2 className="section-title">
              More Than Just a <span className="gradient-text">Developer</span>
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-slate-300 sm:text-xl">
              I build practical and scalable digital solutions by combining data
              engineering, backend development, modern web technologies, mobile
              application development, and emerging AI tools.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-400">
              I enjoy designing APIs, managing databases, developing ETL
              pipelines, deploying applications with Docker, and exploring
              computer vision with YOLO and Python. My focus is always the same:
              create clear, dependable systems that solve real problems.
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {achievements.map(({ title, copy, icon: Icon }) => (
                <article
                  key={title}
                  className="card-glow rounded-2xl border border-[#1E3A5F]/75 bg-[#0B1220]/88 p-5 transition duration-300 hover:-translate-y-1.5"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-300/15 bg-linear-to-br from-cyan-400/10 to-blue-500/10 text-cyan-200">
                    <Icon size={21} />
                  </span>
                  <h3 className="mt-5 text-base font-bold leading-6 text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
