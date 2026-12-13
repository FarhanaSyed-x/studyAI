function Header() {
    return (
        <header
            style={{
                textAlign: "center",
                marginBottom: "30px",
                padding: "20px"
            }}
        >
            <h1
                style={{
                    marginBottom: "10px"
                }}
            >
                StudyAI
            </h1>

            <nav>
                <a
                    href="#"
                    style={{
                        fontSize: "20px"
                    }}
                >
                    Dashboard
                </a>
            </nav>
        </header>
    );
}

export default Header;