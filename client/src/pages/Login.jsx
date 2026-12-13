import { useState } from "react";

import {
    useAuth
} from "../context/AuthContext";

import {
    useNavigate
} from "react-router-dom";

function Login() {

    const [name, setName] =
        useState("");

    const { login } =
        useAuth();

    const navigate =
        useNavigate();

    const handleSubmit = (
        event
    ) => {

        event.preventDefault();

        login({
            name
        });

        navigate(
            "/dashboard"
        );
    };

    return (
        <div>
            <h1>Login</h1>

            <form
                onSubmit={
                    handleSubmit
                }
            >

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) =>
                        setName(
                            e.target.value
                        )
                    }
                />

                <br /><br />

                <button
                    type="submit"
                >
                    Login
                </button>

            </form>
        </div>
    );
}

export default Login;