import { useMode } from '../context/ModeContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLeaf, faGamepad } from '@fortawesome/free-solid-svg-icons';

const ModeSwitcher = () => {
  const { mode, toggleMode } = useMode();

  // We'll add some basic styling that will adapt later
  const baseStyle = "p-2 rounded-full focus:outline-none transition-transform duration-300 ease-in-out transform hover:scale-110";
  const simpleModeStyle = "text-gray-600 hover:bg-gray-200";
  const gamifiedModeStyle = "text-purple-400 hover:bg-purple-800";

  return (
    <button
      onClick={toggleMode}
      className={`${baseStyle} ${mode === 'simple' ? simpleModeStyle : gamifiedModeStyle}`}
      aria-label="Toggle Mode"
    >
      {mode === 'simple' ? (
        <FontAwesomeIcon icon={faGamepad} size="lg" title="Switch to Gamified Mode" />
      ) : (
        <FontAwesomeIcon icon={faLeaf} size="lg" title="Switch to Simple Mode" />
      )}
    </button>
  );
};

export default ModeSwitcher;