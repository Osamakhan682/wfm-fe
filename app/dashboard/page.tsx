// app/dashboard/page.tsx
'use client';

import { useTasks } from '@hooks/useTasks';
import { useSocket } from '@hooks/useSocket';

export default function Dashboard() {
  useSocket();
  const { tasks } = useTasks();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Tasks</h1>

      {tasks.map((task) => (
        <div key={task.id} className="border p-4 mb-2 rounded">
          <h2>{task.title}</h2>
          <p>{task.status}</p>
        </div>
      ))}
    </div>
  );
}