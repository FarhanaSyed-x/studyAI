const db = require("../data/database");
const delay = (ms) =>{
    return new Promise (resolve => setTimeout(resolve,ms));
}

const getTaskById = async (id) => {
    try {
        await delay(300);

        const task = db.getTask(id);

        if (!task) {
            throw new Error("Task not found");
        }

        return task;

    } catch (error) {
        throw error;
    }
};

const createTask = async (taskData) =>{
    try {
        if(!taskData.title){
        throw new Error("Task title is required");
        }
        if(!taskData.subject){
            throw new Error("Task subject is required");
        }
        await delay(300);
        const task = db.addTask(taskData);
        return task;
    }catch (error){
        throw error;
    }
}

const getDashboardData = async (studentId) => {
    const studentPromise = (async () => {
        await delay(300);

        return {
            id: studentId,
            name: "John Doe"
        };
    })();

    const tasksPromise = (async () => {
        await delay(300);

        return db.getAllTasks();
    })();

    const statsPromise = (async () => {
        await delay(300);

        return {
            totalTasks: db.getAllTasks().length
        };
    })();

    const [student, tasks, stats] =
        await Promise.all([
            studentPromise,
            tasksPromise,
            statsPromise
        ]);

    return {
        student,
        tasks,
        stats
    };
}

const fetchWithTimeout = (promise, ms) => {
    const timeout = new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error("Operation timed out"));
        }, ms);
    });

    return Promise.race([
        promise,
        timeout
    ]);
};

module.exports = {
    getTaskById,
    createTask,
    getDashboardData,
    fetchWithTimeout
};