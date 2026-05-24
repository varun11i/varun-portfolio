import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Link,
  MapPin,
  ArrowUpRight,
  Database,
  Brain,
  BarChart3,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const skills = [
  "Python",
  "SQL",
  "MySQL",
  "R",
  "Excel",
  "Machine Learning",
  "Statistical Analysis",
  "Data Visualization",
  "NLP",
  "Deep Learning",
  "YOLOv8",
  "ggplot2",
  "dplyr",
  "HTML/CSS",
  "JavaScript",
  "Bootstrap",
  "OpenAI",
  "Claude",
  "Gemini",
  "Groq",
];

const experience = [
  {
    company: "LTIMindtree",
    role: "AI Services Intern",
    year: "Jun 2025 – Aug 2025",
    points: [
      "Designed a backend-driven AI chatbot for Analyst Relations to generate automated, fact-based responses from internal strategy and product documentation.",
      "Built a modular pipeline for document ingestion, metadata tagging, semantic retrieval, and source-traceable draft assembly.",
      "Focused on consistency, audit readiness, and reliable AI-assisted response generation for business users.",
    ],
  },
  {
    company: "ideaForge Technology Ltd.",
    role: "R&D Software Intern",
    year: "Jan 2024 – Jun 2024",
    points: [
      "Researched super-resolution technologies used in drone imaging and evaluated practical model improvements.",
      "Developed algorithms that improved existing market technology by nearly 77%.",
      "Used deep learning and machine learning to improve efficiency and drone performance.",
    ],
  },
  {
    company: "KPMG",
    role: "Digital Strategy Intern",
    year: "May 2023 – Jul 2023",
    points: [
      "Analyzed digital innovations needed for GCCs in India and created executive-ready strategy decks.",
      "Led strategic breakdown and data analysis of technologies used by e-commerce partners.",
      "Studied the rise, growth, and current state of India’s SaaS market.",
    ],
  },
];

const projects = [
  {
    title: "Football xG Model",
    tag: "Jupyter Notebook · Football Analytics · Modeling",
    category: "Sports Analytics",
    repo: "https://github.com/varun11i/Football-xG-Model",
    description:
      "Built an expected goals analysis project using football shot data to evaluate chance quality, player performance, and attacking efficiency.",
  },
  {
    title: "Football Passing Networks",
    tag: "Jupyter Notebook · Network Analysis · Football Data",
    category: "Sports Analytics",
    repo: "https://github.com/varun11i/Football-Passing-Networks",
    description:
      "Analyzed team passing structures using football network data to understand player connections, ball progression, and tactical patterns.",
  },
  {
    title: "Growth Mindset Causal Inference",
    tag: "Jupyter Notebook · Causal Inference · Statistics",
    category: "Statistics & Research",
    repo: "https://github.com/varun11i/Growth-Mindset-Causal-Inference",
    description:
      "Estimated the causal impact of a growth mindset intervention using regression adjustment, stratification, interaction modeling, and covariate balance checks.",
  },
  {
    title: "World Happiness Report",
    tag: "Jupyter Notebook · Data Analysis · Visualization",
    category: "Statistics & Research",
    repo: "https://github.com/varun11i/World-Happiness-Report",
    description:
      "Explored global happiness indicators through statistical analysis and visualization to identify patterns across countries and social factors.",
  },
  {
    title: "Stock Price Prediction",
    tag: "Jupyter Notebook · Time Series · Machine Learning",
    category: "Finance & Risk",
    repo: "https://github.com/varun11i/Stock-Price-Prediction",
    description:
      "Worked on stock price forecasting using historical market data, time-series features, and predictive modeling techniques.",
  },
  {
    title: "VaR Portfolio Tool",
    tag: "Python · Risk Analytics · Finance",
    category: "Finance & Risk",
    repo: "https://github.com/varun11i/VaR-Portfolio-Tool",
    description:
      "Built a portfolio risk analysis tool focused on Value at Risk calculations to estimate downside risk and support financial decision-making.",
  },
  {
    title: "Fetal Brain Abnormality Detection",
    tag: "Jupyter Notebook · YOLOv8 · Deep Learning",
    category: "Machine Learning",
    repo: "https://github.com/varun11i/FetalBrain-Abnormality-Detection",
    description:
      "Designed a deep learning workflow for fetal brain abnormality detection using object detection and classification models.",
  },
  {
    title: "Team11 InsideOut",
    tag: "Python · Analytics · Application Logic",
    category: "Product & Applications",
    repo: "https://github.com/varun11i/Team11-InsideOut",
    description:
      "Developed a Python-based project involving application logic, data handling, and team-based product development.",
  },
  {
    title: "NLPay Expense Tracker",
    tag: "Vue · Personal Finance · Web App",
    category: "Product & Applications",
    repo: "https://github.com/varun11i/NLPay-Expense-Tracker",
    description:
      "Built a web-based expense tracking application focused on personal finance workflows and user-friendly transaction management.",
  },
  {
    title: "Cinephile X Data",
    tag: "Jupyter Notebook · Entertainment Analytics · Data Analysis",
    category: "Entertainment Analytics",
    repo: "https://github.com/varun11i/Cinephile-X-Data",
    description:
      "Analyzed movie or entertainment-related data to uncover trends, patterns, and insights for cinephile-focused exploration.",
  },
];

