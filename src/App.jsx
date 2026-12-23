import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
import Contact from "./components/Contact";
import { projects } from "./data/projects";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 pb-24 space-y-24">
        {/* Hero */}
        <section className="pt-12 space-y-5">
          <p className="text-sm text-sky-400 font-mono">
            Full-Stack Web Developer
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Hi, I&apos;m Sivminh.
          </h1>
          <p className="text-slate-400 max-w-2xl leading-relaxed">
            I build reliable full-stack and backend web applications with PHP,
            Laravel, MySQL, and modern JavaScript. Based in Phnom Penh with 2+
            years of experience shipping enterprise systems.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-medium rounded-lg text-sm transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 border border-slate-700 hover:border-slate-500 rounded-lg text-sm transition"
            >
              Contact Me
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">
            Selected Projects
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Tech Stack</h2>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
              <h3 className="font-medium text-white mb-2">Backend</h3>
              <p className="text-slate-400">
                PHP, Laravel, REST APIs, Python (FastAPI), Java
              </p>
            </div>
            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
              <h3 className="font-medium text-white mb-2">Frontend</h3>
              <p className="text-slate-400">
                JavaScript, jQuery, React, Vue.js, Tailwind CSS, Bootstrap
              </p>
            </div>
            <div className="p-4 rounded-lg bg-slate-900 border border-slate-800">
              <h3 className="font-medium text-white mb-2">Database &amp; Tools</h3>
              <p className="text-slate-400">
                MySQL, PostgreSQL, Git, Hoppscotch
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <Contact />
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-8 border-t border-slate-900 text-xs text-slate-500">
        © {new Date().getFullYear()} Sivminh. Built with React &amp; Tailwind CSS.
      </footer>
    </div>
  );
}