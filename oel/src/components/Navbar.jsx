import colors from "../utils/colors";
import ModeSwitcher from './ModeSwitcher';
import { useMode } from '../context/ModeContext';

export default function Navbar({ toggleSidebar, toggleTheme, theme }) {
  const { mode } = useMode();

  return (
    <nav
      className={`flex items-center justify-between px-6 py-3 transition-colors duration-300 relative ${
        mode === 'gamified' ? 'border-b-2 border-purple-500' : ''
      }`}
      style={{ backgroundColor: colors[theme].navbar }}
    >
      {/* Animated gradient overlay for gamified mode */}
      {mode === 'gamified' && (
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 animate-gradient"></div>
      )}

      <div className="relative z-10">
        <button 
          onClick={toggleSidebar} 
          className={`cursor-pointer transition-transform duration-300 hover:scale-110 ${
            mode === 'gamified' ? 'hover:rotate-90' : ''
          }`}
        >
          <i className="fa-solid fa-bars text-3xl" style={{ color: colors[theme].icon }}></i>
        </button>
      </div>

      <div className="relative z-10">
        <h1 
          style={{ color: colors[theme].text }} 
          className={`text-4xl font-bold transition-all duration-300 ${
            mode === 'gamified' ? 'bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent animate-gradient' : ''
          }`}
        >
          {mode === 'simple' ? 'Simple Mode' : 'Advanced Mode'}
        </h1>
      </div>

      <div className="flex items-center space-x-4 relative z-10">
        <ModeSwitcher />
        <button 
          onClick={toggleTheme} 
          className={`text-3xl transition-transform duration-300 hover:scale-110 ${
            mode === 'gamified' ? 'hover:rotate-12' : ''
          }`}
        >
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
