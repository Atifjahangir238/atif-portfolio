import {
  ArrowUpRight,
  ExternalLink,
  GitFork,
  Layers3,
  ScanFace,
  Workflow,
  UsersRound,
  House,
  ServerCog,
  ShoppingCart,
} from "lucide-react";

const projects = [
  {
    title: "Flat Khata",
    category: "Mobile Product",
    description:
      "A shared flat and roommate expense management mobile application with groups, bills, funds, security deposits, expenses, dashboards, role-based access, and payment tracking.",
    technologies: [
      "React Native",
      "Expo",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
    ],
    icon: Layers3,
    number: "01",
    viewUrl: "#",
    sourceUrl: "#",
  },

  {
    title: "Human Resource Management System",
    category: "MERN Stack Application",
    description:
      "A complete HR management platform for managing employees, departments, attendance, leave requests, salaries, roles, performance records, and company announcements through a centralized dashboard.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
    ],
    icon: UsersRound,
    number: "02",
    viewUrl: "#",
    sourceUrl: "#",
  },

  {
    title: "DekhoGhar",
    category: "Real Estate Platform",
    description:
      "A modern real estate platform where users can explore, search, and manage property listings with property images, location details, prices, categories, authentication, and an admin management dashboard.",
    technologies: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "JWT",
      "Tailwind CSS",
    ],
    icon: House,
    number: "03",
    viewUrl: "#",
    sourceUrl: "#",
  },

  {
    title: "Inventory Management API",
    category: "Backend Development",
    description:
      "A secure backend system for managing products, stock quantities, suppliers, purchase records, sales, low-stock alerts, inventory transactions, and role-based administrative access.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "REST API",
      "Postman",
    ],
    icon: ServerCog,
    number: "04",
    viewUrl: "#",
    sourceUrl: "#",
  },

  {
    title: "E-Commerce Backend API",
    category: "Backend Development",
    description:
      "A scalable REST API for an e-commerce application with user authentication, product management, shopping carts, orders, payments, reviews, image uploads, and admin authorization.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "REST API",
    ],
    icon: ShoppingCart,
    number: "05",
    viewUrl: "#",
    sourceUrl: "#",
  },
  {
    title: "Custom Face Detection System",
    category: "Computer Vision",
    description:
      "A custom YOLOv8 computer vision model trained to recognize an authorized face using Roboflow, Google Colab, and a Streamlit interface.",
    technologies: ["YOLOv8", "Python", "Roboflow", "Google Colab", "Streamlit"],
    icon: ScanFace,
    number: "06",
    viewUrl: "#",
    sourceUrl: "#",
  },
  {
    title: "Data Engineering Pipeline",
    category: "Cloud & Data",
    description:
      "A scalable ETL pipeline project designed to collect, transform, validate, and prepare structured data for analytics and reporting.",
    technologies: ["Azure", "Python", "SQL", "ETL", "Databricks"],
    icon: Workflow,
    number: "07",
    viewUrl: "#",
    sourceUrl: "#",
  },
];

export default function Projects() {
  const preventPlaceholder = (event) => event.preventDefault();

  return (
    <section
      id="projects"
      className="relative border-y border-white/4 bg-[#0B1220]/45 py-24 sm:py-28"
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-kicker">Selected Work</span>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-400 lg:text-right">
            Projects that demonstrate my approach to application architecture,
            backend systems, data workflows, and applied computer vision.
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {projects.map(
            ({
              title,
              category,
              description,
              technologies,
              icon: Icon,
              number,
              viewUrl,
              sourceUrl,
            }) => (
              <article
                key={title}
                className="card-glow group grid overflow-hidden rounded-3xl border border-[#1E3A5F]/75 bg-[#0B1220]/88 transition duration-300 hover:-translate-y-1.5 lg:grid-cols-[0.36fr_1fr]"
              >
                <div className="relative flex min-h-55 items-center justify-center overflow-hidden border-b border-[#1E3A5F]/60 bg-linear-to-br from-cyan-400/8 via-blue-500/[0.07] to-emerald-400/6 lg:border-b-0 lg:border-r">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_58%)]" />
                  <div className="absolute -right-9 -top-10 text-[9rem] font-black leading-none text-white/2.5">
                    {number}
                  </div>
                  <div className="relative grid h-24 w-24 place-items-center rounded-[1.7rem] border border-cyan-300/20 bg-[#091421]/85 text-cyan-200 shadow-[0_0_52px_rgba(34,211,238,0.12)] transition duration-500 group-hover:rotate-3 group-hover:scale-105">
                    <Icon size={44} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-300">
                        {category}
                      </p>
                      <h3 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
                        {title}
                      </h3>
                    </div>
                    <span className="text-sm font-black text-slate-600">
                      /{number}
                    </span>
                  </div>

                  <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400 sm:text-base">
                    {description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#1E3A5F] bg-white/2.5 px-3 py-1.5 text-xs font-semibold text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={viewUrl}
                      onClick={viewUrl === "#" ? preventPlaceholder : undefined}
                      className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-sm font-extrabold text-[#06111E] transition hover:-translate-y-0.5"
                      title="Replace this placeholder with the live project link"
                    >
                      <ExternalLink size={16} />
                      View Project
                    </a>
                    <a
                      href={sourceUrl}
                      onClick={
                        sourceUrl === "#" ? preventPlaceholder : undefined
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-[#1E3A5F] bg-white/3 px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-cyan-300/40"
                      title="Replace this placeholder with the source-code link"
                    >
                      <GitFork size={16} />
                      Source Code
                      <ArrowUpRight size={14} />
                    </a>
                  </div> */}
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
