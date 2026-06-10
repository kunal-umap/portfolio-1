import { motion } from "motion/react";
import { data } from "../data";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center px-8 md:px-24 z-10">
      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-accent font-mono mb-4 text-sm md:text-base">Hello, my name is</p>
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-8xl font-bold tracking-tighter mb-4 text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {data.name}.
        </motion.h1>
        
        <motion.h2 
          className="text-4xl md:text-7xl font-bold tracking-tighter text-neutral-500 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          I build scalable solutions.
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-neutral-400 max-w-xl text-lg leading-relaxed mb-12">
            I'm a <span className="text-neutral-200">Software Developer</span> specializing in building modern web applications, microservices, and enterprise-grade software. Focused on clean code, performance optimization, and scalable architectures.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a 
            href="#projects"
            className="inline-flex items-center gap-2 border border-accent/50 text-accent hover:bg-accent/10 px-6 py-3 rounded-md transition-colors"
          >
            Check out my work
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-12 left-8 md:left-24 cursor-pointer text-neutral-500 hover:text-white transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ArrowDown className="animate-bounce" />
      </motion.div>
    </section>
  );
}
