const BASE = '/task';

export const TASK_ENDPOINTS = {
    BASE: BASE,
    GET_TASKS: `${BASE}/get-all/`,
    CREATE_TASK: `${BASE}/create-task/`,
    UPDATE_TASKS: `${BASE}/task/:id/`,
    DELETE_TASK: `${BASE}/task/:id/`,
}