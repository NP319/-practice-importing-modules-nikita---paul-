const { addTask, listTasks } = require('./taskManager');
const { saveTasks, loadTasks } = require('./fileHandler');

const file = 'tasks.json';

let tasks = loadTasks(file) || [];
tasks.length = 0; // reset tasks


addTask(tasks, 'Study require()');
listTasks(tasks);
saveTasks(file, tasks);
