"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";

interface Task {
  id: string;
  label: string;
  completed: boolean;
}

interface Project {
  id: string;
  name: string;
  statuses: { label: string; completed: boolean }[];
  tasks: Task[];
}

const initialProjects: Project[] = [
  {
    id: "1",
    name: "WEBSITE REDESIGN",
    statuses: [
      { label: "INFO", completed: true },
      { label: "PROJECT", completed: true },
      { label: "WIP", completed: false },
    ],
    tasks: [
      { id: "1-1", label: "Call X Person", completed: false },
      { id: "1-2", label: "Email City Hall", completed: false },
    ],
  },
  {
    id: "2",
    name: "MOBILE APP",
    statuses: [
      { label: "INFO", completed: true },
      { label: "PROJECT", completed: false },
      { label: "WIP", completed: false },
    ],
    tasks: [
      { id: "2-1", label: "Design mockups", completed: true },
      { id: "2-2", label: "Review specs", completed: false },
      { id: "2-3", label: "Setup repo", completed: false },
    ],
  },
  {
    id: "3",
    name: "MARKETING CAMPAIGN",
    statuses: [
      { label: "INFO", completed: true },
      { label: "PROJECT", completed: true },
      { label: "WIP", completed: true },
    ],
    tasks: [
      { id: "3-1", label: "Create content", completed: true },
      { id: "3-2", label: "Schedule posts", completed: true },
      { id: "3-3", label: "Analytics review", completed: false },
    ],
  },
  {
    id: "4",
    name: "CLIENT PORTAL",
    statuses: [
      { label: "INFO", completed: false },
      { label: "PROJECT", completed: false },
      { label: "WIP", completed: false },
    ],
    tasks: [
      { id: "4-1", label: "Gather requirements", completed: false },
      { id: "4-2", label: "Draft proposal", completed: false },
    ],
  },
];

export default function Home() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  const handleTaskToggle = (projectId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((project) => {
        if (project.id === projectId) {
          return {
            ...project,
            tasks: project.tasks.map((task) =>
              task.id === taskId ? { ...task, completed: !task.completed } : task
            ),
          };
        }
        return project;
      })
    );
  };

  return (
    <main className="main-container">
      <header className="page-header">
        <h1>CRM MARY</h1>
        <p>Project Management Board</p>
      </header>

      <div className="kanban-board">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            projectName={project.name}
            statuses={project.statuses}
            tasks={project.tasks}
            onTaskToggle={(taskId) => handleTaskToggle(project.id, taskId)}
          />
        ))}
      </div>
    </main>
  );
}
