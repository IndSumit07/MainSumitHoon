import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import PortfolioSection from "./PortfolioSection";

const categories = ["All", ...new Set(projects.map((project) => project.category))];
const featured = projects.slice(0, 3);

function ProjectLinks({ project }) {
  const linkStyle = "flex-1 inline-flex items-center justify-center gap-2 px-2 py-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-colors text-sm";
  return (
    <>
      <a href={project.url} target="_blank" rel="noreferrer" className={linkStyle}>
        {project.linkLabel || "View site"} <ArrowUpRight size={16} />
      </a>
      <a href={project.repo} target="_blank" rel="noreferrer" className={linkStyle}>
        GitHub <Github size={16} />
      </a>
    </>
  );
}

function ProjectCard({ project, full }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={full
        ? "flex flex-col border border-white/15 rounded-xl overflow-hidden bg-[#080808] hover:border-white/30"
        : "grid lg:grid-cols-[1fr_40%] lg:items-center gap-5 lg:gap-x-12 py-9 border-b border-white/15 last:border-0"}
    >
      <div className={full ? "flex flex-1 flex-col p-5 order-2" : "flex-1"}>
        <h3 className={full ? "text-2xl font-semibold" : "text-3xl md:text-4xl font-semibold"}>
          {project.name}
        </h3>
        <p className={full ? "text-sm text-gray-400 mt-2 leading-relaxed" : "text-gray-400 mt-3 leading-relaxed max-w-xl"}>
          {project.desc}
        </p>
        <ul className="flex flex-wrap gap-2 mt-4">
          {project.tech.map((tech) => (
            <li key={tech} className="bg-[#18181b] px-2.5 py-1 text-xs border-white/15 border rounded-md text-gray-300">
              {tech}
            </li>
          ))}
        </ul>
      </div>
      <div className={full ? "order-1" : "lg:col-start-2 lg:row-start-1 lg:row-span-2"}>
        <a href={project.url} target="_blank" rel="noreferrer" aria-label={"Visit " + project.name}
          className={"block aspect-[40/21] overflow-hidden bg-[#0a0a0a] " + (full ? "" : "rounded-lg border border-white/15")}>
          <img src={project.img} alt={project.name} loading="lazy"
            className={"w-full h-full object-cover hover:scale-105 transition-transform duration-500 " + (project.imgClass || "")} />
        </a>
      </div>
      <div className={full ? "order-3 px-5 pb-5 flex gap-3" : "flex gap-3 lg:max-w-xs lg:self-start"}>
        <ProjectLinks project={project} />
      </div>
    </motion.article>
  );
}

export default function Projects({ full = false }) {
  const [category, setCategory] = useState("All");
  const visible = full ? projects.filter((p) => category === "All" || p.category === category) : featured;
  return (
    <PortfolioSection full={full} title="Projects" route="/projects"
      summary="Windows apps, web projects and developer tools.">
      <div className="px-5 md:px-10">
        {full && (
          <div className="flex flex-wrap justify-center gap-2 py-8" role="group" aria-label="Project categories">
            {categories.map((item) => (
              <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}
                className="rounded-full px-4 py-2 text-sm text-white/65 hover:text-white aria-pressed:bg-[#242427] aria-pressed:text-white">
                {item}
              </button>
            ))}
          </div>
        )}
        <div className={full ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10" : ""}>
          {visible.map((project) => <ProjectCard key={project.name} project={project} full={full} />)}
        </div>
      </div>
    </PortfolioSection>
  );
}
