const sampleData = require("./sampleData");

const createDatabase = (initialData) => {
    Object.freeze(initialData);
    let tasks = [...initialData.tasks];

    //adding a new task
    const addTask = (task) => {
        tasks = [...tasks, task];
        return task;
    };

    //finding task by id
    const getTask = (id) => {
        return tasks.find(task => task.id === id);
    };

    //updating a task by id
    const updateTask = (id, updates) => {
        let updatedTask;

        tasks = tasks.map((task) => {
            if (task.id === id) {
                updatedTask = {
                    ...task,
                    ...updates
                };

                return updatedTask;
            }

            return task;
        });

        return updatedTask;
    };

    //deleting a particular task
    const deleteTask = (id) => {
        tasks = tasks.filter(task => task.id!==id);
        return tasks;
    };

    //getting all tasks with optional filters
    const getAllTasks = (filters={}) => {
        const {status, priority, sortBy, limit} = filters;
        let result = [...tasks];

        //applying filters if provided
        if(status) {
            result = result.filter(task => task.status === status);
        }

        if(priority) {
            result = result.filter(task => task.priority === priority);
        }

        if (sortBy) {
            result.sort((a, b) => {
                if (a[sortBy] < b[sortBy]) return -1;
                if (a[sortBy] > b[sortBy]) return 1;
                return 0;
            });
        }
        if (limit) {
            result = result.slice(0, limit);
        }
        return result;
    }
    //returning the database methods   
    return {
        addTask,
        getTask,
        updateTask,
        deleteTask,
        getAllTasks
    };
};
const database = createDatabase(sampleData);

module.exports = database;