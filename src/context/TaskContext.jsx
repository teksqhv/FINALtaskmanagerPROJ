import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        if (saved) {
            const parsed = JSON.parse(saved);
            return parsed.map(task => ({
                favorite: false,
                hidden: false,
                deadline: "",
                ...task
            }));
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    function addTask(title, priority, deadline) {
        const newTask = {
            id: Date.now(),
            title,
            priority,
            deadline: deadline || "",
            completed: false,
            favorite: false,
            hidden: false
        };
        setTasks([...tasks, newTask]);
    }

    function deleteTask(id) {
        setTasks(tasks.filter(task => task.id !== id));
    }

    function toggleTask(id) {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ));
    }

    function updateTask(id, newTitle) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, title: newTitle } : task
        ));
    }

    function toggleFavorite(id) {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, favorite: !task.favorite }
                : task
        ));
    }

    function toggleHidden(id) {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, hidden: !task.hidden }
                : task
        ));
    }

    function updateDeadline(id, newDeadline) {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, deadline: newDeadline } : task
        ));
    }

    return (
        <TaskContext.Provider
            value={{
                tasks,
                addTask,
                deleteTask,
                toggleTask,
                updateTask,
                toggleFavorite,
                toggleHidden,
                updateDeadline
            }}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    return useContext(TaskContext);
}