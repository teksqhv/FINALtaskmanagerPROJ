import { useTasks } from "../context/TaskContext";

function Stats() {
    const { tasks } = useTasks();

    const visible = tasks.filter(t => !t.hidden);
    const completed = visible.filter(t => t.completed).length;
    const active = visible.length - completed;
    const overdue = visible.filter(t =>
        t.deadline && !t.completed && new Date(t.deadline) < new Date(new Date().toDateString())
    ).length;
    const favorites = tasks.filter(t => t.favorite).length;
    const hidden = tasks.filter(t => t.hidden).length;

    const progress = visible.length === 0 ? 0 : Math.round((completed / visible.length) * 100);

    const priorityCount = { "Высокий": 0, "Средний": 0, "Низкий": 0 };
    visible.forEach(t => { priorityCount[t.priority] = (priorityCount[t.priority] || 0) + 1; });

    return (
        <main className="container">
            <h1>Статистика</h1>

            <div className="progress-wrapper">
                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <p>Общий прогресс: {progress}%</p>
            </div>

            <div className="stats">
                <div><h2>{tasks.length}</h2><p>Всего задач</p></div>
                <div><h2>{active}</h2><p>Активные</p></div>
                <div><h2>{completed}</h2><p>Выполненные</p></div>
                <div><h2>{overdue}</h2><p>Просроченные</p></div>
                <div><h2>{favorites}</h2><p>Избранные</p></div>
                <div><h2>{hidden}</h2><p>Скрытые</p></div>
            </div>

            <h2>По приоритетам</h2>
            <div className="stats">
                <div><h2>{priorityCount["Высокий"]}</h2><p>Высокий</p></div>
                <div><h2>{priorityCount["Средний"]}</h2><p>Средний</p></div>
                <div><h2>{priorityCount["Низкий"]}</h2><p>Низкий</p></div>
            </div>
        </main>
    );
}

export default Stats;