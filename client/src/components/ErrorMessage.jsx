function ErrorMessage({
    message
}) {
    return (
        <h2
            style={{
                color: "red"
            }}
        >
            {message}
        </h2>
    );
}

export default ErrorMessage;