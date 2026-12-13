import { apiClient } from "./api.js";

const getTasks = () => {
    return apiClient("/tasks");
};

const createTask = (data) => {
    return apiClient("/tasks", {
        method: "POST",
        body: JSON.stringify(data)
    });
};

const updateTask = (id, data) => {
    return apiClient(`/tasks/${id}`, {
        method: "PUT",
        body: JSON.stringify(data)
    });
};

const deleteTask = (id) => {
    return apiClient(`/tasks/${id}`, {
        method: "DELETE"
    });
};

export {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};