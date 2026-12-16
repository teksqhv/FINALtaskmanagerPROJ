import TaskList from "../components/TaskList";
import { useTasks } from "../context/TaskContext";

function Favorites() {
    const { tasks } = useTasks();
    const favoriteTasks = tasks.filter(task => task.favorite && !task.hidden);

    return (
        <main className="container">
            <h1>Избранные задачи</h1>
            {favoriteTasks.length === 0 ? (
                <p className="empty">У вас пока нет избранных задач. Нажмите ❤️ на задаче, чтобы добавить её сюда.</p>
            ) : (
                <TaskList tasks={favoriteTasks} />
            )}
        </main>
    );
}

export default Favorites;