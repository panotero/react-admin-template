import type { NavMenu } from "../types/Nav";
export function buildMenuTree(menu: any[]): NavMenu[] {
  const map = new Map<number, NavMenu>();

  const roots: NavMenu[] = [];

  // STEP 1: normalize
  menu.forEach((item) => {
    map.set(item.id, {
      ...item,
      allowed_roles: JSON.parse(item.allowed_roles || "[]"),
      children: [],
    });
  });

  // STEP 2: build tree
  map.forEach((item) => {
    if (item.parent_menu && item.parent_menu !== 0) {
      const parent = map.get(item.parent_menu);
      if (parent) {
        parent.children!.push(item);
      }
    } else {
      roots.push(item);
    }
  });

  return roots;
}
