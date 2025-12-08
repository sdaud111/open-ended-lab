import colors from "../utils/colors";
import ModeSwitcher from './ModeSwitcher';

export default function Navbar({ toggleSidebar, toggleTheme, theme }) {
  return (
    <nav
      className="flex items-center justify-between px-6 py-3 transition-colors duration-300"
      style={{ backgroundColor: colors[theme].navbar }}
    >
      <div>
        <button onClick={toggleSidebar} className="cursor-pointer">
          <i className="fa-solid fa-bars text-3xl" style={{ color: colors[theme].icon }}></i>
        </button>
      </div>

      <div>
        <h1 style={{ color: colors[theme].text }} className="text-4xl font-bold">lightmode</h1>
      </div>

      <div className="flex items-center space-x-4">
        <ModeSwitcher />
        <button onClick={toggleTheme} className="text-3xl">
          {theme === "light" ? (
            <i className="fa-regular fa-sun" style={{ color: colors[theme].icon }}></i>
          ) : (
            <i className="fa-solid fa-moon" style={{ color: colors[theme].icon }}></i>
          )}
        </button>
      </div>
    </nav>
  );
}
