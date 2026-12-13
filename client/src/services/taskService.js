const mockTasks = [
    {
        id: 1,
        title: "Learn React",
        subject: "Frontend",
        priority: "High",
        status: "Pending"
    },
    {
        id: 2,
        title: "Learn Node",
        subject: "Backend",
        priority: "Medium",
        status: "Completed"
    }
];

export const getTasks = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockTasks);
        }, 1000);
    });
};

export const getTaskById = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const task = mockTasks.find(
                (task) =>
                    task.id === Number(id)
            );

            task
                ? resolve(task)
                : reject(
                      new Error(
                          "Task not found"
                      )
                  );
        }, 500);
    });
};