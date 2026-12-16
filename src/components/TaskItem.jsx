import { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskItem({ task }) {
    const {
        deleteTask,
        toggleTask,
        updateTask,
        toggleFavorite,
        toggleHidden
    } = useTasks();

    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);

    const isOverdue =
        task.deadline &&
        !task.completed &&
        new Date(task.deadline) < new Date(new Date().toDateString());

    function handleSave() {
        if (newTitle.trim() === '') return;
        updateTask(task.id, newTitle);
        setIsEditing(false);
    }

    return (
        <div className={`task-item ${task.completed ? 'done' : ''} ${isOverdue ? 'overdue' : ''} ${task.hidden ? 'hidden-task' : ''}`}>
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                    />
                    <div className="task-actions">
                        <button onClick={handleSave}>Сохранить</button>
                        <button onClick={() => {
                            setNewTitle(task.title);
                            setIsEditing(false);
                        }}>Отменить</button>
                    </div>
                </>
            ) : (
                <>
                    <div className="task-main">
                        <button
                            className={`star-btn ${task.favorite ? 'active' : ''}`}
                            onClick={() => toggleFavorite(task.id)}
                            title="В избранное"
                        >
                            {task.favorite ? '❤️' : '🤍'}
                        </button>
                        <span className={`task-title ${task.completed ? 'completed' : ''}`}>
                            {task.title}
                        </span>
                        <b className={`priority ${task.priority}`}>
                            {task.priority}
                        </b>
                    </div>

                    {task.deadline && (
                        <p className={`deadline ${isOverdue ? 'overdue-text' : ''}`}>
                            📅 Дедлайн: {task.deadline}
                            {isOverdue && ' (просрочено)'}
                        </p>
                    )}

                    <div className="task-actions">
                        <button onClick={() => setIsEditing(true)}>✏️</button>
                        <button onClick={() => toggleTask(task.id)}>
                            {task.completed ? '↩️' : '✅'}
                        </button>
                        <button onClick={() => toggleHidden(task.id)}>
                            {task.hidden ? '🙈' : '👁️'}
                        </button>
                        <button onClick={() => deleteTask(task.id)}>🗑️</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default TaskItem;