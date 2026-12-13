function FilterTabs({
    activeFilter,
    setActiveFilter
}) {
    const filters = [
        "All",
        "Pending",
        "In Progress",
        "Completed"
    ];

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                gap: "10px",
                margin: "20px 0"
            }}
        >
            {filters.map((filter) => (
                <button
                    key={filter}
                    onClick={() =>
                        setActiveFilter(filter)
                    }
                    style={{
                        padding: "10px",
                        fontWeight:
                            activeFilter === filter
                                ? "bold"
                                : "normal"
                    }}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
}

export default FilterTabs;
