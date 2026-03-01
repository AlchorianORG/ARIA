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
  onClose: () => void;
  onAdd: (project: Project) => void;
}

export function AddProjectDialog({ open, onClose, onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [role, setRole] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [repoUrl, setRepoUrl] = useState("");

  const isFormValid =
    title.trim() &&
    description.trim() &&
    techStack.trim();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!isFormValid) return;

    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      technologies: techStack
        .split(",")
        .map(t => t.trim())
        .filter(Boolean),
      role: role.trim(),
      startDate,
      endDate: endDate || undefined,
      liveUrl: liveUrl || undefined,
      repoUrl: repoUrl || undefined,
      verificationStatus: "unverified",
    });

    onClose();

    // Reset form
    setTitle("");
    setDescription("");
    setTechStack("");
    setRole("");
    setStartDate("");
    setEndDate("");
    setLiveUrl("");
    setRepoUrl("");
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#141414] border-[#262626] text-white sm:max-w-160 max-h-[65vh] overflow-y-auto rounded-3xl no-scrollbar">
        <DialogHeader>
          <DialogTitle>Add Project</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            placeholder="Project Title *"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />

          <div className="flex flex-col gap-2">
            <div>
              <p className="text-neutral-400 text-sm">
                NOTE* <br />
                To help Aria evaluate your project accurately, describe:
              </p>
              <ul className="text-neutral-400 text-[12px] list-disc pl-4 space-y-1">
                <li>Problem statement and goal of the project</li>
                <li>Main features you implemented</li>
                <li>Tech stack, libraries, and tools used</li>
                <li>Complexity, challenges, or trade-offs involved</li>
              </ul>
            </div>

            <Textarea
              placeholder="Description *"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
          </div>

          <Input
            placeholder="Your Role"
            value={role}
            onChange={e => setRole(e.target.value)}
          />

          <Input
            placeholder="Tech stack (React, Next.js, etc.) *"
            value={techStack}
            onChange={e => setTechStack(e.target.value)}
            required
          />

          <Input
            type="month"
            placeholder="Start Date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
          />

          <Input
            type="month"
            placeholder="End Date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
          />

          <Input
            placeholder="Live URL"
            value={liveUrl}
            onChange={e => setLiveUrl(e.target.value)}
          />

          <Input
            placeholder="Repository URL"
            value={repoUrl}
            onChange={e => setRepoUrl(e.target.value)}
          />

          <Button type="submit" disabled={!isFormValid}>
            Add Project
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
