function StatsBar({
    tasks
}) {

    const total =
        tasks.length;

    const completed =
        tasks.filter(
            (task) =>
                task.status ===
                "Completed"
        ).length;

    const pending =
        tasks.filter(
            (task) =>
                task.status ===
                "Pending"
        ).length;

    return (
        <div
            style={{
                display: "flex",
                gap: "20px",
                marginBottom: "20px"
            }}
        >
            <p>
                Total:
                {" "}
                {total}
            </p>

            <p>
                Completed:
                {" "}
                {completed}
            </p>

            <p>
                Pending:
                {" "}
                {pending}
            </p>
        </div>
    );
}

export default StatsBar;