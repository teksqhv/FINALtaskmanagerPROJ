import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useTasks } from "../context/TaskContext";

function Home() {
    const { tasks } = useTasks();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [sortAsc, setSortAsc] = useState(false);

    const priorityOrder = { "Высокий": 1, "Средний": 2, "Низкий": 3 };

    const isOverdue = (task) =>
        task.deadline &&
        !task.completed &&
        new Date(task.deadline) < new Date(new Date().toDateString());

    const filteredTasks = tasks
        .filter(task => {
            if (filter === 'hidden') return task.hidden;
            if (task.hidden) return false;

            if (filter === 'active') return !task.completed;
            if (filter === 'completed') return task.completed;
            if (filter === 'overdue') return isOverdue(task);
            if (filter === 'favorite') return task.favorite;
            return true;
        })
        .filter(task =>
            task.title.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {
            const diff = priorityOrder[a.priority] - priorityOrder[b.priority];
            return sortAsc ? -diff : diff;
        });

    const totalVisible = tasks.filter(t => !t.hidden).length;
    const completedCount = tasks.filter(t => t.completed && !t.hidden).length;
    const progress = totalVisible === 0 ? 0 : Math.round((completedCount / totalVisible) * 100);

    return (
        <main className="container">
            <h1>Мои задачи</h1>

            <div className="progress-wrapper">
                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <p>Выполнено: {completedCount} из {totalVisible} ({progress}%)</p>
            </div>

            <TaskForm />

            <div className="search-row">
                <input
                    className="search"
                    type="text"
                    placeholder="Поиск задач..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                {search && (
                    <button className="clear-search" onClick={() => setSearch('')}>✕</button>
                )}
            </div>

            <div className="filters">
                <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Все</button>
                <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Активные</button>
                <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Выполненные</button>
                <button className={filter === 'overdue' ? 'active' : ''} onClick={() => setFilter('overdue')}>Просроченные</button>
                <button className={filter === 'favorite' ? 'active' : ''} onClick={() => setFilter('favorite')}>Избранные</button>
                <button className={filter === 'hidden' ? 'active' : ''} onClick={() => setFilter('hidden')}>Скрытые</button>
            </div>

            <div className="sort-row">
                <button onClick={() => setSortAsc(prev => !prev)}>
                    Сортировка по важности: {sortAsc ? 'по возрастанию' : 'по убыванию'} ⇅
                </button>
            </div>

            <TaskList tasks={filteredTasks} />
        </main>
    );
}

export default Home;