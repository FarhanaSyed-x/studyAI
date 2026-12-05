const service = require("./taskService");

const runTests = async () => {
    try {

        console.log("=== TEST 1: getTaskById ===");

        const task = await service.getTaskById(1);

        console.log(task);


        console.log("\n=== TEST 2: Error Handling ===");

        try {
            await service.getTaskById(999);
        }
        catch (error) {
            console.log(error.message);
        }


        console.log("\n=== TEST 3: createTask ===");

        const newTask = await service.createTask({
            id: 4,
            title: "Learn Async",
            subject: "JavaScript",
            status: "pending",
            priority: "high"
        });

        console.log(newTask);


        console.log("\n=== TEST 4: getDashboardData ===");

        const dashboard =
            await service.getDashboardData(1);

        console.log(
            JSON.stringify(dashboard, null, 2)
        );


        console.log("\n=== TEST 5: fetchWithTimeout ===");

        try {
            const result =
                await service.fetchWithTimeout(
                    service.getTaskById(1),
                    100
                );

            console.log(result);
        }
        catch (error) {
            console.log(error.message);
        }

    }
    catch (error) {
        console.log(error.message);
    }
};

runTests();