import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Content from "../components/Content";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="flex h-screen font-[Nunito] bg-[#FFFFED]">
      <Sidebar isOpen={sidebarOpen} />
      <div className="flex-1 flex flex-col transition-all duration-300">
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <Content/>
      </div>
    </div>
  );
}
