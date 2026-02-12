import React, { useEffect, useState, useRef, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  LogOut,
  ChevronRight,
  ChevronDown,
  User,
} from "lucide-react";
import { menu } from "../Header/Menu.jsx";
export default function Sidebar({ sidebar, toggleSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const [expandedSubmenus, setExpandedSubmenus] = useState({});
  const [user, setUser] = useState(null);
  const [switchMerchants, setSwitchMerchants] = useState([]);
  const [loginRole, setLoginRole] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [searchQuery, setSearchQuery] = useState("");
  const menuItemRefs = useRef({});
  const searchInputRef = useRef(null);
  const [load, setLoad] = useState(false);

  const [checkedUser, setCheckedUser] = useState(null);
  const companyLogo = null;
  const miniCompanyLogo = null;
  const companyName = "Admin Panel";
  const favicon = null;

  useEffect(() => {
    if (favicon) {
      const link =
        document.querySelector("link[rel*='icon']") ||
        document.createElement("link");
      link.type = "image/x-icon";
      link.rel = "shortcut icon";
      link.href = favicon;
      document.getElementsByTagName("head")[0].appendChild(link);
    }
  }, [favicon]);

  const decodeToken = (token) => {
    try {
      return JSON.parse(atob(token.split(".")[1]));
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("auth_token");

    if (token) {
      const decoded = decodeToken(token);
      const merchantId = decoded?.user_type || "";
      localStorage.setItem("activeSwitch", merchantId);
      try {
        const lower = String(merchantId).toLowerCase();
        if (!lower.includes("superadmin") && !lower.includes("agency")) {
          localStorage.removeItem("previousactiveSwitch");
          sessionStorage.removeItem("previousactiveSwitch");
        }
      } catch (e) {
        // Ignore
      }
    }
  }, []);

  useEffect(() => {
    const userLog = localStorage.getItem("user");
    if (userLog) {
      const parsedUser = JSON.parse(userLog);
      setCheckedUser(parsedUser);
    }
  }, []);

  function getUserRole() {
    try {
      const storedUser = localStorage.getItem("activeSwitch");
      if (!storedUser) return "merchant";
      return storedUser || null;
    } catch {
      return null;
    }
  }
  useEffect(() => {
    try {
      const storedMerchants = JSON.parse(
        localStorage.getItem("merchants") || "[]"
      );
      if (Array.isArray(storedMerchants) && storedMerchants.length > 0) {
        setSwitchMerchants(storedMerchants);
      }
    } catch (error) {
      console.error("Error loading merchants from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    const handleGlobalLoader = (e) => {
      setLoad(Boolean(e?.detail));
    };
    window.addEventListener("globalLoader", handleGlobalLoader);
    return () => window.removeEventListener("globalLoader", handleGlobalLoader);
  }, []);

  useEffect(() => {
    const roleName = getUserRole();
    if (roleName) {
      const lower = roleName.toLowerCase();
      let normalized = "guest";
      if (lower.includes("superadmin")) normalized = "superadmin";
      else if (lower.includes("agency")) normalized = "agency";
      else normalized = "merchant";
      setLoginRole(normalized);
    }
  }, []);
  useEffect(() => {
    menu.forEach((item) => {
      if (item.submenu) {
        const hasActiveSubmenu = item.submenu.some(
          (subItem) => subItem.to === currentPath
        );
        if (hasActiveSubmenu) {
          setExpandedSubmenus((prev) => ({ ...prev, [item.to]: true }));
        }
      }
    });
  }, [currentPath]);

  useEffect(() => {
    try {
      const userData = localStorage.getItem("user");
      if (userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
      }
    } catch (error) {
      console.error("Error parsing user data:", error);
    }
  }, []);

  useEffect(() => {
    if (sidebar) {
      setHoveredItem(null);
    }
  }, [sidebar]);

  const filterMenuItems = (items, query) => {
    if (!query.trim()) return items;

    const lowerQuery = query.toLowerCase();
    return items
      .map((item) => {
        const matchesTitle = item.title.toLowerCase().includes(lowerQuery);
        const matchesSubmenu =
          item.submenu &&
          item.submenu.some((subItem) =>
            subItem.title.toLowerCase().includes(lowerQuery)
          );

        if (matchesTitle || matchesSubmenu) {
          if (item.submenu && matchesSubmenu) {
            return {
              ...item,
              submenu: item.submenu.filter((subItem) =>
                subItem.title.toLowerCase().includes(lowerQuery)
              ),
            };
          }
          return item;
        }
        return null;
      })
      .filter(Boolean);
  };

  const filteredMenu = useMemo(
    () => filterMenuItems(menu, searchQuery),
    [searchQuery]
  );

  useEffect(() => {
    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      menu.forEach((item) => {
        if (item.submenu) {
          const hasMatchingSubmenu = item.submenu.some((subItem) =>
            subItem.title.toLowerCase().includes(lowerQuery)
          );
          if (hasMatchingSubmenu) {
            setExpandedSubmenus((prev) => ({ ...prev, [item.to]: true }));
          }
        }
      });
    }
  }, [searchQuery]);

  const handleSearchClick = () => {
    if (!sidebar) {
      toggleSidebar();
      setTimeout(() => {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
        }
      }, 300);
    } else if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Escape") {
      setSearchQuery("");
      searchInputRef.current?.blur();
    } else if (
      e.key === "Enter" &&
      searchQuery.trim() &&
      filteredMenu.length > 0
    ) {
      const firstItem = filteredMenu[0];
      if (firstItem.submenu && firstItem.submenu.length > 0) {
        navigate(firstItem.submenu[0].to);
      } else {
        navigate(firstItem.to);
      }
      setSearchQuery("");
    }
  };

  useEffect(() => {
    setSearchQuery("");
  }, [currentPath]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div
      className={`h-screen flex flex-col justify-between z-20 bg-white text-gray-800 transition-all duration-300 ease-in-out ${
        sidebar
          ? "w-60 sidebar-scrollbar-hide"
          : "w-16 sidebar-collapsed-scrollbar"
      } border-r border-gray-200`}
      style={{
        isolation: "isolate",
      }}
    >
      {load && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center  bg-black/50">
          <div className="w-16 h-10 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span className="ml-3 text-white text-lg font-medium"></span>
        </div>
      )}
      <div className="flex-shrink-0">
        <div className="px-3 pt-4 border-b border-gray-200">
          {sidebar && (
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider pb-2">
              Navigation Dashboard
            </div>
          )}
          <div className="py-4">
            <div
              className={`flex items-center ${
                sidebar ? "justify-start" : "justify-center"
              }`}
            >
              {sidebar ? (
                <div className="w-full">
                  <span className="text-gray-900 dark:text-white font-semibold text-lg tracking-tight">
                    Agent System
                  </span>
                </div>
              ) : (
                <div className="w-8 h-8 rounded-lg overflow-hidden shadow-sm bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="px-3 pt-0 flex-1 overflow-y-auto min-h-0">
        {sidebar ? (
          <div className="mb-3">
            <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-2.5 py-2 text-gray-500">
              <Search className="w-4 h-4 flex-shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                className="bg-transparent text-sm placeholder-gray-500 focus:outline-none flex-1 text-gray-800"
                placeholder="Search menu..."
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  title="Clear search"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="mb-3 flex items-center justify-center">
            <button
              type="button"
              onClick={handleSearchClick}
              title="Search"
              className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600"
            >
              <Search className="w-4 h-4 flex-shrink-0" />
            </button>
          </div>
        )}

        {sidebar ? (
          <button
            type="button"
            onClick={() => navigate("/users")}
            className="w-full flex items-center gap-2 rounded-lg bg-gray-100 text-gray-800 px-2.5 py-2 hover:bg-gray-200 transition-colors cursor-pointer"
          >
            <User className="w-5 h-5 text-gray-700 flex-shrink-0" />
            <span className="truncate text-xs">
              {user?.personalInfo?.firstName && user?.personalInfo?.lastName
                ? `${user.personalInfo.firstName} ${user.personalInfo.lastName}`
                : user?.personalInfo?.firstName
                ? user.personalInfo.firstName
                : user?.email || "User"}
            </span>
          </button>
        ) : (
          <div className="flex items-center justify-center">
            <User className="w-5 h-5 text-gray-700" />
          </div>
        )}

        <div className="space-y-1 relative" style={{ overflow: "visible" }}>
          {filteredMenu.length === 0 && searchQuery ? (
            <div className="px-3 py-4 text-center text-sm text-gray-500">
              No results found for "{searchQuery}"
            </div>
          ) : (
            filteredMenu.map((item, index) => {
              if (
                (item.title === "Agency" && loginRole !== "superadmin") ||
                (item.title === "Merchant" &&
                  !["superadmin", "agency"].includes(loginRole))
              ) {
                return null;
              }

              if (
                item?.title === "Users" &&
                checkedUser?.roleId?.level !== 10 &&
                checkedUser?.roleId?.type !== "admin"
              ) {
                return null;
              }

              const isActive =
                currentPath === item.to ||
                (item.submenu &&
                  item.submenu.some((subItem) => subItem.to === currentPath));
              const isDisabled = item.disabled;
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              const isSubmenuExpanded = expandedSubmenus[item.to];

              if (isDisabled) {
                return (
                  <div
                    key={index}
                    className={`relative flex items-center gap-3 p-2.5 rounded-lg opacity-40 cursor-not-allowed ${
                      !sidebar && "justify-center"
                    }`}
                    title={!sidebar ? `${item.title} (Coming Soon)` : undefined}
                  >
                    {item.Icon && (
                      <item.Icon className="w-5 h-5 flex-shrink-0 text-gray-400 dark:text-gray-600" />
                    )}
                    {sidebar && (
                      <span className="text-sm font-medium truncate text-gray-500 dark:text-gray-600">
                        {item.title}
                      </span>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={index}
                  ref={(el) => (menuItemRefs.current[index] = el)}
                  className="space-y-1 relative"
                  onMouseEnter={() => {
                    if (!sidebar) {
                      setHoveredItem(index);
                      if (menuItemRefs.current[index]) {
                        const rect =
                          menuItemRefs.current[index].getBoundingClientRect();
                        setTooltipPosition({
                          top: rect.top + rect.height / 2,
                          left: rect.right,
                        });
                      }
                    }
                  }}
                  onMouseLeave={() => !sidebar && setHoveredItem(null)}
                >
                  {hasSubmenu ? (
                    <>
                      <button
                        onClick={() => {
                          if (sidebar) {
                            setExpandedSubmenus((prev) => ({
                              ...prev,
                              [item.to]: !prev[item.to],
                            }));
                          }
                        }}
                        className={`relative flex items-center gap-3 p-2.5 rounded-lg transition-colors w-full cursor-pointer ${
                          isActive
                            ? "bg-gray-900 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        } ${!sidebar && "justify-center"}`}
                        title={!sidebar ? item.title : undefined}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r bg-accent/80" />
                        )}
                        {item.Icon && (
                          <item.Icon
                            className={`w-5 h-5 flex-shrink-0 ${
                              isActive
                                ? "text-accent-foreground"
                                : "text-foreground"
                            }`}
                          />
                        )}
                        {sidebar && (
                          <>
                            <span
                            className={`text-sm font-medium truncate flex-1 text-left ${
                              isActive ? "text-white" : "text-gray-700"
                            }`}
                            >
                              {item.title}
                            </span>
                            {isSubmenuExpanded ? (
                              <ChevronDown
                                className={`w-4 h-4 flex-shrink-0 ${
                                  isActive ? "text-white" : "text-gray-700"
                                }`}
                              />
                            ) : (
                              <ChevronRight
                                className={`w-4 h-4 flex-shrink-0 ${
                                  isActive ? "text-white" : "text-gray-700"
                                }`}
                              />
                            )}
                          </>
                        )}
                      </button>
                      {sidebar && isSubmenuExpanded && hasSubmenu && (
                        <div className="ml-2 space-y-1 border-l-2 border-border pl-1">
                          {item.submenu.map((subItem, subIndex) => {
                            const superadminOnlyRoutes = [
                              "/phone-number-requests",
                              "/ns-config-template",
                              "/third-party-apis",
                              "/permissions",
                              "/ns-config-template",
                              "/agency-upgrade-requests",
                            ];
                            if (
                              superadminOnlyRoutes.includes(subItem.to) &&
                              loginRole !== "superadmin"
                            ) {
                              return null;
                            }
                            const superadminOnlyRoute = ["/roles"];
                            if (
                              superadminOnlyRoute.includes(subItem.to) &&
                              loginRole !== "superadmin" &&
                              checkedUser?.roleId?.level !== 10 &&
                              checkedUser?.roleId?.type !== "admin"
                              ) {
                                return null;
                              }
                              if (
                              subItem.to === "/billing-configs" &&
                              !["agency", "superadmin"].includes(loginRole)
                            ) {
                              return null;
                            }
                            const isSubActive = currentPath === subItem.to;
                            const isSubDisabled = subItem.disabled;

                            if (isSubDisabled) {
                              return (
                                <div
                                  key={subIndex}
                                  className="relative flex items-center gap-3 p-2 rounded-lg opacity-40 cursor-not-allowed"
                                >
                                  {subItem.Icon && (
                                    <subItem.Icon className="w-4 h-4 flex-shrink-0 text-gray-400 dark:text-gray-600" />
                                  )}
                                  <span className="text-xs font-medium truncate text-gray-500 dark:text-gray-600">
                                    {subItem.title}
                                  </span>
                                </div>
                              );
                            }

                            return (
                              <Link
                                key={subIndex}
                                to={subItem.to}
                                className={`relative flex items-center gap-3 p-2 rounded-lg transition-colors ${
                                  isSubActive
                                    ? "bg-gray-800 text-white"
                                    : "text-gray-700 hover:bg-gray-100"
                                }`}
                              >
                                {isSubActive && (
                                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r bg-gray-900" />
                                )}
                                {subItem.Icon && (
                                  <subItem.Icon
                                    className={`w-4 h-4 flex-shrink-0 ${
                                      isSubActive
                                        ? "text-white"
                                        : "text-gray-700"
                                    }`}
                                  />
                                )}
                                <span
                                  className={`text-xs font-medium truncate ${
                                    isSubActive
                                      ? "text-white"
                                      : "text-gray-700"
                                  }`}
                                >
                                  {subItem.title}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                      {!sidebar && hoveredItem === index && hasSubmenu && (
                        <div
                          className="fixed min-w-[200px] bg-white border border-gray-200 rounded-xl shadow-2xl py-1 overflow-hidden backdrop-blur-sm"
                          onMouseEnter={() => setHoveredItem(index)}
                          onMouseLeave={() => setHoveredItem(null)}
                          style={{
                            pointerEvents: "auto",
                            zIndex: 99999,
                            top: `${tooltipPosition.top}px`,
                            left: `${tooltipPosition.left + 1}px`,
                            transform: "translateY(-50%)",
                          }}
                        >
                          <div className="px-4 py-2.5 bg-gray-900 text-white border-b border-gray-200">
                            <span className="text-sm font-semibold flex items-center gap-2">
                              {item.Icon && (
                                <item.Icon className="w-4 h-4 flex-shrink-0" />
                              )}
                              {item.title}
                            </span>
                          </div>
                          <div className="py-1.5">
                            {item.submenu.map((subItem, subIndex) => {
                              const superadminOnlyRoutes = [
                                "/phone-number-requests",
                                "/ns-config-template",
                                "/third-party-apis",
                                "/permissions",
                                "/agency-upgrade-requests",
                              ];

                              if (superadminOnlyRoutes.includes(subItem.to)) {
                                const isSuperadmin = loginRole === "superadmin";
                                if (!isSuperadmin) {
                                  return null;
                                }
                              }
                              const superadminOnlyRoute = ["/roles"];
                              if (
                                superadminOnlyRoute.includes(subItem.to) &&
                                loginRole !== "superadmin" &&
                                checkedUser?.roleId?.level !== 10 &&
                                checkedUser?.roleId?.type !== "admin"
                              ) {
                                return null;
                              }
                              if (
                                subItem.to === "/billing-configs" &&
                                !["agency", "superadmin"].includes(loginRole)
                              ) {
                                return null;
                              }
                              const isSubActive = currentPath === subItem.to;
                              const isSubDisabled = subItem.disabled;

                              if (isSubDisabled) {
                                return (
                                  <div
                                    key={subIndex}
                                    className="relative flex items-center gap-3 px-4 py-2 mx-1 rounded-lg opacity-40 cursor-not-allowed"
                                  >
                                    {subItem.Icon && (
                                      <subItem.Icon className="w-4 h-4 flex-shrink-0 text-gray-400 dark:text-gray-600" />
                                    )}
                                    <span className="text-xs font-medium text-gray-500 dark:text-gray-600">
                                      {subItem.title}
                                    </span>
                                  </div>
                                );
                              }

                              return (
                                <Link
                                  key={subIndex}
                                  to={subItem.to}
                                  className={`relative flex items-center gap-3 px-4 py-2 mx-1 rounded-lg transition-all duration-200 ${
                                    isSubActive
                                      ? "bg-gray-100 text-gray-900 border-l-2 border-gray-900"
                                      : "text-gray-700 hover:bg-gray-50"
                                  }`}
                                >
                                  {isSubActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gray-900 rounded-r-full" />
                                  )}
                                  {subItem.Icon && (
                                    <subItem.Icon
                                      className={`w-4 h-4 flex-shrink-0 transition-colors ${
                                        isSubActive
                                          ? "text-gray-900"
                                          : "text-gray-700"
                                      }`}
                                    />
                                  )}
                                  <span
                                    className={`text-xs font-medium truncate ${
                                      isSubActive
                                        ? "text-gray-900"
                                        : "text-gray-700"
                                    }`}
                                  >
                                    {subItem.title}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <Link
                        to={item.to}
                        className={`relative flex items-center gap-3 p-2.5 rounded-lg transition-colors ${
                          isActive
                            ? "bg-gray-900 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        } ${!sidebar && "justify-center"}`}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r bg-gray-900" />
                        )}
                        {item.Icon && (
                          <item.Icon
                            className={`w-5 h-5 flex-shrink-0 ${
                              isActive
                                ? "text-white"
                                : "text-gray-700"
                            }`}
                          />
                        )}
                        {sidebar && (
                          <span
                            className={`text-sm font-medium truncate ${
                              isActive ? "text-white" : "text-gray-700"
                            }`}
                          >
                            {item.title}
                          </span>
                        )}
                      </Link>
                      {!sidebar && hoveredItem === index && (
                        <div
                          className="fixed px-3 py-1.5 bg-gray-900 text-white text-xs font-semibold rounded-lg shadow-2xl whitespace-nowrap backdrop-blur-sm border border-gray-200"
                          style={{
                            pointerEvents: "auto",
                            zIndex: 99999,
                            top: `${tooltipPosition.top}px`,
                            left: `${tooltipPosition.left + 8}px`,
                            transform: "translateY(-50%)",
                          }}
                        >
                          <div className="flex items-center gap-1.5">
                            {item.Icon && (
                              <item.Icon className="w-3.5 h-3.5 flex-shrink-0" />
                            )}
                            {item.title}
                          </div>
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-transparent border-r-gray-900"></div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="p-4 mt-auto border-t border-gray-200 mb-8 ">
        {sidebar && (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600">
              Theme
            </span>
            <div className="text-xs text-gray-500">Light Mode</div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={`flex items-center gap-2 cursor-pointer hover:bg-red-50 p-2 rounded-lg transition-colors w-full ${
            !sidebar && "justify-center"
          }`}
          title="Logout"
        >
          <span>
            <LogOut className="w-4 h-5 flex-shrink-0 text-red-700" />
          </span>
          {sidebar && (
            <span className="text-sm font-bold text-red-700">
              Logout
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
