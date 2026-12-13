function SearchBar({
    searchTerm,
    setSearchTerm
}) {
    return (
        <div
            style={{
                width: "400px",
                margin: "20px auto"
            }}
        >
            <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) =>
                    setSearchTerm(
                        e.target.value
                    )
                }
                style={{
                    width: "100%",
                    padding: "10px"
                }}
            />
        </div>
    );
}

export default SearchBar;