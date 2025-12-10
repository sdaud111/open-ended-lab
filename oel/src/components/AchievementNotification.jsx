import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

const AchievementNotification = ({ achievement }) => {
  if (!achievement) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Sparkle effects */}
      <div className="absolute -top-2 -left-2 text-yellow-300 animate-ping">⭐</div>
      <div className="absolute -top-2 -right-2 text-yellow-300 animate-ping delay-100">✨</div>
      <div className="absolute -bottom-2 -left-2 text-yellow-300 animate-ping delay-200">💫</div>
      
      {/* Main notification card */}
      <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white p-5 rounded-xl shadow-2xl animate-bounce border-4 border-yellow-400">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl blur-xl opacity-50 animate-pulse"></div>
        
        <div className="relative flex items-center gap-4">
          <div className="bg-yellow-400 rounded-full p-3 animate-pulse-glow">
            <FontAwesomeIcon icon={achievement.icon} size="2x" className="text-purple-900" />
          </div>
          <div>
            <h4 className="font-bold text-xl flex items-center gap-2">
              🎉 {achievement.title}
              <FontAwesomeIcon icon={faStar} className="text-yellow-300 animate-spin" />
            </h4>
            <p className="text-sm mt-1">{achievement.description}</p>
            <p className="text-xs mt-2 text-yellow-200 font-semibold">+50 XP</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementNotification;
