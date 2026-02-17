import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Project } from "./types";

interface Props {
  open: boolean;
  project: Project | null;
  onClose: () => void;
  onSave: (project: Project) => void;
}

export function EditProjectDialog({
  open,
  project,
  onClose,
  onSave,
}: Props) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent key={project.id} className="bg-[#141414] border-[#262626] text-white sm:max-w-160 max-h-[65vh] overflow-y-auto rounded-3xl no-scrollbar">
        <EditProjectForm
          project={project}
          onClose={onClose}
          onSave={onSave}
        />
      </DialogContent>
    </Dialog>
  );
}

/* ---------------- FORM ---------------- */

function EditProjectForm({
  project,
  onClose,
  onSave,
}: {
  project: Project;
  onClose: () => void;
  onSave: (project: Project) => void;
}) {
  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description);
  const [techStack, setTechStack] = useState(
    project.technologies.join(", ")
  );
  const [role, setRole] = useState(project.role);
  const [startDate, setStartDate] = useState(project.startDate);
  const [endDate, setEndDate] = useState(project.endDate ?? "");
  const [liveUrl, setLiveUrl] = useState(project.liveUrl ?? "");
  const [repoUrl, setRepoUrl] = useState(project.repoUrl ?? "");

  function handleSubmit() {
    if (!title || !description || !role || !startDate) return;

    onSave({
      ...project,
      title,
      description,
      technologies: techStack
        .split(",")
        .map(t => t.trim())
        .filter(Boolean),
      role,
      startDate,
      endDate: endDate || undefined,
      liveUrl: liveUrl || undefined,
      repoUrl: repoUrl || undefined,
    });

    onClose();
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Edit Project</DialogTitle>
      </DialogHeader>

      <Input value={title} onChange={e => setTitle(e.target.value)} />
      <Textarea value={description} onChange={e => setDescription(e.target.value)} />
      <Input value={role} onChange={e => setRole(e.target.value)} />
      <Input value={techStack} onChange={e => setTechStack(e.target.value)} />

      <Input type="month" value={startDate} onChange={e => setStartDate(e.target.value)} />
      <Input type="month" value={endDate} onChange={e => setEndDate(e.target.value)} />

      <Input value={liveUrl} onChange={e => setLiveUrl(e.target.value)} />
      <Input value={repoUrl} onChange={e => setRepoUrl(e.target.value)} />

      <div className="flex justify-end gap-2 mt-4">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit}>Save Changes</Button>
      </div>
    </>
  );
}
