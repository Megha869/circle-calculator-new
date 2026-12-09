// todo app with add, remove, and list functionality
const todos = [];   

function addTodo(todo) {
    todos.push(todo);
}

function removeTodo(index) {
    if (index >= 0 && index < todos.length) {
        todos.splice(index, 1);
    }
}

function listTodos() {
    todos.forEach((todo, index) => {
        console.log(`${index + 1}. ${todo}`);
    });
}




