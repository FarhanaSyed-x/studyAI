import {
    createContext,
    useContext,
    useState
} from "react";

import useLocalStorage
from "../hooks/useLocalStorage";

const TaskContext =
    createContext();

export function TaskProvider({
    children
}) {

    const [tasks, setTasks] =
        useLocalStorage(
            "tasks",
            []
        );

    const [filter, setFilter] =
        useState("All");

    const addTask = (task) => {
        setTasks((prevTasks) => [
            ...prevTasks,
            task
        ]);
    };

    const updateTask = (
        updatedTask
    ) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === updatedTask.id
                    ? updatedTask
                    : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks((prevTasks) =>
            prevTasks.filter(
                (task) =>
                    task.id !== id
            )
        );
    };

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                updateTask,
                deleteTask,
                filter,
                setFilter
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(
        TaskContext
    );
}