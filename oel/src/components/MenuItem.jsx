export default function MenuItem({ name, iconStyle, iconName, theme, colors }) {
  return (
    <div
      className={`flex gap-3 items-center cursor-pointer p-2 rounded transition-colors duration-300`}
      style={{ 
        color: colors[theme].sidebarText
     }} 
    >
      <i className={`${iconStyle} ${iconName} text-xl`} style={{ color: colors[theme].icon }}></i>
      <p>{name}</p>
    </div>
  );
}
