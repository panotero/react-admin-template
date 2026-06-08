import { apiCall } from "./apiCall";

export const getMenus = () =>
  apiCall({
    url: "/menus",
  });
