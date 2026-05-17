interface TodoItem {
    id: number;
    task: string;
    completed: boolean;
    dueDate?: Date;
}

class TodoList {
    private todos: TodoItem[] = [];
    private nextId: number = 1;

    addTodo(task: string, dueDate?: Date): void {
        if (!task.trim()) {
            throw new Error("Task cannot be empty");
        }

        const newTodo: TodoItem = {
            id: this.nextId++,
            task: task,
            completed: false,
            dueDate: dueDate
        };

        this.todos.push(newTodo);
    }

    completeTodo(id: number): void {
        const todo = this.todos.find(todo => todo.id === id);

        if (!todo) {
            throw new Error(`Todo with ID ${id} not found.`);
        }

        todo.completed = true;
    }

    removeTodo(id: number): void {
        this.todos = this.todos.filter(todo => todo.id !== id);
    }

    listTodos(): TodoItem[] {
        return this.todos;
    }

    filterTodos(completed: boolean): TodoItem[] {
        return this.todos.filter(todo => todo.completed === completed);
    }

    updateTaskDescription(id: number, newTask: string): void {
        if (!newTask.trim()) {
            throw new Error("New task description cannot be empty");
        }

        const todo = this.todos.find(todo => todo.id === id);

        if (!todo) {
            throw new Error(`Todo with ID ${id} not found.`);
        }

        todo.task = newTask;
    }

    clearCompleted(): void {
        this.todos = this.todos.filter(todo => !todo.completed);
    }
}


//Code Implementation

console.log("--- THE CODE IS RUNNING! ---");

    const myTodoList = new TodoList();

    myTodoList.addTodo("Buy Food and eat", new Date("2026-06-01"));
    myTodoList.addTodo("Watch videos", new Date("2026-06-01"));
    myTodoList.addTodo("Take a stroll in the evening", new Date("2026-05-20"));

    console.log("Initial List:", myTodoList.listTodos());

    myTodoList.completeTodo(1);

    console.log("\nActive Todos:", myTodoList.filterTodos(false));

    myTodoList.updateTaskDescription(2, "Watch the teachable videos");

    myTodoList.clearCompleted();

    console.log(
        "\nList after clearing completed tasks:",
        myTodoList.listTodos()
    );