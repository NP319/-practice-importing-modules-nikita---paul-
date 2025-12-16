const fs = require('fs');

function saveTasks(file, tasks) {
    fs.writeFileSync(file, JSON.stringify(tasks));
}

function loadTasks(file) {
    if (fs.existsSync(file)) {
        return JSON.parse(fs.readFileSync(file, 'utf-8'));
    }
    return [];
}

module.exports = {
    saveTasks,
    loadTasks
};
