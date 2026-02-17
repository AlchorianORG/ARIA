import { Project } from "./types";
import { StatusBadge } from "@/components/StatusBadge";

export function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick: (p: Project) => void;
}) {
  return (
    <button
      key={project.id}
      onClick={() => onClick(project)}
      className="bg-[#141414] border border-[#262626] rounded-lg p-5 hover:border-[#a855f7]/50 transition-all text-left group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-base text-white group-hover:text-[#a855f7] transition-colors pr-2">
          {project.title}
        </h3>
        <StatusBadge status={project.verificationStatus??"unverified"} />
      </div>

      <p className="text-sm text-[#a1a1a1] mb-4 line-clamp-2">
        {project.description.slice(0,50)}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.technologies.slice(0, 3).map((tech, index) => (
          <span
            key={index}
            className="bg-[#1f1f1f] text-[#e5e5e5] border-[#262626] text-xs px-2 py-1 rounded"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 3 && (
          <span className="bg-[#1f1f1f] text-[#a1a1a1] border-[#262626] text-xs px-2 py-1 rounded">
            +{project.technologies.length - 3}
          </span>
        )}
      </div>
    </button>
  );
}
