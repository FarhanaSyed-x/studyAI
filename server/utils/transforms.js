const db = require("../data/database");

const formatTaskResponse = (task) =>{
    const {id, title, subject, status, priority} = task;
    return {
        id,
        title,
        subject,
        status,
        priority
    };
};

const getTaskSubject = (task) => {
    return task?.subject; //returns the subject of the task if it exists, otherwise returns undefined

}


module.exports = {
    formatTaskResponse,
    getTaskSubject
};

