import { useContext } from "react";
import { ThemeContext } from "../../../context/ThemeContext";

const ThemeToggle = () => {
  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className="bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer"
    >
      {darkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
};

export default ThemeToggle;