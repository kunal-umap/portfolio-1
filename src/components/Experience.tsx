import { data } from "../data";
import { Section, SectionTitle } from "./Section";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../utils";

export function Experience() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Section id="experience">
      <SectionTitle>Where I've Worked</SectionTitle>
      
      <div className="flex flex-col md:flex-row gap-8 max-w-4xl">
        {/* Tabs */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-neutral-800 scrollbar-hide shrink-0 min-w-[200px]">
          {data.experience.map((exp, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={cn(
                "px-6 py-3 text-left font-mono text-sm whitespace-nowrap transition-colors duration-200 border-b-2 md:border-b-0 md:border-l-2 -mb-[2px] md:-mb-0 md:-ml-[2px]",
                activeTab === idx 
                  ? "border-accent text-accent bg-accent/5 md:bg-accent/5" 
                  : "border-transparent text-neutral-500 hover:text-neutral-300 hover:bg-white/5"
              )}
            >
              {exp.company}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-grow min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="text-xl font-medium mb-1 text-neutral-100">
                {data.experience[activeTab].role} <span className="text-accent">@ {data.experience[activeTab].company}</span>
              </h4>
              <p className="font-mono text-xs text-neutral-500 mb-6">
                {data.experience[activeTab].duration} | {data.experience[activeTab].location}
              </p>
              
              <ul className="space-y-4">
                {data.experience[activeTab].points.map((point, idx) => (
                  <li key={idx} className="flex gap-4 items-start text-neutral-400 group">
                    <span className="text-accent mt-1 shrink-0 text-sm">▹</span>
                    <span className="leading-relaxed group-hover:text-neutral-300 transition-colors">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
