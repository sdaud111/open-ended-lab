import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import colors from "../utils/colors";
import Content from "../components/Content";
import { useMode } from "../context/ModeContext";
import AchievementNotification from "../components/AchievementNotification";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState("light"); // 'light' or 'dark'
  const { mode, notification } = useMode(); // Get the current mode and notification

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // Define layout styles based on the mode
  const contentLayout =
    mode === "simple"
      ? "flex flex-col gap-4" // Simple mode: single column
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"; // Gamified mode: grid

  return (
    <div
      className="flex h-screen font-[Nunito] transition-colors duration-300"
      style={{
        backgroundColor: colors[theme].background,
        color: colors[theme].text,
      }}
    >
      <Sidebar
        isOpen={sidebarOpen}
        theme={theme}
        colors={colors}
      />
      <div className="flex-1 flex flex-col transition-all duration-300">
        <Navbar
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          toggleTheme={toggleTheme}
          theme={theme}
          colors={colors}
        />
        <main className="p-6 flex-1 overflow-y-auto">
          <div className={contentLayout}>
            <Content theme={theme} colors={colors} />
          </div>
        </main>
      </div>
      <AchievementNotification achievement={notification} />
    </div>
  );
}
