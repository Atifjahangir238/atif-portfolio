import {
  AppWindow,
  BrainCircuit,
  CloudCog,
  CodeXml,
  Container,
  DatabaseZap,
  Server,
  Smartphone,
} from "lucide-react";

const skills = [
  {
    title: "Azure Data Engineering",
    description:
      "Designing data workflows, ETL pipelines, cloud-based data solutions, and structured data processing systems.",
    tags: [
      "Microsoft Azure",
      "ETL Pipelines",
      "Data Processing",
      "SQL",
      "Databricks",
    ],
    icon: CloudCog,
    accent: "cyan",
  },
  {
    title: "Backend Development",
    description:
      "Building secure, maintainable, and scalable REST APIs using Node.js and Express.js.",
    tags: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "API Integration",
    ],
    icon: Server,
    accent: "blue",
  },
  {
    title: "MERN Stack Development",
    description:
      "Developing complete web applications with reusable interfaces, backend services, and database integration.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    icon: AppWindow,
    accent: "emerald",
  },
  {
    title: "Mobile App Development",
    description:
      "Creating modern cross-platform mobile applications with React Native and Expo.",
    tags: [
      "React Native",
      "Expo",
      "JavaScript",
      "API Integration",
      "Android Apps",
    ],
    icon: Smartphone,
    accent: "cyan",
  },
  {
    title: "Python & Computer Vision",
    description:
      "Building Python applications and exploring object detection and custom computer vision models.",
    tags: ["Python", "Streamlit", "YOLOv8", "Roboflow", "OpenCV"],
    icon: BrainCircuit,
    accent: "blue",
  },
  {
    title: "Deployment & DevOps",
    description:
      "Containerizing and deploying applications using modern development and cloud deployment tools.",
    tags: ["Docker", "Git", "GitHub", "Vercel", "Cloud Deployment"],
    icon: Container,
    accent: "emerald",
  },
];

const accentStyles = {
  cyan: "from-cyan-400/15 to-cyan-300/[0.03] text-cyan-200 border-cyan-300/20",
  blue: "from-blue-500/15 to-blue-400/[0.03] text-blue-300 border-blue-400/20",
  emerald:
    "from-emerald-400/15 to-emerald-300/[0.03] text-emerald-300 border-emerald-400/20",
};

export default function Expertise() {
  return (
    <section id="expertise" className="relative py-24 sm:py-28">
      <DatabaseZap
        className="pointer-events-none absolute right-[8%] top-20 h-40 w-40 text-cyan-300/2.5"
        strokeWidth={0.7}
      />
      <CodeXml
        className="pointer-events-none absolute bottom-16 left-[4%] h-44 w-44 text-blue-300/2.5"
        strokeWidth={0.7}
      />

      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="section-kicker">Capabilities</span>
          <h2 className="section-title">
            My Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-copy">
            A practical mix of data, backend, application development,
            deployment, and applied AI skills for building complete digital
            products.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map(({ title, description, tags, icon: Icon, accent }) => (
            <article
              key={title}
              className="card-glow group rounded-3xl border border-[#1E3A5F]/75 bg-[#0B1220]/72 p-6 transition duration-300 hover:-translate-y-2 hover:bg-[#0D1726]"
            >
              <div
                className={`inline-grid h-13 w-13 place-items-center rounded-2xl border bg-linear-to-br ${accentStyles[accent]}`}
              >
                <Icon size={25} />
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-3 min-h-[78px] text-sm leading-7 text-slate-400">
                {description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/6 bg-white/[0.035] px-2.5 py-1.5 text-[11px] font-semibold text-slate-400 transition group-hover:border-cyan-300/15 group-hover:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
