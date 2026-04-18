import task from "@repositories/task";
import { useQuery } from '@tanstack/react-query'
import { TASK_ENDPOINTS } from "@utils/api/task-endpoints";

const getTasksFn = async () => {
    return await task.getTasks(TASK_ENDPOINTS.GET_TASKS);
}

export const useGetTasks = () => {
    return useQuery({
        queryKey: [TASK_ENDPOINTS.GET_TASKS],
        queryFn: getTasksFn
    });
}