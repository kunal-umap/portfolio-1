import { data } from "../data";
import { Section, SectionTitle } from "./Section";

export function About() {
  return (
    <Section id="about">
      <SectionTitle>About Me</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 text-neutral-400 leading-relaxed text-lg">
        <div className="md:col-span-3 space-y-6">
          <p>
            {data.summary}
          </p>
          <p>
            My journey into software development started with a strong foundation in Electronics and Telecommunication Engineering, which naturally transitioned into building complex software systems. I enjoy bridging the gap between elegant code and robust architecture.
          </p>
          <p>
            Currently, my main focus is migrating legacy systems to modern, event-driven microservices at <span className="text-accent text-medium">Tata Consultancy Services</span>, ensuring high availability and seamless data flow.
          </p>
        </div>
        <div className="md:col-span-2 relative group w-full max-w-[300px] mx-auto md:mx-0">
          <div className="absolute inset-0 bg-accent rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
          <div className="relative bg-neutral-900 rounded-lg h-full aspect-square border border-neutral-800 p-8 flex items-center justify-center overflow-hidden">
            <div className="font-mono text-center opacity-30 text-6xl font-bold mix-blend-overlay">KU</div>
            {/* Custom 3D element or Image could go here. For minimal aesthetic we use typographic layout */}
          </div>
        </div>
      </div>
    </Section>
  );
}