const projectFilters = [
  "All",
  "Sports Analytics",
  "Statistics & Research",
  "Finance & Risk",
  "Machine Learning",
  "Product & Applications",
  "Entertainment Analytics",
];

const education = [
  {
    school: "Rutgers University, New Brunswick",
    degree: "Master of Science in Data Science",
    time: "2024 – 2026",
    details:
      "Coursework includes Regression and Time Series, Statistical Learning, Financial Data Mining, NLP, Data Wrangling, Probability and Statistical Inference, and DBMS.",
  },
  {
    school: "MPSTME, NMIMS, Mumbai",
    degree: "Bachelor of Technology in Computer Engineering",
    time: "2020 – 2024",
    details:
      "Coursework includes Data Structures, Deep Learning, AI, Cloud Computing, Big Data Analytics, DBMS, Cyber Security, Distributed Computing, and Graph Theory.",
  },
];

function SectionTitle({ icon: Icon, label, title }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-3 text-indigo-300 shadow-sm">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
          {label}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {title}
        </h2>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950">
        <div className="absolute left-1/2 top-0 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute left-0 top-20 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-3xl" />

        <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <a href="#top" className="text-lg font-bold tracking-tight text-white">
            VM
          </a>

          <div className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
            <a href="#experience" className="hover:text-white">
              Experience
            </a>
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a href="#skills" className="hover:text-white">
              Skills
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </nav>

        <div
          id="top"
          className="relative mx-auto grid max-w-6xl gap-10 px-6 pb-24 pt-12 md:grid-cols-[1.2fr_0.8fr] md:items-center md:pt-20"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 shadow-sm">
              <MapPin className="h-4 w-4 text-indigo-300" /> New Brunswick, NJ
            </div>

            <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-white md:text-7xl">
              Varun Mehrotra
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300">
              Data Science graduate student focused on turning messy information
              into useful models, dashboards, and AI-assisted workflows. I work
              across Python, SQL, Statistical Analysis, Machine Learning, AI, NLP,
              and data visualization.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center rounded-2xl bg-indigo-500 px-5 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-400"
              >
                Contact Me <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-base font-semibold text-slate-100 shadow-sm transition hover:border-indigo-400 hover:bg-slate-800"
              >
                View Projects
              </a>

              <a
                href="/VarunMehrotra_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 text-base font-semibold text-slate-100 shadow-sm transition hover:border-indigo-400 hover:bg-slate-800"
              >
                View Resume <ArrowUpRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 text-white shadow-2xl backdrop-blur">
              <div className="p-8">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                  Profile Snapshot
                </p>

                <div className="mt-8 grid gap-5">
                  <div className="rounded-3xl border border-slate-800 bg-slate-800/70 p-5">
                    <BarChart3 className="mb-4 h-7 w-7 text-indigo-300" />
                    <h3 className="text-xl font-semibold text-white">
                      Analytics-first mindset
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Comfortable with statistical analysis, modeling,
                      visualization, and business storytelling.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-slate-800 bg-slate-800/70 p-5">
                    <Brain className="mb-4 h-7 w-7 text-indigo-300" />
                    <h3 className="text-xl font-semibold text-white">
                      AI + ML experience
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Built AI chatbot pipelines, deep learning models, and
                      computer vision workflows.
                    </p>
                  </div>

                  <div className="rounded-3xl border border-slate-800 bg-slate-800/70 p-5">
                    <Database className="mb-4 h-7 w-7 text-indigo-300" />
                    <h3 className="text-xl font-semibold text-white">
                      Data pipeline exposure
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Experience with ingestion, metadata tagging, retrieval,
                      SQL, and structured analysis.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
        <SectionTitle
          icon={BriefcaseBusiness}
          label="Experience"
          title="Work that connects data, AI, and business use cases"
        />

        <div className="grid gap-5">
          {experience.map((item) => (
            <div
              key={item.company}
              className="rounded-3xl border border-slate-800 bg-slate-900 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-xl"
            >
              <div className="p-7">
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-lg font-medium text-slate-300">
                      {item.company}
                    </p>
                  </div>

                  <span className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-200">
                    {item.year}
                  </span>
                </div>

                <ul className="mt-5 grid gap-3 text-slate-300">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-7">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="border-y border-slate-800 bg-slate-900/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle
            icon={Code2}
            label="Projects"
            title="Some of my selected Data Science and Analytics work"
          />

          <div className="mb-8 flex flex-wrap gap-3">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? "border-indigo-400 bg-indigo-500 text-white shadow-sm"
                    : "border-slate-700 bg-slate-950 text-slate-300 hover:border-indigo-400 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <motion.div
            layout
            className={
              activeFilter === "All"
                ? "flex gap-5 overflow-x-auto overflow-y-visible px-1 pt-3 pb-6 pr-6 snap-x snap-mandatory"
                : "grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            }
          >
            {visibleProjects.map((project) => (
              <motion.a
                layout
                key={project.title}
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className={
                  activeFilter === "All"
                    ? "group block h-full min-w-[320px] max-w-[320px] snap-start md:min-w-[360px] md:max-w-[360px]"
                    : "group block h-full"
                }
              >
                <div className="h-full rounded-3xl border border-slate-800 bg-slate-950 shadow-sm transition group-hover:border-indigo-400 group-hover:shadow-xl">
                  <div className="flex h-full flex-col p-7">
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <p className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
                        {project.tag}
                      </p>

                      <span className="rounded-full bg-slate-800 p-2 text-slate-300 transition group-hover:bg-indigo-500 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold tracking-tight text-white underline-offset-4 group-hover:underline">
                      {project.title}
                    </h3>

                    <p className="mt-4 leading-7 text-slate-300">
                      {project.description}
                    </p>

                    <div className="mt-6 inline-flex w-fit rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200">
                      Open GitHub repo
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
        <SectionTitle
          icon={Brain}
          label="Skills"
          title="Tools and strengths for analyst/data science roles"
        />

        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 text-white shadow-sm">
            <div className="p-8">
              <h3 className="text-2xl font-semibold text-white">Core focus</h3>
              <p className="mt-4 leading-7 text-slate-300">
                Data Science, Artificial Intelligence, Machine Learning,
                Statistical Analysis, Data Analysis, and business-facing
                communication.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-200 shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-800 bg-slate-900/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle
            icon={GraduationCap}
            label="Education"
            title="Academic background"
          />

          <div className="grid gap-5 md:grid-cols-2">
            {education.map((item) => (
              <div
                key={item.school}
                className="rounded-3xl border border-slate-800 bg-slate-950 shadow-sm"
              >
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">
                        {item.degree}
                      </h3>
                      <p className="mt-2 font-medium text-slate-300">
                        {item.school}
                      </p>
                    </div>

                    <span className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-200">
                      {item.time}
                    </span>
                  </div>

                  <p className="mt-5 leading-7 text-slate-300">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-900 text-white shadow-xl">
          <div className="grid gap-8 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-10">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                Contact
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Let’s connect.
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-slate-300">
                I’m interested in Data Analyst, Data Scientist, AI Analyst, and
                Machine Learning-focused roles where I can work with real data,
                build useful models, and communicate insights clearly.
              </p>
            </div>

            <div className="grid gap-3">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mehrotravarun1102@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-white/10 p-4 font-medium text-white transition hover:bg-white/15"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-5 w-5" /> Email
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/varun-mehrotra-062b4420b/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-white/10 p-4 font-medium text-white transition hover:bg-white/15"
              >
                <span className="flex items-center gap-3">
                  <Link className="h-5 w-5" /> LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="https://github.com/varun11i"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl bg-white/10 p-4 font-medium text-white transition hover:bg-white/15"
              >
                <span className="flex items-center gap-3">
                  <Link className="h-5 w-5" /> GitHub
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}