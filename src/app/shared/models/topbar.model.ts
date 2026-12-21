export interface TopbarUser {
  name: string;
  email?: string;
  avatar?: string;
  initials?: string;
  role?: string;
}

export interface TopbarNotification {
  id: string | number;
  title: string;
  description?: string;
  date?: Date | string;
  read?: boolean;
  icon?: string;
  route?: string;
}

export interface LanguageOption {
  label: string;
  value: string;
  flag?: string;
}
