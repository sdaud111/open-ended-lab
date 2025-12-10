import { Link } from "react-router-dom";
import MenuItem from "./MenuItem";
import { useMode } from "../context/ModeContext";
import AchievementsPanel from "./AchievementsPanel";
import StatsPanel from "./StatsPanel";

export default function Sidebar({ isOpen, theme, colors }) {
  const { mode } = useMode();

  return (
    <aside
      className={`h-full transition-all duration-300 rounded-r-lg overflow-hidden`}
      style={{
        width: isOpen ? "16rem" : "0",
        backgroundColor: colors[theme].sidebar,
        color: colors[theme].sidebarText, 
      }}
    >
      <div className="px-4 py-16 w-full h-full flex flex-col gap-8 justify-start text-lg font-semibold">
        <Link
          to=""
          className="self-center text-4xl transition-all duration-300"
          style={{ fontFamily: "Chelsea Market", color: colors[theme].sidebarText }}
        >
          {mode === 'simple' ? '🍃 Simple' : ' Advanced'}
        </Link>

        {mode === 'gamified' && <StatsPanel theme={theme} />}
      
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-8 justify-center">
            <MenuItem
              name="Dashboard"
              iconStyle="fa-solid"
              iconName="fa-house"
              theme={theme}
              colors={colors}
            />
            <MenuItem
              name="Site Home"
              iconStyle="fa-solid"
              iconName="fa-globe"
              theme={theme}
              colors={colors}
            />
            <MenuItem
              name="Calender"
              iconStyle="fa-regular"
              iconName="fa-calendar"
              theme={theme}
              colors={colors}
            />
            <MenuItem
              name="Certificates"
              iconStyle="fa-solid"
              iconName="fa-certificate"
              theme={theme}
              colors={colors}
            />
            <MenuItem
              name="Private Files"
              iconStyle="fa-solid"
              iconName="fa-folder"
              theme={theme}
              colors={colors}
            />
            <MenuItem
              name="My Courses"
              iconStyle="fa-solid"
              iconName="fa-book"
              theme={theme}
              colors={colors}
            />
            <MenuItem
              name="More"
              iconStyle="fa-solid"
              iconName="fa-ellipsis-h"
              theme={theme}
              colors={colors}
            />
          </div>
        </div>

        {mode === 'gamified' && <AchievementsPanel colors={colors} theme={theme} />}
      </div>
    </aside>
  );
}
