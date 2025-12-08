import courses from "../data/MainContent";
import { useMode } from "../context/ModeContext";

const Content = ({ theme, colors }) => {
  const { mode } = useMode();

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
            // GAMIFIED MODE: Rich Card
            <div
              className="rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105"
              style={{ backgroundColor: colors[theme].card }}
            >
              <img
                src={course.imageURL}
                alt={course.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold">{course.name}</h3>
                <p className="text-sm" style={{ color: colors[theme].textMuted }}>
                  {course.courseCode} - {course.classSection}
                </p>
                <div className="mt-2 bg-gray-200 dark:bg-gray-700 h-2 w-full rounded-full">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: course.progress }}
                  ></div>
                </div>
                <p className="text-sm mt-1">{course.progress} completed</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </>
  );
};

export default Content;
