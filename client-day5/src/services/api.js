const apiClient = async (url, options = {}) => {
    try {
        const token = localStorage.getItem("token");

        const response = await fetch(url, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: token
                    ? `Bearer ${token}`
                    : "",
                ...options.headers
            }
        });

        if (!response.ok) {
            throw new Error("Request failed");
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
};

export { apiClient };