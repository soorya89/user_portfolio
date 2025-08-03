import React from "react";
import { Link, useLocation } from "react-router-dom";
import { sidebarRoutes, navbarRoutes } from "../../utils/routes";
import { useIsMobile } from "../../hooks/useMediaQuery";
import { CloseIcon, MenuIcon, MenuIconRight } from "../icons";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
  collapsed?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  onToggle,
  collapsed = false,
}) => {
  const location = useLocation();
  const isMobile = useIsMobile();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 bg-white shadow-lg transform transition-all duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0 w-64" : "-translate-x-full w-64 lg:w-16"
        } ${collapsed ? "lg:w-16" : "lg:w-64"}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <div
              className={`text-xl font-bold text-blue-600 transition-all duration-300 ${
                collapsed ? "lg:hidden" : ""
              }`}
            >
              Logo
            </div>
            {/* Desktop Toggle Button */}
            <button
              onClick={onToggle}
              className="hidden lg:flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              title="Toggle Sidebar"
            >
              {collapsed ? <MenuIconRight /> : <MenuIcon />}
            </button>
          </div>

          <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 lg:hidden">
            <span className="text-lg font-semibold text-gray-800">Menu</span>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
            {isMobile && (
              <>
                <div className="mb-4">
                  {navbarRoutes.map((route) => (
                    <Link
                      key={route.path}
                      to={route.path}
                      onClick={onClose}
                      className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                        isActive(route.path)
                          ? "bg-blue-500 text-white"
                          : "text-gray-700 hover:text-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      {route.icon && <span className="mr-3">{route.icon}</span>}
                      {route.label}
                    </Link>
                  ))}
                </div>

                <div className="border-t border-gray-200 my-4"></div>
                <div>
                  {sidebarRoutes.map((route) => (
                    <Link
                      key={route.path}
                      to={route.path}
                      onClick={onClose}
                      className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                        isActive(route.path)
                          ? "bg-blue-500 text-white"
                          : "text-gray-700 hover:text-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      {route.icon && <span className="mr-3">{route.icon}</span>}
                      {route.label}
                    </Link>
                  ))}
                </div>
              </>
            )}

            {!isMobile &&
              sidebarRoutes.map((route) => (
                <Link
                  key={route.path}
                  to={route.path}
                  onClick={onClose}
                  className={`flex items-center justify-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                    collapsed ? "px-2" : "px-4"
                  } ${
                    isActive(route.path)
                      ? "bg-blue-500 text-white"
                      : "text-gray-700 hover:text-blue-500 hover:bg-blue-50"
                  }`}
                >
                  {route.icon && (
                    <span
                      className={`${
                        collapsed ? "flex justify-center" : "mr-3"
                      }`}
                    >
                      {route.icon}
                    </span>
                  )}
                  <span
                    className={`transition-all duration-300 ${
                      collapsed ? "lg:hidden" : ""
                    }`}
                  >
                    {route.label}
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
