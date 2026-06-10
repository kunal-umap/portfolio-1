import { motion } from "motion/react";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
];

export function Navbar() {
  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 py-6 px-8 flex justify-between items-center bg-transparent backdrop-blur-[2px]"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="text-xl font-mono font-bold tracking-tighter mix-blend-difference text-white">
        KU
      </div>
      <nav className="hidden md:flex gap-8">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
          >
            {item.name}
          </a>
        ))}
      </nav>
      {/* Mobile menu could be added here, keeping it minimal for now */}
    </motion.header>
  );
}
