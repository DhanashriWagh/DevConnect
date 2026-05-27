import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-500 font-semibold"
      : "text-gray-700dark:text-white";

  return (
<aside className="w-64 min-h-screen bg-white dark:bg-gray-800 shadow-md p-5 transition-all duration-300">    
      <ul className="space-y-5">
        <li>
          <NavLink
            to="/"
            className={navLinkStyle}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/explore"
            className={navLinkStyle}
          >
            Explore
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/dashboard"
            className={navLinkStyle}
          >
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/bookmarks"
            className={navLinkStyle}
          >
            Bookmarks
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;