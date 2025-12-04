import { Link } from "react-router-dom";

export default function Navbar({ toggleSidebar }) {
  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-[#FFFFED]">
      <div>
        <button onClick={toggleSidebar} className="cursor-pointer">
          <i className="fa-solid fa-bars text-blue-400 text-3xl"></i>
        </button>
      </div>
      <div>
        <h1 className="text-4xl font-bold"
        style={{fontFamily:"Chelsea Market"}}>lightmode</h1>
      </div>
      <div className="flex items-center space-x-4">
        <button className="text-blue-500 text-3xl">
          <i className="fa-solid fa-toggle-off"></i>
        </button>
        <i className="fa-regular fa-sun text-3xl"></i>
      </div>
    </nav>
  );
}
