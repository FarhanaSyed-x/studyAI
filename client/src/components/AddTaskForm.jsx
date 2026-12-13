function AddTaskForm({ onAddTask }) {
    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(
            event.target
        );

        const task = {
            id: Date.now(),
            title: formData.get("title"),
            subject: formData.get("subject"),
            priority: formData.get("priority"),
            status: "Pending"
        };

        onAddTask(task);

        event.target.reset();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="title"
                placeholder="Task Title"
                required
            />

            <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
            />

            <select name="priority">
                <option value="Low">
                    Low
                </option>

                <option value="Medium">
                    Medium
                </option>

                <option value="High">
                    High
                </option>
            </select>

            <button type="submit">
                Add Task
            </button>
        </form>
    );
}

export default AddTaskForm;