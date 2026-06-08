import { use, useEffect } from "react";
import { Outlet } from "react-router-dom";

import { getNavMenus } from "../api/navmenusApi";
import { useMenuStore } from "../store/menuStore";

import Sidebar from "../components/sidebar/Sidebar";
import { useAuthStore } from "../store/authStore";
import { buildMenuTree } from "../utils/buildMenuTree";
import TopNavbar from "../components/topbar/TopNavBar";
import { useSidebarStore } from "../store/sidebarStore";

export default function MainLayout() {
  const collapsed = useSidebarStore((s) => s.collapsed);
  useEffect(() => {
    loadMenus();
  }, []);
  const setMenus = useMenuStore((s) => s.setMenus);
  const loadMenus = async () => {
    const res = await getNavMenus();
    console.log(res);

    const tree = buildMenuTree(res);

    setMenus(tree);
  };

  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);

  console.log("USER:", user);
  console.log("TOKEN:", token);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div
        className={`
          flex-1 flex flex-col
          transition-all duration-300
        `}
      >
        <TopNavbar />

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
