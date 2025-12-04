import courses from "../data/MainContent";

export default function Content() {
  return (
    <main className="flex-1 p-6 transition-all duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105"
          >
            <img
              src={course.imageURL}
              alt={course.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-bold">{course.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-300">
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
        ))}
      </div>
    </main>
  );
}
