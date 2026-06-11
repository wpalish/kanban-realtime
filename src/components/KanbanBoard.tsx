"use client";
import { useState, useEffect } from "react";
import { DndContext, DragEndEvent, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { io, Socket } from "socket.io-client";
import TaskCard from "./TaskCard";

export type Priority = "low" | "medium" | "high";
export interface Task { id: string; title: string; description: string; priority: Priority; assignee?: string; columnId: string; }
export interface Column { id: string; title: string; tasks: Task[]; }

const INITIAL_COLUMNS: Column[] = [
  { id: "todo", title: "📋 To Do", tasks: [{ id: "1", title: "Design system architecture", description: "Plan microservices layout", priority: "high", columnId: "todo" }] },
  { id: "in-progress", title: "🔄 In Progress", tasks: [{ id: "2", title: "Implement WebSocket server", description: "Socket.io real-time sync", priority: "high", columnId: "in-progress" }] },
  { id: "review", title: "👀 Review", tasks: [{ id: "3", title: "Write unit tests", description: "Jest + React Testing Library", priority: "medium", columnId: "review" }] },
  { id: "done", title: "✅ Done", tasks: [{ id: "4", title: "Setup CI/CD pipeline", description: "GitHub Actions workflow", priority: "low", columnId: "done" }] },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const s = io("/", { transports: ["websocket"] });
    s.on("task:moved", ({ taskId, fromCol, toCol }: { taskId: string; fromCol: string; toCol: string }) => {
      setColumns(prev => {
        const next = prev.map(c => ({ ...c, tasks: [...c.tasks] }));
        const from = next.find(c => c.id === fromCol);
        const to = next.find(c => c.id === toCol);
        if (!from || !to) return prev;
        const idx = from.tasks.findIndex(t => t.id === taskId);
        if (idx === -1) return prev;
        const [task] = from.tasks.splice(idx, 1);
        task.columnId = toCol;
        to.tasks.push(task);
        return next;
      });
    });
    setSocket(s);
    return () => { s.disconnect(); };
  }, []);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const taskId = active.id as string;
    const toColId = over.id as string;
    const fromCol = columns.find(c => c.tasks.some(t => t.id === taskId));
    if (!fromCol || fromCol.id === toColId) return;
    setColumns(prev => {
      const next = prev.map(c => ({ ...c, tasks: [...c.tasks] }));
      const from = next.find(c => c.id === fromCol.id)!;
      const to = next.find(c => c.id === toColId)!;
      const idx = from.tasks.findIndex(t => t.id === taskId);
      const [task] = from.tasks.splice(idx, 1);
      task.columnId = toColId;
      to.tasks.push(task);
      return next;
    });
    socket?.emit("task:moved", { taskId, fromCol: fromCol.id, toCol: toColId });
  }

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex gap-4 p-6 min-h-screen bg-gray-900 overflow-x-auto">
        {columns.map(col => (
          <div key={col.id} className="bg-gray-800 rounded-xl p-4 w-72 shrink-0">
            <h2 className="text-white font-semibold mb-4 flex justify-between">
              {col.title} <span className="bg-gray-600 text-xs px-2 py-1 rounded-full">{col.tasks.length}</span>
            </h2>
            <SortableContext items={col.tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-3 min-h-8" id={col.id}>
                {col.tasks.map(task => <TaskCard key={task.id} task={task} />)}
              </div>
            </SortableContext>
          </div>
        ))}
      </div>
    </DndContext>
  );
}
