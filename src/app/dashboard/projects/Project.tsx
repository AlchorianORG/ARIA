"use client";

import { useState, useEffect } from "react";
import { Project, VerificationStatus } from "./types";
import { ProjectGrid } from "./ProjectGrid";
import { AddProjectDialog } from "./AddProjectDialog";
import { ProjectDetailsDialog } from "./ProjectDetailsDialog";
import { VerificationDialog } from "./VerificationDialog";
import { EditProjectDialog } from "./EditProjectDialog";
import { DeleteProjectDialog } from "./DeleteProjectDialog";
import { Button } from "@/components/ui/button";
import { getCurrentUser, updateProjects } from "@/lib/api/Users";
import { toast } from "sonner";

export default function Projects() {
    const [selected, setSelected] = useState<Project | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const [editingProjects, setEditingProjects] = useState<Project | null>(null);
    const [addOpen, setAddOpen] = useState(false);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [verifyOpen, setVerifyOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch user projects
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const user = await getCurrentUser();
                setUserId(user.id);
                setProjects(user.projects ?? []);
            } catch (err) {
                console.error(err);
                toast.error("Failed to fetch projects");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Add or edit project
    const handleSave = async (pro: Project) => {
        if (!userId) return;

        const previousProjects = projects;

        const updatedProjects: Project[] = editingProjects
            ? projects.map((p) => (p.id === pro.id ? pro : p))
            : [{ ...pro, verificationStatus: "unverified" as VerificationStatus }, ...projects];

        setProjects(updatedProjects);
        setEditingProjects(null);
        setEditOpen(false);
        setAddOpen(false);

        try {
            await updateProjects(userId, updatedProjects);
            toast.success(editingProjects ? "Project updated" : "Project added");
        } catch (err) {
            console.error(err);
            toast.error("Failed to save projects");
            setProjects(previousProjects); // rollback
        }
    };

    // Delete project
    const handleDelete = async () => {
        if (!userId || !selected) return;

        const previousProjects = projects;
        const updatedProjects = projects.filter((p) => p.id !== selected.id);

        setProjects(updatedProjects);
        setDeleteOpen(false);
        setSelected(null);

        try {
            await updateProjects(userId, updatedProjects);
            toast.success("Project deleted");
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete project");
            setProjects(previousProjects); // rollback
        }
    };

    // Start verification → sets status to "answering"
    const handleStartVerification = () => {
        if (!selected) return;

        const updatedProjects = projects.map((p) =>
            p.id === selected.id
                ? { ...p, verificationStatus: "answering" as VerificationStatus }
                : p
        );
        setProjects(updatedProjects);
        setVerifyOpen(true);
        setDetailsOpen(false);
    };

    // Submit verification answers → sets status to "submitted"
    const handleSubmitVerification = async (answers: string[]) => {
        if (!selected || !userId) return;

        // Mock result: randomly verified or rejected
        const verified = Math.random() > 0.3;

        const updatedProjects = projects.map(p =>
            p.id === selected.id
                ? {
                    ...p,
                    verificationStatus: (verified ? "verified" : "rejected") as VerificationStatus,
                    feedback: verified
                        ? "Your project demonstrates excellent skills and understanding."
                        : "Some answers were incorrect or incomplete.",
                    ariaRecommendations: verified
                        ? ["Keep up the good work!", "Consider documenting the code more thoroughly."]
                        : ["Review the core concepts.", "Try redoing the tasks with focus on role-related challenges."],
                }
                : p
        );

        setProjects(updatedProjects);
        setVerifyOpen(false);

        try {
            await updateProjects(userId, updatedProjects);
            toast.success(verified ? "Project verified!" : "Project rejected. Please review feedback.");
        } catch {
            toast.error("Failed to update verification status");
        }
    };





    // Mock questions generator
    const generateMockQuestions = (project: Project) => {
        return [
            `Explain why you used ${project.technologies[0]} in this project?`,
            `What was your main challenge in ${project.title}?`,
            `How does this project demonstrate your role as ${project.role}?`
        ];
    };

    const startMockVerification = (project: Project) => {
        if (!project.id) return;

        // Step 1: set generating
        setProjects(prev =>
            prev.map(p =>
                p.id === project.id ? { ...p, verificationStatus: "generating" } : p
            )
        );

        // Step 2: after 2s, move to answering
        setTimeout(() => {
            setProjects(prev =>
                prev.map(p =>
                    p.id === project.id
                        ? { ...p, verificationStatus: "answering", verificationAttemptId: crypto.randomUUID() }
                        : p
                )
            );
            setSelected(project); // open VerificationDialog
            setVerifyOpen(true);
        }, 2000);
    };


    return (
        <>
            <div className="flex justify-between mb-4">
                <h2 className="text-xl">Projects</h2>
                <Button variant={"default"} onClick={() => setAddOpen(true)}>Add Project</Button>
            </div>

            {loading ? (
                <div className="text-white">Loading...</div>
            ) : projects.length === 0 ? (
                <div className="text-neutral-400">No projects added yet.</div>
            ) : (
                <ProjectGrid
                    projects={projects}
                    onSelect={(p) => {
                        setSelected(p);
                        setDetailsOpen(true);
                    }}
                />
            )}

            {/* Add Project */}
            <AddProjectDialog
                open={addOpen}
                onClose={() => setAddOpen(false)}
                onAdd={handleSave}
            />

            {/* Project Details */}
            <ProjectDetailsDialog
                open={detailsOpen}
                project={selected}
                onClose={() => setDetailsOpen(false)}
                onEdit={() => {
                    if (!selected) return;
                    setEditingProjects(selected);
                    setDetailsOpen(false);
                    setEditOpen(true);
                }}
                onDelete={() => {
                    setDetailsOpen(false);
                    setDeleteOpen(true);
                }}
                onStartVerification={() => {
                    if (!selected) return;
                    setDetailsOpen(false);
                    startMockVerification(selected); // use our mock verification
                }}
            // onStartVerification={handleStartVerification}
            />

            {/* Verification Dialog */}
            {/* <VerificationDialog
                open={verifyOpen}
                onClose={() => setVerifyOpen(false)}
                onSubmit={handleSubmitVerification}
            /> */}
            <VerificationDialog
                open={verifyOpen}
                questions={selected ? generateMockQuestions(selected) : []}
                onClose={() => setVerifyOpen(false)}
                onSubmit={handleSubmitVerification}
            />

            {/* Edit Project */}
            <EditProjectDialog
                open={editOpen}
                project={editingProjects}
                onClose={() => setEditOpen(false)}
                onSave={handleSave}
            />

            {/* Delete Project */}
            <DeleteProjectDialog
                open={deleteOpen}
                onClose={() => setDeleteOpen(false)}
                onConfirm={handleDelete}
            />
        </>
    );
}
