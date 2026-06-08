export interface NavMenu {
  id: number;
  title: string;
  icon: string;
  link: string;
  parent_menu: number;
  children?: NavMenu[];
  allowed_roles: string[];
}
