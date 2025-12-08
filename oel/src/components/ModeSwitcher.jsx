import { useMode } from '../context/ModeContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLeaf, faGamepad } from '@fortawesome/free-solid-svg-icons';

const ModeSwitcher = () => {
  const { mode, toggleMode } = useMode();

  return (
    <button
      onClick={toggleMode}
      className={`relative p-3 rounded-full focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-110 ${
        mode === 'simple' 
          ? 'bg-blue-100 hover:bg-blue-200 text-blue-600' 
          : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg'
      }`}
      aria-label="Toggle Mode"
      title={mode === 'simple' ? 'Switch to Gamified Mode 🎮' : 'Switch to Simple Mode 🍃'}
    >
      {mode === 'simple' ? (
        <FontAwesomeIcon icon={faGamepad} size="lg" className="animate-pulse" />
      ) : (
        <FontAwesomeIcon icon={faLeaf} size="lg" />
      )}
      {mode === 'gamified' && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
        </span>
      )}
    </button>
  );
};

export default ModeSwitcher;