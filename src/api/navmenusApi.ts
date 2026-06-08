import { apiCall } from "./apiCall";
import type { NavMenu } from "../types/Nav";

export const getNavMenus = () =>
  apiCall<NavMenu[]>({
    mode: "GET",
    url: "/nav_menus/list",
  });
