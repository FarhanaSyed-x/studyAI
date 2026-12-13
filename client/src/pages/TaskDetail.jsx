import {
    useParams
} from "react-router-dom";

import {
    getTaskById
} from "../services/taskService";

import useFetch
from "../hooks/useFetch";

import LoadingSpinner
from "../components/LoadingSpinner";

import ErrorMessage
from "../components/ErrorMessage";

function TaskDetail() {

    const { id } =
        useParams();

    const {
        data: task,
        loading,
        error
    } = useFetch(() =>
        getTaskById(id)
    );

    if (loading) {
        return (
            <LoadingSpinner />
        );
    }

    if (error) {
        return (
            <ErrorMessage
                message={error}
            />
        );
    }

    return (
        <div>
            <h1>
                {task.title}
            </h1>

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

export default TaskDetail;