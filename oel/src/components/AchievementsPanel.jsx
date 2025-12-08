import { useMode } from '../context/ModeContext';
import { achievementsList } from '../data/achievements';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const AchievementsPanel = ({ colors, theme }) => {
  const { unlockedAchievements } = useMode();

  return (
    <div className="mt-8 px-4">
      <h3 className="text-lg font-bold mb-4" style={{ color: colors[theme].sidebarText }}>
        🏆 Achievements
      </h3>
      <div className="flex flex-col gap-3">
        {Object.values(achievementsList).map(ach => {
          const isUnlocked = unlockedAchievements.has(ach.id);
          return (
            <div
              key={ach.id}
              className={`p-3 rounded-lg flex items-center gap-3 transition-all duration-300 ${
                isUnlocked ? 'bg-yellow-500 bg-opacity-20' : 'bg-gray-700 bg-opacity-30'
              }`}
              style={{ opacity: isUnlocked ? 1 : 0.4 }}
            >
              <FontAwesomeIcon 
                icon={ach.icon} 
                size="lg"
                style={{ 
                  color: isUnlocked ? colors[theme].icon : colors[theme].sidebarText 
                }} 
              />
              <div className="flex-1">
                <div className="text-sm font-semibold" style={{ color: colors[theme].sidebarText }}>
                  {ach.title}
                </div>
                {isUnlocked && (
                  <div className="text-xs" style={{ color: colors[theme].sidebarText, opacity: 0.8 }}>
                    Unlocked! ✓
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
