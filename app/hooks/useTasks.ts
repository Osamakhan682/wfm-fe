import { useEffect, useState } from 'react';
import { socket } from '@lib/socket';
import { useGetTasks } from '../data/task/get-tasks-mutation';

export const useTasks = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const { data: taskResp, isLoading, isError } = useGetTasks();


  useEffect(() => {
    if (taskResp && !isLoading && !isError) {
      setTasks(taskResp.data);
    }
  }, [taskResp, isLoading, isError]);

  useEffect(() => {
    socket.on('task_created', (task) => {
      setTasks((prev) => [task, ...prev]);
    });

    socket.on('task_updated', (updated) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t))
      );
    });

    socket.on('task_deleted', ({ id }) => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    });

    return () => {
      socket.off('task_created');
      socket.off('task_updated');
      socket.off('task_deleted');
    };
  }, []);

  return { tasks, isLoading };
};