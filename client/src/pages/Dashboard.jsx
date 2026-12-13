import { useState } from "react";

import { useTasks }
from "../context/TaskContext";

import AddTaskForm
from "../components/AddTaskForm";

import SearchBar
from "../components/SearchBar";

import FilterTabs
from "../components/FilterTabs";

import TaskList
from "../components/TaskList";

function Dashboard() {

    const {
        tasks,
        addTask,
        filter,
        setFilter
    } = useTasks();

    const [searchTerm,
        setSearchTerm] =
        useState("");

    const filteredTasks =
        tasks
            .filter((task) =>
                task.title
                    .toLowerCase()
                    .includes(
                        searchTerm
                            .toLowerCase()
                    )
            )
            .filter((task) => {

                if (
                    filter ===
                    "All"
                ) {
                    return true;
                }

                return (
                    task.status ===
                    filter
                );
            });

    return (
        <div
            style={{
                padding: "20px"
            }}
        >
            <h1>
                Dashboard
            </h1>

            <AddTaskForm
                onAddTask={
                    addTask
                }
            />

            <SearchBar
                searchTerm={
                    searchTerm
                }
                setSearchTerm={
                    setSearchTerm
                }
            />

            <FilterTabs
                activeFilter={
                    filter
                }
                setActiveFilter={
                    setFilter
                }
            />

            <TaskList
                tasks={
                    filteredTasks
                }
            />
        </div>
    );
}

export default Dashboard;