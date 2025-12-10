import { useMode } from '../context/ModeContext';
import { achievementsList } from '../data/achievements';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const AchievementsPanel = ({ colors, theme }) => {
  const { unlockedAchievements } = useMode();

  return (
    <div className="mt-8 px-4">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: colors[theme].sidebarText }}>
        <span className="text-yellow-400 animate-pulse">🏆</span>
        Achievements
      </h3>
      <div className="flex flex-col gap-3">
        {Object.values(achievementsList).map(ach => {
          const isUnlocked = unlockedAchievements.has(ach.id);
          return (
            <div
              key={ach.id}
              className={`p-3 rounded-lg flex items-center gap-3 transition-all duration-300 border-2 ${
                isUnlocked ? 'animate-pulse-glow' : ''
              }`}
              style={{ 
                backgroundColor: isUnlocked 
                  ? (theme === 'dark' ? 'rgba(234, 179, 8, 0.15)' : 'rgba(250, 204, 21, 0.2)')
                  : (theme === 'dark' ? 'rgba(55, 65, 81, 0.3)' : 'rgba(229, 231, 235, 0.5)'),
                borderColor: isUnlocked 
                  ? (theme === 'dark' ? '#FBBF24' : '#F59E0B')
                  : 'transparent',
                opacity: isUnlocked ? 1 : 0.5
              }}
            >
              <div className={`${isUnlocked ? 'animate-bounce' : ''}`}>
                <FontAwesomeIcon 
                  icon={ach.icon} 
                  size="lg"
                  style={{ 
                    color: isUnlocked 
                      ? (theme === 'dark' ? '#FCD34D' : '#F59E0B')
                      : (theme === 'dark' ? '#6B7280' : '#9CA3AF')
                  }} 
                />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold" style={{ 
                  color: isUnlocked 
                    ? (theme === 'dark' ? '#FEF3C7' : '#78350F')
                    : colors[theme].sidebarText
                }}>
                  {ach.title}
                </div>
                {isUnlocked && (
                  <div className="text-xs font-medium flex items-center gap-1" style={{ color: theme === 'dark' ? '#86EFAC' : '#15803D' }}>
                    <span>✓</span> Unlocked!
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementsPanel;
