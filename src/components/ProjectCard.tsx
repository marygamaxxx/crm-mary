"use client";

import { useState } from "react";

interface Task {
  id: string;
  label: string;
  completed: boolean;
}

interface StatusItem {
  label: string;
  completed: boolean;
}

interface ProjectCardProps {
  projectName: string;
  statuses: StatusItem[];
  tasks: Task[];
  onTaskToggle?: (taskId: string) => void;
}

export default function ProjectCard({
  projectName,
  statuses,
  tasks,
  onTaskToggle,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="card">
      {/* Project Name Header */}
      <div className="card-header">
        <span className="card-arrow">&gt;</span>
        <span className="card-title">{projectName}</span>
        <span className="card-arrow">&lt;</span>
      </div>

      {/* Status Rows */}
      <div className="status-section">
        {statuses.map((status, index) => (
          <div key={index} className="status-row">
            <span className="status-label">{status.label}</span>
            <span className={`status-check ${status.completed ? "completed" : ""}`}>
              {status.completed ? "✓" : ""}
            </span>
          </div>
        ))}
      </div>

      {/* Tasks Section */}
      <div className="tasks-section">
        <div className="tasks-header">TASKS</div>
        <div className="tasks-list">
          {tasks.map((task) => (
            <label key={task.id} className="task-item">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onTaskToggle?.(task.id)}
                className="task-checkbox"
              />
              <span className={`task-label ${task.completed ? "completed" : ""}`}>
                {task.label}
              </span>
            </label>
          ))}
          {/* Empty task slots to match mockup */}
          {Array.from({ length: Math.max(0, 5 - tasks.length) }).map((_, i) => (
            <div key={`empty-${i}`} className="task-item empty">
              <div className="task-checkbox-placeholder" />
              <span className="task-label"></span>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Footer */}
      <button
        className="timeline-footer"
        onClick={() => setExpanded(!expanded)}
      >
        <span>TIMELINE</span>
        <span className="timeline-arrow">&gt;</span>
      </button>
    </div>
  );
}
