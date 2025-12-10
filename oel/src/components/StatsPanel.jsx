import { useMode } from '../context/ModeContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faFire } from '@fortawesome/free-solid-svg-icons';
import courses from '../data/MainContent';
import { useMemo } from 'react';

const StatsPanel = ({ theme }) => {
  const { mode } = useMode();

  const stats = useMemo(() => {
    const totalCourses = courses.length;
    const completedCourses = courses.filter(c => parseInt(c.progress) === 100).length;
    const avgProgress = courses.reduce((acc, c) => acc + parseInt(c.progress), 0) / totalCourses;
    const totalXP = Math.floor(avgProgress * 10);
    const level = Math.floor(totalXP / 100) + 1;
    const xpToNextLevel = ((level * 100) - totalXP);
    const streak = 5; // Mock streak data

    return {
      totalCourses,
      completedCourses,
      avgProgress: Math.floor(avgProgress),
      totalXP,
      level,
      xpToNextLevel,
      streak
    };
  }, []);

  if (mode !== 'gamified') return null;

  const xpProgress = ((stats.totalXP % 100) / 100) * 100;

  return (
    <div className="px-4 mb-6">
      <div 
        className="rounded-lg p-4 relative overflow-hidden border-2"
        style={{ 
          backgroundColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
          borderColor: theme === 'dark' ? '#8B5CF6' : '#A78BFA'
        }}
      >
        {/* Animated background shimmer */}
        <div className="absolute inset-0 shimmer opacity-20"></div>
        
        <div className="relative z-10">
          {/* Level and XP */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Level {stats.level}
              </h3>
              <p className="text-xs font-semibold" style={{ color: theme === 'dark' ? '#FCD34D' : '#F59E0B' }}>
                {stats.totalXP} XP
              </p>
            </div>
            <div className="text-3xl animate-float">
              <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-2 font-semibold" style={{ color: theme === 'dark' ? '#E5E7EB' : '#374151' }}>
              <span>Next Level</span>
              <span>{xpProgress.toFixed(0)}%</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: theme === 'dark' ? '#1F2937' : '#E5E7EB' }}>
              <div 
                className="h-full bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 transition-all duration-500 relative"
                style={{ width: `${xpProgress}%` }}
              >
                <div className="absolute inset-0 shimmer"></div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded-lg" style={{ backgroundColor: theme === 'dark' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(196, 181, 253, 0.3)' }}>
              <div className="text-xl font-bold" style={{ color: theme === 'dark' ? '#C4B5FD' : '#7C3AED' }}>
                {stats.completedCourses}
              </div>
              <div className="text-xs font-medium" style={{ color: theme === 'dark' ? '#D1D5DB' : '#6B7280' }}>
                Completed
              </div>
            </div>
            <div className="p-2 rounded-lg" style={{ backgroundColor: theme === 'dark' ? 'rgba(249, 115, 22, 0.2)' : 'rgba(254, 215, 170, 0.5)' }}>
              <div className="flex items-center justify-center gap-1">
                <FontAwesomeIcon icon={faFire} className="text-orange-500 animate-pulse" />
                <span className="text-xl font-bold" style={{ color: theme === 'dark' ? '#FED7AA' : '#EA580C' }}>
                  {stats.streak}
                </span>
              </div>
              <div className="text-xs font-medium" style={{ color: theme === 'dark' ? '#D1D5DB' : '#6B7280' }}>
                Day Streak
              </div>
            </div>
            <div className="p-2 rounded-lg" style={{ backgroundColor: theme === 'dark' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(191, 219, 254, 0.5)' }}>
              <div className="text-xl font-bold" style={{ color: theme === 'dark' ? '#93C5FD' : '#2563EB' }}>
                {stats.avgProgress}%
              </div>
              <div className="text-xs font-medium" style={{ color: theme === 'dark' ? '#D1D5DB' : '#6B7280' }}>
                Avg Progress
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
