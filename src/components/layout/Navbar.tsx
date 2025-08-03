import React from "react";
import { Link, useLocation } from "react-router-dom";
import { navbarRoutes } from "../../utils/routes";
import { HamburgerIcon } from "../icons";

interface NavbarProps {
  onToggleSidebar: () => void;
  sidebarCollapsed?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  sidebarCollapsed = false,
}) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav
      className={`bg-white shadow-lg fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        sidebarCollapsed ? "lg:left-16" : "lg:left-64"
      }`}
    >
      <div className="px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold text-gray-800">Dashboard</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            {navbarRoutes.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(route.path)
                    ? "bg-blue-500 text-white"
                    : "text-gray-700 hover:text-blue-500 hover:bg-blue-50"
                }`}
              >
                {route.label}
              </Link>
            ))}
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={onToggleSidebar}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-500 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <HamburgerIcon />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
