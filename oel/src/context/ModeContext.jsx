import { createContext, useState, useContext, useCallback } from 'react';

const ModeContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useMode = () => useContext(ModeContext);

export const ModeProvider = ({ children }) => {
  const [mode, setMode] = useState('simple');
  const [unlockedAchievements, setUnlockedAchievements] = useState(new Set());
  const [notification, setNotification] = useState(null);

  const toggleMode = () => {
    setMode(prevMode => (prevMode === 'simple' ? 'gamified' : 'simple'));
  };

  const unlockAchievement = useCallback((achievement) => {
    setUnlockedAchievements(prev => {
      if (prev.has(achievement.id)) {
        return prev;
      }
      const newSet = new Set(prev);
      newSet.add(achievement.id);
      
      setNotification(achievement);
      setTimeout(() => {
        setNotification(null);
      }, 3000);

      return newSet;
    });
  }, []);

  return (
    <ModeContext.Provider value={{ mode, toggleMode, unlockedAchievements, unlockAchievement, notification }}>
      {children}
    </ModeContext.Provider>
  );
};