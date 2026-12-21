export interface SidebarItem {
    id: string;
  label: string;
  icon?: string;
  route?: string;
  permissions?: string[];
  roles?: string[];
  children?: SidebarItem[];
  disabled?: boolean;
  badge?: string;
  badgeSeverity?: 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';
  externalUrl?: string;
}

export interface SidebarSection {
  id: string;
  label?: string;
  items: SidebarItem[];
}
