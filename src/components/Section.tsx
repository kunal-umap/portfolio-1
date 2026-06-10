import { motion } from "motion/react";
import { ReactNode } from "react";

export function Section({ id, children, className = "" }: { id?: string, children: ReactNode, className?: string }) {
  return (
    <motion.section
      id={id}
      className={`py-24 px-8 md:px-24 w-full max-w-7xl mx-auto z-10 relative ${className}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      {children}
    </motion.section>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-12 flex items-center gap-4 text-white">
      <span className="text-accent font-mono text-xl md:text-2xl font-normal">{"//"}</span>
      {children}
      <div className="h-[1px] bg-neutral-800 flex-grow ml-4 max-w-xs md:max-w-md"></div>
    </h3>
  );
}
