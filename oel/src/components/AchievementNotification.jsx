import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const AchievementNotification = ({ achievement }) => {
  if (!achievement) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-lg shadow-2xl animate-bounce z-50">
      <div className="flex items-center gap-4">
        <FontAwesomeIcon icon={achievement.icon} size="2x" className="text-yellow-300" />
        <div>
          <h4 className="font-bold text-lg">🎉 {achievement.title}</h4>
          <p className="text-sm">{achievement.description}</p>
        </div>
      </div>
    </div>
  );
};

export default AchievementNotification;
