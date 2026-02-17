"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Project } from "./types";
import { StatusBadge } from "@/components/StatusBadge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { PencilIcon, TrashIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  project: Project | null;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onStartVerification: () => void;
}

export function ProjectDetailsDialog({
  open,
  project,
  onClose,
  onEdit,
  onDelete,
  onStartVerification,
}: Props) {
  if (!project) return null;

  const score = 70;
  let bg_color = "bg-red-600";
  let text_color = "text-red-600";
  if (score <= 30) {
    bg_color = "bg-red-600";
    text_color = "text-red-600";
  }
  else if (score > 30 && score <= 60) {
    bg_color = "bg-yellow-500";
    text_color = "text-yellow-500";
  }
  else {
    bg_color = "bg-green-600";
    text_color = "text-green-600";
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#141414] border-[#262626] text-white sm:max-w-175 max-h-[65vh] overflow-y-auto rounded-3xl no-scrollbar">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-xl text-white mb-3">
                {project.title}
              </DialogTitle>
              <StatusBadge
                status={project.verificationStatus ?? "unverified"}
              />
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          <div>
            <h3 className="text-sm text-[#a1a1a1] mb-2">Description</h3>
            <p className="text-[#e5e5e5] leading-relaxed">
              {project.description}
            </p>
          </div>

          <Separator className="bg-[#262626]" />

          <div>
            <h3 className="text-sm text-[#a1a1a1] mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="bg-[#1f1f1f] text-[#e5e5e5] border-[#262626] hover:bg-[#1f1f1f]"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="bg-[#262626]" />
          <div>
            <div>
              <p>Github</p>
            </div>
          </div>

          {
            project.verificationScore && (
              <>

                <Separator className="bg-[#262626]" />
                <div className="flex flex-col gap-2">
                  Verification Score
                  <div className="flex items-center gap-4 w-full">
                    <div className="text-neutral-400 flex items-center gap-1.5">
                      <p className={cn(text_color, "text-2xl font-bold")}>{score}</p>
                      <p>/</p>
                      <p>100</p>
                    </div>
                    <div className=" w-full">
                      <Progress value={score} className={bg_color} />
                    </div>
                  </div>
                </div>
              </>
            )
          }

          {project.feedback && (
            <>
              <Separator className="bg-[#262626]" />
              <div>
                <h3 className="text-sm text-[#a1a1a1] mb-2">Aria Feedback</h3>
                <p className="text-[#e5e5e5]">{project.feedback}</p>
              </div>
            </>
          )}

          {project.ariaRecommendations && project.ariaRecommendations.length > 0 && (
            <>
              <Separator className="bg-[#262626]" />
              <div className="bg-[#a855f7]/5 border border-[#a855f7]/20 rounded-lg p-4">
                <h3 className="text-sm text-[#a1a1a1] mb-2">Recommendations</h3>
                <ul className="list-disc ml-5 text-[#e5e5e5]">
                  {project.ariaRecommendations.map((rec, i) => (
                    <li key={i}>{rec}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="flex justify-end items-center pt-4">
          <div className="flex gap-2">
            {project.verificationStatus === "unverified" && (
              <Button variant="startVerification" onClick={onStartVerification}>Start Verification</Button>
            )}
            {project.verificationStatus === "rejected" && (
              <Button onClick={onStartVerification} variant="startVerification">
                Re-verify
              </Button>
            )}
            <Button variant="default" onClick={onEdit}>
              <PencilIcon />
              Edit
            </Button>
            <Button variant="destructive" onClick={onDelete}>
              <TrashIcon />
              Delete
            </Button>
          </div>


        </div>
      </DialogContent>
    </Dialog>
  );
}
