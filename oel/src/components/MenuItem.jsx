export default function MenuItem(props) {
    return (
        <div className="flex gap-3 items-center">
            <i className={`${props.iconStyle} ${props.iconName}`}></i>
            <p className="">{props.name}</p>
        </div>
    );
}