import courses from "../data/MainContent";
import { useMode } from "../context/ModeContext";
import { achievementsList } from "../data/achievements";
import { useEffect } from "react";

const Content = ({ theme, colors }) => {
  const { mode, unlockAchievement } = useMode();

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

  return (
    <>
      {courses.map((course, index) => (
        <div key={index}>
          {mode === 'simple' ? (
            // SIMPLE MODE: Minimalist List Item
            <div 
              className="p-4 rounded-lg transition-colors duration-300"
              style={{ backgroundColor: colors[theme].card }}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg">{course.name}</h3>
                <span className="text-sm font-semibold">{course.progress}</span>
              </div>
              <div className="mt-2 bg-gray-200 dark:bg-gray-700 h-1 w-full rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-1"
                  style={{ width: course.progress }}
                ></div>
              </div>
            </div>
          ) : (
            // GAMIFIED MODE: Rich Card with animations
            <div
              className="rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
              style={{ backgroundColor: colors[theme].card }}
            >
              <div className="relative">
                <img
                  src={course.imageURL}
                  alt={course.name}
                  className="w-full h-40 object-cover transition-transform duration-300 hover:scale-110"
                />
                {parseInt(course.progress) === 100 && (
                  <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-full text-xs font-bold">
                    ✓ Complete
                  </div>
                )}
                {parseInt(course.progress) >= 90 && parseInt(course.progress) < 100 && (
                  <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    🔥 Almost There!
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold">{course.name}</h3>
                <p className="text-sm" style={{ color: colors[theme].textMuted }}>
                  {course.courseCode} - {course.classSection}
                </p>
                <div className="mt-3 bg-gray-200 dark:bg-gray-700 h-3 w-full rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: course.progress }}
                  ></div>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-sm font-semibold">{course.progress} completed</p>
                  {parseInt(course.progress) === 100 && (
                    <span className="text-yellow-500 text-xl animate-pulse">🏆</span>
                  )}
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
