// Filter tasks based on a given criteria
const filterTasks = (tasks, criteria) => {
    if (!Array.isArray(tasks)) {
        throw new Error("Tasks must be an array");
    }

    if (typeof criteria !== "function") {
        throw new Error("Criteria must be a function");
    }
    return tasks.filter(criteria);
};

//sort tasks based on a given key
const sortTasks = (tasks, key, order = "asc") => {

    if (!Array.isArray(tasks)) {
        throw new Error("Tasks must be an array");
    }

    const sortedTasks = [...tasks];
    sortedTasks.sort((a,b) =>{
        if(a[key] < b[key]) return order === "asc" ? -1 : 1;
        if(a[key] > b[key]) return order === "asc" ? 1 : -1;
        return 0;

    });
    return sortedTasks;
};

//creating taskid generator function
const createTaskIdGenerator = () => {
    let currentId = 0;
    return () => {
        currentId++;
        if(currentId<10) return `task-00${currentId}`;
        if(currentId<100) return `task-0${currentId}`;
        return `task-${currentId}`;
    };

};

//returning count of tasks by status and priority
const taskStats = (tasks) => {
    const stats = {
        byStatus: {},
        byPriority: {}
    };

    //iterating through tasks and counting by status and priority
    tasks.forEach((task) => {
        stats.byStatus[task.status] = (stats.byStatus[task.status] || 0) + 1;
        stats.byPriority[task.priority] = (stats.byPriority[task.priority] || 0) + 1;
    });

  return stats;
}

//returning a formatted string for console output

const formatTaskForDisplay = (task) => {
  return `Task ID: ${task.id}
Title: ${task.title}
Subject: ${task.subject}
Status: ${task.status}
Priority: ${task.priority}
Due Date: ${task.dueDate}`;
};

//exporting the functions
module.exports = {
  filterTasks,
  sortTasks,
  createTaskIdGenerator,
  taskStats,
  formatTaskForDisplay
};