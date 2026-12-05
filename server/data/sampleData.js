//created sample data of student
const student = {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    enrolledSubjects: ["javascript", "React", "Node.js"],
    created: "2026-01-01"
}

//created sample array of tasks
const tasks = [
    {
        id: 1,
        title: "Complete Javascript Assignment",
        subject: "Javascript",
        status: "completed",
        priority: "high",
        dueDate: "2026-01-15"
    },
    {
        id: 2,
        title: "Prepare for React Exam",
        subject: "React",
        status: "in progress",
        priority: "medium",
        dueDate: "2026-01-20"
    },
    {
        id: 3,
        title: "Study for Node.js Quiz",
        subject: "Node.js",
        status: "pending",
        priority: "low",
        dueDate: "2026-01-25"
    }

]

// Function to filter tasks based on a given status
function getTasksByStatus(tasks, status) {
    return tasks.filter(task => task.status === status);
}

// Function to get a summary of a student's task status
function getStudentSummary(student, tasks) {
    const completedTasks = getTasksByStatus(tasks, "completed");
    const inProgressTasks = getTasksByStatus(tasks, "in progress");
    const pendingTasks = getTasksByStatus(tasks, "pending");

    return `student : ${student.name} (${student.email})\n
    Enrolled Subjects: ${student.enrolledSubjects.join(", ")}\n
    Total Tasks: ${tasks.length}\n
    Completed: ${completedTasks.length}\n
    In Progress: ${inProgressTasks.length}\n
    Pending: ${pendingTasks.length}`;
}

//Bonus Challenge: Function to get overdue tasks
function getOverdueTasks(tasks) {
    const currentDate = new Date();
    return tasks.filter(task => new Date(task.dueDate) < currentDate && task.status !== "completed");
}

//printing the student summary and overdue tasks
// console.log(getStudentSummary(student, tasks));
// console.log(getOverdueTasks(tasks));

module.exports = {
    student,
    tasks
};