export const MODULES = ["home", "inspiration", "toolbox", "vip", "profile"] as const;

export type ModuleKey = (typeof MODULES)[number];

export type ModuleAccess = Record<ModuleKey, boolean>;

export type FontSize = "standard" | "large" | "xlarge";

export type UserRole = "admin" | "student";

export type UserStatus = "active" | "disabled";

export type StudentProfile = {
  displayName: string;
  lineId: string;
  phone: string;
  fontSize: FontSize;
};

export type Account = {
  studentId: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  modules: ModuleAccess;
  profile: StudentProfile;
  createdAt: string;
  updatedAt: string;
};

export type ProfileRecord = StudentProfile & {
  updatedAt?: string;
};

export type RosterExtra = {
  studentId: string;
  pin: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  modules: ModuleAccess;
};

export type StoreData = {
  profiles: Record<string, ProfileRecord>;
  rosterExtras?: Record<string, RosterExtra>;
  pinOverrides?: Record<string, string>;
};

export const DEFAULT_STUDENT_PIN = "123456";

export const MODULE_LABELS: Record<ModuleKey, string> = {
  home: "首页",
  inspiration: "灵感库",
  toolbox: "百宝箱",
  vip: "VIP",
  profile: "我的资料",
};

export function allModules(enabled = true): ModuleAccess {
  return {
    home: enabled,
    inspiration: enabled,
    toolbox: enabled,
    vip: enabled,
    profile: enabled,
  };
}

export function emptyProfile(): StudentProfile {
  return {
    displayName: "",
    lineId: "",
    phone: "",
    fontSize: "standard",
  };
}
