function TaskCard({ task }) {
    return (
        <div>
            <h3>{task.title}</h3>

            <p>
                Subject: {task.subject}
            </p>

            <p>
                Priority: {task.priority}
            </p>

            <p>
                Status: {task.status}
            </p>
        </div>
    );
}

export default TaskCard;