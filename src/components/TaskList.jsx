import TaskItem from './TaskItem';

function TaskList({ tasks }) {
    if (tasks.length === 0) {
        return <p className="empty">Задач пока нет</p>;
    }
    return (
        <div className="task-list">
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}

export default TaskList;