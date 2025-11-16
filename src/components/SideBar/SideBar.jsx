import { Link } from "react-router-dom";
import SidebarLink from "./SideBarLink";
import mainImg from "/public/main.png";
import { sidebarLinks } from "../../data/data";

function SideBar() {
  return (
    <div className="col-start-1 col-end-auto bg-slate-800 flex flex-col gap-y-10 py-6 px-2  rounded-3xl">
      <Link to={"/"}>
        <img src={mainImg} className="w-22 h-22" alt="umbrella icon" />
      </Link>
      <nav>
        <ul className="flex flex-col gap-8 text-center text-lg">
          <ul className="flex flex-col gap-8">
            {sidebarLinks.map((Link) => (
              <SidebarLink
                icon={Link.icon}
                label={Link.label}
                path={Link.path}
              />
            ))}
          </ul>
        </ul>
      </nav>
    </div>
  );
}

export default SideBar;
