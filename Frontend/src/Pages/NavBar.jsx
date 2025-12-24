import { NavLink } from 'react-router-dom';
import { User, LogOut } from 'lucide-react'

const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-white/90 backdrop-blur-md flex items-center px-6 text-black shadow-md z-50">
      {/* Left links */}
      <ul className="flex gap-8">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-gray-800 font-semibold border-b-2 border-gray-800 pb-1"
              : "hover:text-green-600 transition-colors duration-200"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive
              ? "text-gray-800 font-semibold border-b-2 border-gray-800 pb-1"
              : "hover:text-green-600 transition-colors duration-200"
          }
        >
          Products
        </NavLink>
      </ul>

      {/* Right links */}
      <div className="ml-auto flex gap-6">
      <NavLink
        to="/login"
        className="flex items-center gap-1">
          {({ isActive }) => (
            <User size={18} color={isActive ? "#306dcf" : "#000000"} />
          )}
      </NavLink>
        {/* <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive
              ? "text-blue-800 font-semibold"
              : "hover:text-green-600 transition-colors duration-200"
          }
        >
          Login
        </NavLink> */}
        <NavLink
          to="/logout"
          className="hover:text-red-600 transition-colors duration-200"
        >
         <LogOut size={18}/> 
        </NavLink>
      </div>
    </nav>
  );
};

export default NavBar;
