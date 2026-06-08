import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "../../store/authStore";
import { logout as logoutApi } from "../../api/authApi";
import { useNavigate } from "react-router-dom";
import { useSidebarStore } from "../../store/sidebarStore";

export default function TopNavbar() {
  const toggleSidebar = useSidebarStore((s) => s.toggleSidebar);
  const user = useAuthStore((state) => state.user);

  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigate = useNavigate();
  const clearAuth = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error(error);
    } finally {
      clearAuth();

      navigate("/login", {
        replace: true,
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="h-16 bg-white border-b flex justify-between items-center px-4">
        <button
          onClick={toggleSidebar}
          className="mr-4 p-2 rounded  hover:bg-gray-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="w-6 h-6 text-black"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        {/* LEFT SIDE */}
        <div>
          <h1 className="font-semibold text-gray-800">Dashboard</h1>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {/* NOTIFICATION */}
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-6 h-6 text-gray-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0018 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 00-2.311 6.022c1.733.64 3.56 1.081 5.454 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
              />
            </svg>

            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* PROFILE */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2"
            >
              <img
                src="https://ui-avatars.com/api/?name=User"
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border"
              />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                {/* PROFILE INFO */}
                <div className="p-5 text-center border-b">
                  <img
                    src="https://ui-avatars.com/api/?name=User"
                    alt="Profile"
                    className="w-20 h-20 rounded-full mx-auto mb-3"
                  />

                  <h3 className="font-semibold text-gray-800">
                    {user?.name || "Guest User"}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {user?.email || "No Email"}
                  </p>
                </div>

                {/* MENU */}
                <div className="p-2">
                  <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-gray-100">
                    Profile
                  </button>

                  <button
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-50 text-red-600"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
