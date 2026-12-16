
export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
    id: number;
    title: string;
    status: TaskStatus;
}

export function addTask(tasks: Task[], title: string): Task[] {
    const nextId = tasks.length === 0
        ? 1
        : Math.max(...tasks.map(task => task.id)) + 1;

    const newTask: Task = {
        id: nextId,
        title: title,
        status: "todo"
    };

    return [...tasks, newTask];
}

export function advanceTask(tasks: Task[], id: number): Task[] {
    return tasks.map(task => {
        if (task.id === id) {
            if (task.status === "todo") {
                return { ...task, status: "in-progress" };
            }

            if (task.status === "in-progress") {
                return { ...task, status: "done" };
            }
        }

        return task;
    });
}

export function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
    return tasks.filter(task => task.status === status);
}

export function deleteTask(tasks: Task[], id: number): Task[] {
    return tasks.filter(task => task.id !== id);
}
