export const login = (
    email,
    password
) => {

    return Promise.resolve({
        id: 1,
        name: "Farhana",
        email
    });
};

export const logout = () => {
    return Promise.resolve();
};