import { useState } from "react";

function AddTaskForm({ onAddTask }) {
    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [priority, setPriority] = useState("Low");

    const [errors, setErrors] = useState({});

    const handleSubmit = (event) => {
        event.preventDefault();

        const newErrors = {};

        if (!title.trim()) {
            newErrors.title = "Title is required";
        }

        if (title.length > 50) {
            newErrors.title =
                "Title cannot exceed 50 characters";
        }

        if (!subject.trim()) {
            newErrors.subject =
                "Subject is required";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const task = {
            id: Date.now(),
            title,
            subject,
            priority,
            status: "Pending"
        };

        onAddTask(task);

        setTitle("");
        setSubject("");
        setPriority("Low");
        setErrors({});
    };

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                width: "400px",
                margin: "0 auto 30px",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
            }}
        >
            <div>
                <label>Task Title</label>

                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginTop: "5px"
                    }}
                />

                {errors.title && (
                    <p
                        style={{
                            color: "tomato",
                            margin: "5px 0 0"
                        }}
                    >
                        {errors.title}
                    </p>
                )}
            </div>

            <div>
                <label>Subject</label>

                <input
                    type="text"
                    placeholder="Enter subject"
                    value={subject}
                    onChange={(e) =>
                        setSubject(e.target.value)
                    }
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginTop: "5px"
                    }}
                />

                {errors.subject && (
                    <p
                        style={{
                            color: "tomato",
                            margin: "5px 0 0"
                        }}
                    >
                        {errors.subject}
                    </p>
                )}
            </div>

            <div>
                <label>Priority</label>

                <select
                    value={priority}
                    onChange={(e) =>
                        setPriority(e.target.value)
                    }
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginTop: "5px"
                    }}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>
            </div>

            <button
                type="submit"
                style={{
                    padding: "10px",
                    cursor: "pointer"
                }}
            >
                Add Task
            </button>
        </form>
    );
}

export default AddTaskForm;