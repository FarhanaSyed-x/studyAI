function TaskCard({ task }) {
    return (
        <div
            style={{
                width: "450px",
                margin: "15px auto",
                padding: "15px",
                border: "1px solid #444",
                borderRadius: "10px",
                textAlign: "left"
            }}
        >
            <h2
                style={{
                    marginBottom: "15px"
                }}
            >
                {task.title}
            </h2>

            <p>
                <strong>Subject:</strong>{" "}
                {task.subject}
            </p>

            <p>
                <strong>Priority:</strong>{" "}
                {task.priority}
            </p>

            <p>
                <strong>Status:</strong>{" "}
                {task.status}
            </p>
        </div>
    );
}

export default TaskCard;