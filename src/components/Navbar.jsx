export default function Navbar() {
  return (
    <header className="max-w-4xl mx-auto px-6 py-8 flex items-center justify-between">
      <a href="#" className="text-lg font-semibold tracking-tight text-white">
        Sivminh
      </a>
      <nav className="flex gap-6 text-sm text-slate-400">
        <a href="#projects" className="hover:text-white transition">
          Projects
        </a>
        <a href="#skills" className="hover:text-white transition">
          Skills
        </a>
        <a href="#contact" className="hover:text-white transition">
          Contact
        </a>
      </nav>
    </header>
  );
}