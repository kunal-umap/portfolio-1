import { data } from "../data";
import { Section, SectionTitle } from "./Section";
import { ExternalLink, Github, Folder } from "lucide-react";
import { motion } from "motion/react";

export function Projects() {
  return (
    <Section id="projects">
      <SectionTitle>Some Things I've Built</SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.projects.map((project, idx) => (
          <motion.div
            key={idx}
            className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 p-8 rounded-lg flex flex-col group hover:-translate-y-2 transition-all duration-300 hover:border-accent/50"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="flex justify-between items-center mb-8">
              <Folder className="w-10 h-10 text-accent" strokeWidth={1} />
              <div className="flex gap-4">
                <a href={project.link} className="text-neutral-400 hover:text-accent transition-colors" aria-label="GitHub Link">
                  <Github className="w-5 h-5" />
                </a>
                <a href={project.link} className="text-neutral-400 hover:text-accent transition-colors" aria-label="External Link">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

            <h4 className="text-2xl font-bold mb-4 text-neutral-200 group-hover:text-accent transition-colors">
              {project.title}
            </h4>
            
            <p className="text-neutral-400 text-sm leading-relaxed mb-8 flex-grow">
              {project.description}
            </p>

            <ul className="flex flex-wrap gap-3 font-mono text-xs text-neutral-500">
              {project.tech.split(', ').map((tech, i) => (
                 <li key={i}>{tech}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
