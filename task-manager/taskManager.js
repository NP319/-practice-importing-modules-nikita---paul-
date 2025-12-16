function addTask(tasks, task) {
    tasks.push(task);
}

function listTasks(tasks) {
    console.log(tasks);
}

module.exports = {
    addTask,
    listTasks
};
