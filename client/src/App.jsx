import { useState } from "react";

import Header from "./components/Header";
import TaskList from "./components/TaskList";
import AddTaskForm from "./components/AddTaskForm";

function App() {

    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: "Learn React",
            subject: "Frontend",
            priority: "High",
            status: "Pending"
        }
    ]);

    const addTask = (newTask) => {
        setTasks([
            ...tasks,
            newTask
        ]);
    };

    return (
        <div>
            <Header />

            <AddTaskForm
                onAddTask={addTask}
            />

            <TaskList
                tasks={tasks}
            />
        </div>
    );
}

export default App;
