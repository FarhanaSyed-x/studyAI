import { useState } from "react";

function EditTaskForm({
    task,
    onUpdateTask
}) {
    const [title, setTitle] =
        useState(task.title);

    const [subject, setSubject] =
        useState(task.subject);

    const [priority, setPriority] =
        useState(task.priority);

    const handleSubmit = (event) => {
        event.preventDefault();

        const updatedTask = {
            ...task,
            title,
            subject,
            priority
        };

        onUpdateTask(updatedTask);
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                width: "400px",
                margin: "20px auto",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
            }}
        >
            <input
                type="text"
                value={title}
                onChange={(e) =>
                    setTitle(
                        e.target.value
                    )
                }
            />

            <input
                type="text"
                value={subject}
                onChange={(e) =>
                    setSubject(
                        e.target.value
                    )
                }
            />

            <select
                value={priority}
                onChange={(e) =>
                    setPriority(
                        e.target.value
                    )
                }
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

            <button type="submit">
                Update Task
            </button>
        </form>
    );
}

export default EditTaskForm;