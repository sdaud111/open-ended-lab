import {Link} from "react-router-dom";
import MenuItem from "./MenuItem";

export default function Sidebar({ isOpen }) {
  return (
    <aside
      className={`bg-blue-950 text-white h-full transition-all duration-300 rounded-r-lg ${
        isOpen ? "w-64" : "w-0"
      } overflow-hidden`}
    >
      <div className="px-4 py-16 w-full h-full flex flex-col gap-8 justify-start text-lg font-semibold">
        <Link to="" className="self-center text-4xl" style={{fontFamily:"Chelsea Market"}}>lightmode</Link>
        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-5 justify-center">
                <MenuItem name="Dashboard" iconStyle="fa-solid" iconName="fa-house" />
                <MenuItem name="Site Home" iconStyle="fa-solid" iconName="fa-globe" />
                <MenuItem name="Calender" iconStyle="fa-regular" iconName="fa-calendar" />
                <MenuItem name="Certificates" iconStyle="fa-solid" iconName="fa-certificate" />
                <MenuItem name="Private Files" iconStyle="fa-solid" iconName="fa-folder" />
                <MenuItem name="My Courses" iconStyle="fa-solid" iconName="fa-book" />
                <MenuItem name="More" iconStyle="fa-solid" iconName="fa-ellipsis-h" />

            </div>
        </div>
      </div>
    </aside>
  );
}
