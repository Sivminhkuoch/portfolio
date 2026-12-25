import { useState, useEffect, useRef } from "react";
import {
  Mail,
  Copy,
  Check,
  Download,
  ExternalLink,
  X,
  Globe,
  MapPin,
  ArrowUpRight,
  Terminal,
  Command,
  Phone,
  Search,
  Sparkles,
  Briefcase,
  Lock,
  Layers,
} from "lucide-react";
import { PROFILE, EXPERIENCE, SKILLS, PROJECTS } from "./data/projects";

function Github({ size = 24, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const COPY = {
  en: {
    status: "Available for Full-Stack / Backend / Frontend roles",
    greeting: "Hi, I'm",
    role: "Full-Stack Web Developer",
    bio: "2+ years building university and enterprise web applications with PHP, Laravel, MySQL, and JavaScript. Currently expanding into React, Vue.js & Inertia.js.",
    companyNote: (name) => `Prepared for the team at ${name}`,
    btnCv: "Download CV",
    btnProjects: "View Projects",
    experienceTitle: "Experience",
    skillsTitle: "Tech Stack",
    skillsHint: "Click any skill to filter projects",
    projectsTitle: "Selected Work",
    featuredLabel: "Featured Work",
    internalSystem: "Internal / Private System",
    modulesLabel: "Core Modules Built",
    clearFilter: "Clear filter",
    noMatch: "No featured case study tagged with this exact tool yet —",
    showAll: "Show all projects",
    caseStudyBtn: "Case Study",
    contactTitle: "Get in Touch",
    contactSub: "Open to developer, QA, and IT opportunities in Phnom Penh.",
    copied: "Copied",
    highlights: "Key Highlights",
    close: "Close",
    live: "Live Demo",
    code: "GitHub",
    cmdHint: "Quick jump",
    cmdPlaceholder: "Type a command or search...",
    noResults: "No matching actions",
    terminalPlaceholder: "type a command (e.g. help)...",
  },
  kh: {
    status: "ត្រៀមខ្លួនសម្រាប់ការងារ Full-Stack / Backend / Frontend",
    greeting: "សួស្តី ខ្ញុំឈ្មោះ",
    role: "អ្នកអភិវឌ្ឍន៍គេហទំព័រ (Full-Stack Developer)",
    bio: "មានបទពិសោធន៍ជាង ២ឆ្នាំ ក្នុងការបង្កើតប្រព័ន្ធគ្រប់គ្រងសាកលវិទ្យាល័យ និងសហគ្រាស ដោយប្រើ PHP, Laravel, MySQL និង JavaScript។",
    companyNote: (name) => `រៀបចំសម្រាប់ក្រុមការងារ ${name}`,
    btnCv: "ទាញយក CV",
    btnProjects: "មើលគម្រោង",
    experienceTitle: "បទពិសោធន៍ការងារ",
    skillsTitle: "ជំនាញបច្ចេកទេស",
    skillsHint: "ចុចលើជំនាញដើម្បីត្រងគម្រោង",
    projectsTitle: "គម្រោងសំខាន់ៗ",
    featuredLabel: "គម្រោងស្នូល",
    internalSystem: "ប្រព័ន្ធផ្ទៃក្នុង / Private",
    modulesLabel: "ម៉ូឌុលស្នូលដែលបានអភិវឌ្ឍ",
    clearFilter: "លុបការត្រង",
    noMatch: "មិនទាន់មានគម្រោងបង្ហាញសម្រាប់ឧបករណ៍នេះទេ —",
    showAll: "បង្ហាញគម្រោងទាំងអស់",
    caseStudyBtn: "ព័ត៌មានលម្អិត",
    contactTitle: "ទំនាក់ទំនង",
    contactSub: "បើកទទួលឱកាសការងារ Developer, QA និង IT នៅភ្នំពេញ។",
    copied: "បានចម្លង",
    highlights: "ចំណុចសំខាន់ៗ",
    close: "បិទ",
    live: "មើលផ្ទាល់",
    code: "GitHub",
    cmdHint: "ស្វែងរករហ័ស",
    cmdPlaceholder: "វាយពាក្យបញ្ជា ឬស្វែងរក...",
    noResults: "រកមិនឃើញលទ្ធផល",
    terminalPlaceholder: "វាយពាក្យបញ្ជា (ឧ. help)...",
  },
};

const QUICK_COMMANDS = ["whoami", "stack", "projects", "contact", "clear"];

function runTerminalCommand(raw, onSelectProject) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return null;

  switch (cmd) {
    case "help":
      return [
        "Available commands:",
        "  whoami    — developer profile & location",
        "  stack     — core backend & frontend tools",
        "  projects  — list featured case studies",
        "  contact   — email, phone & GitHub",
        "  clear     — clear terminal output",
      ];
    case "whoami":
      return [
        `${PROFILE.nameEn} (${PROFILE.nameKh})`,
        "Role     : Full-Stack Web Developer (2+ yrs)",
        `Location : ${PROFILE.locationEn}`,
        "Focus    : PHP · Laravel · MySQL · React · Vue/Inertia",
      ];
    case "stack":
      return SKILLS.map(
        (g) => `${g.groupEn.padEnd(16, " ")}: ${g.items.map((s) => s.name).join(", ")}`
      );
    case "projects":
      return PROJECTS.map(
        (p, i) => `[${i + 1}] ${p.titleEn} — ${p.stack.slice(0, 4).join(", ")}`
      );
    case "open 1":
    case "urms":
      onSelectProject(PROJECTS[0]);
      return ["Opening URMS case study..."];
    case "open 2":
    case "wedding":
      onSelectProject(PROJECTS[1]);
      return ["Opening Khmer Wedding E-Invitation case study..."];
    case "contact":
      return [
        `Email  : ${PROFILE.email}`,
        `Phone  : ${PROFILE.phone}`,
        `GitHub : ${PROFILE.github}`,
      ];
    default:
      return [`zsh: command not found: ${cmd}. Try "help".`];
  }
}

function TerminalWidget({ placeholder, onSelectProject }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      lines: [
        `${PROFILE.nameEn} · Full-Stack Web Developer`,
        `${PROFILE.locationEn} · PHP / Laravel / React`,
      ],
    },
  ]);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const execute = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const lines = runTerminalCommand(cmd, onSelectProject);
    if (lines) {
      setHistory((prev) => [...prev, { cmd, lines }]);
    }
    setInput("");
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[#0f1420]/95 shadow-xl backdrop-blur">
      {/* Window bar */}
      <div className="flex items-center justify-between border-b border-[var(--border)]/70 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f7768e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e0af68]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#9ece6a]" />
        </div>
        <span className="flex items-center gap-1.5 font-mono-code text-[11px] text-[var(--muted)]">
          <Terminal size={12} className="text-[var(--cyan)]" />
          sivminh@phnom-penh:~
        </span>
        <div className="w-8" />
      </div>

      {/* Output */}
      <div
        ref={bodyRef}
        className="h-44 overflow-y-auto px-4 py-3 font-mono-code text-xs leading-relaxed"
      >
        {history.length === 0 && (
          <p className="text-[var(--muted)]/70">
            Session cleared. Click a command below or type &quot;help&quot;.
          </p>
        )}
        {history.map((entry, idx) => (
          <div key={idx} className="mb-2.5 last:mb-0">
            <div className="flex items-center gap-2">
              <span className="text-[var(--green)]">➜</span>
              <span className="text-[var(--cyan)]">~</span>
              <span className="text-white">{entry.cmd}</span>
            </div>
            {entry.lines.map((line, i) => (
              <div key={i} className="pl-5 text-[var(--muted)]">
                {line}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Input + quick chips */}
      <div className="border-t border-[var(--border)]/60 px-4 py-2.5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            execute(input);
          }}
          className="flex items-center gap-2 font-mono-code text-xs"
        >
          <span className="text-[var(--green)]">➜</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={placeholder}
            aria-label="Interactive terminal command input"
            className="w-full bg-transparent text-white placeholder-[var(--muted)]/50 outline-none"
          />
        </form>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => execute(cmd)}
              className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono-code text-[11px] text-[var(--cyan)] transition hover:border-[var(--cyan)] hover:bg-[var(--surface-hover)]"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [company, setCompany] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [copiedField, setCopiedField] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");

  const t = COPY[lang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get("company");
    if (c && c.trim()) setCompany(c.trim());
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        setPaletteQuery("");
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copyText = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 1800);
    } catch {
      setCopiedField("");
    }
  };

  const filteredProjects = activeSkill
    ? PROJECTS.filter((p) =>
        p.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase())
      )
    : PROJECTS;

  const toggleSkill = (skill) => {
    setActiveSkill((prev) => (prev === skill ? null : skill));
  };

  const paletteActions = [
    {
      label: lang === "en" ? "Switch to Khmer (ខ្មែរ)" : "Switch to English (EN)",
      hint: "Language",
      run: () => setLang((prev) => (prev === "en" ? "kh" : "en")),
    },
    {
      label: lang === "en" ? "Copy Email Address" : "ចម្លងអ៊ីមែល",
      hint: PROFILE.email,
      run: () => copyText("email", PROFILE.email),
    },
    {
      label: lang === "en" ? "Copy Phone Number" : "ចម្លងលេខទូរស័ព្ទ",
      hint: PROFILE.phone,
      run: () => copyText("phone", PROFILE.phone),
    },
    {
      label: lang === "en" ? "Jump to Experience" : "ទៅកាន់បទពិសោធន៍",
      hint: "#experience",
      run: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: lang === "en" ? "Jump to Projects" : "ទៅកាន់គម្រោង",
      hint: "#projects",
      run: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: lang === "en" ? "Jump to Contact" : "ទៅកាន់ទំនាក់ទំនង",
      hint: "#contact",
      run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
    },
    ...PROJECTS.map((p) => ({
      label: `${t.caseStudyBtn}: ${lang === "en" ? p.titleEn : p.titleKh}`,
      hint: p.stack.slice(0, 3).join(" · "),
      run: () => setSelectedProject(p),
    })),
    {
      label: "Open GitHub Profile",
      hint: "github.com",
      run: () => window.open(PROFILE.github, "_blank", "noreferrer"),
    },
  ].filter((a) =>
    a.label.toLowerCase().includes(paletteQuery.toLowerCase()) ||
    a.hint.toLowerCase().includes(paletteQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen text-[var(--text)] selection:bg-[#38bdf8]/30">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)]/60 bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="font-mono-code text-sm font-semibold text-[var(--blue)]">
            {lang === "en" ? "KS." : "សម."}
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#experience"
              className="hidden text-sm text-[var(--muted)] transition hover:text-[var(--text)] sm:inline"
            >
              {t.experienceTitle}
            </a>
            <a
              href="#projects"
              className="hidden text-sm text-[var(--muted)] transition hover:text-[var(--text)] sm:inline"
            >
              {t.projectsTitle}
            </a>
            <a
              href="#contact"
              className="hidden text-sm text-[var(--muted)] transition hover:text-[var(--text)] sm:inline"
            >
              {t.contactTitle}
            </a>
            <button
              onClick={() => {
                setPaletteOpen(true);
                setPaletteQuery("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-code text-[11px] text-[var(--muted)] transition hover:border-[var(--blue)] hover:text-white"
              title="Command Palette (Ctrl+K)"
            >
              <Command size={12} />
              <span className="hidden sm:inline">{t.cmdHint}</span>
              <kbd className="rounded bg-[var(--bg)] px-1 text-[10px] text-[var(--cyan)]">
                Ctrl+K
              </kbd>
            </button>
            <button
              onClick={() => setLang(lang === "en" ? "kh" : "en")}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--cyan)] transition hover:border-[var(--cyan)]"
            >
              <Globe size={14} />
              {lang === "en" ? "ខ្មែរ" : "EN"}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 pb-20 pt-12 sm:pt-16">
        {/* Hero + Interactive Terminal */}
        <section className="mb-16 grid items-center gap-10 lg:grid-cols-12">
          <div className="animate-fade-up lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--green)]/30 bg-[var(--green)]/10 px-3 py-1 text-xs font-medium text-[var(--green)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--green)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--green)]" />
                </span>
                {t.status}
              </span>
              {company && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--purple)]/40 bg-[var(--purple)]/10 px-3 py-1 text-xs font-medium text-[var(--purple)]">
                  <Sparkles size={12} />
                  {t.companyNote(company)}
                </span>
              )}
            </div>

            <p className="font-mono-code text-sm text-[var(--cyan)]">{t.greeting}</p>
            <h1 className="mt-1 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {lang === "en" ? PROFILE.nameEn : PROFILE.nameKh}
            </h1>
            <h2 className="mt-2 text-xl font-medium text-[var(--blue)] sm:text-2xl">
              {t.role}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {t.bio}
            </p>

            <div className="mt-4 flex items-center gap-1.5 text-xs text-[var(--muted)]">
              <MapPin size={14} className="text-[var(--purple)]" />
              {lang === "en" ? PROFILE.locationEn : PROFILE.locationKh}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--blue)] px-5 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:opacity-90"
              >
                <Download size={16} />
                {t.btnCv}
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--blue)]"
              >
                {t.btnProjects}
                <ArrowUpRight size={16} />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--muted)] transition hover:border-[var(--blue)] hover:text-white"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            </div>
          </div>

          <div className="animate-fade-up lg:col-span-5" style={{ animationDelay: "90ms" }}>
            <TerminalWidget
              placeholder={t.terminalPlaceholder}
              onSelectProject={setSelectedProject}
            />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mb-16 scroll-mt-24">
          <h3 className="mb-5 font-mono-code text-xs font-semibold uppercase tracking-widest text-[var(--purple)]">
            // {t.experienceTitle}
          </h3>
          <div className="space-y-4">
            {EXPERIENCE.map((exp, idx) => (
              <div
                key={idx}
                className="relative rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 pl-7"
              >
                <span className="absolute bottom-6 left-0 top-6 w-1 rounded-r bg-[var(--blue)]" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Briefcase size={16} className="text-[var(--blue)]" />
                    <h4 className="text-base font-semibold text-white sm:text-lg">
                      {lang === "en" ? exp.roleEn : exp.roleKh}
                    </h4>
                  </div>
                  <span className="rounded-full border border-[var(--blue)]/30 bg-[var(--blue)]/10 px-3 py-0.5 font-mono-code text-xs text-[var(--blue)]">
                    {lang === "en" ? exp.periodEn : exp.periodKh}
                  </span>
                </div>
                <p className="mt-1 font-mono-code text-xs text-[var(--cyan)]">
                  {lang === "en" ? exp.orgEn : exp.orgKh}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--muted)]">
                  {(lang === "en" ? exp.pointsEn : exp.pointsKh).map((pt, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--purple)]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-16">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[var(--purple)]">
              // {t.skillsTitle}
            </h3>
            <span className="font-mono-code text-[11px] text-[var(--muted)]">
              {t.skillsHint}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {SKILLS.map((group) => (
              <div
                key={group.groupEn}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 transition hover:border-[var(--border)]/90"
              >
                <p className="mb-4 text-sm font-semibold text-white">
                  {lang === "en" ? group.groupEn : group.groupKh}
                </p>
                <div className="space-y-2.5">
                  {group.items.map((skill) => {
                    const isSelected = activeSkill === skill.name;
                    const filledDiamonds = Math.round(skill.level / 20);
                    const tierLabel =
                      lang === "en"
                        ? skill.level >= 90
                          ? "Core"
                          : skill.level >= 80
                            ? "Strong"
                            : skill.level >= 60
                              ? "Growing"
                              : "Beginner"
                        : skill.level >= 90
                          ? "ស្នូល"
                          : skill.level >= 80
                            ? "រឹងមាំ"
                            : skill.level >= 60
                              ? "កំពុងអភិវឌ្ឍ"
                              : "កម្រិតដំបូង";
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => toggleSkill(skill.name)}
                        className={`group/bar flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left transition ${
                          isSelected
                            ? "border-[var(--cyan)] bg-[var(--cyan)]/10"
                            : "border-transparent bg-[var(--bg)]/55 hover:border-[var(--border)] hover:bg-[var(--bg)]"
                        }`}
                      >
                        <div>
                          <div
                            className={`font-mono-code text-xs ${
                              isSelected
                                ? "font-semibold text-white"
                                : "font-medium text-[var(--text)] group-hover/bar:text-[var(--cyan)]"
                            }`}
                          >
                            {skill.name}
                          </div>
                          <div className="text-[11px] text-[var(--muted)]">
                            {tierLabel}
                          </div>
                        </div>
                        <div className="flex items-center gap-2" aria-hidden="true">
                          {Array.from({ length: 5 }, (_, idx) => {
                            const filled = idx < filledDiamonds;
                            return (
                              <span
                                key={idx}
                                className={`inline-block h-2.5 w-2.5 rotate-45 rounded-[2px] transition-colors duration-200 ${
                                  filled
                                    ? isSelected
                                      ? "bg-[var(--cyan)]"
                                      : "bg-[var(--blue)] group-hover/bar:bg-[var(--cyan)]"
                                    : "border border-[var(--border)]"
                                }`}
                              />
                            );
                          })}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-16 scroll-mt-24">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[var(--purple)]">
              // {t.projectsTitle}
            </h3>
            {activeSkill && (
              <button
                type="button"
                onClick={() => setActiveSkill(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cyan)]/40 bg-[var(--cyan)]/10 px-3 py-1 font-mono-code text-xs text-[var(--cyan)] transition hover:bg-[var(--cyan)]/20"
              >
                <span>{activeSkill}</span>
                <X size={12} />
                <span className="text-[11px] opacity-80">{t.clearFilter}</span>
              </button>
            )}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/50 p-8 text-center text-sm text-[var(--muted)]">
              {t.noMatch}{" "}
              <button
                type="button"
                onClick={() => setActiveSkill(null)}
                className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline"
              >
                {t.showAll}
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)] hover:shadow-lg hover:shadow-[#38bdf8]/10 ${
                    project.featured && !activeSkill ? "sm:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.featured && (
                          <span className="rounded bg-[var(--blue)]/15 px-2 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--blue)]">
                            {t.featuredLabel}
                          </span>
                        )}
                        <span className="font-mono-code text-xs text-[var(--cyan)]">
                          {lang === "en" ? project.tagEn : project.tagKh}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {project.isPrivate && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono-code text-[10px] text-[var(--muted)]">
                            <Lock size={10} />
                            {t.internalSystem}
                          </span>
                        )}
                        {(project.impactEn || project.impactKh) && (
                          <span className="rounded-full border border-[var(--purple)]/30 bg-[var(--purple)]/10 px-2.5 py-0.5 font-mono-code text-[10px] text-[var(--purple)]">
                            {lang === "en" ? project.impactEn : project.impactKh}
                          </span>
                        )}
                      </div>
                    </div>
                    <h4 className="mt-2.5 text-lg font-semibold text-white transition group-hover:text-[var(--blue)]">
                      {lang === "en" ? project.titleEn : project.titleKh}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {lang === "en" ? project.summaryEn : project.summaryKh}
                    </p>
                    {project.modules && (
                      <div className="mt-4 rounded-lg border border-[var(--border)]/60 bg-[var(--bg)]/60 p-3.5">
                        <p className="mb-2 flex items-center gap-1.5 font-mono-code text-[11px] uppercase tracking-wider text-[var(--purple)]">
                          <Layers size={12} />
                          {t.modulesLabel}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.modules.map((mod) => (
                            <span
                              key={mod}
                              className="rounded border border-[var(--border)]/80 bg-[var(--surface)] px-2 py-0.5 text-xs text-[var(--text)]"
                            >
                              {mod}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded px-2 py-0.5 font-mono-code text-[11px] ${
                            activeSkill &&
                            tech.toLowerCase() === activeSkill.toLowerCase()
                              ? "bg-[var(--cyan)]/20 text-[var(--cyan)]"
                              : "bg-[var(--bg)] text-[var(--muted)]"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[var(--border)]/60 pt-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-[var(--blue)] transition hover:text-[var(--cyan)]"
                    >
                      {t.caseStudyBtn} →
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto inline-flex items-center gap-1 text-xs text-[var(--muted)] hover:text-white"
                      >
                        <ExternalLink size={13} />
                        {t.live}
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 sm:p-8"
        >
          <h3 className="text-xl font-semibold text-white">{t.contactTitle}</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{t.contactSub}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => copyText("email", PROFILE.email)}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono-code text-xs text-[var(--cyan)] transition hover:border-[var(--cyan)]"
            >
              {copiedField === "email" ? (
                <Check size={15} className="text-[var(--green)]" />
              ) : (
                <Copy size={15} />
              )}
              {copiedField === "email" ? t.copied : PROFILE.email}
            </button>
            <button
              onClick={() => copyText("phone", PROFILE.phone)}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono-code text-xs text-[var(--text)] transition hover:border-[var(--cyan)]"
            >
              {copiedField === "phone" ? (
                <Check size={15} className="text-[var(--green)]" />
              ) : (
                <Phone size={15} className="text-[var(--purple)]" />
              )}
              {copiedField === "phone" ? t.copied : PROFILE.phone}
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--blue)] px-4 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:opacity-90"
            >
              <Mail size={15} />
              Email
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs text-[var(--text)] transition hover:border-[var(--blue)]"
            >
              <Github size={15} />
              GitHub
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)]/50 py-6 text-center font-mono-code text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} {PROFILE.nameEn}
      </footer>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="animate-fade-up w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-code text-xs text-[var(--cyan)]">
                  {lang === "en" ? selectedProject.tagEn : selectedProject.tagKh}
                </span>
                <h4 className="mt-1 text-lg font-bold text-white">
                  {lang === "en" ? selectedProject.titleEn : selectedProject.titleKh}
                </h4>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-[var(--border)] p-1.5 text-[var(--muted)] hover:text-white"
                aria-label={t.close}
              >
                <X size={16} />
              </button>
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[var(--purple)]">
              {t.highlights}
            </p>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[var(--text)]">
              {(lang === "en"
                ? selectedProject.highlightsEn
                : selectedProject.highlightsKh
              ).map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-[var(--blue)]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {selectedProject.modules && (
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--purple)]">
                  {t.modulesLabel}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.modules.map((mod) => (
                    <span
                      key={mod}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--text)]"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)]/60 pt-4">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--blue)] px-4 py-2 text-xs font-semibold text-[#0f172a]"
                >
                  <ExternalLink size={14} />
                  {t.live}
                </a>
              )}
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs text-[var(--text)] hover:border-[var(--blue)]"
              >
                <Github size={14} />
                {t.code}
              </a>
              <button
                onClick={() => setSelectedProject(null)}
                className="ml-auto text-xs text-[var(--muted)] hover:text-white"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Command Palette (Ctrl+K) */}
      {paletteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="animate-fade-up w-full max-w-md overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
              <Search size={15} className="text-[var(--cyan)]" />
              <input
                autoFocus
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder={t.cmdPlaceholder}
                className="w-full bg-transparent text-sm text-white placeholder-[var(--muted)] outline-none"
              />
              <button
                onClick={() => setPaletteOpen(false)}
                className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--muted)] hover:text-white"
              >
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {paletteActions.length === 0 ? (
                <p className="py-6 text-center text-xs text-[var(--muted)]">
                  {t.noResults}
                </p>
              ) : (
                paletteActions.map((action, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      action.run();
                      setPaletteOpen(false);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-[var(--text)] transition hover:bg-[var(--bg)]"
                  >
                    <span>{action.label}</span>
                    <span className="font-mono-code text-[11px] text-[var(--muted)]">
                      {action.hint}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
