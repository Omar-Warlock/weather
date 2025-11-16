import { NavLink } from "react-router-dom";

function SidebarLink({ icon, label, path }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        "group flex flex-col items-center gap-1 cursor-pointer transition " +
        (isActive ? "text-white font-semibold" : "text-slate-400")
      }
    >
      <ion-icon
        name={icon}
        class={
          "text-2xl transition " +
          "group-hover:text-white group-hover:scale-110 " +
          "text-slate-400 "
        }
      ></ion-icon>

      <span className="group-hover:text-white duration-300 ease-in-out">
        {label}
      </span>
    </NavLink>
  );
}

export default SidebarLink;
