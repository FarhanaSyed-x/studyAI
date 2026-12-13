import React from "react";

function TaskCard({
    task
}) {

    return (
        <div
            style={{
                border:
                    "1px solid gray",
                padding: "15px",
                margin: "10px auto",
                width: "450px",
                borderRadius: "8px"
            }}
        >
            <h3>
                {task.title}
            </h3>

            <p>
                Subject:
                {" "}
                {task.subject}
            </p>

            <p>
                Priority:
                {" "}
                {task.priority}
            </p>

            <p>
                Status:
                {" "}
                {task.status}
            </p>
        </div>
    );
}

export default React.memo(
    TaskCard
);