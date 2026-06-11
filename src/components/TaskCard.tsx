"use client";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task } from "./KanbanBoard";

const PRIORITY_COLORS = { low: "bg-green-500", medium: "bg-yellow-500", high: "bg-red-500" };

export default function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}
      className="bg-gray-700 rounded-lg p-3 cursor-grab active:cursor-grabbing shadow hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <span className={`text-xs px-2 py-0.5 rounded-full text-white ${PRIORITY_COLORS[task.priority]}`}>{task.priority}</span>
      </div>
      <h3 className="text-white text-sm font-medium mb-1">{task.title}</h3>
      <p className="text-gray-400 text-xs">{task.description}</p>
      {task.assignee && <div className="mt-2 flex items-center gap-1"><div className="w-5 h-5 bg-blue-500 rounded-full text-xs flex items-center justify-center text-white">{task.assignee[0]}</div><span className="text-gray-400 text-xs">{task.assignee}</span></div>}
    </div>
  );
}
