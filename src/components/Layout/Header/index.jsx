import React from "react";
import { useLocation } from "react-router-dom";
import { Home, Menu } from "lucide-react";
import SearchBox from "../../ui/Icons/SearchBox";
import { menu } from "./Menu.jsx";

export default function Header({ toggleSidebar, currentPage, searchQuery, onSearchChange }) {
  const location = useLocation();
  const currentPath = location.pathname;
  
  // Find the current menu item from sidebar menu
  const currentMenuItem = menu.find(item => {
    if (item.to === '/') {
      return currentPath === '/';
    }
    return currentPath.startsWith(item.to);
  }) || menu.find(item => item.to === '/') || { title: 'Admin Panel', Icon: Home };

  const PageIcon = currentMenuItem.Icon;
  const pageTitle = currentMenuItem.title;

  return (
    // HEADER BORDER: Line 24 - This border should align with SIDEBAR border at line 266 in Sidebar/index.jsx
    // BORDER ALIGNMENT: Adjust py-4 (line 25) to match sidebar's py-4 (line 267 in Sidebar/index.jsx)
    <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
      <div className="flex w-full items-center justify-between py-4 px-6">
        <div className="flex items-center gap-4 flex-1">
          <button type="button" onClick={toggleSidebar} className="md:hidden">
            <Menu className="w-5 h-5 text-gray-700 hover:text-gray-900 cursor-pointer transition-colors duration-200" />
          </button>
          {onSearchChange && (
            <div className="hidden md:flex max-w-md">
              <SearchBox
                value={searchQuery || ''}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={`Search ${pageTitle.toLowerCase()}...`}
                className="w-full"
              />
            </div>
          )}
          <div className="flex items-center gap-3">
            {PageIcon && (
              <PageIcon className="w-5 h-5 text-gray-700" />
            )}
            <div>
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                {pageTitle}
              </h2>
              <p className="text-sm text-gray-500">
                {currentPath === '/users' && 'Manage user accounts and access'}
                {currentPath === '/permissions' && 'Control system permissions'}
                {currentPath === '/roles' && 'Manage user roles and access levels'}
                {currentPath === '/' && 'Overview and quick actions'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
