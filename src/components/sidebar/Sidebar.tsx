import { useNavigate } from "react-router-dom";
import { useMenuStore } from "../../store/menuStore";
import { useSidebarStore } from "../../store/sidebarStore";

export default function Sidebar() {
  const navigate = useNavigate();

  const menus = useMenuStore((s) => s.menus);
  const activeParent = useMenuStore((s) => s.activeParent);
  const setActiveParent = useMenuStore((s) => s.setActiveParent);

  const collapsed = useSidebarStore((s) => s.collapsed);
  const setCollapsed = useSidebarStore((s) => s.setCollapsed); // 👈 ADD THIS

  return (
    <aside
      className={`sticky top-0 z-50 
        h-screen bg-gray-900 text-white p-3
        transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {menus.map((menu) => {
        const hasChildren = menu.children && menu.children.length > 0;
        const isOpen = activeParent === menu.id;

        return (
          <div key={menu.id} className="mb-2">
            {/* PARENT */}
            <div
              className={`
                p-2 rounded-lg cursor-pointer flex items-center justify-between
                border transition-all duration-200
                ${
                  isOpen
                    ? "border-blue-500 bg-gray-800"
                    : "border-gray-700 hover:bg-gray-800"
                }
              `}
              onClick={() => {
                // 👇 NEW LOGIC
                if (hasChildren) {
                  if (collapsed) {
                    setCollapsed(false); // auto expand sidebar first
                    setTimeout(() => {
                      setActiveParent(menu.id);
                    }, 150); // allow animation smoothness
                  } else {
                    setActiveParent(activeParent === menu.id ? null : menu.id);
                  }
                } else {
                  navigate(menu.link);
                }
              }}
            >
              {/* CONTENT */}
              <div
                className={`flex items-center w-full ${
                  collapsed ? "justify-center" : "gap-3"
                }`}
              >
                {collapsed ? (
                  <span className="font-bold text-white">
                    {menu.title.charAt(0).toUpperCase()}
                  </span>
                ) : (
                  <span>{menu.title}</span>
                )}
              </div>

              {/* ARROW */}
              {!collapsed && hasChildren && (
                <span className="text-gray-400">
                  {isOpen ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <polyline points="9 6 15 12 9 18" />
                    </svg>
                  )}
                </span>
              )}
            </div>

            {/* CHILDREN */}
            <div
              className={`
                overflow-hidden transition-all duration-300 ease-in-out
                ml-4 border-l border-gray-700 pl-3
                ${
                  isOpen && !collapsed
                    ? "max-h-96 opacity-100 mt-2"
                    : "max-h-0 opacity-0 mt-0"
                }
              `}
            >
              {menu.children?.map((child) => (
                <div
                  key={child.id}
                  className="
                    p-2 text-sm text-gray-400
                    hover:text-white cursor-pointer
                    transition-all duration-200
                    hover:translate-x-1
                  "
                  onClick={() => navigate(child.link)}
                >
                  {child.title}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </aside>
  );
}
