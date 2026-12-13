import {
    getTasks
} from "../services/taskService";

import useFetch
from "../hooks/useFetch";

import LoadingSpinner
from "../components/LoadingSpinner";

import ErrorMessage
from "../components/ErrorMessage";

import EmptyState
from "../components/EmptyState";

import StatsBar
from "../components/StatsBar";

import TaskList
from "../components/TaskList";

function Dashboard() {

    const {
        data: tasks,
        loading,
        error
    } = useFetch(
        getTasks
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

    if (!tasks.length) {
        return (
            <EmptyState />
        );
    }

    return (
        <div
            style={{
                padding: "20px"
            }}
        >
            <h1>
                Dashboard
            </h1>

            <StatsBar
                tasks={tasks}
            />

            <TaskList
                tasks={tasks}
            />
        </div>
    );
}

export default Dashboard;