import { Project } from "./types";
import { ProjectCard } from "./ProjectCard";

export function ProjectGrid({
  projects,
  onSelect,
}: {
  projects: Project[];
  onSelect: (p: Project) => void;
}) {
  if (projects.length === 0)
    return (
      <div className="bg-[#141414] border border-[#262626] border-dashed rounded-lg p-12 text-center">
        <p className="text-[#a1a1a1] mb-4">No projects added yet</p>
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {projects.map(p => (
        <ProjectCard key={p.id} project={p} onClick={onSelect} />
      ))}
    </div>
  );
}
