import { data } from "../data";
import { Section, SectionTitle } from "./Section";
import { motion } from "motion/react";

export function Skills() {
  return (
    <Section id="skills">
      <SectionTitle>Technical Arsenal</SectionTitle>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            className="p-6 rounded-lg bg-neutral-900/30 border border-neutral-800/50 hover:bg-neutral-900/80 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="flex items-center gap-4 mb-6 text-white">
              <skillGroup.icon className="w-6 h-6 text-accent" />
              <h4 className="font-mono font-bold">{skillGroup.category}</h4>
            </div>
            <ul className="flex flex-wrap gap-2">
              {skillGroup.items.map((item, i) => (
                <li 
                  key={i} 
                  className="px-3 py-1 bg-neutral-800/50 text-neutral-300 text-xs font-mono rounded-full"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
