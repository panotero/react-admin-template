import { create } from "zustand";
import type { NavMenu } from "../types/Nav";

interface MenuState {
  menus: NavMenu[];
  activeParent: number | null;

  setMenus: (menus: NavMenu[]) => void;
  setActiveParent: (id: number | null) => void;
}

export const useMenuStore = create<MenuState>((set) => ({
  menus: [],
  activeParent: null,

  setMenus: (menus) => set({ menus }),

  setActiveParent: (id) =>
    set((state) => ({
      activeParent: state.activeParent === id ? null : id,
    })),
}));
