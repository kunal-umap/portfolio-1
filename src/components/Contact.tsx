import { data } from "../data";
import { Section } from "./Section";
import { motion } from "motion/react";
import { Github, Linkedin, Mail } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact" className="py-32 flex flex-col items-center justify-center text-center">
      <motion.p 
        className="font-mono text-accent mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        What's Next?
      </motion.p>
      <motion.h2 
        className="text-5xl md:text-6xl font-bold tracking-tighter mb-6 text-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        Get In Touch
      </motion.h2>
      <motion.p 
        className="text-neutral-400 max-w-md mx-auto mb-12 text-lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
      </motion.p>
      <motion.a 
        href={`mailto:${data.email}`}
        className="border border-accent text-accent px-8 py-4 rounded hover:bg-accent/10 transition-colors inline-block"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        Say Hello
      </motion.a>

      <div className="mt-32 flex gap-6 text-neutral-500">
        <a href={data.socials.github} className="hover:text-accent transition-colors">
          <Github className="w-6 h-6" />
        </a>
        <a href={data.socials.linkedin} className="hover:text-accent transition-colors">
          <Linkedin className="w-6 h-6" />
        </a>
        <a href={`mailto:${data.email}`} className="hover:text-accent transition-colors">
          <Mail className="w-6 h-6" />
        </a>
      </div>
      <p className="font-mono text-sm mt-8 pb-8 text-neutral-600">
        Designed & Built by {data.name}
      </p>
    </Section>
  );
}
