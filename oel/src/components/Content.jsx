import courses from "../data/MainContent";
import { useMode } from "../context/ModeContext";
import { achievementsList } from "../data/achievements";
import { useEffect, useState } from "react";

const Content = ({ theme, colors }) => {
  const { mode, unlockAchievement } = useMode();
  const [clickedCard, setClickedCard] = useState(null);

  const handleCardClick = (index) => {
    setClickedCard(index);
    setTimeout(() => setClickedCard(null), 300);
  };

  useEffect(() => {
    // Check for achievements when component mounts or mode changes to gamified
    if (mode === 'gamified') {
      const completedCourses = courses.filter(course => parseInt(course.progress) === 100);
      const highPerformanceCourses = courses.filter(course => parseInt(course.progress) >= 90);

      // Unlock COURSE_COMPLETED achievement if any course is complete
      if (completedCourses.length > 0) {
        unlockAchievement(achievementsList.COURSE_COMPLETED);
      }

      // Unlock HIGH_FLYER achievement if any course has 90%+ progress
      if (highPerformanceCourses.length > 0) {
        unlockAchievement(achievementsList.HIGH_FLYER);
      }

      // Unlock MASTER_LEARNER achievement if 3 or more courses are complete
      if (completedCourses.length >= 3) {
        unlockAchievement(achievementsList.MASTER_LEARNER);
      }
    }
  }, [mode, unlockAchievement]);

  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => parseInt(c.progress) === 100).length;
  const overallProgress = Math.floor(courses.reduce((acc, c) => acc + parseInt(c.progress), 0) / totalCourses);

  return (
    <>
      {mode === 'gamified' && (
        <div className="mb-6 p-6 rounded-xl border-2 relative overflow-hidden" style={{
          backgroundColor: theme === 'dark' ? 'rgba(30, 41, 59, 0.6)' : 'rgba(255, 255, 255, 0.8)',
          borderColor: theme === 'dark' ? '#8B5CF6' : '#A78BFA'
        }}>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 animate-gradient"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              My Learning Journey
            </h2>
            <p className="text-sm mb-4" style={{ color: colors[theme].textMuted }}>
              {completedCourses} of {totalCourses} courses completed • {overallProgress}% overall progress
            </p>
            <div className="h-4 rounded-full overflow-hidden relative" style={{ backgroundColor: theme === 'dark' ? '#1F2937' : '#E5E7EB' }}>
              <div 
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 transition-all duration-1000 relative"
                style={{ width: `${overallProgress}%` }}
              >
                <div className="absolute inset-0 shimmer"></div>
              </div>
            </div>
          </div>
        </div>
      )}
      {courses.map((course, index) => (
        <div key={index}>
          {mode === 'simple' ? (
            // SIMPLE MODE: Minimalist List Item
            <div 
              className="p-4 rounded-lg transition-all duration-300 hover:shadow-md border"
              style={{ 
                backgroundColor: colors[theme].card,
                borderColor: theme === 'dark' ? '#374151' : '#E5E7EB'
              }}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-lg" style={{ color: colors[theme].text }}>{course.name}</h3>
                <span className="text-sm font-bold px-2 py-1 rounded" style={{ 
                  color: theme === 'dark' ? '#60A5FA' : '#2563EB',
                  backgroundColor: theme === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.1)'
                }}>{course.progress}</span>
              </div>
              <p className="text-xs mb-2" style={{ color: colors[theme].textMuted }}>
                {course.courseCode} - {course.classSection}
              </p>
              <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: theme === 'dark' ? '#1F2937' : '#E5E7EB' }}>
                <div
                  className="bg-blue-500 h-1.5 transition-all duration-300"
                  style={{ width: course.progress }}
                ></div>
              </div>
            </div>
          ) : (
            // GAMIFIED MODE: Rich Card with animations and gradient border
            <div className="relative group" onClick={() => handleCardClick(index)}>
              {/* Animated gradient border */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient"></div>
              <div
                className={`relative rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer ${
                  clickedCard === index ? 'scale-95' : ''
                }`}
                style={{ backgroundColor: colors[theme].card }}
              >
              {/* Hover tooltip */}
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <p className="text-white text-xs font-semibold">Click to view details</p>
              </div>

              <div className="relative">
                <img
                  src={course.imageURL}
                  alt={course.name}
                  className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {parseInt(course.progress) === 100 && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                    ✓ Complete
                  </div>
                )}
                {parseInt(course.progress) >= 90 && parseInt(course.progress) < 100 && (
                  <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                    🔥 Almost There!
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold" style={{ color: colors[theme].text }}>{course.name}</h3>
                <p className="text-sm font-medium" style={{ color: colors[theme].textMuted }}>
                  {course.courseCode} - {course.classSection}
                </p>
                <div className="mt-3 h-3 w-full rounded-full overflow-hidden relative" style={{ backgroundColor: theme === 'dark' ? '#1F2937' : '#E5E7EB' }}>
                  <div
                    className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 h-3 rounded-full transition-all duration-500 relative"
                    style={{ width: course.progress }}
                  >
                    <div className="absolute inset-0 shimmer"></div>
                  </div>
                </div>
                <div className="flex justify-between items-center mt-3">
                  <p className="text-sm font-bold" style={{ color: theme === 'dark' ? '#A78BFA' : '#7C3AED' }}>
                    {course.progress} completed
                  </p>
                  {parseInt(course.progress) === 100 && (
                    <span className="text-2xl animate-bounce">🏆</span>
                  )}
                  {parseInt(course.progress) >= 90 && parseInt(course.progress) < 100 && (
                    <span className="text-xl animate-pulse">⭐</span>
                  )}
                </div>
              </div>
            </div>
            </div>
          )}
        </div>
      ))}
    </>
  );
};

export default Content;
