/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Background3D } from "./components/canvas/Background3D";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="relative min-h-screen bg-black selection:bg-accent/30 selection:text-white">
      <Background3D />
      <Navbar />
      <main className="flex flex-col items-center">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
