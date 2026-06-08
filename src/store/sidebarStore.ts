import { create } from "zustand";

interface SidebarStore {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  toggleSidebar: () => void;
}

export const useSidebarStore = create<SidebarStore>((set) => ({
  collapsed: false,

  setCollapsed: (value) =>
    set(() => ({
      collapsed: value,
    })),

  toggleSidebar: () =>
    set((state) => ({
      collapsed: !state.collapsed,
    })),
}));
