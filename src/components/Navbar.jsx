import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="navbar">
            <h2>TaskMager<span>Skate</span></h2>
            <div className="nav-links">
                <Link to="/">Главная</Link>
                <Link to="/favorites">Избранное</Link>
                <Link to="/stats">Статистика</Link>
            </div>
            <button className="theme-toggle" onClick={toggleTheme}>
                {theme === "light" ? "🌙 Тёмная" : "☀️ Светлая"}
            </button>
        </nav>
    );
}

export default Navbar;