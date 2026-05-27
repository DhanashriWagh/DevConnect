import { NavLink } from "react-router-dom";

function Navbar() {
  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-indigo-600 font-semibold"
      : "text-gray-700";

  return (
    <nav className="flex items-center justify-between bg-white shadow-md px-8 py-4">
      <h1 className="text-2xl font-bold text-indigo-600">
        DevConnect
      </h1>

      <div className="flex items-center gap-6">
        <NavLink to="/" className={navLinkStyle}>
          Home
        </NavLink>

        <NavLink to="/explore" className={navLinkStyle}>
          Explore
        </NavLink>

        <NavLink to="/dashboard" className={navLinkStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/create-profile" className={navLinkStyle}>
          Create Profile
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;