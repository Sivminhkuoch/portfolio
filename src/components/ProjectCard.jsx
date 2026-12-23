export default function ProjectCard({ project }) {
  return (
    <article className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-4 hover:border-slate-700 transition">
      <div className="space-y-2">
        <h3 className="text-lg font-medium text-white">{project.title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs rounded-md bg-slate-800 text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4 text-sm text-sky-400">
          <a href={project.liveUrl} className="hover:underline">
            Live Demo
          </a>
          <a href={project.repoUrl} className="hover:underline">
            Source Code
          </a>
        </div>
      </div>
    </article>
  );
}