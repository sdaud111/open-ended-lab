import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import colors from "../utils/colors";
import Content from "../components/Content";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState("light"); // 'light' or 'dark'

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div
      className="flex h-screen font-[Nunito] transition-colors duration-300"
      style={{ backgroundColor: colors[theme].background, color: colors[theme].text }}
    >
      <Sidebar isOpen={sidebarOpen} theme={theme} colors={colors} />
      <div className="flex-1 flex flex-col transition-all duration-300">
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} toggleTheme={toggleTheme} theme={theme} colors={colors} />
        <Content/>
      </div>
    </div>
  );
}
