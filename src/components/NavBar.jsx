import logo from "/logo.svg";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

export default function NavBar({ changeUser }) {
  const navigate = useNavigate();

  return (
    <nav className="font-roboto text-2xl w-full h-[91px] bg-blackBg px-6 shadow-navShadow flex justify-between items-center mx-auto z-10 fixed">
      
      {/* Logo Section */}
      <a href="#" className="flex items-center">
        <img src={logo} alt="logo" className="mr-2.5" />
        <span className="text-red230">CloudAnalytics</span>
      </a>

      {/* Navigation Links */}
      <ul className="font-medium flex text-white items-center justify-between w-4/6">
        
        {/* Dashboard */}
        <li 
          className="cursor-pointer hover:text-red230 transition"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </li>

        {/* User Profile (same as before) */}
        <li
          className="cursor-pointer animate-pulse hover:text-red230 transition"
          onClick={changeUser}
        >
          User Profile
        </li>

        {/* Settings */}
        <li 
          className="cursor-pointer hover:text-red230 transition"
          onClick={() => navigate("/settings")}
        >
          Settings
        </li>

        {/* Analytics (optional redirect to dashboard) */}
        <li 
          className="cursor-pointer hover:text-red230 transition"
          onClick={() => navigate("/dashboard")}
        >
          Analytics
        </li>

      </ul>
    </nav>
  );
}

NavBar.propTypes = {
  changeUser: PropTypes.func.isRequired,
};