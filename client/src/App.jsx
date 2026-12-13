import { useState, useEffect } from "react";

import Header from "./components/Header";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import FilterTabs from "./components/FilterTabs";

function App() {

    const [tasks, setTasks] = useState(() => {
        const savedTasks =
            localStorage.getItem("tasks");

        return savedTasks
            ? JSON.parse(savedTasks)
            : [
                  {
                      id: 1,
                      title: "Learn React",
                      subject: "Frontend",
                      priority: "High",
                      status: "Pending"
                  }
              ];
    });

    const [searchTerm, setSearchTerm] =
        useState("");

    const [
        debouncedSearchTerm,
        setDebouncedSearchTerm
    ] = useState("");

    const [
        activeFilter,
        setActiveFilter
    ] = useState("All");

    useEffect(() => {
        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );
    }, [tasks]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(
                searchTerm
            );
        }, 500);

        return () => clearTimeout(timer);

    }, [searchTerm]);

    const addTask = (newTask) => {
        setTasks((prevTasks) => [
            ...prevTasks,
            newTask
        ]);
    };

    const filteredTasks =
        tasks
            .filter((task) =>
                task.title
                    .toLowerCase()
                    .includes(
                        debouncedSearchTerm
                            .toLowerCase()
                    )
            )
            .filter((task) => {
                if (
                    activeFilter === "All"
                ) {
                    return true;
                }

                return (
                    task.status ===
                    activeFilter
                );
            });

    return (
        <div>
            <Header />

            <AddTaskForm
                onAddTask={addTask}
            />

            <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={
                    setSearchTerm
                }
            />

            <FilterTabs
                activeFilter={
                    activeFilter
                }
                setActiveFilter={
                    setActiveFilter
                }
            />

            <TaskList
                tasks={filteredTasks}
            />
        </div>
    );
}

export default App;